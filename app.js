const firebaseConfig = {
  apiKey: "AIzaSyBQo16vaPP-Ep9ny8mtk3Gcr63qm0xR-8o",
  authDomain: "prakruthi-business-manager.firebaseapp.com",
  projectId: "prakruthi-business-manager",
  storageBucket: "prakruthi-business-manager.firebasestorage.app",
  messagingSenderId: "122492931488",
  appId: "1:122492931488:web:9ff1c942413d624a4368c5",
  measurementId: "G-9CK2TDZSJD"const firebaseConfig = {
  apiKey: "AIzaSyBQo16vaPP-Ep9ny8mtk3Gcr63qm0xR-8o",
  authDomain: "prakruthi-business-manager.firebaseapp.com",
  projectId: "prakruthi-business-manager",
  storageBucket: "prakruthi-business-manager.firebasestorage.app",
  messagingSenderId: "122492931488",
  appId: "1:122492931488:web:9ff1c942413d624a4368c5",
  measurementId: "G-9CK2TDZSJD"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const company = "prakruthi";
const OWNER_UID = "qZUESmQWLgbd59F4FWot2jVpVFG2";

const defs = {
  leads: { title: "New Leads", hint: "Add a new enquiry; it will move automatically to Follow-up Customers", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["enquiryDate", "Enquiry date", "date", 1], ["service", "Interested service", "text", 1], ["siteAddress", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date", 1], ["sitePhotoData", "Site photo (one photo)", "photo"]] },
  customers: { title: "Customers", hint: "Customer contact records", fields: [["name", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["email", "Email", "email"], ["address", "Address", "textarea"], ["service", "Interested service", "text"], ["notes", "Notes", "textarea"]] },
  followups: { title: "Follow-ups", hint: "Next actions and reminders", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["dueDate", "Next follow-up date", "date", 1], ["reminder", "Reminder", "datetime-local"], ["status", "Status", "select", 1, ["Pending", "In Progress", "Completed"]], ["notes", "Remarks", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["sitePhotoData", "Site photo (one photo)", "photo"]] },
  projects: { title: "Projects", hint: "Track project work", fields: [["name", "Project name", "text", 1], ["customerName", "Customer name", "text", 1], ["siteAddress", "Site address", "textarea"], ["startDate", "Start date", "date"], ["status", "Status", "select", 1, ["Enquiry", "Planning", "In progress", "Completed", "On hold"]], ["value", "Project value (INR)", "number"]] },
  quotations: { title: "Quotations", hint: "Quotation register", fields: [["quotationNo", "Quotation number", "text", 1], ["customerName", "Customer name", "text", 1], ["date", "Date", "date", 1], ["amount", "Amount (INR)", "number", 1], ["status", "Status", "select", 1, ["Draft", "Sent", "Approved", "Rejected"]], ["quotationPdfLink", "Google Drive PDF link", "url"], ["notes", "Quotation details / Notes", "textarea"]] },
  lost: { title: "Lost", hint: "Customers marked as lost with remarks", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["service", "Interested service", "text"], ["lostRemark", "Lost remark", "textarea", 1], ["enquiryDate", "Added date", "date"], ["location", "Customer location", "location"], ["sitePhotoData", "Site photo", "photo"]] },
  payments: { title: "Payments", hint: "Record received payments", fields: [["customerName", "Customer name", "text", 1], ["projectName", "Project name", "text"], ["amount", "Amount received (INR)", "number", 1], ["date", "Payment date", "date", 1], ["method", "Method", "select", 0, ["UPI", "Bank transfer", "Cash", "Cheque", "Other"]], ["reference", "Transaction reference", "text"]] }
};

let tab = "customers", user = null, profile = null, rows = [], recentFollowupsOnly = false, loadVersion = 0;
const el = id => document.getElementById(id);
const coll = () => db.collection(tab);

function err(e) {
  if (e && e.code === "auth/invalid-credential") return "Email or password is incorrect.";
  if (e && e.code === "auth/too-many-requests") return "Too many attempts. Try later.";
  if (e && (e.code === "permission-denied" || e.code === "firestore/permission-denied")) return "Access denied by Firestore security rules.";
  return (e && e.message) || "An unexpected error occurred.";
}
function role() { return user && user.uid === OWNER_UID ? "admin" : (profile && profile.role) || ""; }
function isAdmin() { return role() === "admin"; }
function isManager() { return isAdmin() || role() === "manager"; }
function canRead(c) { return isManager() || (role() === "staff" && ["customers", "followups", "projects", "leads", "lost", "quotations"].includes(c)); }
function canCreate(c) {
  if (isAdmin()) return true;
  if (role() === "manager") return ["customers", "followups", "projects", "quotations", "leads", "lost"].includes(c);
  return role() === "staff" && ["followups", "leads", "lost"].includes(c);
}
function canUpdate(c) { return canCreate(c); }
function canDelete(c) { return isAdmin() || (role() === "manager" && c !== "payments"); }
function showMessage(message) { if (el("records")) el("records").textContent = message; }
function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}
function configureNavigation() {
  document.querySelectorAll("nav button[data-tab]").forEach(button => {
    const collection = button.dataset.tab;
    button.hidden = !canRead(collection);
    button.onclick = () => {
      if (!canRead(collection)) return;
      tab = collection;
      recentFollowupsOnly = false;
      document.querySelectorAll("nav button[data-tab]").forEach(item => item.classList.toggle("active", item === button));
      if (el("recordform")) el("recordform").hidden = true;
      load();
    };
  });
}
function updateDashboard() {
  if (el("useremail")) el("useremail").textContent = `${user.email || ""} · ${role()}`;
  configureNavigation();
  const allowed = Object.keys(defs).filter(canRead);
  if (!allowed.includes(tab)) tab = allowed[0] || "customers";
  document.querySelectorAll("nav button[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
  if (el("add")) el("add").hidden = !canCreate(tab);
}

if (el("loginform")) {
  el("loginform").onsubmit = async e => {
    e.preventDefault();
    if (el("loginmsg")) el("loginmsg").textContent = "Signing in…";
    try { await auth.signInWithEmailAndPassword(el("email").value.trim(), el("password").value); }
    catch (x) { if (el("loginmsg")) el("loginmsg").textContent = err(x); }
  };
}
if (el("logout")) el("logout").onclick = () => auth.signOut();

function header() {
  if (el("title")) el("title").textContent = defs[tab].title;
  if (el("hint")) el("hint").textContent = defs[tab].hint;
  if (el("add")) el("add").hidden = !canCreate(tab);
}
if (el("add")) el("add").onclick = () => { if (canCreate(tab)) form(); };
if (el("cancel")) el("cancel").onclick = () => { if (el("recordform")) el("recordform").hidden = true; };

function form(record) {
  if (!canCreate(tab) && !(record && canUpdate(tab))) return;
  const r = record || {};
  el("fields").innerHTML = defs[tab].fields.map(([key, label, type, required, options]) => {
    const value = r[key] == null ? "" : r[key];
    let control;
    if (type === "location") control = `<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="f_${key}" type="text" value="${escapeHtml(value)}" placeholder="GPS coordinates or Google Maps link" style="flex:1;min-width:180px"><button type="button" id="getLocation" class="secondary">Use current location</button></div><small>Allow location access when your browser asks.</small>`;
    else if (type === "photo") control = `<input id="f_${key}" type="file" accept="image/*"><small>Only one photo. It will be compressed before saving.</small>${value ? `<div><img src="${value}" alt="Site photo" style="max-width:150px;max-height:110px;margin-top:8px;border-radius:8px"></div>` : ""}`;
    else if (type === "textarea") control = `<textarea id="f_${key}" ${required ? "required" : ""}>${escapeHtml(value)}</textarea>`;
    else if (type === "select") control = `<select id="f_${key}" ${required ? "required" : ""}><option value="">Choose…</option>${options.map(option => `<option value="${escapeHtml(option)}" ${value === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
    else control = `<input id="f_${key}" type="${type}" value="${escapeHtml(value)}" ${required ? "required" : ""}>`;
    return `<label>${escapeHtml(label)}${control}</label>`;
  }).join("");
  el("recordform").dataset.id = r.id || "";
  el("recordform").hidden = false;
  const locationButton = el("getLocation");
  if (locationButton) locationButton.onclick = () => {
    const target = el("f_location");
    if (!navigator.geolocation) { alert("Location is not supported by this browser."); return; }
    locationButton.disabled = true;
    locationButton.textContent = "Getting location…";
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      target.value = `https://www.google.com/maps?q=${lat},${lng}`;
      locationButton.disabled = false;
      locationButton.textContent = "Use current location";
    }, error => {
      alert(error.message || "Could not get location. Please allow location access.");
      locationButton.disabled = false;
      locationButton.textContent = "Use current location";
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  };
  if (el("formmsg")) el("formmsg").textContent = "";
}

if (el("recordform")) {
  el("recordform").onsubmit = async e => {
    e.preventDefault();
    const id = el("recordform").dataset.id;
    if (id ? !canUpdate(tab) : !canCreate(tab)) { el("formmsg").textContent = "You do not have permission to save this record."; return; }
    const data = { companyId: company, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    for (const [key, , type] of defs[tab].fields) {
      const input = el("f_" + key);
      if (type === "photo") {
        data[key] = input && input.files && input.files[0] ? await compressPhoto(input.files[0]) : (id && rows.find(r => r.id === id) ? (rows.find(r => r.id === id)[key] || "") : "");
      } else {
        const value = input ? input.value.trim() : "";
        data[key] = type === "number" ? (value ? Number(value) : 0) : value;
      }
    }
    try {
      if (tab === "leads") {
        data.status = "Pending";
        data.notes = "New lead transferred automatically";
        data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
        await db.collection("followups").add(data);
        el("formmsg").textContent = "Lead added to Follow-up Customers.";
      } else if (id) await coll().doc(id).update(data);
      else { data.createdAt = firebase.firestore.FieldValue.serverTimestamp(); await coll().add(data); }
      el("recordform").hidden = true;
      await load();
    } catch (x) { el("formmsg").textContent = err(x); }
  };
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected photo."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not open the selected photo."));
      img.onload = () => {
        const maxSide = 1100;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let quality = 0.72;
        let result = canvas.toDataURL("image/jpeg", quality);
        while (result.length > 390000 && quality > 0.35) {
          quality -= 0.08;
          result = canvas.toDataURL("image/jpeg", quality);
        }
        if (result.length > 390000) return reject(new Error("Photo is too large even after compression. Please choose a smaller photo."));
        resolve(result);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function render() {
  const records = el("records");
  if (!records) return;
  if (!rows.length) {
    records.innerHTML = '<div class="empty">No records yet. Click + Add new to create your first record.</div>';
    return;
  }
  const fields = defs[tab].fields;
  const displayRows = tab === "followups"
    ? [...rows].sort((a, b) => String(a.dueDate || a.nextFollowUpDate || "").localeCompare(String(b.dueDate || b.nextFollowUpDate || "")))
    : rows;
  records.innerHTML = displayRows.map(record => {
    const titleKey = tab === "quotations" ? "customerName" : fields[0][0];
    const title = escapeHtml(record[titleKey] || (tab === "quotations" ? record.quotationNo : record.customerName) || "Untitled");
    const secondaryValue = tab === "followups"
      ? (record.createdAt && typeof record.createdAt.toDate === "function"
          ? record.createdAt.toDate().toLocaleDateString("en-CA")
          : (record.addedDate || record.createdDate || record.date || ""))
      : (tab === "quotations" ? (record.status || "") : (record.status || record.email || record.date || ""));
    const secondary = escapeHtml(secondaryValue);
    const photo = record.sitePhotoData ? `<div style="margin-top:8px"><img src="${record.sitePhotoData}" alt="Site photo" style="max-width:180px;max-height:130px;object-fit:cover;border-radius:8px"></div>` : "";
    const locationLink = record.location ? `<div style="margin-top:7px"><a href="${escapeHtml(/^https?:\/\//i.test(record.location) ? record.location : `https://www.google.com/maps?q=${encodeURIComponent(record.location)}`)}" target="_blank" rel="noopener">📍 View customer location</a></div>` : "";
    const quotationPdfLink = tab === "quotations" && record.quotationPdfLink ? `<div style="margin-top:7px"><a href="${escapeHtml(record.quotationPdfLink)}" target="_blank" rel="noopener">📄 View / Download Quotation PDF</a></div>` : "";
    const editButton = canUpdate(tab) ? `<button type="button" data-edit="${escapeHtml(record.id)}">Edit</button>` : "";
    const deleteButton = canDelete(tab) ? `<button type="button" data-del="${escapeHtml(record.id)}">Delete</button>` : "";
    const quoteButton = tab === "followups" && canUpdate(tab) ? `<button type="button" data-quote="${escapeHtml(record.id)}">Quote</button>` : "";
    const lostButton = (tab === "followups" || tab === "quotations") && canUpdate(tab) ? `<button type="button" data-lost="${escapeHtml(record.id)}">Lost</button>` : "";
    const convertButton = tab === "quotations" && canUpdate(tab) ? `<button type="button" data-convert="${escapeHtml(record.id)}">Convert</button>` : "";
    const viewButton = tab === "followups" ? `<button type="button" data-view="${escapeHtml(record.id)}">View</button>` : "";
    const fullDetails = tab === "followups" ? `
      <div style="margin-top:8px;display:grid;gap:5px">
        ${record.phone ? `<div><b>Phone:</b> ${escapeHtml(record.phone)}</div>` : ""}
        ${record.service || record.interestedService ? `<div><b>Interested Service:</b> ${escapeHtml(record.service || record.interestedService)}</div>` : ""}
        ${record.enquiryDate ? `<div><b>Enquiry Date:</b> ${escapeHtml(record.enquiryDate)}</div>` : ""}
        ${record.siteAddress ? `<div><b>Site Address:</b> ${escapeHtml(record.siteAddress)}</div>` : ""}
        ${record.dueDate || record.nextFollowUpDate ? `<div><b>Next Follow-up Date:</b> ${escapeHtml(record.dueDate || record.nextFollowUpDate)}</div>` : ""}
        ${record.reminder ? `<div><b>Reminder:</b> ${escapeHtml(record.reminder)}</div>` : ""}
        ${record.status ? `<div><b>Status:</b> ${escapeHtml(record.status)}</div>` : ""}
        ${record.notes || record.remarks ? `<div><b>Remarks:</b> ${escapeHtml(record.notes || record.remarks)}</div>` : ""}
      </div>` : "";
    const details = tab === "followups"
      ? `<div data-details-for="${escapeHtml(record.id)}" hidden style="margin-top:7px">${fullDetails}${locationLink}${photo}</div>`
      : `${locationLink}${photo}${quotationPdfLink}`;
    return `<div class="record" style="margin-bottom:16px;padding-bottom:6px"><div class="record-info" style="display:flex;flex-direction:row;align-items:center;gap:0;flex-wrap:nowrap"><button type="button" class="record-title" data-toggle-actions="${escapeHtml(record.id)}" style="border:0;background:transparent;padding:0;text-align:left;font-weight:700;cursor:pointer;color:inherit">${title}</button><small style="display:inline-block;margin-left:40px;white-space:nowrap">${secondary}</small></div><div class="record-actions" data-actions-for="${escapeHtml(record.id)}" hidden style="margin-top:7px">${editButton} ${deleteButton} ${viewButton} ${quoteButton} ${lostButton} ${convertButton}</div>${details}</div>`;
  }).join("");

  if (tab === "payments") {
    records.insertAdjacentHTML("afterbegin", '<div id="customerBalances" class="balance-summary"><h3>Customer-wise Balance Payment</h3><p>Loading balances…</p></div>');
    getBalanceSummary().then(balances => {
      const panel = el("customerBalances");
      if (!panel) return;
      if (!balances.length) {
        panel.innerHTML = '<h3>Customer-wise Balance Payment</h3><p>No project or payment amounts recorded yet.</p>';
        return;
      }
      panel.innerHTML = '<h3>Customer-wise Balance Payment</h3>' + balances.map(item =>
        `<div class="record"><div class="record-info"><b>${escapeHtml(item.customerName)}</b><small>Project: ₹${item.projectAmount.toLocaleString("en-IN")} · Received: ₹${item.received.toLocaleString("en-IN")}</small></div><div class="record-actions"><b>Balance: ₹${item.balance.toLocaleString("en-IN")}</b></div></div>`
      ).join("");
    }).catch(e => {
      const panel = el("customerBalances");
      if (panel) panel.innerHTML = '<h3>Customer-wise Balance Payment</h3><p>' + escapeHtml(err(e)) + '</p>';
    });
  }

  records.querySelectorAll("[data-toggle-actions]").forEach(button => {
    button.onclick = () => {
      const actions = records.querySelector(`[data-actions-for="${button.dataset.toggleActions}"]`);
      if (actions) actions.hidden = !actions.hidden;
    };
  });

  records.querySelectorAll("[data-view]").forEach(button => {
    button.onclick = () => {
      const details = records.querySelector(`[data-details-for="${button.dataset.view}"]`);
      if (!details) return;
      details.hidden = !details.hidden;
      button.textContent = details.hidden ? "View" : "Hide";
    };
  });

  records.querySelectorAll("[data-edit]").forEach(button => {
    button.onclick = () => {
      const record = rows.find(item => item.id === button.dataset.edit);
      if (record) form(record);
    };
  });
  records.querySelectorAll("[data-quote]").forEach(button => {
    button.onclick = async () => {
      if (tab !== "followups" || !canUpdate("followups")) return;
      const record = rows.find(item => item.id === button.dataset.quote);
      if (!record) return;
      if (!confirm(`Move ${record.customerName || "this customer"} to Total Quotations?`)) return;
      try {
        const now = new Date();
        const quoteNo = "Q-" + now.getTime();
        await db.collection("quotations").add({
          companyId: company, quotationNo: quoteNo, customerName: record.customerName || "",
          phone: record.phone || "", email: record.email || "", date: todayKey(), amount: 0, status: "Draft",
          service: record.service || record.interestedService || "", interestedService: record.interestedService || record.service || "",
          siteAddress: record.siteAddress || record.address || "", address: record.address || record.siteAddress || "",
          enquiryDate: record.enquiryDate || record.addedDate || record.createdDate || "",
          dueDate: record.dueDate || record.nextFollowUpDate || "", nextFollowUpDate: record.nextFollowUpDate || record.dueDate || "",
          reminder: record.reminder || "", followupStatus: record.status || "", followupRemarks: record.notes || record.remarks || "",
          location: record.location || "", sitePhotoData: record.sitePhotoData || "",
          notes: ["Transferred from Follow-ups.", record.notes || record.remarks || ""].filter(Boolean).join(" "),
          sourceFollowupId: record.id, sourceLeadId: record.sourceLeadId || "", createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        await db.collection("followups").doc(record.id).delete();
        await load();
        alert("Customer details moved to Total Quotations as a Draft. Add quotation amount and details there.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-convert]").forEach(button => {
    button.onclick = async () => {
      if (tab !== "quotations" || !canUpdate("quotations")) return;
      const record = rows.find(item => item.id === button.dataset.convert);
      if (!record) return;
      if (!confirm(`Convert ${record.customerName || "this quotation customer"} to Customers?`)) return;
      try {
        await db.collection("customers").add({
          companyId: company, name: record.customerName || record.name || "", customerName: record.customerName || record.name || "",
          phone: record.phone || "", email: record.email || "", address: record.siteAddress || record.address || "",
          siteAddress: record.siteAddress || record.address || "",
          service: record.service || record.interestedService || "", interestedService: record.interestedService || record.service || "",
          notes: record.notes || record.quotationDetails || record.followupRemarks || "",
          location: record.location || "", sitePhotoData: record.sitePhotoData || "", quotationNo: record.quotationNo || "",
          quotationAmount: Number(record.amount || 0), quotationDate: record.date || "", quotationStatus: record.status || "",
          enquiryDate: record.enquiryDate || record.addedDate || record.createdDate || "",
          dueDate: record.dueDate || record.nextFollowUpDate || "", nextFollowUpDate: record.nextFollowUpDate || record.dueDate || "",
          reminder: record.reminder || "", followupStatus: record.followupStatus || "", followupRemarks: record.followupRemarks || "",
          sourceFollowupId: record.sourceFollowupId || "", sourceLeadId: record.sourceLeadId || "",
          createdAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          sourceQuotationId: record.id
        });
        await db.collection("quotations").doc(record.id).delete();
        await load();
        alert("Customer converted successfully. All available details were transferred to Customers.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-lost]").forEach(button => {
    button.onclick = async () => {
      if ((tab !== "followups" && tab !== "quotations") || !canUpdate(tab)) return;
      const sourceTab = tab;
      const record = rows.find(item => item.id === button.dataset.lost);
      if (!record) return;
      const remark = prompt("Enter reason / remark for Lost customer:");
      if (remark === null) return;
      if (!remark.trim()) { alert("Lost remark is required."); return; }
      try {
        await db.collection("lost").add({
          ...record, companyId: company, customerName: record.customerName || record.name || "", phone: record.phone || "",
          service: record.service || record.interestedService || "", lostRemark: remark.trim(), lostAt: firebase.firestore.FieldValue.serverTimestamp(),
          createdAt: record.createdAt || firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          sourceRecordId: record.id, sourceCollection: sourceTab
        });
        await db.collection(sourceTab).doc(record.id).delete();
        await load();
        alert("Customer moved to Lost with the remark.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-del]").forEach(button => {
    button.onclick = async () => {
      if (!canDelete(tab) || !confirm("Delete this record?")) return;
      try { await coll().doc(button.dataset.del).delete(); await load(); }
      catch (x) { alert(err(x)); }
    };
  });
}

function localDateKey(value) {
  if (!value) return "";
  if (typeof value.toDate === "function") {
    const d = value.toDate();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }
  if (value instanceof Date) return [value.getFullYear(), String(value.getMonth() + 1).padStart(2, "0"), String(value.getDate()).padStart(2, "0")].join("-");
  return String(value).slice(0, 10);
}
function todayKey() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}
function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

async function getBalanceSummary() {
  const [projectSnap, paymentSnap] = await Promise.all([
    db.collection("projects").where("companyId", "==", company).get(),
    db.collection("payments").where("companyId", "==", company).get()
  ]);
  const totals = {};
  projectSnap.docs.forEach(doc => {
    const d = doc.data();
    const name = String(d.customerName || "Unknown customer").trim();
    if (!totals[name]) totals[name] = { customerName: name, projectAmount: 0, received: 0, balance: 0 };
    totals[name].projectAmount += Number(d.value || 0);
  });
  paymentSnap.docs.forEach(doc => {
    const d = doc.data();
    const name = String(d.customerName || "Unknown customer").trim();
    if (!totals[name]) totals[name] = { customerName: name, projectAmount: 0, received: 0, balance: 0 };
    totals[name].received += Number(d.amount || 0);
  });
  return Object.values(totals).map(item => ({
    ...item,
    balance: Math.max(0, item.projectAmount - item.received)
  })).filter(item => item.projectAmount > 0 || item.received > 0)
    .sort((a, b) => b.balance - a.balance);
}

async function load() {
  if (!user || !profile || !canRead(tab)) return;
  const thisLoad = ++loadVersion;
  const loadingTab = tab;
  const onlyRecent = recentFollowupsOnly;
  header();
  showMessage("Loading…");
  try {
    const snapshot = await db.collection(loadingTab).where("companyId", "==", company).limit(100).get();
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    rows = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    if (loadingTab === "followups" && onlyRecent) {
      rows = rows.filter(record => {
        const status = String(record.status || "").trim().toLowerCase();
        const due = localDateKey(record.dueDate || record.nextFollowUpDate);
        return (due === yesterdayKey() || due === todayKey()) && status !== "completed";
      });
      // Today's follow-ups first, followed by yesterday's unfinished work.
      rows.sort((a, b) => {
        const dateA = localDateKey(a.dueDate || a.nextFollowUpDate);
        const dateB = localDateKey(b.dueDate || b.nextFollowUpDate);
        return dateB.localeCompare(dateA);
      });
      if (el("title")) el("title").textContent = "Yesterday & Today's Follow-ups";
      if (el("hint")) el("hint").textContent = "Today's work first, then unfinished work from yesterday";
    }
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    render();

    for (const [collection, countId] of [["leads", "newLeads"], ["customers", "customers"], ["followups", "followups"], ["projects", "projects"], ["quotations", "quotations"], ["payments", "payments"], ["lost", "lost"]]) {
      if (!canRead(collection) || !el(countId)) continue;
      if (collection === "leads") { el(countId).textContent = "0"; continue; }
      try {
        const countSnapshot = await db.collection(collection).where("companyId", "==", company).get();
        if (collection === "followups") {
          if (el("followupCustomers")) el("followupCustomers").textContent = countSnapshot.size;
          const todayCount = countSnapshot.docs.filter(doc => {
            const data = doc.data();
            const status = String(data.status || "").trim().toLowerCase();
            const due = localDateKey(data.dueDate || data.nextFollowUpDate);
            return (due === yesterdayKey() || due === todayKey()) && status !== "completed";
          }).length;
          el(countId).textContent = todayCount;
        } else {
          el(countId).textContent = countSnapshot.size;
        }
      } catch (e) {
        el(countId).textContent = "–";
      }
    }
    if (el("outstanding")) {
      try {
        const balances = await getBalanceSummary();
        const totalBalance = balances.reduce((sum, item) => sum + item.balance, 0);
        el("outstanding").textContent = "₹" + totalBalance.toLocaleString("en-IN");
      } catch (e) {
        el("outstanding").textContent = "–";
      }
    }
  } catch (x) {
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    rows = [];
    showMessage(err(x));
  }
}

auth.onAuthStateChanged(async currentUser => {
  user = currentUser;
  profile = null;
  if (el("login")) el("login").hidden = !!currentUser;
  if (el("dashboard")) el("dashboard").hidden = !currentUser;
  if (el("userbar")) el("userbar").hidden = !currentUser;
  if (!currentUser) { rows = []; if (el("loginmsg")) el("loginmsg").textContent = ""; return; }
  if (el("loginmsg")) el("loginmsg").textContent = "";
  try {
    const snap = await db.collection("users").doc(currentUser.uid).get();
    if (!snap.exists) throw new Error("No user profile found. Ask the Admin to create your Firestore users document.");
    profile = snap.data();
    if (profile.companyId !== company || profile.active !== true || !["admin", "manager", "staff"].includes(role())) {
      throw new Error("Your account is inactive or has no valid Prakruthi role. Contact Admin.");
    }
    updateDashboard();
    await load();
  } catch (e) {
    showMessage(err(e));
    await auth.signOut();
    if (el("loginmsg")) el("loginmsg").textContent = err(e);
  }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

// Dashboard card navigation
const dashboardPanel = document.querySelector("#dashboard .panel");
const dashboardTabs = document.getElementById("tabs");
if (dashboardPanel) dashboardPanel.hidden = true;
if (dashboardTabs) dashboardTabs.hidden = true;

const backBtn = document.createElement("button");
backBtn.id = "backToDashboard";
backBtn.type = "button";
backBtn.textContent = "← Back to Dashboard";
backBtn.style.cssText = "display:none;margin:12px 0;padding:12px 18px;background:#102747;color:white;border:0;border-radius:8px;font-size:15px;";
if (dashboardPanel && dashboardPanel.parentNode) dashboardPanel.parentNode.insertBefore(backBtn, dashboardPanel);

function openModule(collection, recentOnly = false) {
  if (!defs[collection] || !canRead(collection)) return;
  tab = collection;
  recentFollowupsOnly = collection === "followups" && recentOnly;
  if (dashboardPanel) dashboardPanel.hidden = false;
  if (dashboardTabs) dashboardTabs.hidden = false;
  backBtn.style.display = "inline-block";
  document.querySelectorAll("nav button[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === collection));
  if (el("recordform")) el("recordform").hidden = true;
  load();
  if (dashboardPanel) dashboardPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}
document.querySelectorAll(".stat-card[data-open-tab]").forEach(card => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => openModule(card.dataset.openTab, card.dataset.recentOnly === "true"));
});
backBtn.onclick = () => {
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  backBtn.style.display = "none";
  if (el("recordform")) el("recordform").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
const company = "prakruthi";
const OWNER_UID = "qZUESmQWLgbd59F4FWot2jVpVFG2";

const defs = {
  leads: { title: "New Leads", hint: "Add a new enquiry; it will move automatically to Follow-up Customers", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["enquiryDate", "Enquiry date", "date", 1], ["service", "Interested service", "text", 1], ["siteAddress", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date", 1], ["sitePhotoData", "Site photo (one photo)", "photo"]] },
  customers: { title: "Customers", hint: "Customer contact records", fields: [["name", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["email", "Email", "email"], ["address", "Address", "textarea"], ["service", "Interested service", "text"], ["notes", "Notes", "textarea"]] },
  followups: { title: "Follow-ups", hint: "Next actions and reminders", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["dueDate", "Next follow-up date", "date", 1], ["reminder", "Reminder", "datetime-local"], ["status", "Status", "select", 1, ["Pending", "In Progress", "Completed"]], ["notes", "Remarks", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["sitePhotoData", "Site photo (one photo)", "photo"]] },
  projects: { title: "Projects", hint: "Track project work", fields: [["name", "Project name", "text", 1], ["customerName", "Customer name", "text", 1], ["siteAddress", "Site address", "textarea"], ["startDate", "Start date", "date"], ["status", "Status", "select", 1, ["Enquiry", "Planning", "In progress", "Completed", "On hold"]], ["value", "Project value (INR)", "number"]] },
  quotations: { title: "Quotations", hint: "Quotation register", fields: [["quotationNo", "Quotation number", "text", 1], ["customerName", "Customer name", "text", 1], ["date", "Date", "date", 1], ["amount", "Amount (INR)", "number", 1], ["status", "Status", "select", 1, ["Draft", "Sent", "Approved", "Rejected"]], ["quotationPdfLink", "Google Drive PDF link", "url"], ["notes", "Quotation details / Notes", "textarea"]] },
  lost: { title: "Lost", hint: "Customers marked as lost with remarks", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["service", "Interested service", "text"], ["lostRemark", "Lost remark", "textarea", 1], ["enquiryDate", "Added date", "date"], ["location", "Customer location", "location"], ["sitePhotoData", "Site photo", "photo"]] },
  payments: { title: "Payments", hint: "Record received payments", fields: [["customerName", "Customer name", "text", 1], ["projectName", "Project name", "text"], ["amount", "Amount received (INR)", "number", 1], ["date", "Payment date", "date", 1], ["method", "Method", "select", 0, ["UPI", "Bank transfer", "Cash", "Cheque", "Other"]], ["reference", "Transaction reference", "text"]] }
};

let tab = "customers", user = null, profile = null, rows = [], recentFollowupsOnly = false, loadVersion = 0;
const el = id => document.getElementById(id);
const coll = () => db.collection(tab);

function err(e) {
  if (e && e.code === "auth/invalid-credential") return "Email or password is incorrect.";
  if (e && e.code === "auth/too-many-requests") return "Too many attempts. Try later.";
  if (e && (e.code === "permission-denied" || e.code === "firestore/permission-denied")) return "Access denied by Firestore security rules.";
  return (e && e.message) || "An unexpected error occurred.";
}
function role() { return user && user.uid === OWNER_UID ? "admin" : (profile && profile.role) || ""; }
function isAdmin() { return role() === "admin"; }
function isManager() { return isAdmin() || role() === "manager"; }
function canRead(c) { return isManager() || (role() === "staff" && ["customers", "followups", "projects", "leads", "lost", "quotations"].includes(c)); }
function canCreate(c) {
  if (isAdmin()) return true;
  if (role() === "manager") return ["customers", "followups", "projects", "quotations", "leads", "lost"].includes(c);
  return role() === "staff" && ["followups", "leads", "lost"].includes(c);
}
function canUpdate(c) { return canCreate(c); }
function canDelete(c) { return isAdmin() || (role() === "manager" && c !== "payments"); }
function showMessage(message) { if (el("records")) el("records").textContent = message; }
function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}
function configureNavigation() {
  document.querySelectorAll("nav button[data-tab]").forEach(button => {
    const collection = button.dataset.tab;
    button.hidden = !canRead(collection);
    button.onclick = () => {
      if (!canRead(collection)) return;
      tab = collection;
      recentFollowupsOnly = false;
      document.querySelectorAll("nav button[data-tab]").forEach(item => item.classList.toggle("active", item === button));
      if (el("recordform")) el("recordform").hidden = true;
      load();
    };
  });
}
function updateDashboard() {
  if (el("useremail")) el("useremail").textContent = `${user.email || ""} · ${role()}`;
  configureNavigation();
  const allowed = Object.keys(defs).filter(canRead);
  if (!allowed.includes(tab)) tab = allowed[0] || "customers";
  document.querySelectorAll("nav button[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
  if (el("add")) el("add").hidden = !canCreate(tab);
}

if (el("loginform")) {
  el("loginform").onsubmit = async e => {
    e.preventDefault();
    if (el("loginmsg")) el("loginmsg").textContent = "Signing in…";
    try { await auth.signInWithEmailAndPassword(el("email").value.trim(), el("password").value); }
    catch (x) { if (el("loginmsg")) el("loginmsg").textContent = err(x); }
  };
}
if (el("logout")) el("logout").onclick = () => auth.signOut();

function header() {
  if (el("title")) el("title").textContent = defs[tab].title;
  if (el("hint")) el("hint").textContent = defs[tab].hint;
  if (el("add")) el("add").hidden = !canCreate(tab);
}
if (el("add")) el("add").onclick = () => { if (canCreate(tab)) form(); };
if (el("cancel")) el("cancel").onclick = () => { if (el("recordform")) el("recordform").hidden = true; };

function form(record) {
  if (!canCreate(tab) && !(record && canUpdate(tab))) return;
  const r = record || {};
  el("fields").innerHTML = defs[tab].fields.map(([key, label, type, required, options]) => {
    const value = r[key] == null ? "" : r[key];
    let control;
    if (type === "location") control = `<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="f_${key}" type="text" value="${escapeHtml(value)}" placeholder="GPS coordinates or Google Maps link" style="flex:1;min-width:180px"><button type="button" id="getLocation" class="secondary">Use current location</button></div><small>Allow location access when your browser asks.</small>`;
    else if (type === "photo") control = `<input id="f_${key}" type="file" accept="image/*"><small>Only one photo. It will be compressed before saving.</small>${value ? `<div><img src="${value}" alt="Site photo" style="max-width:150px;max-height:110px;margin-top:8px;border-radius:8px"></div>` : ""}`;
    else if (type === "textarea") control = `<textarea id="f_${key}" ${required ? "required" : ""}>${escapeHtml(value)}</textarea>`;
    else if (type === "select") control = `<select id="f_${key}" ${required ? "required" : ""}><option value="">Choose…</option>${options.map(option => `<option value="${escapeHtml(option)}" ${value === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
    else control = `<input id="f_${key}" type="${type}" value="${escapeHtml(value)}" ${required ? "required" : ""}>`;
    return `<label>${escapeHtml(label)}${control}</label>`;
  }).join("");
  el("recordform").dataset.id = r.id || "";
  el("recordform").hidden = false;
  const locationButton = el("getLocation");
  if (locationButton) locationButton.onclick = () => {
    const target = el("f_location");
    if (!navigator.geolocation) { alert("Location is not supported by this browser."); return; }
    locationButton.disabled = true;
    locationButton.textContent = "Getting location…";
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      target.value = `https://www.google.com/maps?q=${lat},${lng}`;
      locationButton.disabled = false;
      locationButton.textContent = "Use current location";
    }, error => {
      alert(error.message || "Could not get location. Please allow location access.");
      locationButton.disabled = false;
      locationButton.textContent = "Use current location";
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  };
  if (el("formmsg")) el("formmsg").textContent = "";
}

if (el("recordform")) {
  el("recordform").onsubmit = async e => {
    e.preventDefault();
    const id = el("recordform").dataset.id;
    if (id ? !canUpdate(tab) : !canCreate(tab)) { el("formmsg").textContent = "You do not have permission to save this record."; return; }
    const data = { companyId: company, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    for (const [key, , type] of defs[tab].fields) {
      const input = el("f_" + key);
      if (type === "photo") {
        data[key] = input && input.files && input.files[0] ? await compressPhoto(input.files[0]) : (id && rows.find(r => r.id === id) ? (rows.find(r => r.id === id)[key] || "") : "");
      } else {
        const value = input ? input.value.trim() : "";
        data[key] = type === "number" ? (value ? Number(value) : 0) : value;
      }
    }
    try {
      if (tab === "leads") {
        data.status = "Pending";
        data.notes = "New lead transferred automatically";
        data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
        await db.collection("followups").add(data);
        el("formmsg").textContent = "Lead added to Follow-up Customers.";
      } else if (id) await coll().doc(id).update(data);
      else { data.createdAt = firebase.firestore.FieldValue.serverTimestamp(); await coll().add(data); }
      el("recordform").hidden = true;
      await load();
    } catch (x) { el("formmsg").textContent = err(x); }
  };
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected photo."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not open the selected photo."));
      img.onload = () => {
        const maxSide = 1100;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let quality = 0.72;
        let result = canvas.toDataURL("image/jpeg", quality);
        while (result.length > 390000 && quality > 0.35) {
          quality -= 0.08;
          result = canvas.toDataURL("image/jpeg", quality);
        }
        if (result.length > 390000) return reject(new Error("Photo is too large even after compression. Please choose a smaller photo."));
        resolve(result);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function render() {
  const records = el("records");
  if (!records) return;
  if (!rows.length) {
    records.innerHTML = '<div class="empty">No records yet. Click + Add new to create your first record.</div>';
    return;
  }
  const fields = defs[tab].fields;
  const displayRows = tab === "followups"
    ? [...rows].sort((a, b) => String(a.dueDate || a.nextFollowUpDate || "").localeCompare(String(b.dueDate || b.nextFollowUpDate || "")))
    : rows;
  records.innerHTML = displayRows.map(record => {
    const titleKey = tab === "quotations" ? "customerName" : fields[0][0];
    const title = escapeHtml(record[titleKey] || (tab === "quotations" ? record.quotationNo : record.customerName) || "Untitled");
    const secondaryValue = tab === "followups"
      ? (record.createdAt && typeof record.createdAt.toDate === "function"
          ? record.createdAt.toDate().toLocaleDateString("en-CA")
          : (record.addedDate || record.createdDate || record.date || ""))
      : (tab === "quotations" ? (record.status || "") : (record.status || record.email || record.date || ""));
    const secondary = escapeHtml(secondaryValue);
    const photo = record.sitePhotoData ? `<div style="margin-top:8px"><img src="${record.sitePhotoData}" alt="Site photo" style="max-width:180px;max-height:130px;object-fit:cover;border-radius:8px"></div>` : "";
    const locationLink = record.location ? `<div style="margin-top:7px"><a href="${escapeHtml(/^https?:\/\//i.test(record.location) ? record.location : `https://www.google.com/maps?q=${encodeURIComponent(record.location)}`)}" target="_blank" rel="noopener">📍 View customer location</a></div>` : "";
    const quotationPdfLink = tab === "quotations" && record.quotationPdfLink ? `<div style="margin-top:7px"><a href="${escapeHtml(record.quotationPdfLink)}" target="_blank" rel="noopener">📄 View / Download Quotation PDF</a></div>` : "";
    const editButton = canUpdate(tab) ? `<button type="button" data-edit="${escapeHtml(record.id)}">Edit</button>` : "";
    const deleteButton = canDelete(tab) ? `<button type="button" data-del="${escapeHtml(record.id)}">Delete</button>` : "";
    const quoteButton = tab === "followups" && canUpdate(tab) ? `<button type="button" data-quote="${escapeHtml(record.id)}">Quote</button>` : "";
    const lostButton = (tab === "followups" || tab === "quotations") && canUpdate(tab) ? `<button type="button" data-lost="${escapeHtml(record.id)}">Lost</button>` : "";
    const convertButton = tab === "quotations" && canUpdate(tab) ? `<button type="button" data-convert="${escapeHtml(record.id)}">Convert</button>` : "";
    const viewButton = tab === "followups" ? `<button type="button" data-view="${escapeHtml(record.id)}">View</button>` : "";
    const fullDetails = tab === "followups" ? `
      <div style="margin-top:8px;display:grid;gap:5px">
        ${record.phone ? `<div><b>Phone:</b> ${escapeHtml(record.phone)}</div>` : ""}
        ${record.service || record.interestedService ? `<div><b>Interested Service:</b> ${escapeHtml(record.service || record.interestedService)}</div>` : ""}
        ${record.enquiryDate ? `<div><b>Enquiry Date:</b> ${escapeHtml(record.enquiryDate)}</div>` : ""}
        ${record.siteAddress ? `<div><b>Site Address:</b> ${escapeHtml(record.siteAddress)}</div>` : ""}
        ${record.dueDate || record.nextFollowUpDate ? `<div><b>Next Follow-up Date:</b> ${escapeHtml(record.dueDate || record.nextFollowUpDate)}</div>` : ""}
        ${record.reminder ? `<div><b>Reminder:</b> ${escapeHtml(record.reminder)}</div>` : ""}
        ${record.status ? `<div><b>Status:</b> ${escapeHtml(record.status)}</div>` : ""}
        ${record.notes || record.remarks ? `<div><b>Remarks:</b> ${escapeHtml(record.notes || record.remarks)}</div>` : ""}
      </div>` : "";
    const details = tab === "followups"
      ? `<div data-details-for="${escapeHtml(record.id)}" hidden style="margin-top:7px">${fullDetails}${locationLink}${photo}</div>`
      : `${locationLink}${photo}${quotationPdfLink}`;
    return `<div class="record" style="margin-bottom:16px;padding-bottom:6px"><div class="record-info" style="display:flex;flex-direction:row;align-items:center;gap:0;flex-wrap:nowrap"><button type="button" class="record-title" data-toggle-actions="${escapeHtml(record.id)}" style="border:0;background:transparent;padding:0;text-align:left;font-weight:700;cursor:pointer;color:inherit">${title}</button><small style="display:inline-block;margin-left:40px;white-space:nowrap">${secondary}</small></div><div class="record-actions" data-actions-for="${escapeHtml(record.id)}" hidden style="margin-top:7px">${editButton} ${deleteButton} ${viewButton} ${quoteButton} ${lostButton} ${convertButton}</div>${details}</div>`;
  }).join("");

  if (tab === "payments") {
    records.insertAdjacentHTML("afterbegin", '<div id="customerBalances" class="balance-summary"><h3>Customer-wise Balance Payment</h3><p>Loading balances…</p></div>');
    getBalanceSummary().then(balances => {
      const panel = el("customerBalances");
      if (!panel) return;
      if (!balances.length) {
        panel.innerHTML = '<h3>Customer-wise Balance Payment</h3><p>No project or payment amounts recorded yet.</p>';
        return;
      }
      panel.innerHTML = '<h3>Customer-wise Balance Payment</h3>' + balances.map(item =>
        `<div class="record"><div class="record-info"><b>${escapeHtml(item.customerName)}</b><small>Project: ₹${item.projectAmount.toLocaleString("en-IN")} · Received: ₹${item.received.toLocaleString("en-IN")}</small></div><div class="record-actions"><b>Balance: ₹${item.balance.toLocaleString("en-IN")}</b></div></div>`
      ).join("");
    }).catch(e => {
      const panel = el("customerBalances");
      if (panel) panel.innerHTML = '<h3>Customer-wise Balance Payment</h3><p>' + escapeHtml(err(e)) + '</p>';
    });
  }

  records.querySelectorAll("[data-toggle-actions]").forEach(button => {
    button.onclick = () => {
      const actions = records.querySelector(`[data-actions-for="${button.dataset.toggleActions}"]`);
      if (actions) actions.hidden = !actions.hidden;
    };
  });

  records.querySelectorAll("[data-view]").forEach(button => {
    button.onclick = () => {
      const details = records.querySelector(`[data-details-for="${button.dataset.view}"]`);
      if (!details) return;
      details.hidden = !details.hidden;
      button.textContent = details.hidden ? "View" : "Hide";
    };
  });

  records.querySelectorAll("[data-edit]").forEach(button => {
    button.onclick = () => {
      const record = rows.find(item => item.id === button.dataset.edit);
      if (record) form(record);
    };
  });
  records.querySelectorAll("[data-quote]").forEach(button => {
    button.onclick = async () => {
      if (tab !== "followups" || !canUpdate("followups")) return;
      const record = rows.find(item => item.id === button.dataset.quote);
      if (!record) return;
      if (!confirm(`Move ${record.customerName || "this customer"} to Total Quotations?`)) return;
      try {
        const now = new Date();
        const quoteNo = "Q-" + now.getTime();
        await db.collection("quotations").add({
          companyId: company, quotationNo: quoteNo, customerName: record.customerName || "",
          phone: record.phone || "", date: todayKey(), amount: 0, status: "Draft",
          service: record.service || record.interestedService || "", siteAddress: record.siteAddress || "",
          location: record.location || "", sitePhotoData: record.sitePhotoData || "",
          notes: ["Transferred from Follow-ups.", record.notes || record.remarks || ""].filter(Boolean).join(" "),
          sourceFollowupId: record.id, createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        await db.collection("followups").doc(record.id).delete();
        await load();
        alert("Customer details moved to Total Quotations as a Draft. Add quotation amount and details there.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-convert]").forEach(button => {
    button.onclick = async () => {
      if (tab !== "quotations" || !canUpdate("quotations")) return;
      const record = rows.find(item => item.id === button.dataset.convert);
      if (!record) return;
      if (!confirm(`Convert ${record.customerName || "this quotation customer"} to Customers?`)) return;
      try {
        await db.collection("customers").add({
          companyId: company, name: record.customerName || record.name || "", customerName: record.customerName || record.name || "",
          phone: record.phone || "", email: record.email || "", address: record.siteAddress || record.address || "",
          service: record.service || record.interestedService || "", notes: record.notes || record.quotationDetails || "",
          location: record.location || "", sitePhotoData: record.sitePhotoData || "", quotationNo: record.quotationNo || "",
          quotationAmount: Number(record.amount || 0), quotationDate: record.date || "", quotationStatus: record.status || "",
          createdAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          sourceQuotationId: record.id
        });
        await db.collection("quotations").doc(record.id).delete();
        await load();
        alert("Customer converted successfully. All available details were transferred to Customers.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-lost]").forEach(button => {
    button.onclick = async () => {
      if ((tab !== "followups" && tab !== "quotations") || !canUpdate(tab)) return;
      const sourceTab = tab;
      const record = rows.find(item => item.id === button.dataset.lost);
      if (!record) return;
      const remark = prompt("Enter reason / remark for Lost customer:");
      if (remark === null) return;
      if (!remark.trim()) { alert("Lost remark is required."); return; }
      try {
        await db.collection("lost").add({
          ...record, companyId: company, customerName: record.customerName || record.name || "", phone: record.phone || "",
          service: record.service || record.interestedService || "", lostRemark: remark.trim(), lostAt: firebase.firestore.FieldValue.serverTimestamp(),
          createdAt: record.createdAt || firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
          sourceRecordId: record.id, sourceCollection: sourceTab
        });
        await db.collection(sourceTab).doc(record.id).delete();
        await load();
        alert("Customer moved to Lost with the remark.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-del]").forEach(button => {
    button.onclick = async () => {
      if (!canDelete(tab) || !confirm("Delete this record?")) return;
      try { await coll().doc(button.dataset.del).delete(); await load(); }
      catch (x) { alert(err(x)); }
    };
  });
}

function localDateKey(value) {
  if (!value) return "";
  if (typeof value.toDate === "function") {
    const d = value.toDate();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  }
  if (value instanceof Date) return [value.getFullYear(), String(value.getMonth() + 1).padStart(2, "0"), String(value.getDate()).padStart(2, "0")].join("-");
  return String(value).slice(0, 10);
}
function todayKey() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}
function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

async function getBalanceSummary() {
  const [projectSnap, paymentSnap] = await Promise.all([
    db.collection("projects").where("companyId", "==", company).get(),
    db.collection("payments").where("companyId", "==", company).get()
  ]);
  const totals = {};
  projectSnap.docs.forEach(doc => {
    const d = doc.data();
    const name = String(d.customerName || "Unknown customer").trim();
    if (!totals[name]) totals[name] = { customerName: name, projectAmount: 0, received: 0, balance: 0 };
    totals[name].projectAmount += Number(d.value || 0);
  });
  paymentSnap.docs.forEach(doc => {
    const d = doc.data();
    const name = String(d.customerName || "Unknown customer").trim();
    if (!totals[name]) totals[name] = { customerName: name, projectAmount: 0, received: 0, balance: 0 };
    totals[name].received += Number(d.amount || 0);
  });
  return Object.values(totals).map(item => ({
    ...item,
    balance: Math.max(0, item.projectAmount - item.received)
  })).filter(item => item.projectAmount > 0 || item.received > 0)
    .sort((a, b) => b.balance - a.balance);
}

async function load() {
  if (!user || !profile || !canRead(tab)) return;
  const thisLoad = ++loadVersion;
  const loadingTab = tab;
  const onlyRecent = recentFollowupsOnly;
  header();
  showMessage("Loading…");
  try {
    const snapshot = await db.collection(loadingTab).where("companyId", "==", company).limit(100).get();
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    rows = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    if (loadingTab === "followups" && onlyRecent) {
      rows = rows.filter(record => {
        const status = String(record.status || "").trim().toLowerCase();
        const due = localDateKey(record.dueDate || record.nextFollowUpDate);
        return (due === yesterdayKey() || due === todayKey()) && status !== "completed";
      });
      // Today's follow-ups first, followed by yesterday's unfinished work.
      rows.sort((a, b) => {
        const dateA = localDateKey(a.dueDate || a.nextFollowUpDate);
        const dateB = localDateKey(b.dueDate || b.nextFollowUpDate);
        return dateB.localeCompare(dateA);
      });
      if (el("title")) el("title").textContent = "Yesterday & Today's Follow-ups";
      if (el("hint")) el("hint").textContent = "Today's work first, then unfinished work from yesterday";
    }
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    render();

    for (const [collection, countId] of [["leads", "newLeads"], ["customers", "customers"], ["followups", "followups"], ["projects", "projects"], ["quotations", "quotations"], ["payments", "payments"], ["lost", "lost"]]) {
      if (!canRead(collection) || !el(countId)) continue;
      if (collection === "leads") { el(countId).textContent = "0"; continue; }
      try {
        const countSnapshot = await db.collection(collection).where("companyId", "==", company).get();
        if (collection === "followups") {
          if (el("followupCustomers")) el("followupCustomers").textContent = countSnapshot.size;
          const todayCount = countSnapshot.docs.filter(doc => {
            const data = doc.data();
            const status = String(data.status || "").trim().toLowerCase();
            const due = localDateKey(data.dueDate || data.nextFollowUpDate);
            return (due === yesterdayKey() || due === todayKey()) && status !== "completed";
          }).length;
          el(countId).textContent = todayCount;
        } else {
          el(countId).textContent = countSnapshot.size;
        }
      } catch (e) {
        el(countId).textContent = "–";
      }
    }
    if (el("outstanding")) {
      try {
        const balances = await getBalanceSummary();
        const totalBalance = balances.reduce((sum, item) => sum + item.balance, 0);
        el("outstanding").textContent = "₹" + totalBalance.toLocaleString("en-IN");
      } catch (e) {
        el("outstanding").textContent = "–";
      }
    }
  } catch (x) {
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    rows = [];
    showMessage(err(x));
  }
}

auth.onAuthStateChanged(async currentUser => {
  user = currentUser;
  profile = null;
  if (el("login")) el("login").hidden = !!currentUser;
  if (el("dashboard")) el("dashboard").hidden = !currentUser;
  if (el("userbar")) el("userbar").hidden = !currentUser;
  if (!currentUser) { rows = []; if (el("loginmsg")) el("loginmsg").textContent = ""; return; }
  if (el("loginmsg")) el("loginmsg").textContent = "";
  try {
    const snap = await db.collection("users").doc(currentUser.uid).get();
    if (!snap.exists) throw new Error("No user profile found. Ask the Admin to create your Firestore users document.");
    profile = snap.data();
    if (profile.companyId !== company || profile.active !== true || !["admin", "manager", "staff"].includes(role())) {
      throw new Error("Your account is inactive or has no valid Prakruthi role. Contact Admin.");
    }
    updateDashboard();
    await load();
  } catch (e) {
    showMessage(err(e));
    await auth.signOut();
    if (el("loginmsg")) el("loginmsg").textContent = err(e);
  }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

// Dashboard card navigation
const dashboardPanel = document.querySelector("#dashboard .panel");
const dashboardTabs = document.getElementById("tabs");
if (dashboardPanel) dashboardPanel.hidden = true;
if (dashboardTabs) dashboardTabs.hidden = true;

const backBtn = document.createElement("button");
backBtn.id = "backToDashboard";
backBtn.type = "button";
backBtn.textContent = "← Back to Dashboard";
backBtn.style.cssText = "display:none;margin:12px 0;padding:12px 18px;background:#102747;color:white;border:0;border-radius:8px;font-size:15px;";
if (dashboardPanel && dashboardPanel.parentNode) dashboardPanel.parentNode.insertBefore(backBtn, dashboardPanel);

function openModule(collection, recentOnly = false) {
  if (!defs[collection] || !canRead(collection)) return;
  tab = collection;
  recentFollowupsOnly = collection === "followups" && recentOnly;
  if (dashboardPanel) dashboardPanel.hidden = false;
  if (dashboardTabs) dashboardTabs.hidden = false;
  backBtn.style.display = "inline-block";
  document.querySelectorAll("nav button[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === collection));
  if (el("recordform")) el("recordform").hidden = true;
  load();
  if (dashboardPanel) dashboardPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}
document.querySelectorAll(".stat-card[data-open-tab]").forEach(card => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => openModule(card.dataset.openTab, card.dataset.recentOnly === "true"));
});
backBtn.onclick = () => {
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  backBtn.style.display = "none";
  if (el("recordform")) el("recordform").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
};
