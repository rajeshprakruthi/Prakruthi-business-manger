const firebaseConfig = {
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
  leads: { title: "New Leads", hint: "Add a new enquiry; it will move automatically to Follow-up Customers", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["enquiryDate", "Enquiry date", "date", 1], ["service", "Interested service", "multiselect", 1, ["Home Theater", "Automation", "CCTV", "Electrical", "All"]], ["siteAddress", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date", 1], ["sitePhotoData", "Site photo (one photo)", "photo"]] },
  siteVisits: { title: "Site Visit", hint: "Plan and record customer site visits", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone number", "tel"], ["visitDate", "Visit date", "date", 1], ["visitTime", "Visit time", "time"], ["siteAddress", "Site address", "textarea", 1], ["location", "Site location (GPS / Google Maps link)", "location"], ["purpose", "Visit purpose", "select", 1, ["New Enquiry", "Measurement", "Demo", "Quotation Discussion", "Installation Inspection", "Service Inspection", "Other"]], ["status", "Visit status", "select", 1, ["Planned", "Completed", "Rescheduled", "Cancelled"]], ["remarks", "Remarks", "textarea"], ["sitePhotoData", "Site photo (one photo)", "photo"]] },
  customers: { title: "Customers", hint: "Customer contact records", fields: [["name", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["email", "Email", "email"], ["service", "Interested service", "multiselect", 1, ["Home Theater", "Automation", "CCTV", "Electrical", "All"]], ["enquiryDate", "Enquiry date", "date"], ["address", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date"], ["sitePhotoData", "Site photo (one photo)", "photo"], ["quotationType", "Quotation category", "text"], ["quotationNo", "Quotation number", "text"], ["quotationAmount", "Quotation amount (INR)", "number"], ["quotationDate", "Quotation date", "date"], ["quotationStatus", "Quotation status", "text"], ["followupStatus", "Follow-up status", "text"], ["followupRemarks", "Follow-up remarks", "textarea"], ["notes", "Notes", "textarea"]] },
  followups: { title: "Follow-ups", hint: "Next actions and reminders", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["enquiryDate", "Enquiry date", "date"], ["service", "Interested service", "multiselect", 0, ["Home Theater", "Automation", "CCTV", "Electrical", "All"]], ["siteAddress", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date", 1], ["sitePhotoData", "Site photo (one photo)", "photo"], ["reminder", "Reminder", "datetime-local"], ["status", "Status", "select", 1, ["Pending", "In Progress", "Completed"]], ["notes", "Remarks", "textarea"]] },
  projects: { title: "Active Projects", hint: "Track active project work", fields: [["name", "Project name", "text", 1], ["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["enquiryDate", "Enquiry date", "date"], ["service", "Interested service", "multiselect", 0, ["Home Theater", "Automation", "CCTV", "Electrical", "All"]], ["siteAddress", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date"], ["sitePhotoData", "Site photo (one photo)", "photo"], ["startDate", "Start date", "date"], ["status", "Status", "select", 1, ["Enquiry", "Planning", "In progress", "Completed", "On hold"]], ["value", "Project value (INR)", "number"]] },
  quotations: { title: "Quotations", hint: "Quotation register", fields: [["quotationNo", "Quotation number", "text", 1], ["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["enquiryDate", "Enquiry date", "date"], ["service", "Interested service", "multiselect", 0, ["Home Theater", "Automation", "CCTV", "Electrical", "All"]], ["siteAddress", "Site address", "textarea"], ["location", "Customer location (GPS / Google Maps link)", "location"], ["dueDate", "Next follow-up date", "date"], ["sitePhotoData", "Site photo (one photo)", "photo"], ["date", "Date", "date", 1], ["amount", "Amount (INR)", "number", 1], ["status", "Status", "select", 1, ["Draft", "Sent", "Approved", "Rejected"]], ["quotationPdfLink", "Google Drive PDF link", "url"], ["notes", "Quotation details / Notes", "textarea"]] },
  service: { title: "Service", hint: "Customer service requests and follow-ups", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone number", "tel", 1], ["serviceAddress", "Address", "textarea", 1], ["segment", "Segment", "select", 1, ["CCTV", "Automation", "Electrical", "Home Theater"]], ["remarks", "Remark", "textarea"], ["dueDate", "Next follow-up date", "date"], ["location", "Location (Google Maps link)", "location"]] },
  installations: { title: "New Installation", hint: "New installation work and follow-ups", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone number", "tel", 1], ["address", "Address", "textarea", 1], ["segment", "Segment", "select", 1, ["CCTV", "Automation", "Electrical", "Home Theater"]], ["remarks", "Remark", "textarea"], ["dueDate", "Next follow-up date", "date"], ["location", "Location (Google Maps link)", "location"], ["status", "Status", "select", 0, ["Pending", "In Progress", "Completed"]]] },
  orders: { title: "Order", hint: "Customer orders", fields: [["customerName", "Customer name", "text", 1], ["segment", "Segment", "select", 1, ["CCTV", "Automation", "Electrical", "Home Theater"]], ["amount", "Amount (₹)", "number"], ["dueDate", "Next follow-up date", "date"], ["remarks", "Remarks", "textarea"], ["location", "Location (Google Maps link)", "location"], ["status", "Status", "select", 0, ["Pending", "In Progress", "Completed"]]] },
  priceList: { title: "Price List", hint: "Company price list and location links", fields: [["company", "Company", "text", 1], ["locationLink", "Location Link", "url"], ["pdfLink", "Google Drive PDF link", "url"]] },
  lost: { title: "Lost", hint: "Customers marked as lost with remarks", fields: [["customerName", "Customer name", "text", 1], ["phone", "Phone", "tel"], ["service", "Interested service", "text"], ["lostRemark", "Lost remark", "textarea", 1], ["enquiryDate", "Added date", "date"], ["location", "Customer location", "location"], ["sitePhotoData", "Site photo", "photo"]] },
  payments: { title: "Payments", hint: "Record received payments", fields: [["customerName", "Customer name", "text", 1], ["projectName", "Project name", "text"], ["amount", "Amount received (INR)", "number", 1], ["date", "Payment date", "date", 1], ["method", "Method", "select", 0, ["UPI", "Bank transfer", "Cash", "Cheque", "Other"]], ["reference", "Transaction reference", "text"]] }
};
// Read-only dashboard views reuse the original Firestore records and schemas.
defs.completedProjects = { ...defs.projects, title: "Completed Projects", hint: "Completed projects with full customer and project details" };
defs.completedService = { ...defs.service, title: "Completed Service", hint: "Completed service records" };

let tab = "customers", user = null, profile = null, rows = [], recentFollowupsOnly = false, loadVersion = 0, adminDashboardView = "home";
const el = id => document.getElementById(id);
const storageCollection = key => ({ leads: "customers", lost: "customers", service: "customers", installations: "customers", orders: "customers", completedService: "customers", completedProjects: "projects", priceList: "quotations" }[key] || key);
const moduleType = key => ({ leads: "lead", customers: "customer", quotations: "quotation", service: "service", installations: "installation", orders: "order", priceList: "priceList", lost: "lost", completedService: "service", completedProjects: "projects" }[key] || key);
const coll = () => db.collection(storageCollection(tab));

// Reuse short-lived dashboard snapshots so navigating between modules does not
// repeatedly scan the same company collections. This is an in-memory cache only;
// it never writes to or changes Firestore records.
const dashboardSnapshotCache = new Map();
async function getDashboardSnapshot(collectionName) {
  const now = Date.now();
  const cached = dashboardSnapshotCache.get(collectionName);
  if (cached && now - cached.time < 5000) return cached.snapshot;
  const snapshot = await db.collection(collectionName).where("companyId", "==", company).get();
  dashboardSnapshotCache.set(collectionName, { time: now, snapshot });
  return snapshot;
}
function clearDashboardSnapshotCache() { dashboardSnapshotCache.clear(); }

// Admin-only destructive reset for this company's business records.
// User accounts and Firebase Authentication are intentionally preserved.
async function clearAllBusinessRecords() {
  if (!isAdmin()) { alert("Only the Admin can clear business records."); return; }
  const collections = ["customers", "followups", "projects", "quotations", "payments", "siteVisits"];
  const first = confirm("ಎಚ್ಚರಿಕೆ: Customers, Leads, Follow-ups, Lost, Service, Installations, Orders, Price List, Quotations, Projects, Site Visits ಮತ್ತು Payments ಎಲ್ಲ ದಾಖಲೆಗಳನ್ನೂ ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಬೇಕೇ?\n\nLogin ಮತ್ತು User Accounts ಉಳಿಯುತ್ತವೆ.");
  if (!first) return;
  const second = prompt('ಖಚಿತಪಡಿಸಲು CLEAR ಎಂದು ಟೈಪ್ ಮಾಡಿ:');
  if (second !== "CLEAR") { alert("Cancelled. ಯಾವುದೇ ದಾಖಲೆ ಅಳಿಸಲಾಗಿಲ್ಲ."); return; }
  const button = document.getElementById("clearBusinessData");
  if (button) { button.disabled = true; button.textContent = "Clearing…"; }
  try {
    let deleted = 0;
    for (const name of collections) {
      while (true) {
        const snap = await db.collection(name).where("companyId", "==", company).limit(400).get();
        if (snap.empty) break;
        const batch = db.batch();
        snap.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
        deleted += snap.size;
        if (snap.size < 400) break;
      }
    }
    clearDashboardSnapshotCache();
    dashboardSnapshotCache.clear();
    if (button) button.textContent = "Clear All Business Records";
    alert(`Completed. ${deleted} business records deleted. Login and user accounts were kept.`);
    if (typeof updateDashboard === "function") await updateDashboard();
    if (typeof updateMonthlySales === "function") await updateMonthlySales();
    if (typeof updateMonthlyCollection === "function") await updateMonthlyCollection();
    await load();
  } catch (error) {
    if (button) button.textContent = "Clear All Business Records";
    alert("Could not finish clearing records: " + err(error) + "\n\nCheck Firestore rules and try again.");
  } finally {
    if (button) button.disabled = false;
  }
}

function err(e) {
  if (e && e.code === "auth/invalid-credential") return "Email or password is incorrect.";
  if (e && e.code === "auth/too-many-requests") return "Too many attempts. Try later.";
  if (e && (e.code === "permission-denied" || e.code === "firestore/permission-denied")) return "Access denied by Firestore security rules.";
  return (e && e.message) || "An unexpected error occurred.";
}
function role() {
  if (user && user.uid === OWNER_UID) return "admin";
  return String((profile && profile.role) || "").trim().toLowerCase();
}
function isAdmin() { return role() === "admin"; }
function isManager() { return isAdmin() || role() === "manager"; }
function isServiceStaff() { return role() === "staff" && String((profile && profile.department) || "").trim().toLowerCase() === "service"; }
function isMarketingStaff() { return role() === "staff" && String((profile && profile.department) || "").trim().toLowerCase() === "marketing"; }
function canRead(c) {
  if (isMarketingStaff()) return ["leads", "customers", "followups", "quotations"].includes(c);
  if (isServiceStaff()) return ["projects", "service", "completedService", "installations", "followups"].includes(c);
  if (c === "siteVisits") return isManager() || role() === "staff";
  return isManager() || (role() === "staff" && ["customers", "followups", "projects", "leads", "lost", "quotations", "service", "installations", "orders", "priceList", "completedService", "completedProjects"].includes(c));
}
function canCreate(c) {
  if (isServiceStaff()) return ["service", "installations"].includes(c);
  if (c === "siteVisits") return isManager() || role() === "staff";
  if (c === "completedProjects") c = "projects";
  if (c === "completedService") c = "service";
  if (isAdmin()) return true;
  if (role() === "manager") return ["customers", "followups", "projects", "quotations", "leads", "lost", "service", "installations", "orders", "priceList", "completedService", "completedProjects"].includes(c);
  return role() === "staff" && ["followups", "leads", "lost", "service", "installations", "orders", "priceList", "completedService", "completedProjects"].includes(c);
}
function canUpdate(c) { return canCreate(c); }
function canDelete(c) { if (c === "completedProjects") c = "projects"; if (c === "completedService") c = "service"; return isAdmin() || (role() === "manager" && c !== "payments"); }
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
      document.body.classList.toggle("service-module-active", collection === "service");
      recentFollowupsOnly = false;
      document.querySelectorAll("nav button[data-tab]").forEach(item => item.classList.toggle("active", item === button));
      if (el("recordform")) el("recordform").hidden = true;
      load();
    };
  });
}
function updateDashboard() {
  document.body.classList.toggle("staff-dashboard", role() === "staff");
  if (el("useremail")) el("useremail").textContent = `${user.email || ""} · ${role()}`;
  configureNavigation();
  if (staffTabButton) staffTabButton.hidden = !isAdmin();
  const staffDashboardCard = el("staffManagementCard");
  if (staffDashboardCard) staffDashboardCard.hidden = !isAdmin();
  const myProfileCard = el("myProfileCard");
  if (myProfileCard) myProfileCard.hidden = !(role() === "staff" || role() === "manager");
  if (staffAccountsCard) staffAccountsCard.hidden = !(isAdmin() || role() === "staff" || role() === "manager");
  const adminCategories = el("adminDashboardCategories");
  const adminBackWrap = el("adminDashboardBackWrap");
  if (adminCategories) adminCategories.hidden = !isAdmin() || adminDashboardView !== "home";
  if (adminBackWrap) adminBackWrap.hidden = !isAdmin() || adminDashboardView === "home";
  document.querySelectorAll(".stat-card[data-open-tab]").forEach(card => {
    const key = card.dataset.openTab;
    const serviceGroup = ["service", "completedService", "installations"].includes(key);
    const generalGroup = ["leads", "customers", "siteVisits", "projects", "completedProjects", "quotations", "payments", "orders", "lost"].includes(key);
    const isTodayFollowups = key === "followups" && card.dataset.recentOnly === "true";
    const isFollowupCustomers = key === "followups" && card.dataset.recentOnly !== "true";
    const servicePaymentCard = card.id === "serviceBalanceCard" || card.id === "serviceTotalCollectionCard";
    const adminAllowed = adminDashboardView === "service"
      ? serviceGroup || isTodayFollowups || servicePaymentCard
      : adminDashboardView === "general"
        ? generalGroup || isTodayFollowups || isFollowupCustomers
        : false;
    const staffCardAllowed = isTodayFollowups || key === "service" || key === "installations";
    const marketingCardAllowed = key === "followups" || key === "leads" || key === "customers" || key === "quotations";
    const hideForStaff = role() === "staff" && !(isMarketingStaff() ? marketingCardAllowed : staffCardAllowed);
    const hideForAdminHome = isAdmin() && adminDashboardView === "home";
    const hideForAdminGroup = isAdmin() && adminDashboardView !== "home" && !adminAllowed;
    const hidden = hideForStaff || hideForAdminHome || hideForAdminGroup;
    card.hidden = hidden;
    card.style.display = hidden ? "none" : "";
  });
  document.querySelectorAll(".stat-card:not([data-open-tab]):not(.admin-category-card)").forEach(card => {
    const adminGeneralIds = ["outstanding", "orders", "payments", "lost", "staffManagementCard"];
    const hideForStaff = role() === "staff" && card.id !== "staffAccountsCard";
    const hideForAdmin = isAdmin() && (adminDashboardView !== "general" || !adminGeneralIds.includes(card.id));
    const hidden = hideForStaff || hideForAdmin;
    card.hidden = hidden;
    card.style.display = hidden ? "none" : "";
  });
  if (role() === "staff") {
    document.querySelectorAll("#dashboard .stat-card").forEach(card => {
      const key = card.dataset.openTab || "";
      const allowed = isMarketingStaff()
        ? (key === "followups" || key === "leads" || key === "customers" || key === "quotations")
        : ((key === "followups" && card.dataset.recentOnly === "true") ||
          key === "service" || key === "installations" || card.id === "staffAccountsCard");
      card.hidden = !allowed;
      card.style.display = allowed ? "" : "none";
    });
  }
  if (staffAccountsCard && role() === "staff" && !isMarketingStaff()) {
    staffAccountsCard.hidden = false;
    staffAccountsCard.style.display = "";
  }
  const allowed = Object.keys(defs).filter(canRead);
  if (!allowed.includes(tab)) tab = allowed[0] || "customers";
  document.querySelectorAll("nav button[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
  if (el("add")) el("add").hidden = !canCreate(tab) || ["completedProjects", "completedService", "lost"].includes(tab);
}

// Staff sign-in uses a deterministic internal Firebase email derived from the staff name.
function staffLoginEmail(name) {
  const slug = String(name || "").trim().toLowerCase()
    .normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, ".").replace(/^\\.+|\\.+$/g, "");
  if (!slug) throw new Error("Enter a valid name.");
  return `${slug}@staff.prakruthi.local`;
}

if (el("adminForgotPassword")) {
  el("adminForgotPassword").onclick = async () => {
    const email = String(el("email")?.value || "").trim().toLowerCase();
    const msg = el("loginmsg");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (msg) msg.textContent = "Admin email address enter madi. Staff name inda password reset aguvudilla.";
      el("email")?.focus();
      return;
    }
    if (msg) msg.textContent = "Password reset email kaluhisuttide…";
    try {
      await auth.sendPasswordResetEmail(email);
      if (msg) msg.textContent = "Password reset link nimma admin email ge kaluhisalagide. Inbox / Spam check madi.";
    } catch (x) {
      if (msg) {
        const code = x && x.code;
        msg.textContent = code === "auth/invalid-email" ? "Email address sari illa." :
          code === "auth/too-many-requests" ? "Tumba requests agive. Swalpa samaya bittu matte try madi." :
          "Password reset email kaluhisalu agalilla: " + err(x);
      }
    }
  };
}

if (el("loginform")) {
  el("loginform").onsubmit = async e => {
    e.preventDefault();
    if (el("loginmsg")) el("loginmsg").textContent = "Signing in…";
    try {
      const enteredName = el("email").value.trim();
      const loginEmail = enteredName.includes("@") ? enteredName.toLowerCase() : staffLoginEmail(enteredName);
      await auth.signInWithEmailAndPassword(loginEmail, el("password").value);
    } catch (x) { if (el("loginmsg")) el("loginmsg").textContent = err(x); }
  };
}
if (el("logout")) el("logout").onclick = () => auth.signOut();

function header() {
  if (el("title")) el("title").textContent = defs[tab].title;
  if (el("hint")) el("hint").textContent = defs[tab].hint;
  if (el("add")) el("add").hidden = !canCreate(tab) || ["completedProjects", "completedService", "lost"].includes(tab);
}
if (el("add")) el("add").onclick = () => { if (canCreate(tab)) form(); };
if (el("cancel")) el("cancel").onclick = () => { if (el("recordform")) el("recordform").hidden = true; };

function quotationEditFields(record) {
  const categories = ["CCTV", "Electrical", "Switches / Lighting", "Home Theater", "Automation"];
  const items = Array.isArray(record.quotationItems) ? record.quotationItems : [];
  const selected = items.length ? items.map(x => x.category) : String(record.quotationType || "").split(",").map(x => x.trim()).filter(Boolean);
  const amounts = {};
  items.forEach(x => { amounts[x.category] = Number(x.amount || 0); });
  if (!items.length && selected.length === 1) amounts[selected[0]] = Number(record.amount || 0);
  const all = categories.every(x => selected.includes(x));
  return `<fieldset style="margin:12px 0;padding:12px;border:1px solid #dbe2ea;border-radius:8px">
    <legend><b>Quotation Categories</b></legend>
    <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-edit-all-categories ${all ? "checked" : ""}> All (Select all categories)</label>
    ${categories.map(category => {
      const checked = selected.includes(category);
      return `<div style="padding:8px 0;border-top:1px solid #edf0f4">
        <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="editQuotationCategory" value="${escapeHtml(category)}" ${checked ? "checked" : ""}> ${escapeHtml(category)}</label>
        <label style="display:block;margin:6px 0 0 26px">Amount (₹)<input type="number" min="0" step="0.01" data-edit-category-amount="${escapeHtml(category)}" value="${amounts[category] == null ? "" : amounts[category]}" ${checked ? "required" : "disabled"} style="display:block;width:100%;margin-top:4px;padding:8px;box-sizing:border-box"></label>
      </div>`;
    }).join("")}
    <div style="font-weight:700;margin-top:8px">Grand Total: ₹<span data-edit-quotation-total>${Number(record.amount || 0).toLocaleString("en-IN")}</span></div>
  </fieldset>`;
}

function form(record) {
  if (!canCreate(tab) && !(record && canUpdate(tab))) return;
  const r = record || {};
  el("fields").innerHTML = defs[tab].fields.map(([key, label, type, required, options]) => {
    const fallbackValue = key === "name" ? (r.name || r.customerName) : (key === "address" ? (r.address || r.siteAddress) : r[key]);
    const value = fallbackValue == null ? "" : fallbackValue;
    let control;
    if (type === "location") control = `<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="f_${key}" type="text" value="${escapeHtml(value)}" placeholder="GPS coordinates or Google Maps link" style="flex:1;min-width:180px"><button type="button" id="getLocation" class="secondary" style="min-height:42px;touch-action:manipulation">Use current location</button></div><small id="locationMsg" role="status" aria-live="polite">On your phone, allow Location permission for this site and keep GPS turned on.</small>`;
    else if (type === "photo") control = `<div style="display:flex;gap:8px;flex-wrap:wrap"><input id="f_${key}" type="file" accept="image/*"><button type="button" id="camera_${key}" class="secondary">Open Camera</button><input id="cameraInput_${key}" type="file" accept="image/*" capture="environment" hidden></div><small>Choose File or Open Camera. Only one photo will be saved.</small>${value ? `<div><img src="${value}" alt="Site photo" style="max-width:150px;max-height:110px;margin-top:8px;border-radius:8px"></div>` : ""}`;
    else if (type === "textarea") control = `<textarea id="f_${key}" ${required ? "required" : ""}>${escapeHtml(value)}</textarea>`;
    else if (type === "select") control = `<select id="f_${key}" ${required ? "required" : ""}><option value="">Choose…</option>${options.map(option => `<option value="${escapeHtml(option)}" ${value === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
    else if (type === "multiselect") {
      const selectedValues = Array.isArray(value) ? value : String(value || "").split(",").map(item => item.trim()).filter(Boolean);
      control = `<div id="f_${key}" class="multi-checks" role="group" aria-label="${escapeHtml(label)}">${options.map(option => `<div class="multi-check"><label><input type="checkbox" class="service-option" name="${escapeHtml(key)}[]" value="${escapeHtml(option)}" ${selectedValues.includes(option) ? "checked" : ""}> <span>${escapeHtml(option)}</span></label></div>`).join("")}</div><small>Select one or more services.</small>`;
    }
    else control = `<input id="f_${key}" type="${type}" value="${escapeHtml(value)}" ${required ? "required" : ""}>`;
    return `<label>${escapeHtml(label)}${control}</label>`;
  }).join("");
  if (tab === "quotations") el("fields").insertAdjacentHTML("beforeend", quotationEditFields(r));
  el("recordform").dataset.id = r.id || "";
  el("recordform").hidden = false;
  if (tab === "quotations") {
    const categoryBoxes = [...el("fields").querySelectorAll('input[name="editQuotationCategory"]')];
    const allBox = el("fields").querySelector("[data-edit-all-categories]");
    const updateTotal = () => {
      const total = categoryBoxes.filter(box => box.checked).reduce((sum, box) => {
        const amountInput = el("fields").querySelector(`[data-edit-category-amount="${box.value}"]`);
        return sum + Number(amountInput && amountInput.value || 0);
      }, 0);
      const totalNode = el("fields").querySelector("[data-edit-quotation-total]");
      if (totalNode) totalNode.textContent = total.toLocaleString("en-IN");
      // Keep the main Amount (INR) field synchronized with the category Grand Total.
      const mainAmount = el("f_amount");
      if (mainAmount) {
        mainAmount.value = total.toFixed(2).replace(/\\.00$/, "");
        mainAmount.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (allBox) allBox.checked = categoryBoxes.length > 0 && categoryBoxes.every(box => box.checked);
    };
    const syncCategory = box => {
      const amountInput = el("fields").querySelector(`[data-edit-category-amount="${box.value}"]`);
      if (amountInput) { amountInput.disabled = !box.checked; amountInput.required = box.checked; }
      updateTotal();
    };
    categoryBoxes.forEach(box => {
      box.addEventListener("change", () => syncCategory(box));
      const amountInput = el("fields").querySelector(`[data-edit-category-amount="${box.value}"]`);
      if (amountInput) amountInput.addEventListener("input", updateTotal);
    });
    if (allBox) allBox.addEventListener("change", () => {
      categoryBoxes.forEach(box => { box.checked = allBox.checked; syncCategory(box); });
    });
    // Populate the top Amount field immediately when opening a new/edit quotation.
    updateTotal();
  }
  for (const [key, , type] of defs[tab].fields) {
    if (type !== "photo") continue;
    const cameraButton = el("camera_" + key);
    const cameraInput = el("cameraInput_" + key);
    if (cameraButton && cameraInput) cameraButton.onclick = () => cameraInput.click();
  }
  const locationButton = el("getLocation");
  if (locationButton) locationButton.onclick = () => {
    const target = el("f_location");
    const message = el("locationMsg");
    if (!target) return;
    const setMessage = text => { if (message) message.textContent = text; };
    if (!window.isSecureContext) {
      setMessage("Location requires a secure HTTPS page. Open the app using its https:// GitHub Pages address.");
      alert("Location requires HTTPS. Please open the app using its https:// GitHub Pages address.");
      return;
    }
    if (!navigator.geolocation) {
      setMessage("This browser does not provide GPS location. Try Chrome and allow Location permission.");
      alert("Location is not supported by this browser. Please try Chrome.");
      return;
    }
    locationButton.disabled = true;
    locationButton.textContent = "Getting location…";
    setMessage("Waiting for your phone's GPS. Keep Location turned on and allow this site to access it.");
    const finish = () => {
      locationButton.disabled = false;
      locationButton.textContent = "Use current location";
    };
    const success = position => {
      const lat = Number(position.coords.latitude);
      const lng = Number(position.coords.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        finish();
        setMessage("The phone returned an invalid location. Please try again.");
        return;
      }
      target.value = `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
      target.dispatchEvent(new Event("input", { bubbles: true }));
      target.dispatchEvent(new Event("change", { bubbles: true }));
      finish();
      setMessage(`Location added: ${lat.toFixed(6)}, ${lng.toFixed(6)}. Save the form to keep it.`);
    };
    const fail = error => {
      finish();
      let detail = "Could not get your location.";
      if (error && error.code === 1) detail = "Location permission is blocked. In Android Settings > Apps > Chrome > Permissions, allow Location; also allow Location for this website in Chrome site settings.";
      else if (error && error.code === 2) detail = "Phone location is unavailable. Turn on Android Location/GPS, move near a window or outdoors, then try again.";
      else if (error && error.code === 3) detail = "GPS timed out. Turn on Location and try again outdoors, or wait a little longer.";
      setMessage(detail);
      alert(detail);
    };
    // First request a quick network-assisted fix; if unavailable, retry with high accuracy.
    navigator.geolocation.getCurrentPosition(success, error => {
      if (error && (error.code === 2 || error.code === 3)) {
        setMessage("Trying high-accuracy GPS…");
        navigator.geolocation.getCurrentPosition(success, fail, { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 });
      } else {
        fail(error);
      }
    }, { enableHighAccuracy: false, timeout: 20000, maximumAge: 0 });
  };
  if (el("formmsg")) el("formmsg").textContent = "";
}

async function syncSourceFollowup(recordId, sourceTab, data) {
  const date = String(data.dueDate || data.nextFollowUpDate || "").slice(0, 10);
  if (!date) return;
  const customerName = data.customerName || data.name || "";
  const linked = await db.collection("followups").where("companyId", "==", company).where("sourceRecordId", "==", recordId).limit(1).get();
  const followup = { companyId: company, moduleType: "followups", customerName, phone: data.phone || "", address: data.address || data.siteAddress || data.serviceAddress || data.customerAddress || "", siteAddress: data.siteAddress || data.address || data.serviceAddress || data.customerAddress || "", dueDate: date, nextFollowUpDate: date, status: "Pending", notes: data.followupRemarks || data.remarks || data.notes || "Follow-up", sourceRecordId: recordId, sourceCollection: storageCollection(sourceTab), sourceModuleType: moduleType(sourceTab), location: data.location || "", sitePhotoData: data.sitePhotoData || "", segment: data.segment || data.service || data.interestedService || (Array.isArray(data.interestedServices) ? data.interestedServices.join(", ") : data.interestedServices) || data.serviceCategory || data.category || "", service: data.service || data.interestedService || data.segment || (Array.isArray(data.interestedServices) ? data.interestedServices.join(", ") : data.interestedServices) || "", interestedService: data.interestedService || data.service || data.segment || "", interestedServices: Array.isArray(data.interestedServices) ? data.interestedServices : String(data.interestedServices || data.service || data.interestedService || data.segment || "").split(",").map(x => x.trim()).filter(Boolean), updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
  if (linked.empty) { followup.createdAt = firebase.firestore.FieldValue.serverTimestamp(); await db.collection("followups").add(followup); }
  else await linked.docs[0].ref.update(followup);
}

if (el("recordform")) {
  el("recordform").onsubmit = async e => {
    e.preventDefault();
    const id = el("recordform").dataset.id;
    if (id ? !canUpdate(tab) : !canCreate(tab)) { el("formmsg").textContent = "You do not have permission to save this record."; return; }
    const data = { companyId: company, moduleType: moduleType(tab), updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    for (const [key, , type, required] of defs[tab].fields) {
      const input = el("f_" + key);
      if (type === "photo") {
        const cameraInput = el("cameraInput_" + key);
        const photoFile = (input && input.files && input.files[0]) || (cameraInput && cameraInput.files && cameraInput.files[0]);
        data[key] = photoFile ? await compressPhoto(photoFile) : (id && rows.find(r => r.id === id) ? (rows.find(r => r.id === id)[key] || "") : "");
      } else if (type === "multiselect") {
        // Read checked boxes from the form container (not from the wrapper label).
        const group = document.getElementById("f_" + key);
        const selected = group ? Array.from(group.querySelectorAll("input.service-option:checked"), option => option.value) : [];
        if (required && selected.length === 0) { el("formmsg").textContent = "Select at least one interested service."; return; }
        // Keep the legacy comma-separated field and the structured array in sync.
        data[key] = selected.join(", ");
        if (key === "service") {
          data.service = selected.join(", ");
          data.interestedService = selected.join(", ");
          data.interestedServices = selected;
        } else {
          data[key + "Options"] = selected;
        }
      } else {
        const value = input ? input.value.trim() : "";
        data[key] = type === "number" ? (value ? Number(value) : 0) : value;
      }
    }
    if (tab === "service" && !id && !data.dueDate) data.dueDate = todayKey();
    if (tab === "customers") {
      // Keep the customer module compatible with records created from New Leads.
      data.customerName = data.name || "";
      data.siteAddress = data.address || data.siteAddress || "";
    }
    if (tab === "quotations") {
      const selectedBoxes = [...el("fields").querySelectorAll('input[name="editQuotationCategory"]:checked')];
      if (!selectedBoxes.length) { el("formmsg").textContent = "Select at least one quotation category."; return; }
      data.quotationItems = selectedBoxes.map(box => ({
        category: box.value,
        amount: Number(el("fields").querySelector(`[data-edit-category-amount="${box.value}"]`).value || 0)
      }));
      data.quotationTypes = data.quotationItems.map(item => item.category);
      data.quotationType = data.quotationTypes.join(", ");
      data.amount = data.quotationItems.reduce((sum, item) => sum + item.amount, 0);
    }
    let createdLead = false;
    try {
      if (tab === "leads" && !id) {
        data.moduleType = "lead";
        data.status = "Pending";
        data.createdAt = firebase.firestore.FieldValue.serverTimestamp();
        const batch = db.batch();
        const leadRef = db.collection("customers").doc();
        const followupRef = db.collection("followups").doc();
        data.sourceLeadId = leadRef.id;
        batch.set(leadRef, data);
        batch.set(followupRef, { companyId: company, moduleType: "followups", customerName: data.customerName || "", phone: data.phone || "", address: data.address || data.siteAddress || data.serviceAddress || data.customerAddress || "", siteAddress: data.siteAddress || data.address || data.serviceAddress || data.customerAddress || "", dueDate: data.dueDate || "", nextFollowUpDate: data.dueDate || "", status: "Pending", notes: "New lead follow-up", sourceRecordId: leadRef.id, sourceCollection: "customers", sourceModuleType: "lead", sourceLeadId: leadRef.id, location: data.location || "", sitePhotoData: data.sitePhotoData || "", enquiryDate: data.enquiryDate || "", service: data.service || "", interestedService: data.interestedService || data.service || "", interestedServices: Array.isArray(data.interestedServices) ? data.interestedServices : [], createdAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        await batch.commit();
        createdLead = true;
        el("formmsg").textContent = "Lead saved and added to Follow-ups.";
      } else if (id) await coll().doc(id).update(data);
      else { data.createdAt = firebase.firestore.FieldValue.serverTimestamp(); const newRef = await coll().add(data); el("recordform").dataset.id = newRef.id; }
      // Mark the originating Follow-up completed only after the quotation is saved.
      // Keep its history, but remove it from the active Follow-ups list.
      if (tab === "quotations") {
        const sourceFollowupId = el("recordform").dataset.sourceFollowupId || "";
        if (sourceFollowupId) {
          await db.collection("followups").doc(sourceFollowupId).update({
            status: "Completed",
            followupStatus: "Quote",
            quotationCreated: true,
            quotationCreatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
          el("recordform").dataset.sourceFollowupId = "";
        }
      }

      if (["leads", "followups", "quotations", "customers", "projects", "service", "installations", "orders"].includes(tab) && data.dueDate) {
        const savedId = id || el("recordform").dataset.id;
        if (savedId && tab !== "followups") await syncSourceFollowup(savedId, tab, data);
      }
      el("recordform").hidden = true;
      if (createdLead) {
        tab = "followups";
        recentFollowupsOnly = false;
        openModule("followups", false);
      } else {
        await load();
      }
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

function quotationEditor(record) {
  const categories = ["CCTV", "Electrical", "Switches / Lighting", "Home Theater", "Automation"];
  const existingItems = Array.isArray(record.quotationItems) ? record.quotationItems : [];
  const selected = existingItems.length
    ? existingItems.map(item => item.category)
    : String(record.quotationType || "").split(",").map(x => x.trim()).filter(Boolean);
  const amounts = {};
  existingItems.forEach(item => { amounts[item.category] = Number(item.amount || 0); });
  if (!existingItems.length && selected.length === 1) amounts[selected[0]] = Number(record.amount || 0);
  const allSelected = categories.every(category => selected.includes(category));
  return `<div><b>Quotation Categories:</b> ${escapeHtml(selected.length ? selected.join(", ") : "Not selected")}</div>
    <form data-quotation-details="${escapeHtml(record.id)}" style="margin-top:10px;padding:12px;border:1px solid #dbe2ea;border-radius:8px;max-width:460px">
      <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px;font-weight:700"><input type="checkbox" data-all-categories ${allSelected ? "checked" : ""}> All (Select all categories)</label>
      ${categories.map(category => {
        const checked = selected.includes(category);
        return `<div style="padding:8px 0;border-top:1px solid #edf0f4">
          <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="quotationCategory" value="${escapeHtml(category)}" ${checked ? "checked" : ""}> ${escapeHtml(category)}</label>
          <label style="display:block;margin:6px 0 0 26px">Amount (₹)<input name="categoryAmount" data-category-amount="${escapeHtml(category)}" type="number" min="0" step="0.01" value="${amounts[category] == null ? "" : amounts[category]}" ${checked ? "required" : "disabled"} style="display:block;width:100%;margin-top:4px;padding:8px;box-sizing:border-box"></label>
        </div>`;
      }).join("")}
      <div style="margin-top:10px;font-weight:700">Grand Total: ₹<span data-quotation-total>${Number(record.amount || 0).toLocaleString("en-IN")}</span></div>
      <button type="submit" style="margin-top:10px">Save Quotation</button><small data-quotation-msg style="display:block;margin-top:6px"></small>
    </form>`;
}

async function render() {
  const records = el("records");
  if (!records) return;
  if (!rows.length && tab !== "payments") {
    records.innerHTML = '<div class="empty">No records yet. Click + Add new to create your first record.</div>';
    return;
  }
  const fields = defs[tab].fields;
  const displayRows = tab === "followups"
    ? rows
        .filter(record => {
          if (isServiceStaff()) {
            const sourceType = String(record.sourceModuleType || record.moduleType || "").toLowerCase();
            if (localDateKey(record.dueDate || record.nextFollowUpDate) !== todayKey()) return false;
            const allowedServiceFollowup = ["service", "completedservice", "installation", "installations", "new installation"].includes(sourceType) ||
              /service|installation/i.test(String(record.service || record.interestedService || record.notes || ""));
            if (!allowedServiceFollowup) return false;
          }
          if (isMarketingStaff()) {
            const sourceType = String(record.sourceModuleType || record.moduleType || "").trim().toLowerCase();
            if (!["lead", "customer", "quotation", "followup", "followups"].includes(sourceType)) return false;
          }
          const followupStatus = String(record.followupStatus || "").trim().toLowerCase();
          const recordStatus = String(record.status || "").trim().toLowerCase();
          // Quote and Lost are terminal exits from Follow-up Customers; completed follow-ups
          // also leave the active list. The source documents remain stored for history.
          const isTodayDue = localDateKey(record.dueDate || record.nextFollowUpDate) === todayKey();
          const isTerminal = ["lost", "completed"].includes(recordStatus) || ["lost", "completed"].includes(followupStatus) || !!record.lostAt;
          // A quotation can still have a follow-up date. Show it in Today's
          // Follow-ups when due today, but keep quoted customers out of the
          // regular active Follow-up Customers register.
          const isQuoted = ["quote", "quoted"].includes(followupStatus);
          return !isTerminal && (!isQuoted || (recentFollowupsOnly && isTodayDue));
        })
        .sort((a, b) => String(a.dueDate || a.nextFollowUpDate || "").localeCompare(String(b.dueDate || b.nextFollowUpDate || "")))
    : rows;
  records.innerHTML = displayRows.map(record => {
    const titleKey = tab === "quotations" ? "customerName" : (["projects", "completedProjects"].includes(tab) ? "customerName" : fields[0][0]);
    const title = escapeHtml(record[titleKey] || (["projects", "completedProjects"].includes(tab) ? (record.name || record.projectName) : (tab === "quotations" ? record.quotationNo : record.customerName)) || "Untitled");
    const secondaryValue = tab === "completedService" ? "" : ((tab === "followups" || tab === "customers")
      ? (record.createdAt && typeof record.createdAt.toDate === "function"
          ? record.createdAt.toDate().toLocaleDateString("en-CA")
          : (record.addedDate || record.createdDate || record.date || ""))
      : (tab === "siteVisits" ? (record.visitDate || "") : (tab === "quotations" ? (record.status || "") : (record.status || record.email || record.date || ""))));
    const secondary = escapeHtml(secondaryValue);
    const followupSourceRaw = String(record.sourceModuleType || record.sourceCollection || record.moduleType || "").trim().toLowerCase();
    const followupSourceLabels = { lead: "New Lead", leads: "New Lead", customer: "Customer", customers: "Customer", quotation: "Quotation", quotations: "Quotation", service: "Service", completedservice: "Service", installation: "New Installation", installations: "New Installation", order: "Order", orders: "Order", payment: "Payment", payments: "Payment", sitevisit: "Site Visit", sitevisits: "Site Visit", lost: "Lost" };
    const followupSourceLabel = tab === "followups" ? (followupSourceLabels[followupSourceRaw] || "Follow-up") : "";
    const completedBillAmount = Number(record.billAmount || record.serviceAmount || record.amount || 0);
    const completedBalanceAmount = Number(record.billPendingAmount != null ? record.billPendingAmount : (record.balanceAmount || 0));
    const completedBillDate = record.billDate || record.completedDate || record.date || "";
    const completedBillTimestamp = completedBillDate ? new Date(`${String(completedBillDate).slice(0, 10)}T00:00:00`).getTime() : NaN;
    const completedDays = Number.isFinite(completedBillTimestamp) ? Math.max(0, Math.floor((new Date(`${todayKey()}T00:00:00`).getTime() - completedBillTimestamp) / 86400000)) : "—";
    const completedServiceMeta = tab === "completedService" ? `<span style="display:inline-flex;gap:10px;flex-wrap:wrap;margin-left:10px;font-size:12px;font-weight:600;color:#475569"><span>Bill: ₹${completedBillAmount.toLocaleString("en-IN")}</span><span>Balance: ₹${completedBalanceAmount.toLocaleString("en-IN")}</span>${completedBalanceAmount > 0 ? `<span>${completedDays} days</span>` : ""}</span>` : "";
    const photo = record.sitePhotoData ? `<div style="margin-top:8px"><img src="${record.sitePhotoData}" alt="Site photo" style="max-width:180px;max-height:130px;object-fit:cover;border-radius:8px"></div>` : "";
    const locationLink = record.location ? `<div style="margin-top:7px"><a href="${escapeHtml(/^https?:\/\//i.test(record.location) ? record.location : `https://www.google.com/maps?q=${encodeURIComponent(record.location)}`)}" target="_blank" rel="noopener">📍 View customer location</a></div>` : "";
    const quotationPdfLink = tab === "quotations" && record.quotationPdfLink ? `<div style="margin-top:7px"><a href="${escapeHtml(record.quotationPdfLink)}" target="_blank" rel="noopener">📄 View / Download Quotation PDF</a></div>` : "";
    const editButton = canUpdate(tab) ? `<button type="button" data-edit="${escapeHtml(record.id)}">Edit</button>` : "";
    const deleteButton = (tab !== "followups" && canDelete(tab)) ? `<button type="button" data-del="${escapeHtml(record.id)}">Delete</button>` : "";
    // Only hide New Quote when an actual quotation document was found in Total Quotations.
    const hasExistingQuotation = record.hasQuotation === true;
    const quoteButton = (["followups", "customers", "projects"].includes(tab)) && canUpdate(tab) && !hasExistingQuotation
      ? `<button type="button" data-quote="${escapeHtml(record.id)}">New Quote</button>` : "";
    const lostButton = (["followups", "quotations", "installations", "orders", "customers", "projects", "leads"].includes(tab)) && canUpdate(tab) ? `<button type="button" data-lost="${escapeHtml(record.id)}">Lost</button>` : "";
    const clearButton = tab === "siteVisits" && canUpdate("siteVisits") ? `<button type="button" data-clear-site-visit="${escapeHtml(record.id)}">Clear</button>` : ((tab === "followups" && recentFollowupsOnly || ["installations", "orders", "customers", "projects", "quotations", "leads"].includes(tab)) && canUpdate(tab) ? `<button type="button" data-clear-followup="${escapeHtml(record.id)}">Clear</button>` : "");
    const siteVisitStatusForm = tab === "siteVisits" && canUpdate("siteVisits") ? `<form data-site-visit-status-form="${escapeHtml(record.id)}" hidden style="margin-top:8px;padding:10px;border:1px solid #dbe2ea;border-radius:8px;max-width:380px"><label style="display:block;margin:6px 0">Site Visit Status<select name="status" required style="display:block;width:100%;padding:8px;margin-top:4px"><option value="Planned" ${((record.visitStatus || record.status) === "Planned") ? "selected" : ""}>Planned</option><option value="Completed" ${((record.visitStatus || record.status) === "Completed") ? "selected" : ""}>Completed</option><option value="Cancelled" ${((record.visitStatus || record.status) === "Cancelled") ? "selected" : ""}>Cancelled</option><option value="Rescheduled" ${((record.visitStatus || record.status) === "Rescheduled") ? "selected" : ""}>Rescheduled</option></select></label><label style="display:block;margin:6px 0">New Visit Date (for Rescheduled)<input type="date" name="visitDate" value="${escapeHtml(record.visitDate || todayKey())}" style="display:block;width:100%;padding:8px;margin-top:4px"></label><button type="submit">Save Status</button> <button type="button" data-site-visit-status-cancel="${escapeHtml(record.id)}">Cancel</button><small data-site-visit-status-msg style="display:block;margin-top:6px"></small></form>` : "";
    const convertButton = tab === "quotations" && canUpdate(tab) ? `<button type="button" data-convert="${escapeHtml(record.id)}">Convert</button>` : "";
    const viewButton = "";
    const paymentButton = (tab === "customers" || tab === "projects") && canCreate("payments") ? `<button type="button" data-payment-toggle="${escapeHtml(record.id)}">Add Payment</button>` : "";
    const paymentDetailsButton = (tab === "customers" || tab === "projects") ? `<button type="button" data-payment-details="${escapeHtml(record.id)}">Payment Details</button>` : "";
    const completeButton = (["service", "installations", "orders"].includes(tab) && canUpdate(tab)) ? `<button type="button" data-complete="${escapeHtml(record.id)}">Complete</button>` : "";
    const completedServiceActions = tab === "completedService" ? `${canUpdate("completedService") ? `<button type="button" data-service-add-amount="${escapeHtml(record.id)}">Add Amount</button>` : ""} ${canCreate("payments") ? `<button type="button" data-service-add-payment="${escapeHtml(record.id)}">Add Payment</button>` : ""} ${canUpdate("completedService") ? `<button type="button" data-service-next-followup="${escapeHtml(record.id)}">Next Follow-up</button>` : ""}` : "";
    const statusButton = tab === "projects" && canUpdate("projects") ? `<button type="button" data-status-toggle="${escapeHtml(record.id)}">Status</button>` : "";
    const statusForm = tab === "projects" && canUpdate("projects") ? `<form data-status-form="${escapeHtml(record.id)}" hidden style="margin-top:9px;padding:12px;border:1px solid #dbe2ea;border-radius:8px;max-width:360px"><label style="display:block;margin:8px 0">Project Status<select name="status" required style="display:block;width:100%;padding:8px;margin-top:4px"><option value="Enquiry" ${record.status === "Enquiry" ? "selected" : ""}>Enquiry</option><option value="Planning" ${record.status === "Planning" ? "selected" : ""}>Planning</option><option value="In progress" ${record.status === "In progress" ? "selected" : ""}>In progress</option><option value="Completed" ${record.status === "Completed" ? "selected" : ""}>Completed</option><option value="On hold" ${record.status === "On hold" ? "selected" : ""}>On hold</option></select></label><button type="submit">Save Status</button> <button type="button" data-status-cancel="${escapeHtml(record.id)}">Cancel</button><small data-status-msg style="display:block;margin-top:6px"></small></form>` : "";
    const paymentDetailsPanel = (tab === "customers" || tab === "projects") ? `<div data-payment-details-panel="${escapeHtml(record.id)}" hidden style="margin-top:9px;padding:12px;border:1px solid #dbe2ea;border-radius:8px"><b>Payment Details</b><div data-payment-details-content>Loading…</div></div>` : "";
    const paymentForm = (tab === "customers" || tab === "projects") && canCreate("payments") ? `<form data-payment-form="${escapeHtml(record.id)}" hidden style="margin-top:9px;padding:12px;border:1px solid #dbe2ea;border-radius:8px;max-width:420px"><b>Record Customer Payment</b><label style="display:block;margin:8px 0">Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" required style="display:block;width:100%;padding:8px;box-sizing:border-box"></label><label style="display:block;margin:8px 0">Payment Date<input name="date" type="date" value="${todayKey()}" required style="display:block;width:100%;padding:8px;box-sizing:border-box"></label><label style="display:block;margin:8px 0">Payment Method<select name="method" required style="display:block;width:100%;padding:8px;box-sizing:border-box"><option value="">Select method</option><option>UPI</option><option>Bank</option><option>Cash</option><option>Cheque</option></select></label><label style="display:block;margin:8px 0">Transaction Reference (optional)<input name="reference" type="text" style="display:block;width:100%;padding:8px;box-sizing:border-box"></label><button type="submit">Save Payment</button> <button type="button" data-payment-cancel="${escapeHtml(record.id)}">Cancel</button><small data-payment-msg style="display:block;margin-top:6px"></small></form>` : "";
    const nextFollowupButton = (["followups", "quotations", "service", "installations", "orders", "customers", "projects", "leads"].includes(tab)) && canUpdate(tab) ? `<button type="button" data-next-toggle="${escapeHtml(record.id)}">Add Next Follow-up Date</button>` : "";
    const siteVisitSourceTabs = ["followups", "customers", "projects", "completedProjects", "quotations", "service", "installations", "payments", "leads", "orders", "lost"];
    const siteVisitButton = siteVisitSourceTabs.includes(tab) && canCreate("siteVisits") ? `<button type="button" data-site-visit-toggle="${escapeHtml(record.id)}">Site Visit</button>` : "";
    const siteVisitForm = siteVisitSourceTabs.includes(tab) && canCreate("siteVisits") ? `<form data-site-visit-form="${escapeHtml(record.id)}" hidden style="margin-top:9px;padding:10px;border:1px solid #dbe2ea;border-radius:8px;max-width:420px"><b>Record Site Visit</b><label style="display:block;margin:8px 0">Visit Date<input type="date" name="visitDate" required value="${todayKey()}" style="display:block;width:100%;margin-top:4px;padding:8px;box-sizing:border-box"></label><label style="display:block;margin:8px 0">Visit Purpose<select name="purpose" required style="display:block;width:100%;margin-top:4px;padding:8px;box-sizing:border-box"><option value="">Select purpose</option><option>New Enquiry</option><option>Measurement</option><option>Demo</option><option>Quotation Discussion</option><option>Installation Inspection</option><option>Service Inspection</option><option>Other</option></select></label><label style="display:block;margin:8px 0">Remarks (Optional)<textarea name="remarks" placeholder="Enter site visit remarks (optional)" style="display:block;width:100%;margin-top:4px;min-height:65px;box-sizing:border-box"></textarea><small>Remarks are optional.</small></label><button type="submit">Save Site Visit</button> <button type="button" data-site-visit-cancel="${escapeHtml(record.id)}">Cancel</button><small data-site-visit-msg style="display:block;margin-top:6px"></small></form>` : "";
    const nextFollowupForm = (["followups", "quotations", "service", "installations", "orders", "customers", "projects", "leads"].includes(tab)) && canUpdate(tab) ? `<form data-next-form="${escapeHtml(record.id)}" hidden style="margin-top:9px;padding:10px;border:1px solid #dbe2ea;border-radius:8px;max-width:420px"><label style="display:block;margin-bottom:8px">Next follow-up date<input type="date" name="nextDate" required value="${escapeHtml(record.dueDate || record.nextFollowUpDate || "")}" style="display:block;width:100%;margin-top:4px;padding:8px;box-sizing:border-box"></label><label style="display:block;margin-bottom:8px">Remark (Optional)<textarea name="nextRemark" placeholder="Enter follow-up remark (optional)" style="display:block;width:100%;margin-top:4px;min-height:65px;box-sizing:border-box"></textarea></label><button type="submit">Save Next Follow-up</button> <button type="button" data-next-cancel="${escapeHtml(record.id)}">Cancel</button><small data-next-msg style="display:block;margin-top:6px"></small></form>` : "";
    const phoneDigits = String(record.phone || "").replace(/[^0-9]/g, "");
    const whatsappDigits = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
    const phoneLine = record.phone ? `<div style="margin-top:5px"><button type="button" data-phone-toggle="${escapeHtml(record.id)}" style="border:0;background:transparent;padding:0;color:#2563eb;text-decoration:underline;cursor:pointer;font-size:13px">📞 ${escapeHtml(record.phone)}</button><div data-phone-options="${escapeHtml(record.id)}" hidden style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><a href="tel:${escapeHtml(phoneDigits)}" style="display:inline-block;padding:6px 11px;background:#e8f1ff;border-radius:6px;text-decoration:none;color:#174ea6">📞 Call</a><a href="https://wa.me/${escapeHtml(whatsappDigits)}" target="_blank" rel="noopener" style="display:inline-block;padding:6px 11px;background:#e7f7ed;border-radius:6px;text-decoration:none;color:#16733a">WhatsApp</a></div></div>` : "";
    const cardAddress = record.address || record.siteAddress || record.serviceAddress || record.customerAddress || "";
    const addressLine = tab === "completedService" ? "" : (cardAddress ? `<div style="margin-top:4px;color:#475569;font-size:13px">📍 ${escapeHtml(cardAddress)}</div>` : "");
    const fullDetails = (["siteVisits", "followups", "customers", "projects", "completedProjects", "quotations", "service", "completedService", "installations", "orders", "priceList", "leads", "lost"].includes(tab)) ? `
      <div style="margin-top:8px;display:grid;gap:5px">
        ${tab === "completedService" ? `${phoneLine}<div><b>Address:</b> ${escapeHtml(record.address || record.siteAddress || record.serviceAddress || record.customerAddress || "—")}</div><div><b>Segment:</b> ${escapeHtml(record.segment || "—")}</div><div><b>Bill Date:</b> ${escapeHtml(record.billDate || record.completedDate || record.date || "—")}</div><div><b>Bill Amount:</b> ₹${Number(record.billAmount || record.serviceAmount || record.amount || 0).toLocaleString("en-IN")}</div><div><b>Paid Amount:</b> ₹${Number(record.totalPaid != null ? record.totalPaid : Math.max(0, Number(record.billAmount || record.serviceAmount || record.amount || 0) - Number(record.billPendingAmount != null ? record.billPendingAmount : (record.balanceAmount || 0)))).toLocaleString("en-IN")}</div><div><b>Balance Amount:</b> ₹${Number(record.billPendingAmount != null ? record.billPendingAmount : (record.balanceAmount || 0)).toLocaleString("en-IN")}</div>` : phoneLine}
        ${(tab === "projects" || tab === "completedProjects") ? `<div><b>Customer Name:</b> ${escapeHtml(record.customerName || "—")}</div><div><b>Project Name:</b> ${escapeHtml(record.name || record.projectName || "—")}</div><div><b>Category:</b> ${escapeHtml(record.service || record.quotationType || record.category || "—")}</div><div><b>Project Status:</b> ${escapeHtml(record.status || "—")}</div><div><b>Project Value:</b> ₹${Number(record.value || 0).toLocaleString("en-IN")}</div>` : ""}
        ${tab !== "siteVisits" && record.siteVisitPurpose ? `<div><b>Site Visit Purpose:</b> ${escapeHtml(record.siteVisitPurpose)}${record.lastSiteVisitDate ? ` · ${escapeHtml(record.lastSiteVisitDate)}` : ""}</div>` : ""}
        ${tab !== "siteVisits" && record.siteVisitStatus ? `<div><b>Site Visit Status:</b> ${escapeHtml(record.siteVisitStatus)}${record.lastSiteVisitDate ? ` · ${escapeHtml(record.lastSiteVisitDate)}` : ""}</div>` : ""}
        ${tab === "siteVisits" ? `<div><b>Visit Date:</b> ${escapeHtml(record.visitDate || "—")}</div><div><b>Visit Time:</b> ${escapeHtml(record.visitTime || "—")}</div><div><b>Purpose:</b> ${escapeHtml(record.purpose || "—")}</div><div><b>Site Visit Status:</b> ${escapeHtml(record.visitStatus || record.status || "Planned")}</div>${record.remarks ? `<div><b>Remarks:</b> ${escapeHtml(record.remarks)}</div>` : ""}` : ""}
        ${record.email ? `<div><b>Email:</b> ${escapeHtml(record.email)}</div>` : ""}
        ${tab !== "completedService" && (record.service || record.interestedService) ? `<div><b>Interested Service:</b> ${escapeHtml(record.service || record.interestedService)}</div>` : ""}
        ${record.enquiryDate ? `<div><b>Enquiry Date:</b> ${escapeHtml(record.enquiryDate)}</div>` : ""}
        ${tab !== "completedService" && (record.address || record.siteAddress || record.serviceAddress) ? `<div><b>Address:</b> ${escapeHtml(record.address || record.siteAddress || record.serviceAddress)}</div>` : ""}
        ${tab === "followups" ? `<div><b>Segment:</b> ${escapeHtml(record.segment || record.service || record.interestedService || (Array.isArray(record.interestedServices) ? record.interestedServices.join(", ") : record.interestedServices) || record.serviceCategory || record.category || "—")}</div>` : (tab !== "completedService" && record.segment ? `<div><b>Segment:</b> ${escapeHtml(record.segment)}</div>` : "")}
        ${tab !== "completedService" && record.amount != null ? `<div><b>Amount:</b> ₹${Number(record.amount || 0).toLocaleString("en-IN")}</div>` : ""}

        ${record.company ? `<div><b>Company:</b> ${escapeHtml(record.company)}</div>` : ""}
        ${record.locationLink ? `<div><a href="${escapeHtml(record.locationLink)}" target="_blank" rel="noopener">📍 Company Location</a></div>` : ""}
        ${tab !== "completedService" && tab !== "followups" && (record.dueDate || record.nextFollowUpDate) ? `<div><b>Next Follow-up Date:</b> ${escapeHtml(record.dueDate || record.nextFollowUpDate)}</div>` : ""}
        ${tab !== "completedService" && record.reminder ? `<div><b>Reminder:</b> ${escapeHtml(record.reminder)}</div>` : ""}
        ${tab !== "completedService" && tab !== "followups" && (record.status || record.followupStatus) ? `<div><b>Follow-up Status:</b> ${escapeHtml(record.followupStatus || record.status)}</div>` : ""}
        ${tab !== "completedService" && (record.followupRemarks || record.notes || record.remarks) ? `<div><b>Remarks:</b> ${escapeHtml(record.followupRemarks || record.notes || record.remarks)}</div>` : ""}
        ${tab !== "completedService" && record.quotationType ? `<div><b>Quotation Category:</b> ${escapeHtml(record.quotationType)}</div>` : ""}
        ${tab !== "completedService" && record.quotationNo ? `<div><b>Quotation No:</b> ${escapeHtml(record.quotationNo)}</div>` : ""}
        ${tab !== "completedService" && (record.quotationAmount != null || record.amount != null) ? `<div><b>Quotation Amount:</b> ₹${Number(record.quotationAmount != null ? record.quotationAmount : record.amount || 0).toLocaleString("en-IN")}</div>` : ""}
        ${tab !== "completedService" && (record.quotationDate || record.date) ? `<div><b>Quotation Date:</b> ${escapeHtml(record.quotationDate || record.date)}</div>` : ""}
        ${tab === "quotations" && (record.quotationStatus || record.status) ? `<div><b>Quotation Status:</b> ${escapeHtml(record.quotationStatus || record.status)}</div>` : ""}
        ${record.quotationPdfLink ? `<div><a href="${escapeHtml(record.quotationPdfLink)}" target="_blank" rel="noopener">📄 View Quotation PDF</a></div>` : ""}
        ${tab === "quotations" ? `<div><b>Quotation Categories:</b> ${escapeHtml((Array.isArray(record.quotationItems) && record.quotationItems.length ? record.quotationItems.map(item => item.category).join(", ") : (record.quotationType || "Not selected")))}</div>${Array.isArray(record.quotationItems) && record.quotationItems.length ? record.quotationItems.map(item => `<div>${escapeHtml(item.category)}: ₹${Number(item.amount || 0).toLocaleString("en-IN")}</div>`).join("") : ""}` : ""}
      </div>` : "";
    const details = (["siteVisits", "followups", "customers", "projects", "completedProjects", "completedService", "quotations", "service", "installations", "orders", "priceList", "leads", "lost"].includes(tab))
      ? `<div data-details-for="${escapeHtml(record.id)}" hidden style="margin-top:7px">${fullDetails}${locationLink}${photo}${quotationPdfLink}</div>`
      : `${locationLink}${photo}${quotationPdfLink}`;
    return `<div class="record" style="margin-bottom:18px;padding:10px 0 8px;border-bottom:1px solid #e5e7eb"><div class="record-info" style="display:flex;flex-direction:column;align-items:flex-start;gap:0"><div style="display:flex;align-items:center;flex-wrap:wrap;gap:4px"><button type="button" class="record-title" data-toggle-actions="${escapeHtml(record.id)}" style="border:0;background:transparent;padding:0;text-align:left;font-weight:700;cursor:pointer;color:inherit">${title}</button>${tab === "followups" ? `<span style="display:inline-block;margin-left:7px;padding:2px 7px;border-radius:10px;background:#eef2f7;color:#334155;font-size:11px;font-weight:600">${escapeHtml(followupSourceLabel)}</span>` : ""}${completedServiceMeta}</div>${addressLine}<small style="display:inline-block;margin-top:3px;white-space:nowrap;color:#64748b">${secondary}</small></div>${details}<div class="record-actions" data-actions-for="${escapeHtml(record.id)}" hidden style="margin-top:7px;display:flex;gap:6px;flex-wrap:wrap">${editButton} ${deleteButton} ${paymentButton} ${paymentDetailsButton} ${statusButton} ${completeButton} ${completedServiceActions} ${nextFollowupButton} ${quoteButton} ${lostButton} ${convertButton} ${clearButton} ${siteVisitButton}</div>${paymentForm}${paymentDetailsPanel}${statusForm}${nextFollowupForm}${siteVisitForm}${siteVisitStatusForm}</div>`;
  }).join("") || (tab === "payments" ? '<div class="empty">No payment records yet.</div>' : '<div class="empty">No records yet.</div>');

  if (tab === "payments") {
    records.innerHTML = '<div id="customerPaymentSummary" class="balance-summary"><h3>Customer-wise Payment Summary</h3><p>Loading customer balances…</p></div>';
    const panel = el("customerPaymentSummary");
    try {
      const [projectSnap, paymentSnap] = await Promise.all([
        getDashboardSnapshot("projects"),
        getDashboardSnapshot("payments")
      ]);
      const projects = projectSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const payments = paymentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const norm = value => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
      const serviceCustomerSnap = await getDashboardSnapshot("customers");
      const serviceRecords = serviceCustomerSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(service => String(service.moduleType || "").trim().toLowerCase() === "service" &&
          String(service.status || "").trim().toLowerCase() === "completed");
      const servicePaymentRows = serviceRecords.map(service => {
        const bill = Number(service.billAmount || service.serviceAmount || service.amount || 0);
        const matchedPayments = payments.filter(payment =>
          payment.sourceType === "service" && payment.sourceRecordId === service.id
        ).sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
        const paid = matchedPayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
        const balance = Math.max(0, service.billPendingAmount != null ? Number(service.billPendingAmount) :
          (service.balanceAmount != null ? Number(service.balanceAmount) : bill - paid));
        return { service, bill, paid, balance, matchedPayments };
      }).filter(item => item.bill > 0 || item.matchedPayments.length > 0);
      const pendingServiceRows = servicePaymentRows.filter(item => item.balance > 0);
      const serviceDetailsHtml = '<h3>Service Balance Payment Details</h3>' + (pendingServiceRows.length ? pendingServiceRows.map((item, index) =>
        `<div class="record" style="display:block;border-bottom:1px solid #e5e7eb;padding:10px 0">
          <button type="button" data-service-payment-toggle="service-balance-${index}" style="display:flex;width:100%;justify-content:space-between;align-items:center;gap:12px;border:0;background:transparent;padding:6px 0;text-align:left;cursor:pointer;color:inherit">
            <b>${escapeHtml(item.service.customerName || item.service.name || "Unknown customer")}</b>
            <b>Balance: ₹${item.balance.toLocaleString("en-IN")}</b>
          </button>
          <div data-service-payment-details="service-balance-${index}" hidden style="padding:10px;margin-top:6px;border-left:3px solid #d6b85a;background:#f8fafc;border-radius:6px">
            <div style="font-size:13px;margin-bottom:8px">Bill Amount: ₹${item.bill.toLocaleString("en-IN")} · Paid: ₹${item.paid.toLocaleString("en-IN")} · Balance: ₹${item.balance.toLocaleString("en-IN")}</div>
            ${item.matchedPayments.length ? item.matchedPayments.map(payment =>
              `<div style="display:flex;flex-wrap:wrap;gap:12px;padding:7px 0;border-top:1px solid #e5e7eb;margin-top:7px;font-size:13px">
                <span>Amount: ₹${Number(payment.amount || 0).toLocaleString("en-IN")}</span>
                <span>Date: ${escapeHtml(payment.date || "—")}</span>
                <span>Method: ${escapeHtml(payment.method || "—")}</span>
                <span>Collected By: ${escapeHtml(payment.collectedBy || "—")}</span>
                ${payment.reference ? `<span>Reference: ${escapeHtml(payment.reference)}</span>` : ""}
              </div>`).join("") : '<p style="font-size:13px;margin:6px 0 0">No payment collected yet.</p>'}
          </div>
        </div>`).join("") : '<p>No pending service balances.</p>');
      if (serviceMonthlyCollectionOnly) {
        const monthly = new Map();
        payments.filter(payment => payment.sourceType === "service" && payment.sourceRecordId)
          .forEach(payment => {
            const date = String(payment.date || "");
            const match = date.match(/^(\\d{4})-(\\d{2})/);
            const key = match ? `${match[1]}-${match[2]}` : "Unknown date";
            if (!monthly.has(key)) monthly.set(key, { key, total: 0, entries: [] });
            const group = monthly.get(key);
            group.total += Number(payment.amount || 0);
            group.entries.push(payment);
          });
        const monthLabel = key => {
          const match = key.match(/^(\\d{4})-(\\d{2})$/);
          if (!match) return key;
          return new Date(Number(match[1]), Number(match[2]) - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
        };
        const monthlyRows = Array.from(monthly.values()).sort((a,b) => b.key.localeCompare(a.key));
        if (!panel) return;
        panel.innerHTML = '<h3>Total Service Collection – Monthly Details</h3>' +
          (monthlyRows.length ? monthlyRows.map((group,index) =>
            `<div style="border-bottom:1px solid #e5e7eb;padding:10px 0">
              <button type="button" data-service-month-toggle="service-month-${index}" style="display:flex;width:100%;justify-content:space-between;gap:12px;border:0;background:transparent;padding:6px 0;text-align:left;cursor:pointer;color:inherit">
                <b>${escapeHtml(monthLabel(group.key))}</b><b>₹${group.total.toLocaleString("en-IN")}</b>
              </button>
              <div data-service-month-details="service-month-${index}" hidden style="padding:8px 10px;background:#f8fafc;border-left:3px solid #d6b85a">
                ${group.entries.sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))).map(payment =>
                  `<div style="padding:7px 0;border-bottom:1px solid #e5e7eb;font-size:13px">
                    <b>${escapeHtml(payment.customerName || "Customer")}</b> · ₹${Number(payment.amount||0).toLocaleString("en-IN")}
                    <div>${escapeHtml(payment.date || "—")} · ${escapeHtml(payment.method || "—")} · Collected By: ${escapeHtml(payment.collectedBy || "—")}</div>
                  </div>`).join("")}
              </div>
            </div>`).join("") : '<p>No service payments collected yet.</p>');
        panel.addEventListener("click", event => {
          const button = event.target.closest("[data-service-month-toggle]");
          if (!button) return;
          const details = panel.querySelector(`[data-service-month-details="${button.dataset.serviceMonthToggle}"]`);
          if (details) details.hidden = !details.hidden;
        });
        return;
      }
      if (servicePaymentsOnly) {
        if (!panel) return;
        panel.innerHTML = serviceDetailsHtml;
        panel.addEventListener("click", event => {
          const button = event.target.closest("[data-service-payment-toggle]");
          if (!button) return;
          const details = panel.querySelector(`[data-service-payment-details="${button.dataset.servicePaymentToggle}"]`);
          if (details) details.hidden = !details.hidden;
        });
        return;
      }
      const groups = new Map();
      projects.forEach(project => {
        const customerName = String(project.customerName || project.name || project.projectName || "Unknown customer").trim();
        const key = norm(customerName);
        if (!groups.has(key)) groups.set(key, { key, customerName, projects: [], projectAmount: 0, received: 0 });
        const group = groups.get(key);
        group.projects.push(project);
        group.projectAmount += Number(project.value || project.amount || 0);
      });
      payments.forEach(payment => {
        let group = null;
        if (payment.projectId) {
          const project = projects.find(item => item.id === payment.projectId);
          if (project) group = groups.get(norm(project.customerName || project.name || project.projectName || ""));
        }
        if (!group) group = groups.get(norm(payment.customerName));
        if (!group && payment.customerName) {
          const key = norm(payment.customerName);
          group = { key, customerName: String(payment.customerName).trim(), projects: [], projectAmount: 0, received: 0 };
          groups.set(key, group);
        }
        if (group) group.received += Number(payment.amount || 0);
      });
      const customerGroups = Array.from(groups.values()).map((group, index) => ({
        ...group,
        balance: Math.max(0, group.projectAmount - group.received),
        rowId: `payment-customer-${index}`
      })).filter(group => group.balance > 0)
        .sort((a,b) => a.customerName.localeCompare(b.customerName));
      if (!panel) return;
      panel.innerHTML = '<h3>Customer-wise Payment Summary</h3>' + (customerGroups.length ? customerGroups.map(group =>
        `<div class="record" style="display:block;border-bottom:1px solid #e5e7eb;padding:10px 0"><button type="button" data-customer-payment-toggle="${escapeHtml(group.rowId)}" style="display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;border:0;background:transparent;padding:6px 0;text-align:left;cursor:pointer;color:inherit"><span><b>${escapeHtml(group.customerName)}</b><small style="display:block">${group.projects.length} project(s) · Project Amount: ₹${group.projectAmount.toLocaleString("en-IN")} · Paid: ₹${group.received.toLocaleString("en-IN")}</small></span><b>Balance: ₹${group.balance.toLocaleString("en-IN")}</b></button><div data-customer-payment-details="${escapeHtml(group.rowId)}" hidden style="padding:10px;margin-top:6px;border-left:3px solid #d6b85a;background:#f8fafc;border-radius:6px">${group.projects.map(project => {
          const projectName = project.name || project.projectName || "Project";
          const matched = payments.filter(payment => payment.projectId === project.id || (!payment.projectId && norm(payment.customerName) === norm(group.customerName)));
          const received = matched.reduce((sum,payment) => sum + Number(payment.amount || 0),0);
          const amount = Number(project.value || project.amount || 0);
          const balance = Math.max(0,amount-received);
          return `<div style="padding:8px 0;border-bottom:1px solid #e2e8f0"><b>${escapeHtml(projectName)}</b><small style="display:block">Project Amount: ₹${amount.toLocaleString("en-IN")} · Paid: ₹${received.toLocaleString("en-IN")} · Balance: ₹${balance.toLocaleString("en-IN")}</small>${matched.length ? matched.sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))).map(payment=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 0"><span>${escapeHtml(payment.date||"No date")} · ${escapeHtml(payment.method||"")}${payment.reference?" · "+escapeHtml(payment.reference):""}</span><b>₹${Number(payment.amount||0).toLocaleString("en-IN")}</b></div>`).join("") : '<small>No payments recorded.</small>'}${canCreate("payments") ? `<button type="button" data-customer-add-payment="${escapeHtml(project.id)}" style="margin:7px 6px 4px 0">+ Add Payment</button><form data-customer-payment-form="${escapeHtml(project.id)}" hidden style="padding:8px;border:1px solid #dbe2ea;border-radius:8px"><label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" required style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><label>Payment Date<input name="date" type="date" value="${todayKey()}" required style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><label>Payment Method<select name="method" required style="display:block;width:100%;padding:7px;box-sizing:border-box"><option value="">Select method</option><option>UPI</option><option>Bank</option><option>Cash</option><option>Cheque</option></select></label><label>Reference (optional)<input name="reference" style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><button type="submit">Save Payment</button><small data-customer-payment-msg></small></form>` : ""}${canUpdate("projects") ? `<button type="button" data-customer-followup-toggle="${escapeHtml(project.id)}" style="margin:7px 0 4px">Set Follow-up Date</button><form data-customer-followup-form="${escapeHtml(project.id)}" hidden style="padding:8px;border:1px solid #dbe2ea;border-radius:8px"><label>Next follow-up date<input name="nextDate" type="date" value="${escapeHtml(project.dueDate || project.nextFollowUpDate || "")}" required style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><label>Remark (optional)<textarea name="remark" style="display:block;width:100%;padding:7px;box-sizing:border-box"></textarea></label><button type="submit">Save Follow-up Date</button><small data-customer-followup-msg></small></form>` : ""}</div>`;
        }).join("") || '<p>No project records. Payment history is shown below.</p>'}</div></div>`
      ).join("") : "<p>No customer payment records yet.</p>");
      panel.addEventListener("click", event => {
        const serviceButton = event.target.closest("[data-service-payment-toggle]");
        if (serviceButton) {
          const serviceDetails = panel.querySelector(`[data-service-payment-details="${serviceButton.dataset.servicePaymentToggle}"]`);
          if (serviceDetails) serviceDetails.hidden = !serviceDetails.hidden;
          return;
        }
        const customerButton = event.target.closest("[data-customer-payment-toggle]");
        if (customerButton) {
          const details = panel.querySelector(`[data-customer-payment-details="${customerButton.dataset.customerPaymentToggle}"]`);
          if (details) details.hidden = !details.hidden;
          return;
        }
        const addPayment = event.target.closest("[data-customer-add-payment]");
        if (addPayment) {
          const form = panel.querySelector(`[data-customer-payment-form="${addPayment.dataset.customerAddPayment}"]`);
          if (form) form.hidden = !form.hidden;
          return;
        }
        const followup = event.target.closest("[data-customer-followup-toggle]");
        if (followup) {
          const form = panel.querySelector(`[data-customer-followup-form="${followup.dataset.customerFollowupToggle}"]`);
          if (form) form.hidden = !form.hidden;
        }
      });
      panel.addEventListener("submit", async event => {
        const paymentForm = event.target.closest("[data-customer-payment-form]");
        const followupForm = event.target.closest("[data-customer-followup-form]");
        if (!paymentForm && !followupForm) return;
        event.preventDefault();
        const form = paymentForm || followupForm;
        const projectId = paymentForm ? paymentForm.dataset.customerPaymentForm : followupForm.dataset.customerFollowupForm;
        const submit = form.querySelector('button[type="submit"]');
        const msg = form.querySelector(paymentForm ? "[data-customer-payment-msg]" : "[data-customer-followup-msg]");
        submit.disabled = true;
        try {
          const project = projects.find(item => item.id === projectId);
          if (!project) throw new Error("Project not found.");
          if (paymentForm) {
            if (!canCreate("payments")) throw new Error("You do not have permission to add payments.");
            const amount = Number(form.elements.amount.value || 0);
            const date = form.elements.date.value;
            const method = form.elements.method.value;
            if (!(amount > 0) || !date || !method) throw new Error("Enter amount, payment date and method.");
            await db.collection("payments").add({
              companyId: company, customerName: project.customerName || project.name || project.projectName || "",
              customerId: project.customerId || "", projectId, projectName: project.name || project.projectName || "",
              phone: project.phone || project.mobile || "", amount, date, method,
              reference: form.elements.reference.value.trim(),
              createdAt: firebase.firestore.FieldValue.serverTimestamp(),
              updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            if (msg) msg.textContent = "Payment saved.";
          } else {
            if (!canUpdate("projects")) throw new Error("You do not have permission to update follow-ups.");
            const nextDate = form.elements.nextDate.value;
            if (!nextDate) throw new Error("Select a follow-up date.");
            await db.collection("projects").doc(projectId).update({
              dueDate: nextDate, nextFollowUpDate: nextDate, followupDate: nextDate,
              followupRemark: form.elements.remark.value.trim(),
              updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            if (msg) msg.textContent = "Follow-up date saved.";
          }
          clearDashboardSnapshotCache();
          dashboardSnapshotCache.clear();
          await updateMonthlyCollection();
          await load();
        } catch (error) {
          if (msg) msg.textContent = err(error);
          else alert(err(error));
        } finally { submit.disabled = false; }
      });
      panel.innerHTML += serviceDetailsHtml;
    } catch (error) {
      if (panel) panel.innerHTML = '<h3>Customer-wise Payment Summary</h3><p>' + escapeHtml(err(error)) + '</p>';
    }
  }

  records.querySelectorAll("[data-toggle-actions]").forEach(button => {
    button.onclick = () => {
      const actions = records.querySelector(`[data-actions-for="${button.dataset.toggleActions}"]`);
      const details = records.querySelector(`[data-details-for="${button.dataset.toggleActions}"]`);
      if (actions) actions.hidden = !actions.hidden;
      if (details) details.hidden = !details.hidden;
    };
  });

  records.querySelectorAll("[data-site-visit-toggle]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-site-visit-form="${button.dataset.siteVisitToggle}"]`);
      if (form) form.hidden = !form.hidden;
    };
  });
  records.querySelectorAll("[data-site-visit-cancel]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-site-visit-form="${button.dataset.siteVisitCancel}"]`);
      if (form) form.hidden = true;
    };
  });
  records.querySelectorAll("[data-site-visit-form]").forEach(form => {
    form.onsubmit = async event => {
      event.preventDefault();
      if (!canCreate("siteVisits")) return;
      const record = rows.find(item => item.id === form.dataset.siteVisitForm) || {};
      const visitDate = form.elements.visitDate.value;
      const remarks = form.elements.remarks.value.trim();
      const visitStatus = "Planned";
      const visitPurpose = form.elements.purpose.value;
      const msg = form.querySelector("[data-site-visit-msg]");
      if (!visitPurpose) { if (msg) msg.textContent = "Please select visit purpose."; return; }
      if (!visitDate) { if (msg) msg.textContent = "Please select visit date."; return; }
      const save = form.querySelector('button[type="submit"]');
      save.disabled = true;
      if (msg) msg.textContent = "Saving…";
      try {
        const visitRef = db.collection("siteVisits").doc();
        const visitCustomerName = record.customerName || record.name || record.nameOfCustomer || record.projectName || "";
        const address = record.siteAddress || record.address || record.serviceAddress || "";
        const visitData = {
          companyId: company,
          moduleType: "siteVisits",
          customerName: visitCustomerName,
          phone: record.phone || record.mobile || record.customerPhone || "",
          siteAddress: address,
          address,
          visitDate,
          purpose: visitPurpose,
          remarks,
          status: visitStatus,
          visitStatus,
          sourceCollection: tab,
          sourceRecordId: record.id,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        // Save the visit and its same-day follow-up atomically so neither can be lost.
        const batch = db.batch();
        batch.set(visitRef, visitData);
        if (record.id && tab !== "siteVisits" && canUpdate(tab)) {
          batch.update(db.collection(storageCollection(tab)).doc(record.id), {
            siteVisitPurpose: visitPurpose,
            siteVisitStatus: visitStatus,
            lastSiteVisitDate: visitDate,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        }
        if (visitDate === todayKey()) {
          const followupRef = db.collection("followups").doc();
          batch.set(followupRef, {
            companyId: company,
            moduleType: "followups",
            customerName: visitCustomerName,
            phone: visitData.phone,
            address,
            siteAddress: address,
            dueDate: visitDate,
            nextFollowUpDate: visitDate,
            status: "Pending",
            followupStatus: "Pending",
            notes: remarks || "Site Visit",
            sourceCollection: "siteVisits",
            sourceRecordId: visitRef.id,
            siteVisitId: visitRef.id,
            siteVisitPurpose: visitPurpose,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        }
        await batch.commit();
        if (msg) msg.textContent = visitDate === todayKey() ? "Site Visit saved and added to Today's Follow-ups." : "Site Visit saved successfully.";
        form.reset();
        form.hidden = true;
        // Refresh the Site Visit list, Today's Follow-ups list and dashboard counts immediately.
        await load();
      } catch (e) {
        if (msg) msg.textContent = err(e);
      } finally { save.disabled = false; }
    };
  });

  records.querySelectorAll("[data-next-toggle]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-next-form="${button.dataset.nextToggle}"]`);
      if (form) form.hidden = !form.hidden;
    };
  });
  records.querySelectorAll("[data-next-cancel]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-next-form="${button.dataset.nextCancel}"]`);
      if (form) form.hidden = true;
    };
  });
  records.querySelectorAll("[data-next-form]").forEach(form => {
    form.onsubmit = async event => {
      event.preventDefault();
      if (!(["followups", "quotations", "service", "installations", "orders", "customers", "projects", "leads"].includes(tab)) || !canUpdate(tab)) return;
      const recordId = form.dataset.nextForm;
      const date = form.elements.nextDate.value;
      const remark = form.elements.nextRemark.value.trim();
      const msg = form.querySelector("[data-next-msg]");
      if (!date) { if (msg) msg.textContent = "Please select a follow-up date."; return; }
      const saveButton = form.querySelector('button[type="submit"]');
      saveButton.disabled = true;
      if (msg) msg.textContent = "Saving…";
      try {
        const record = rows.find(item => item.id === recordId) || {};
        const oldNotes = String(record.notes || record.remarks || "").trim();
        const followupNote = `Follow-up ${date}${remark ? `: ${remark}` : ""}`;
        const combinedNotes = [oldNotes, followupNote].filter(Boolean).join("\n");
        const updateData = {
          dueDate: date,
          nextFollowUpDate: date,
          lastFollowupRemark: remark,
          followupHistory: firebase.firestore.FieldValue.arrayUnion({ date, remark, addedAt: new Date().toISOString() }),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        if (tab === "followups") {
          updateData.notes = combinedNotes;
          updateData.remarks = combinedNotes;
          updateData.status = "Pending";
        } else {
          updateData.followupRemarks = combinedNotes;
          updateData.followupStatus = "Pending";
        }
        await db.collection(storageCollection(tab)).doc(recordId).update(updateData);
        if (tab !== "followups") {
          // Keep linked source records visible in Today's Follow-ups in the Follow-ups collection too,
          // so Today's Follow-ups and its dashboard count can find them.
          const followupData = {
            companyId: record.companyId || company,
            customerName: record.customerName || record.name || "",
            phone: record.phone || "",
            dueDate: date,
            nextFollowUpDate: date,
            status: "Pending",
            notes: remark,
            remarks: remark,
            sourceQuotationId: recordId,
            sourceCollection: tab,
            sourceRecordId: recordId,
            quotationId: recordId,
            quotationNo: record.quotationNo || "",
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          };
          const linked = await db.collection("followups")
            .where("companyId", "==", company)
            .where("sourceRecordId", "==", recordId)
            .limit(1).get();
          if (linked.empty) {
            followupData.createdAt = firebase.firestore.FieldValue.serverTimestamp();
            await db.collection("followups").add(followupData);
          } else {
            await db.collection("followups").doc(linked.docs[0].id).update(followupData);
          }
        }
        await load();
        alert("Next follow-up date and remark saved. It is now added to Follow-ups.");
      } catch (error) {
        if (msg) msg.textContent = err(error);
        saveButton.disabled = false;
      }
    };
  });



  records.querySelectorAll("[data-complete]").forEach(button => {
    button.onclick = async () => {
      if (!( ["service", "installations", "orders"].includes(tab) ) || !canUpdate(tab)) return;
      const record = rows.find(item => item.id === button.dataset.complete);
      if (!record) return;
      let serviceAmount = Number(record.billAmount || record.serviceAmount || record.amount || 0);
      let billPendingAmount = Number(record.billPendingAmount || record.balanceAmount || 0);
      let billStatus = "Bill";
      if (tab === "service") {
        const amountInput = prompt("Enter Total Service Bill Amount (₹):", String(serviceAmount || ""));
        if (amountInput === null) return;
        serviceAmount = Number(String(amountInput).replace(/,/g, "").trim());
        if (!Number.isFinite(serviceAmount) || serviceAmount <= 0) { alert("Enter a valid Bill Amount."); return; }
        billPendingAmount = serviceAmount;
      } else if (!confirm("Mark this record as Completed?")) return;
      try {
        const updateData = {
          status: "Completed",
          completedAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        if (tab === "service") {
          updateData.billStatus = billStatus;
          updateData.billDate = todayKey();
          updateData.billAmount = billStatus === "Bill" ? serviceAmount : Number(record.billAmount || record.serviceAmount || 0);
          updateData.serviceAmount = updateData.billAmount;
          updateData.amount = updateData.billAmount;
          updateData.billPendingAmount = billPendingAmount;
          updateData.balanceAmount = billPendingAmount;
          updateData.totalPaid = Math.max(0, Number(updateData.billAmount || 0) - billPendingAmount);
        }
        await db.collection(storageCollection(tab)).doc(button.dataset.complete).update(updateData);
        clearDashboardSnapshotCache();
        await load();
        alert(tab === "service" ? "Service completed. Amount and pending bill saved." : "Marked as completed.");
      } catch (error) { alert(err(error)); }
    };
  });

  records.querySelectorAll("[data-service-add-amount]").forEach(button => {
    button.onclick = async () => {
      const record = rows.find(item => item.id === button.dataset.serviceAddAmount);
      if (!record || !canUpdate("completedService")) return;
      const value = prompt("Enter additional Bill Amount (₹):", "");
      if (value === null) return;
      const extra = Number(String(value).replace(/,/g, "").trim());
      if (!Number.isFinite(extra) || extra <= 0) { alert("Enter a valid amount."); return; }
      const billAmount = Number(record.billAmount || record.serviceAmount || record.amount || 0) + extra;
      const pending = Number(record.billPendingAmount || 0) + extra;
      try {
        await db.collection(storageCollection("completedService")).doc(record.id).update({ billAmount, serviceAmount: billAmount, amount: billAmount, billPendingAmount: pending, balanceAmount: pending, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        await load(); alert("Additional amount saved.");
      } catch (error) { alert(err(error)); }
    };
  });
  records.querySelectorAll("[data-service-add-payment]").forEach(button => {
    button.onclick = async () => {
      const record = rows.find(item => item.id === button.dataset.serviceAddPayment);
      if (!record || !canCreate("payments")) return;
      const value = prompt("Enter Payment Amount (₹):", "");
      if (value === null) return;
      const amount = Number(String(value).replace(/,/g, "").trim());
      if (!Number.isFinite(amount) || amount <= 0) { alert("Enter a valid payment amount."); return; }
      const date = prompt("Payment Date (YYYY-MM-DD):", todayKey());
      if (date === null || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { alert("Enter a valid payment date."); return; }
      const method = prompt("Payment Method (UPI / Bank / Cash / Cheque):", "Cash");
      if (method === null || !method.trim()) return;
      const defaultCollector = String((profile && (profile.name || profile.staffName || profile.displayName)) || (user && user.displayName) || (user && user.email) || "").trim();
      const collectedBy = prompt("Collected By (Staff Name):", defaultCollector);
      if (collectedBy === null || !collectedBy.trim()) { alert("Enter the staff name who collected the payment."); return; }
      const paymentCustomerName = String(record.customerName || record.name || record.customer || "").trim();
      if (!paymentCustomerName) { alert("Customer name is missing in this Service record. Please edit the Service record and add the customer name."); return; }
      const pending = Number(record.billPendingAmount || record.balanceAmount || 0);
      if (pending > 0 && amount > pending) { alert("Payment cannot exceed the pending bill amount."); return; }
      try {
        const paymentRef = db.collection("payments").doc();
        const serviceRef = db.collection(storageCollection("completedService")).doc(record.id);
        const batch = db.batch();
        batch.set(paymentRef, {
          companyId: company,
          customerName: paymentCustomerName,
          customerId: record.customerId || "",
          projectId: record.projectId || "",
          projectName: record.name || record.projectName || "Service",
          phone: record.phone || "",
          amount, date, method: method.trim(), reference: "",
          collectedBy: collectedBy.trim(),
          collectedByUid: user && user.uid || "",
          collectedByRole: role(),
          sourceType: "service", sourceRecordId: record.id,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        batch.update(serviceRef, {
          billPendingAmount: Math.max(0, pending - amount),
          balanceAmount: Math.max(0, pending - amount),
          totalPaid: Number(record.totalPaid || 0) + amount,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        await batch.commit();
        clearDashboardSnapshotCache(); await updateMonthlyCollection(); await load(); alert("Payment saved.");
      } catch (error) { alert(err(error)); }
    };
  });
  records.querySelectorAll("[data-service-next-followup]").forEach(button => {
    button.onclick = async () => {
      const record = rows.find(item => item.id === button.dataset.serviceNextFollowup);
      if (!record || !canUpdate("completedService")) return;
      const date = prompt("Next Follow-up Date (YYYY-MM-DD):", record.dueDate || record.nextFollowUpDate || todayKey());
      if (date === null) return;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { alert("Enter a valid follow-up date."); return; }
      const remark = prompt("Follow-up Remark (optional):", "");
      if (remark === null) return;
      try {
        await db.collection(storageCollection("completedService")).doc(record.id).update({ dueDate: date, nextFollowUpDate: date, followupDate: date, followupRemark: remark.trim(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        clearDashboardSnapshotCache(); await load(); alert("Next follow-up saved.");
      } catch (error) { alert(err(error)); }
    };
  });

  records.querySelectorAll("[data-status-toggle]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-status-form="${button.dataset.statusToggle}"]`);
      if (form) form.hidden = !form.hidden;
    };
  });
  records.querySelectorAll("[data-status-cancel]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-status-form="${button.dataset.statusCancel}"]`);
      if (form) form.hidden = true;
    };
  });
  records.querySelectorAll("[data-status-form]").forEach(form => {
    form.onsubmit = async event => {
      event.preventDefault();
      if (tab !== "projects" || !canUpdate("projects")) return;
      const projectId = form.dataset.statusForm;
      const status = form.elements.status.value;
      const msg = form.querySelector("[data-status-msg]");
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      if (msg) msg.textContent = "Saving status…";
      try {
        await db.collection("projects").doc(projectId).update({
          status,
          completedAt: String(status).trim().toLowerCase() === "completed"
            ? firebase.firestore.FieldValue.serverTimestamp()
            : null,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        updateMonthlySales();
        await load();
        alert("Project status updated successfully.");
      } catch (error) {
        if (msg) msg.textContent = err(error);
        submit.disabled = false;
      }
    };
  });

  records.querySelectorAll("[data-payment-details]").forEach(button => {
    button.onclick = async () => {
      const customer = rows.find(item => item.id === button.dataset.paymentDetails);
      const panel = records.querySelector(`[data-payment-details-panel="${button.dataset.paymentDetails}"]`);
      const content = panel && panel.querySelector("[data-payment-details-content]");
      if (!customer || !panel || !content) return;
      panel.hidden = !panel.hidden;
      if (panel.hidden || panel.dataset.loaded === "true") return;
      content.textContent = "Loading payment history…";
      try {
        const [paymentSnap, projectSnap] = await Promise.all([
          getDashboardSnapshot("payments"),
          getDashboardSnapshot("projects")
        ]);
        const customerName = String(customer.customerName || customer.name || "").trim().toLowerCase();
        const projectName = String(customer.name || customer.projectName || "").trim().toLowerCase();
        const payments = paymentSnap.docs.map(doc => ({id:doc.id,...doc.data()})).filter(p =>
          (p.projectId && p.projectId === customer.id) ||
          (p.customerId && p.customerId === customer.id) ||
          (customerName && String(p.customerName || "").trim().toLowerCase() === customerName) ||
          (tab === "projects" && projectName && String(p.projectName || "").trim().toLowerCase() === projectName)
        ).sort((a,b) => String(a.date || "").localeCompare(String(b.date || "")));
        const projects = projectSnap.docs.map(doc => doc.data()).filter(p =>
          (p.customerId && p.customerId === customer.id) ||
          String(p.customerName || "").trim().toLowerCase() === customerName
        );
        const projectTotal = projects.reduce((sum,p) => sum + Number(p.value || 0), 0);
        const totalAmount = projectTotal || Number(customer.quotationAmount || customer.amount || 0);
        const paid = payments.reduce((sum,p) => sum + Number(p.amount || 0), 0);
        const balance = totalAmount - paid;
        content.innerHTML = `<div style="display:grid;gap:6px;margin:10px 0">
          <div><b>Total Amount:</b> ₹${totalAmount.toLocaleString("en-IN")}</div>
          <div><b>Total Paid:</b> ₹${paid.toLocaleString("en-IN")}</div>
          <div><b>Balance Payment:</b> ₹${balance.toLocaleString("en-IN")}</div>
        </div><hr><b>Payment History</b>${payments.length ? payments.map((p,i) => `<div style="padding:9px 0;border-bottom:1px solid #e5e7eb"><b>${i+1}. ₹${Number(p.amount || 0).toLocaleString("en-IN")}</b><div>Date: ${escapeHtml(p.date || "—")}</div><div>Method: ${escapeHtml(p.method || "—")}</div><div>Collected By: ${escapeHtml(p.collectedBy || "Not recorded")}</div><div>Transaction Reference: ${escapeHtml(p.reference || "—")}</div>${canUpdate("payments") ? `<button type="button" data-payment-edit="${escapeHtml(p.id)}" data-payment-owner="${escapeHtml(customer.id)}" style="margin-top:6px">Edit Payment</button>` : ""} ${canDelete("payments") ? `<button type="button" data-payment-delete="${escapeHtml(p.id)}" data-payment-owner="${escapeHtml(customer.id)}" style="margin-top:6px;margin-left:6px">Delete Payment</button>` : ""}</div>`).join("") : "<p>No payments recorded yet.</p>"}`;
        panel.dataset.loaded = "true";
      } catch (error) {
        content.textContent = err(error);
      }
    };
  });

  records.addEventListener("click", async event => {
    const phoneToggle = event.target.closest("[data-phone-toggle]");
    if (phoneToggle && records.contains(phoneToggle)) {
      const options = records.querySelector(`[data-phone-options="${phoneToggle.dataset.phoneToggle}"]`);
      if (options) options.hidden = !options.hidden;
      return;
    }
    const deleteButton = event.target.closest("[data-payment-delete]");
    if (deleteButton && records.contains(deleteButton)) {
      if (!canDelete("payments")) return;
      const paymentId = deleteButton.dataset.paymentDelete;
      if (!confirm("ಈ Payment ದಾಖಲೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ Delete ಮಾಡಬೇಕೇ?")) return;
      deleteButton.disabled = true;
      try {
        await db.collection("payments").doc(paymentId).delete();
        clearDashboardSnapshotCache();
        dashboardSnapshotCache.clear();
        await load();
        await updateMonthlyCollection();
        alert("Payment deleted successfully. Balance updated.");
      } catch (error) {
        deleteButton.disabled = false;
        alert(err(error));
      }
      return;
    }
    const button = event.target.closest("[data-payment-edit]");
    if (!button || !records.contains(button)) return;
    if (!canUpdate("payments")) return;
    const paymentId = button.dataset.paymentEdit;
    const ownerId = button.dataset.paymentOwner;
    const panel = records.querySelector(`[data-payment-details-panel="${ownerId}"]`);
    const content = panel && panel.querySelector("[data-payment-details-content]");
    if (!content) return;
    try {
      const snap = await db.collection("payments").doc(paymentId).get();
      if (!snap.exists) { alert("Payment record not found."); return; }
      const p = snap.data();
      if (content.querySelector(`[data-payment-edit-form="${paymentId}"]`)) return;
      button.insertAdjacentHTML("afterend", `<form data-payment-edit-form="${escapeHtml(paymentId)}" style="margin-top:8px;padding:10px;border:1px solid #dbe2ea;border-radius:8px"><label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" required value="${Number(p.amount || 0)}" style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><label style="display:block;margin-top:7px">Payment Date<input name="date" type="date" required value="${escapeHtml(p.date || "")}" style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><label style="display:block;margin-top:7px">Payment Method<select name="method" required style="display:block;width:100%;padding:7px;box-sizing:border-box"><option value="UPI" ${p.method === "UPI" ? "selected" : ""}>UPI</option><option value="Bank" ${p.method === "Bank" ? "selected" : ""}>Bank</option><option value="Cash" ${p.method === "Cash" ? "selected" : ""}>Cash</option><option value="Cheque" ${p.method === "Cheque" ? "selected" : ""}>Cheque</option><option value="Other" ${p.method === "Other" ? "selected" : ""}>Other</option></select></label><label style="display:block;margin-top:7px">Transaction Reference<input name="reference" value="${escapeHtml(p.reference || "")}" style="display:block;width:100%;padding:7px;box-sizing:border-box"></label><button type="submit" style="margin-top:8px">Update Payment</button> <button type="button" data-payment-edit-cancel>Cancel</button><small data-edit-payment-msg style="display:block;margin-top:6px"></small></form>`);
      const form = content.querySelector(`[data-payment-edit-form="${paymentId}"]`);
      form.querySelector("[data-payment-edit-cancel]").onclick = () => form.remove();
      form.onsubmit = async submitEvent => {
        submitEvent.preventDefault();
        const amount = Number(form.elements.amount.value || 0);
        if (!(amount > 0) || !form.elements.date.value || !form.elements.method.value) return;
        const submit = form.querySelector('button[type="submit"]');
        submit.disabled = true;
        form.querySelector("[data-edit-payment-msg]").textContent = "Updating…";
        try {
          await db.collection("payments").doc(paymentId).update({
            amount, date: form.elements.date.value, method: form.elements.method.value,
            reference: form.elements.reference.value.trim(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
          clearDashboardSnapshotCache();
          dashboardSnapshotCache.clear();
          await load();
          await updateMonthlyCollection();
          alert("Payment details updated successfully.");
        } catch (error) {
          form.querySelector("[data-edit-payment-msg]").textContent = err(error);
          submit.disabled = false;
        }
      };
    } catch (error) { alert(err(error)); }
  });

  records.querySelectorAll("[data-payment-toggle]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-payment-form="${button.dataset.paymentToggle}"]`);
      if (form) form.hidden = !form.hidden;
    };
  });
  records.querySelectorAll("[data-payment-cancel]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-payment-form="${button.dataset.paymentCancel}"]`);
      if (form) form.hidden = true;
    };
  });
  records.querySelectorAll("[data-payment-form]").forEach(form => {
    form.onsubmit = async event => {
      event.preventDefault();
      if ((tab !== "customers" && tab !== "projects") || !canCreate("payments")) return;
      const customer = rows.find(item => item.id === form.dataset.paymentForm);
      if (!customer) return;
      const amount = Number(form.elements.amount.value || 0);
      const date = form.elements.date.value;
      const method = form.elements.method.value;
      const msg = form.querySelector("[data-payment-msg]");
      if (!(amount > 0) || !date || !method) { if (msg) msg.textContent = "Enter a valid amount, date and payment method."; return; }
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      if (msg) msg.textContent = "Saving payment…";
      try {
        await db.collection("payments").add({
          companyId: company,
          customerName: customer.customerName || customer.name || "",
          customerId: tab === "customers" ? customer.id : (customer.customerId || ""),
          projectId: tab === "projects" ? customer.id : "",
          projectName: tab === "projects" ? (customer.name || customer.projectName || "") : (customer.projectName || ""),
          phone: customer.phone || "",
          amount, date, method,
          reference: form.elements.reference.value.trim(),
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        clearDashboardSnapshotCache();
        dashboardSnapshotCache.clear();
        form.reset();
        await load();
        await updateMonthlyCollection();
        alert("Customer payment saved successfully. Monthly Collection updated.");
      } catch (error) {
        if (msg) msg.textContent = err(error);
        submit.disabled = false;
      }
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
      if (!(["followups", "customers", "projects"].includes(tab)) || !canUpdate(tab)) return;
      const sourceTab = tab;
      const record = rows.find(item => item.id === button.dataset.quote);
      if (!record) return;

      // Open a pre-filled quotation form first. Do not create a quotation
      // document until the user completes and submits the quotation form.
      const now = new Date();
      const quoteNo = "Q-" + now.getTime();
      const quotationDraft = {
        quotationNo: quoteNo,
        customerName: record.customerName || record.name || "",
        phone: record.phone || "",
        email: record.email || "",
        enquiryDate: record.enquiryDate || record.addedDate || record.createdDate || "",
        service: record.service || record.interestedService || record.segment || "",
        interestedService: record.interestedService || record.service || record.segment || "",
        interestedServices: Array.isArray(record.interestedServices) ? record.interestedServices :
          String(record.interestedServices || record.interestedService || record.service || record.segment || "")
            .split(",").map(x => x.trim()).filter(Boolean),
        siteAddress: record.siteAddress || record.address || record.serviceAddress || "",
        address: record.address || record.siteAddress || record.serviceAddress || "",
        location: record.location || "",
        dueDate: record.dueDate || record.nextFollowUpDate || "",
        nextFollowUpDate: record.nextFollowUpDate || record.dueDate || "",
        sitePhotoData: record.sitePhotoData || "",
        date: todayKey(),
        amount: "",
        status: "Draft",
        notes: [`Created from ${defs[sourceTab].title}.`, record.notes || record.remarks || ""].filter(Boolean).join(" "),
        sourceCollection: sourceTab,
        sourceRecordId: record.id,
        sourceFollowupId: sourceTab === "followups" ? record.id : "",
        sourceLeadId: record.sourceLeadId || ""
      };

      tab = "quotations";
      recentFollowupsOnly = false;
      document.querySelectorAll("nav button[data-tab]").forEach(item =>
        item.classList.toggle("active", item.dataset.tab === "quotations")
      );
      if (el("recordform")) el("recordform").hidden = true;
      await load();
      if (!canCreate("quotations")) {
        alert("You do not have permission to create quotations.");
        return;
      }
      form(quotationDraft);
      if (el("recordform")) {
        el("recordform").dataset.sourceFollowupId = sourceTab === "followups" ? record.id : "";
      }
      if (el("formmsg")) el("formmsg").textContent =
        "Complete the quotation details and select Save Record. The quotation will be added to Total Quotations only after saving.";
      if (el("recordform")) el("recordform").scrollIntoView({ behavior: "smooth", block: "start" });
    };
  });

  records.querySelectorAll("[data-convert]").forEach(button => {
    button.onclick = async () => {
      if (tab !== "quotations" || !canUpdate("quotations")) return;
      const record = rows.find(item => item.id === button.dataset.convert);
      if (!record) return;
      if (!confirm(`Convert ${record.customerName || "this quotation customer"} to Customers?`)) return;
      try {
        const { id: sourceQuotationId, ...sourceData } = record;
        const now = firebase.firestore.FieldValue.serverTimestamp();
        const customerRef = db.collection("customers").doc();
        const projectRef = db.collection("projects").doc();
        const customerName = record.customerName || record.name || "";
        const totalAmount = Number(record.amount != null ? record.amount : record.quotationAmount || 0);
        const service = record.service || record.interestedService || record.quotationType || record.category || "";
        const siteAddress = record.siteAddress || record.address || "";
        const notes = record.notes || record.quotationDetails || record.followupRemarks || record.remarks || "";

        const customerData = {
          ...sourceData,
          companyId: company,
          moduleType: "customer",
          name: customerName, customerName,
          phone: record.phone || "", email: record.email || "",
          address: siteAddress, siteAddress,
          service, interestedService: service,
          notes,
          location: record.location || "", sitePhotoData: record.sitePhotoData || "",
          quotationType: record.quotationType || record.category || "",
          quotationTypes: record.quotationTypes || [],
          quotationItems: record.quotationItems || [],
          quotationNo: record.quotationNo || "",
          quotationAmount: totalAmount, amount: totalAmount,
          quotationDate: record.date || record.quotationDate || "",
          quotationStatus: record.status || record.quotationStatus || "",
          enquiryDate: record.enquiryDate || record.addedDate || record.createdDate || "",
          dueDate: record.dueDate || record.nextFollowUpDate || "",
          nextFollowUpDate: record.nextFollowUpDate || record.dueDate || "",
          followupDate: record.dueDate || record.nextFollowUpDate || "",
          reminder: record.reminder || "",
          followupStatus: record.followupStatus || record.status || "",
          followupRemarks: record.followupRemarks || notes,
          sourceFollowupId: record.sourceFollowupId || "",
          sourceLeadId: record.sourceLeadId || "",
          createdAt: now, updatedAt: now, sourceQuotationId
        };

        const projectData = {
          ...sourceData,
          companyId: company,
          moduleType: "projects",
          name: record.projectName || service || `Project - ${customerName}`,
          customerName,
          customerId: customerRef.id,
          phone: record.phone || "", email: record.email || "",
          siteAddress, address: siteAddress,
          location: record.location || "", sitePhotoData: record.sitePhotoData || "",
          service, interestedService: service,
          quotationNo: record.quotationNo || "",
          quotationType: record.quotationType || record.category || "",
          quotationTypes: record.quotationTypes || [],
          quotationItems: record.quotationItems || [],
          quotationAmount: totalAmount, value: totalAmount,
          quotationDate: record.date || record.quotationDate || "",
          quotationStatus: record.status || record.quotationStatus || "",
          enquiryDate: record.enquiryDate || record.addedDate || record.createdDate || "",
          dueDate: record.dueDate || record.nextFollowUpDate || "",
          nextFollowUpDate: record.nextFollowUpDate || record.dueDate || "",
          followupDate: record.dueDate || record.nextFollowUpDate || "",
          reminder: record.reminder || "",
          startDate: todayKey(),
          status: "Planning",
          notes,
          sourceQuotationId,
          createdAt: now, updatedAt: now
        };

        const batch = db.batch();
        batch.set(customerRef, customerData);
        batch.set(projectRef, projectData);
        batch.update(db.collection("quotations").doc(sourceQuotationId), { status: "Converted", convertedCustomerId: customerRef.id, convertedProjectId: projectRef.id, convertedAt: now, updatedAt: now });
        await batch.commit();
        await load();
        alert("Success! Full customer details added to Customers and a new project created in Active Projects.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-lost]").forEach(button => {
    button.onclick = async () => {
      if (!(["followups", "quotations", "service", "installations", "orders", "customers", "projects", "leads"].includes(tab)) || !canUpdate(tab)) return;
      const sourceTab = tab;
      const record = rows.find(item => item.id === button.dataset.lost);
      if (!record) return;
      const remark = prompt("Enter reason / remark for Lost customer:");
      if (remark === null) return;
      if (!remark.trim()) { alert("Lost remark is required."); return; }
      try {
        const lostData = { ...record, moduleType: "lost", companyId: company, customerName: record.customerName || record.name || "", phone: record.phone || "", service: record.service || record.interestedService || record.segment || "", lostRemark: remark.trim(), lostAt: firebase.firestore.FieldValue.serverTimestamp(), createdAt: record.createdAt || firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp(), sourceRecordId: record.id, sourceCollection: sourceTab };
        delete lostData.id;

        // Find an existing customer by phone first, then by normalized name.
        // Promote that customer into the Lost module instead of creating a
        // detached copy that may not appear in the Lost list.
        const normalizePhone = value => String(value || "").replace(/\D/g, "").slice(-10);
        const normalizeName = value => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
        let matchedCustomer = null;
        const phoneKey = normalizePhone(record.phone);
        const nameKey = normalizeName(record.customerName || record.name);
        if (phoneKey) {
          const phoneSnapshot = await db.collection("customers").where("companyId", "==", company).where("phone", "==", record.phone).limit(10).get();
          matchedCustomer = phoneSnapshot.docs.find(doc => {
            const data = doc.data() || {};
            return normalizePhone(data.phone) === phoneKey;
          }) || null;
        }
        if (!matchedCustomer && nameKey) {
          const customerSnapshot = await db.collection("customers").where("companyId", "==", company).limit(300).get();
          matchedCustomer = customerSnapshot.docs.find(doc => normalizeName((doc.data() || {}).customerName || (doc.data() || {}).name) === nameKey) || null;
        }

        const batch = db.batch();
        if (storageCollection(sourceTab) === "customers") {
          batch.update(db.collection("customers").doc(record.id), { moduleType: "lost", lostRemark: remark.trim(), lostAt: firebase.firestore.FieldValue.serverTimestamp(), sourceCollection: sourceTab, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        } else if (matchedCustomer) {
          batch.update(matchedCustomer.ref, { ...lostData, moduleType: "lost", updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        } else {
          const lostRef = db.collection("customers").doc();
          batch.set(lostRef, lostData);
        }
        const sourceRef = db.collection(storageCollection(sourceTab)).doc(record.id);
        if (sourceTab === "followups") batch.update(sourceRef, { status: "Completed", followupStatus: "Lost", lostRemark: remark.trim(), lostAt: firebase.firestore.FieldValue.serverTimestamp(), completedAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        else if (storageCollection(sourceTab) !== "customers") batch.update(sourceRef, { status: "Lost", lostRemark: remark.trim(), lostAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        await batch.commit();
        const linkedFollowups = await db.collection("followups").where("companyId", "==", company).where("sourceRecordId", "==", record.id).limit(5).get();
        for (const followupDoc of linkedFollowups.docs) await followupDoc.ref.update({ status: "Completed", completedAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        await load();
        alert("Customer moved to Lost with the remark.");
      } catch (x) { alert(err(x)); }
    };
  });

  records.querySelectorAll("[data-clear-followup]").forEach(button => {
    button.onclick = async () => {
      if (!confirm("Mark this follow-up as Completed? Customer data will be kept.")) return;
      const record = rows.find(item => item.id === button.dataset.clearFollowup);
      if (!record || !canUpdate(tab)) return;
      try {
        if (tab === "followups" && recentFollowupsOnly) {
          // Clear only from Today's Follow-ups. Keep the customer active in the
          // full Follow-up Customers register by not changing global status.
          await db.collection("followups").doc(record.id).update({
            todayFollowupCompletedDate: todayKey(),
            todayFollowupCompletedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
        } else {
          await db.collection(storageCollection(tab)).doc(record.id).update({
            followupStatus: "Completed",
            status: record.status || "Pending",
            followupCompletedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          });
          const linked = await db.collection("followups").where("companyId", "==", company).where("sourceRecordId", "==", record.id).limit(5).get();
          for (const doc of linked.docs) await doc.ref.update({ todayFollowupCompletedDate: todayKey(), todayFollowupCompletedAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
        }
        clearDashboardSnapshotCache();
        await load();
        if (typeof updateDashboardCounts === "function") await updateDashboardCounts();
      } catch (error) { alert(err(error)); }
    };
  });

  records.querySelectorAll("[data-clear-site-visit]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-site-visit-status-form="${button.dataset.clearSiteVisit}"]`);
      if (form) form.hidden = !form.hidden;
    };
  });
  records.querySelectorAll("[data-site-visit-status-cancel]").forEach(button => {
    button.onclick = () => {
      const form = records.querySelector(`[data-site-visit-status-form="${button.dataset.siteVisitStatusCancel}"]`);
      if (form) form.hidden = true;
    };
  });
  records.querySelectorAll("[data-site-visit-status-form]").forEach(form => {
    form.onsubmit = async event => {
      event.preventDefault();
      const record = rows.find(item => item.id === form.dataset.siteVisitStatusForm);
      if (!record || !canUpdate("siteVisits")) return;
      const status = form.elements.status.value;
      const visitDate = form.elements.visitDate.value || record.visitDate || todayKey();
      const msg = form.querySelector("[data-site-visit-status-msg]");
      if (!["Planned", "Completed", "Cancelled", "Rescheduled"].includes(status)) {
        if (msg) msg.textContent = "Please select a valid status.";
        return;
      }
      if (status === "Rescheduled" && !visitDate) {
        if (msg) msg.textContent = "Please select the new visit date.";
        return;
      }
      const save = form.querySelector('button[type="submit"]');
      save.disabled = true;
      if (msg) msg.textContent = "Saving status…";
      try {
        const now = firebase.firestore.FieldValue.serverTimestamp();
        const update = {
          status,
          visitStatus: status,
          visitDate: status === "Rescheduled" ? visitDate : (record.visitDate || visitDate),
          completedAt: status === "Completed" ? now : (record.completedAt || null),
          updatedAt: now
        };
        const batch = db.batch();
        batch.update(db.collection("siteVisits").doc(record.id), update);
        // Update the originating module's Site Visit status only; never move the customer into Active Projects.
        const source = record.sourceCollection;
        const sourceId = record.sourceRecordId;
        if (source && sourceId && source !== "siteVisits" && canUpdate(source)) {
          const sourceDoc = db.collection(storageCollection(source)).doc(sourceId);
          batch.update(sourceDoc, {
            siteVisitStatus: status,
            lastSiteVisitStatus: status,
            lastSiteVisitDate: status === "Rescheduled" ? visitDate : (record.visitDate || visitDate),
            updatedAt: now
          });
        }
        // A same-day follow-up generated from this visit follows the visit's status too.
        const linked = await db.collection("followups").where("companyId", "==", company).where("siteVisitId", "==", record.id).limit(5).get();
        linked.docs.forEach(doc => batch.update(doc.ref, {
          status: status === "Completed" ? "Completed" : (status === "Cancelled" ? "Cancelled" : "Pending"),
          followupStatus: status === "Completed" ? "Completed" : (status === "Cancelled" ? "Cancelled" : "Pending"),
          updatedAt: now
        }));
        await batch.commit();
        if (msg) msg.textContent = "Site Visit status and originating module updated.";
        await load();
      } catch (error) {
        if (msg) msg.textContent = err(error);
      } finally {
        save.disabled = false;
      }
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

let servicePaymentsOnly = false;
let serviceMonthlyCollectionOnly = false;

async function getServiceTotalCollected() {
  const paymentSnap = await getDashboardSnapshot("payments");
  return paymentSnap.docs.map(doc => doc.data() || {})
    .filter(payment => payment.sourceType === "service" && payment.sourceRecordId)
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

async function getServiceOnlyBalance() {
  const [customerSnap, paymentSnap] = await Promise.all([
    getDashboardSnapshot("customers"),
    getDashboardSnapshot("payments")
  ]);
  const services = customerSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    .filter(item => String(item.moduleType || "").trim().toLowerCase() === "service" &&
      String(item.status || "").trim().toLowerCase() === "completed");
  const payments = paymentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    .filter(item => item.sourceType === "service" && item.sourceRecordId);
  return services.reduce((sum, service) => {
    const bill = Number(service.billAmount || service.serviceAmount || service.amount || 0);
    const savedPending = service.billPendingAmount != null ? Number(service.billPendingAmount) :
      (service.balanceAmount != null ? Number(service.balanceAmount) : bill);
    // The payment handler already reduces billPendingAmount in the Service record.
    // Use that saved pending value directly; subtracting payment documents again double-counts collections.
    return sum + Math.max(0, Math.min(bill, savedPending));
  }, 0);
}

async function getBalanceSummary() {
  const [projectSnap, paymentSnap, customerSnap] = await Promise.all([
    getDashboardSnapshot("projects"),
    getDashboardSnapshot("payments"),
    getDashboardSnapshot("customers")
  ]);
  const completedProjects = projectSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    .filter(project => String(project.status || "").trim().toLowerCase() === "completed");
  const completedServices = customerSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    .filter(service => String(service.moduleType || "").trim().toLowerCase() === "service" &&
      String(service.status || "").trim().toLowerCase() === "completed" &&
      Number(service.billAmount || service.serviceAmount || service.amount || 0) > 0);

  const totals = {};
  const ensure = name => {
    const key = String(name || "Unknown customer").trim() || "Unknown customer";
    if (!totals[key]) totals[key] = { customerName: key, projectAmount: 0, received: 0, serviceBalance: 0, balance: 0, details: [] };
    return totals[key];
  };

  completedProjects.forEach(project => {
    ensure(project.customerName).projectAmount += Number(project.value || project.amount || 0);
  });
  completedServices.forEach(service => {
    const item = ensure(service.customerName || service.name);
    const bill = Number(service.billAmount || service.serviceAmount || service.amount || 0);
    const pending = Number(service.billPendingAmount != null ? service.billPendingAmount : (service.balanceAmount != null ? service.balanceAmount : bill));
    item.serviceBalance += Math.max(0, Math.min(bill, pending));
  });

  const projectIds = new Set(completedProjects.map(project => project.id));
  paymentSnap.docs.forEach(doc => {
    const payment = { id: doc.id, ...doc.data() };
    // Service payments already reduce the service's saved billPendingAmount.
    if (payment.sourceType === "service" || payment.sourceRecordId) return;
    const linkedProject = payment.projectId && projectIds.has(payment.projectId);
    const legacyMatch = !payment.projectId && completedProjects.some(project =>
      String(project.customerName || "").trim().toLowerCase() === String(payment.customerName || "").trim().toLowerCase()
    );
    if (!linkedProject && !legacyMatch) return;
    const item = ensure(payment.customerName);
    item.received += Number(payment.amount || 0);
    item.details.push({ date: payment.date || "", amount: Number(payment.amount || 0), method: payment.method || "", reference: payment.reference || "", collectedBy: payment.collectedBy || "" });
  });

  return Object.values(totals).map(item => ({
    ...item,
    balance: Math.max(0, item.projectAmount - item.received) + item.serviceBalance
  })).filter(item => item.projectAmount > 0 || item.serviceBalance > 0 || item.received > 0)
    .sort((a, b) => b.balance - a.balance);
}

async function getAllProjectBalanceSummary() {
  const [projectSnap, paymentSnap] = await Promise.all([
    getDashboardSnapshot("projects"),
    getDashboardSnapshot("payments")
  ]);
  const payments = paymentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return projectSnap.docs.map(doc => {
    const project = { id: doc.id, ...doc.data() };
    const customerName = String(project.customerName || "Unknown customer").trim();
    const projectName = String(project.name || project.projectName || "Project").trim();
    const matched = payments.filter(payment => (payment.projectId && payment.projectId === project.id) || (!payment.projectId && customerName && String(payment.customerName || "").trim().toLowerCase() === customerName.toLowerCase()));
    const received = matched.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
    const projectAmount = Number(project.value || project.amount || 0);
    return { id: project.id, customerName, projectName, projectAmount, received, balance: Math.max(0, projectAmount - received), status: project.status || "" };
  }).filter(item => item.balance > 0).sort((a, b) => b.balance - a.balance);
}

async function getCompletedProjectPayments() {
  const [projectSnap, paymentSnap] = await Promise.all([
    getDashboardSnapshot("projects"),
    getDashboardSnapshot("payments")
  ]);
  const payments = paymentSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return projectSnap.docs.map(doc => {
    const project = { id: doc.id, ...doc.data() };
    if (String(project.status || "").trim().toLowerCase() !== "completed") return null;
    const customerName = String(project.customerName || "Unknown customer").trim();
    const projectName = String(project.name || project.projectName || "Project").trim();
    const matched = payments.filter(payment =>
      (payment.projectId && payment.projectId === project.id) ||
      (!payment.projectId && customerName && String(payment.customerName || "").trim().toLowerCase() === customerName.toLowerCase())
    );
    const received = matched.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
    const projectAmount = Number(project.value || project.amount || 0);
    return { id: project.id, customerName, projectName, projectAmount, received, balance: Math.max(0, projectAmount - received) };
  }).filter(Boolean).sort((a,b) => a.customerName.localeCompare(b.customerName));
}

async function renderMonthlySalesProjects() {
  const panel = el("monthlySalesDetails");
  const list = el("monthlySalesProjectList");
  if (!panel || !list || !company) return;
  panel.hidden = false;
  list.textContent = "Loading completed projects…";
  try {
    const snapshot = await getDashboardSnapshot("projects");
    const projects = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      .filter(project => String(project.status || "").trim().toLowerCase() === "completed")
      .sort((a, b) => String(localDateKey(b.completedAt || b.updatedAt || b.createdAt)).localeCompare(String(localDateKey(a.completedAt || a.updatedAt || a.createdAt))));
    if (!projects.length) {
      list.innerHTML = '<p>No completed projects yet.</p>';
      return;
    }
    const statuses = ["Enquiry", "Planning", "In progress", "Completed", "On hold"];
    const grouped = {};
    projects.forEach(project => {
      const date = localDateKey(project.completedAt || project.updatedAt || project.createdAt) || todayKey();
      const monthKey = date.slice(0, 7);
      if (!grouped[monthKey]) grouped[monthKey] = [];
      grouped[monthKey].push({ project, date });
    });
    list.innerHTML = Object.keys(grouped).sort((a, b) => b.localeCompare(a)).map(monthKey => {
      const monthProjects = grouped[monthKey];
      const monthTotal = monthProjects.reduce((sum, item) => sum + Number(item.project.value || item.project.amount || 0), 0);
      const [year, month] = monthKey.split("-").map(Number);
      const monthLabel = new Date(year, month - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
      const projectRows = monthProjects.map(({ project, date }) => {
        const edit = canUpdate("projects") ? `<button type="button" data-monthly-edit="${escapeHtml(project.id)}">Edit</button>` : "";
        const form = canUpdate("projects") ? `<form data-monthly-edit-form="${escapeHtml(project.id)}" hidden style="margin:10px 0;padding:12px;border:1px solid #dbe2ea;border-radius:8px;display:none;max-width:460px">
          <label style="display:block;margin:7px 0">Customer Name<input name="customerName" required value="${escapeHtml(project.customerName || "")}" style="display:block;width:100%;padding:8px;box-sizing:border-box"></label>
          <label style="display:block;margin:7px 0">Project Name<input name="name" required value="${escapeHtml(project.name || project.projectName || "")}" style="display:block;width:100%;padding:8px;box-sizing:border-box"></label>
          <label style="display:block;margin:7px 0">Project Amount (₹)<input name="value" type="number" min="0" step="0.01" required value="${Number(project.value || project.amount || 0)}" style="display:block;width:100%;padding:8px;box-sizing:border-box"></label>
          <label style="display:block;margin:7px 0">Project Status<select name="status" required style="display:block;width:100%;padding:8px;box-sizing:border-box">${statuses.map(status => `<option value="${status}" ${String(project.status || "") === status ? "selected" : ""}>${status}</option>`).join("")}</select></label>
          <label style="display:block;margin:7px 0">Completion Date<input name="completedDate" type="date" value="${escapeHtml(date)}" style="display:block;width:100%;padding:8px;box-sizing:border-box"></label>
          <button type="submit">Save Changes</button> <button type="button" data-monthly-cancel="${escapeHtml(project.id)}">Cancel</button><small data-monthly-msg style="display:block;margin-top:6px"></small>
        </form>` : "";
        return `<div class="record" style="margin:10px 0;padding:10px 0;border-bottom:1px solid #e5e7eb"><div class="record-info"><b>${escapeHtml(project.customerName || "Unknown customer")}</b><small>${escapeHtml(project.name || project.projectName || "Project")} · ₹${Number(project.value || project.amount || 0).toLocaleString("en-IN")} · Completed: ${escapeHtml(date)}</small></div><div class="record-actions">${edit}</div>${form}</div>`;
      }).join("");
      return `<section class="monthly-sales-month" style="margin:14px 0;padding:12px;border:1px solid #e2e8f0;border-radius:10px"><h3 style="margin:0 0 8px">${escapeHtml(monthLabel)} <span style="float:right">₹${monthTotal.toLocaleString("en-IN")}</span></h3>${projectRows}</section>`;
    }).join("");
    list.querySelectorAll("[data-monthly-edit]").forEach(button => button.onclick = () => {
      const form = list.querySelector(`[data-monthly-edit-form="${button.dataset.monthlyEdit}"]`);
      if (form) { form.hidden = !form.hidden; form.style.display = form.hidden ? "none" : "block"; }
    });
    list.querySelectorAll("[data-monthly-cancel]").forEach(button => button.onclick = () => {
      const form = list.querySelector(`[data-monthly-edit-form="${button.dataset.monthlyCancel}"]`);
      if (form) { form.hidden = true; form.style.display = "none"; }
    });
    list.querySelectorAll("[data-monthly-edit-form]").forEach(form => form.onsubmit = async event => {
      event.preventDefault();
      if (!canUpdate("projects")) return;
      const id = form.dataset.monthlyEditForm;
      const status = form.elements.status.value;
      const completedDate = form.elements.completedDate.value || todayKey();
      const save = form.querySelector('button[type="submit"]');
      const msg = form.querySelector("[data-monthly-msg]");
      save.disabled = true;
      if (msg) msg.textContent = "Saving…";
      try {
        const update = {
          customerName: form.elements.customerName.value.trim(),
          name: form.elements.name.value.trim(),
          value: Number(form.elements.value.value || 0),
          status,
          completedAt: String(status).trim().toLowerCase() === "completed" ? completedDate : null,
          updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        await db.collection("projects").doc(id).update(update);
        await updateMonthlySales();
        await load();
        await renderMonthlySalesProjects();
        if (String(status).trim().toLowerCase() !== "completed") alert("Project status updated. It has moved back to Active Projects.");
        else alert("Completed project details updated successfully.");
      } catch (error) {
        if (msg) msg.textContent = err(error);
        save.disabled = false;
      }
    });
  } catch (error) {
    list.textContent = err(error);
  }
}

async function renderMonthlyCollectionHistory() {
  const panel = el("monthlyCollectionDetails");
  const list = el("monthlyCollectionList");
  if (!panel || !list) return;
  panel.hidden = false;
  list.textContent = "Loading payments…";
  try {
    const snapshot = await getDashboardSnapshot("payments");
    const payments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    const grouped = {};
    payments.forEach(payment => {
      const monthKey = String(payment.date || "").slice(0, 7) || "Unknown";
      if (!grouped[monthKey]) grouped[monthKey] = new Map();
      // Combine all payments for the same customer within a month.
      // Prefer phone as the stable identity; fall back to a normalized name.
      const phoneKey = String(payment.phone || payment.customerPhone || "").replace(/\\D/g, "").slice(-10);
      const name = String(payment.customerName || "Customer").trim().replace(/\\s+/g, " ");
      const customerKey = phoneKey ? `phone:${phoneKey}` : `name:${name.toLowerCase()}`;
      const current = grouped[monthKey].get(customerKey) || { name, amount: 0, payments: [] };
      current.amount += Number(payment.amount || 0);
      if (!current.name && name) current.name = name;
      current.payments.push(payment);
      grouped[monthKey].set(customerKey, current);
    });
    const keys = Object.keys(grouped).sort((a, b) => b.localeCompare(a));
    if (!keys.length) { list.innerHTML = "<p>No customer payments recorded yet.</p>"; return; }
    list.innerHTML = keys.map(key => {
      const customers = Array.from(grouped[key].values()).sort((a, b) => a.name.localeCompare(b.name));
      const total = customers.reduce((sum, item) => sum + item.amount, 0);
      const label = key === "Unknown" ? key : new Date(Number(key.slice(0,4)), Number(key.slice(5,7))-1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
      return `<section class="monthly-sales-month" style="margin:14px 0;padding:14px;border:1px solid #e2e8f0;border-radius:12px;background:#fff">
        <h3 style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 12px;font-size:clamp(16px,4vw,20px)">
          <span>${escapeHtml(label)}</span><span style="white-space:nowrap">₹${total.toLocaleString("en-IN")}</span>
        </h3>
        ${customers.map((item, index) => `<details class="monthly-customer-payment" style="border-top:1px solid #edf0f4;padding:0">
          <summary style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 2px;cursor:pointer;list-style:none;touch-action:manipulation">
            <b style="min-width:0;flex:1;overflow-wrap:anywhere">${escapeHtml(item.name)}</b>
            <span style="display:flex;align-items:center;gap:8px;white-space:nowrap"><b>₹${item.amount.toLocaleString("en-IN")}</b><span aria-hidden="true">⌄</span></span>
          </summary>
          <div style="padding:2px 4px 12px 10px">
            ${item.payments.sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))).map(payment => `<div style="padding:10px;margin:6px 0;border-radius:9px;background:#f7f9fc;border:1px solid #e8edf3">
              <div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><b>₹${Number(payment.amount||0).toLocaleString("en-IN")}</b><span style="font-size:13px;color:#64748b">${escapeHtml(payment.date||"")}</span></div>
              <div style="margin-top:5px;font-size:13px;color:#475569">${escapeHtml(payment.method||"Payment method not specified")}${payment.projectName ? " · "+escapeHtml(payment.projectName) : ""}</div>
              ${payment.reference ? `<div style="margin-top:3px;font-size:12px;color:#64748b">Ref: ${escapeHtml(payment.reference)}</div>` : ""}
            </div>`).join("")}
          </div>
        </details>`).join("")}
      </section>`;
    }).join("");
  } catch (error) { list.textContent = err(error); }
}

async function updateMonthlyCollection() {
  const target = el("monthlyCollection");
  if (!target) return;
  try {
    const snapshot = await getDashboardSnapshot("payments");
    const month = todayKey().slice(0, 7);
    const total = snapshot.docs.reduce((sum, doc) => {
      const payment = doc.data();
      return String(payment.date || "").slice(0, 7) === month ? sum + Number(payment.amount || 0) : sum;
    }, 0);
    target.textContent = "₹" + total.toLocaleString("en-IN");
  } catch (error) { target.textContent = "–"; }
}

async function updateMonthlySales() {
  const target = el("monthlySales");
  if (!target || !company) return;
  try {
    const snapshot = await getDashboardSnapshot("projects");
    const month = todayKey().slice(0, 7);
    const total = snapshot.docs.reduce((sum, doc) => {
      const project = doc.data();
      if (String(project.status || "").trim().toLowerCase() !== "completed") return sum;
      const completionDate = localDateKey(project.completedAt || project.updatedAt || project.createdAt);
      if (!completionDate || completionDate.slice(0, 7) !== month) return sum;
      return sum + Number(project.value || project.amount || 0);
    }, 0);
    target.textContent = "₹" + total.toLocaleString("en-IN");
  } catch (error) {
    target.textContent = "–";
  }
}

async function load() {
  if (!user || !profile || !canRead(tab)) return;
  const thisLoad = ++loadVersion;
  const loadingTab = tab;
  const onlyRecent = recentFollowupsOnly;
  header();
  showMessage("Loading…");
  try {
    let query = db.collection(storageCollection(loadingTab)).where("companyId", "==", company);
    if (isServiceStaff()) {
      if (loadingTab === "service") query = query.where("moduleType", "==", "service");
      else if (loadingTab === "installations") query = query.where("moduleType", "==", "installation");
      else if (loadingTab === "completedService") query = query.where("moduleType", "==", "service").where("status", "==", "Completed");
      else if (loadingTab === "projects") query = query.where("moduleType", "==", "projects");
      else if (loadingTab === "followups") query = query.where("sourceModuleType", "in", ["service", "installation", "completedService", "installations"]);
    }
    const snapshot = await query.limit(300).get();
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    rows = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).filter(record => {
      if (loadingTab === "payments" && servicePaymentsOnly && record.sourceType !== "service") return false;
      const type = record.moduleType || (storageCollection(loadingTab) === "customers" ? "customer" : storageCollection(loadingTab) === "quotations" ? "quotation" : loadingTab);
      if (loadingTab === "leads" || loadingTab === "lost") return type === moduleType(loadingTab);
      // Older quotation conversions inherited moduleType:"quotation" from sourceData.
      // Keep those already-created customer/project records visible by their sourceQuotationId.
      if ((loadingTab === "customers" || loadingTab === "projects") && record.sourceQuotationId) return true;
      return type === moduleType(loadingTab);
    });
    if (loadingTab === "leads") rows = [];
    // Converted quotations are retained in Firestore for history and source links,
    // but are removed from the active Total Quotations register.
    if (loadingTab === "quotations") {
      rows = rows.filter(record => String(record.status || "").trim().toLowerCase() !== "converted" && !record.convertedAt);
    }
    if (loadingTab === "followups") {
      // Determine Quote / NoQuote from the actual Total Quotations register.
      const quotationSnapshot = await db.collection("quotations").where("companyId", "==", company).limit(500).get();
      const quotationRecords = quotationSnapshot.docs
        .map(doc => doc.data() || {})
        .filter(q => !q.moduleType || q.moduleType === "quotation");
      const normPhone = value => String(value || "").replace(/\D/g, "").slice(-10);
      const normName = value => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
      rows = await Promise.all(rows.map(async record => {
        const currentAddress = record.address || record.siteAddress || record.serviceAddress || record.customerAddress || "";
        try {
          let source = null;
          const sourceId = record.sourceRecordId || record.sourceLeadId || "";
          if (sourceId) {
            const sourceCollection = record.sourceCollection || "customers";
            const sourceDoc = await db.collection(sourceCollection).doc(sourceId).get();
            if (sourceDoc.exists) source = sourceDoc.data() || {};
          }
          // Older follow-up records may not have a sourceRecordId. Match by phone
          // so their saved customer address can still be displayed.
          if (!source && record.phone) {
            const match = await db.collection("customers").where("companyId", "==", company).where("phone", "==", record.phone).limit(1).get();
            if (!match.empty) source = match.docs[0].data() || {};
          }
          const sourceAddress = source && (source.address || source.siteAddress || source.serviceAddress || source.customerAddress) || "";
          const address = currentAddress || sourceAddress;
          const customerPhone = normPhone(record.phone || (source && source.phone));
          const customerName = normName(record.customerName || record.name || (source && (source.customerName || source.name)));
          // Quote status is based ONLY on a real record in Total Quotations.
          // Ignore follow-up quotationStatus / completed flags; they are not proof
          // that a quotation exists in the quotations collection.
          const hasQuotation = quotationRecords.some(q => {
            const qPhone = normPhone(q.phone || q.mobile || q.customerPhone || q.phoneNumber);
            const qName = normName(q.customerName || q.name || q.clientName);
            const phoneMatch = Boolean(customerPhone && qPhone && customerPhone === qPhone);
            const nameMatch = Boolean(customerName && qName && customerName === qName);
            return phoneMatch || nameMatch;
          });
          return { ...record, ...(address ? { address, siteAddress: record.siteAddress || (source && source.siteAddress) || address } : {}), followupStatus: hasQuotation ? "Quote" : "NoQuote" };
        } catch (_) { return { ...record, followupStatus: "NoQuote" }; }
      }));
    }
    if (loadingTab === "customers") {
      // Mark only customers that already have a quotation; keep New Quote available for all others.
      const quotationSnapshot = await db.collection("quotations").where("companyId", "==", company).limit(500).get();
      const quotationRecords = quotationSnapshot.docs
        .map(doc => doc.data() || {})
        .filter(q => !q.moduleType || q.moduleType === "quotation");
      const normPhone = value => String(value || "").replace(/\D/g, "").slice(-10);
      const normName = value => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
      rows = rows.map(record => {
        const phone = normPhone(record.phone || record.mobile || record.customerPhone || record.phoneNumber);
        const name = normName(record.customerName || record.name || record.clientName);
        const hasQuotation = quotationRecords.some(q => {
          const qPhone = normPhone(q.phone || q.mobile || q.customerPhone || q.phoneNumber);
          const qName = normName(q.customerName || q.name || q.clientName);
          return Boolean((phone && qPhone && phone === qPhone) || (name && qName && name === qName));
        });
        return { ...record, hasQuotation };
      });
    }
    if (loadingTab === "projects") rows = rows.filter(record => !["completed", "lost"].includes(String(record.status || "").trim().toLowerCase()));
    if (loadingTab === "completedProjects") rows = rows.filter(record => String(record.status || "").trim().toLowerCase() === "completed");
    if (loadingTab === "completedService") rows = rows.filter(record => String(record.status || "").trim().toLowerCase() === "completed");
    // Site Visit active list: completed/cancelled visits remain in Firestore and source-module history, but leave the active Site Visit list.
    if (loadingTab === "siteVisits") rows = rows.filter(record => !["completed", "cancelled"].includes(String(record.visitStatus || record.status || "").trim().toLowerCase()));
    if (["service", "installations", "orders"].includes(loadingTab)) rows = rows.filter(record => String(record.status || "").trim().toLowerCase() !== "completed");
    if (loadingTab === "followups") {
      if (onlyRecent) {
        rows = rows.filter(record => {
          const status = String(record.status || "").trim().toLowerCase();
          const due = localDateKey(record.dueDate || record.nextFollowUpDate);
          const clearedToday = localDateKey(record.todayFollowupCompletedDate) === todayKey();
          return due === todayKey() && status !== "completed" && !clearedToday;
        });
      }

      // De-duplicate both the full Follow-ups register and Today's Follow-ups.
      // Phone is the strongest identifier; if absent, use normalized customer name.
      const normalizeFollowupPhone = value => String(value || "").replace(/\\D/g, "").slice(-10);
      const normalizeFollowupName = value => String(value || "").trim().toLowerCase().replace(/\\s+/g, " ");
      const recordTime = value => {
        if (!value) return 0;
        if (typeof value.toDate === "function") return value.toDate().getTime();
        const parsed = new Date(value).getTime();
        return Number.isFinite(parsed) ? parsed : 0;
      };
      const uniqueFollowups = [];
      rows.forEach(record => {
        const phone = normalizeFollowupPhone(record.phone || record.mobile || record.customerPhone || record.phoneNumber);
        const name = normalizeFollowupName(record.customerName || record.name || record.clientName);
        const existingIndex = uniqueFollowups.findIndex(existing => {
          const existingPhone = normalizeFollowupPhone(existing.phone || existing.mobile || existing.customerPhone || existing.phoneNumber);
          const existingName = normalizeFollowupName(existing.customerName || existing.name || existing.clientName);
          return Boolean((name && existingName && name === existingName) ||
            (!name && !existingName && phone && existingPhone && phone === existingPhone));
        });
        if (existingIndex === -1) {
          uniqueFollowups.push(record);
        } else {
          const existing = uniqueFollowups[existingIndex];
          if (recordTime(record.updatedAt) > recordTime(existing.updatedAt) ||
              (recordTime(record.updatedAt) === recordTime(existing.updatedAt) &&
               recordTime(record.createdAt) > recordTime(existing.createdAt))) {
            uniqueFollowups[existingIndex] = record;
          }
        }
      });
      rows = uniqueFollowups;
      if (onlyRecent) {
        if (el("title")) el("title").textContent = "Today's Follow-ups";
        if (el("hint")) el("hint").textContent = "All categories due today. Use New Quote, Lost or Add Next Follow-up Date to move the customer to the next stage.";
      }
    }
    if (thisLoad !== loadVersion || loadingTab !== tab) return;
    render();

    for (const [collection, countId] of [["leads", "newLeads"], ["customers", "customers"], ["siteVisits", "siteVisits"], ["followups", "followups"], ["projects", "projects"], ["quotations", "quotations"], ["payments", "payments"], ["lost", "lost"], ["service", "service"], ["completedService", "completedService"], ["completedProjects", "completedProjects"], ["installations", "installations"], ["orders", "orders"], ["priceList", "priceList"]]) {
      if (!canRead(collection) || !el(countId)) continue;
      try {
        const countSnapshot = await getDashboardSnapshot(storageCollection(collection));
        const countDocs = countSnapshot.docs.filter(doc => { const d = doc.data(); const type = d.moduleType || (storageCollection(collection) === "customers" ? "customer" : storageCollection(collection) === "quotations" ? "quotation" : collection); if ((collection === "customers" || collection === "projects") && d.sourceQuotationId) return true; return type === moduleType(collection); });
        if (collection === "followups") {
          const uniqueCustomerCount = docs => {
            const seen = new Set();
            docs.forEach(doc => {
              const data = doc.data() || {};
              const name = String(data.customerName || data.name || data.clientName || "").trim().toLowerCase().replace(/\\s+/g, " ");
              const phone = String(data.phone || data.mobile || data.customerPhone || data.phoneNumber || "").replace(/\\D/g, "").slice(-10);
              const key = name ? `name:${name}` : (phone ? `phone:${phone}` : `id:${doc.id}`);
              seen.add(key);
            });
            return seen.size;
          };
          // Use the same quotation matching as the Follow-ups list. A customer
          // with a real quotation is hidden from the active Follow-ups list,
          // so it must not be included in either Dashboard follow-up count.
          const quotationSnapshot = await db.collection("quotations").where("companyId", "==", company).limit(500).get();
          const quotationRecords = quotationSnapshot.docs
            .map(doc => doc.data() || {})
            .filter(q => !q.moduleType || q.moduleType === "quotation");
          const normPhone = value => String(value || "").replace(/\\D/g, "").slice(-10);
          const normName = value => String(value || "").trim().toLowerCase().replace(/\\s+/g, " ");
          const activeFollowupDocs = countDocs.filter(doc => {
            const data = doc.data() || {};
            const status = String(data.status || "").trim().toLowerCase();
            const followupStatus = String(data.followupStatus || "").trim().toLowerCase();
            return !["lost", "completed"].includes(status) &&
              !["lost", "completed"].includes(followupStatus) && !data.lostAt;
          });
          const visibleFollowupDocs = activeFollowupDocs.filter(doc => {
            const data = doc.data() || {};
            const followupStatus = String(data.followupStatus || "").trim().toLowerCase();
            if (["quote", "quoted"].includes(followupStatus)) return false;
            const phone = normPhone(data.phone || data.mobile || data.customerPhone || data.phoneNumber);
            const name = normName(data.customerName || data.name || data.clientName);
            const hasQuotation = quotationRecords.some(q => {
              const qPhone = normPhone(q.phone || q.mobile || q.customerPhone || q.phoneNumber);
              const qName = normName(q.customerName || q.name || q.clientName);
              return Boolean((phone && qPhone && phone === qPhone) || (name && qName && name === qName));
            });
            return !hasQuotation;
          });
          if (el("followupCustomers")) el("followupCustomers").textContent = uniqueCustomerCount(visibleFollowupDocs);
          // Today's Follow-ups includes any active follow-up with today's due date,
          // even when it originated from a quotation or another module/card.
          const todayDocs = activeFollowupDocs.filter(doc => {
            const data = doc.data() || {};
            const status = String(data.status || "").trim().toLowerCase();
            const due = localDateKey(data.dueDate || data.nextFollowUpDate);
            const clearedToday = localDateKey(data.todayFollowupCompletedDate) === todayKey();
            return due === todayKey() && status !== "completed" && !clearedToday;
          });
          el(countId).textContent = uniqueCustomerCount(todayDocs);
        } else if (collection === "quotations") {
          el(countId).textContent = countDocs.filter(doc => {
            const data = doc.data() || {};
            return String(data.status || "").trim().toLowerCase() !== "converted" && !data.convertedAt;
          }).length;
        } else if (collection === "payments") {
          // Match the Payments page: count only customers with an outstanding project balance.
          const projectSnapshot = await getDashboardSnapshot(storageCollection("projects"));
          const projectDocs = projectSnapshot.docs.filter(doc => {
            const data = doc.data() || {};
            return !["lost", "cancelled"].includes(String(data.status || "").trim().toLowerCase());
          });
          const projectRows = projectDocs.map(doc => ({ id: doc.id, ...(doc.data() || {}) }));
          const normPaymentCustomer = value => String(value || "").trim().toLowerCase().replace(/\\s+/g, " ");
          const customerBalances = new Map();
          projectRows.forEach(project => {
            const customerName = project.customerName || project.name || project.projectName || "Unknown customer";
            const key = normPaymentCustomer(customerName);
            const group = customerBalances.get(key) || { amount: 0, paid: 0 };
            group.amount += Number(project.value || project.amount || 0);
            customerBalances.set(key, group);
          });
          countDocs.forEach(doc => {
            const payment = doc.data() || {};
            let key = "";
            if (payment.projectId) {
              const project = projectRows.find(item => item.id === payment.projectId);
              if (project) key = normPaymentCustomer(project.customerName || project.name || project.projectName);
            }
            if (!key) key = normPaymentCustomer(payment.customerName || payment.name || payment.clientName);
            if (key && customerBalances.has(key)) {
              customerBalances.get(key).paid += Number(payment.amount || 0);
            }
          });
          el(countId).textContent = Array.from(customerBalances.values())
            .filter(group => Math.max(0, group.amount - group.paid) > 0).length;
        } else if (collection === "leads") {
          el(countId).textContent = "0";
        } else if (collection === "projects") {
          el(countId).textContent = countDocs.filter(doc => !["completed", "lost"].includes(String(doc.data().status || "").trim().toLowerCase())).length;
        } else if (collection === "completedProjects" || collection === "completedService") {
          el(countId).textContent = countDocs.filter(doc => String(doc.data().status || "").trim().toLowerCase() === "completed").length;
        } else if (collection === "siteVisits") {
          // Match the Site Visit active list: completed/cancelled records remain in Firestore history,
          // but are excluded from the Dashboard active count.
          el(countId).textContent = countDocs.filter(doc => {
            const data = doc.data() || {};
            const status = String(data.visitStatus || data.status || "Planned").trim().toLowerCase();
            return !["completed", "cancelled"].includes(status);
          }).length;
        } else if (["service", "installations", "orders"].includes(collection)) {
          el(countId).textContent = countDocs.filter(doc => String(doc.data().status || "").trim().toLowerCase() !== "completed").length;
        } else {
          el(countId).textContent = countDocs.length;
        }
      } catch (e) {
        el(countId).textContent = "–";
      }
    }
    if (el("serviceTotalCollectionAmount")) {
      try {
        const serviceCollected = await getServiceTotalCollected();
        el("serviceTotalCollectionAmount").textContent = "₹" + serviceCollected.toLocaleString("en-IN");
      } catch (e) {
        el("serviceTotalCollectionAmount").textContent = "–";
      }
    }
    if (el("serviceBalanceAmount")) {
      try {
        const serviceBalance = await getServiceOnlyBalance();
        el("serviceBalanceAmount").textContent = "₹" + serviceBalance.toLocaleString("en-IN");
      } catch (e) {
        el("serviceBalanceAmount").textContent = "–";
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

const clearBusinessDataButton = document.getElementById("clearBusinessData");
if (clearBusinessDataButton) clearBusinessDataButton.addEventListener("click", clearAllBusinessRecords);


// Staff cashbook: customer collections, funds issued, expenses and returns.
const staffAccountsCard = el("staffAccountsCard");
let staffAccountPeople = [];
function openStaffAccounts() {
  if (!user || !profile || !["admin", "manager", "staff"].includes(role())) return;
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  if (staffPanel) staffPanel.hidden = true;
  if (el("myProfilePanel")) el("myProfilePanel").hidden = true;
  el("staffAccountsPanel").hidden = false;
  el("staffAccountsTitle").textContent = isAdmin() ? "Staff Accounts – All Staff" : "My Accounts";
  el("staffAccountPersonWrap").hidden = !isAdmin();
  el("staffAccountType").innerHTML = isAdmin()
    ? '<option value="collection">Customer Collection</option><option value="issued">Amount Given to Staff</option><option value="expense">Staff Expense</option><option value="returned">Amount Returned to Company</option>'
    : '<option value="collection">Customer Collection</option><option value="expense">Staff Expense</option>';
  el("staffAccountDate").value = todayKey();
  loadStaffAccounts();
}
async function loadStaffAccounts() {
  const list = el("staffAccountsList"), summary = el("staffAccountsSummary");
  list.textContent = "Loading accounts…";
  try {
    if (isAdmin()) {
      const usersSnap = await db.collection("users").where("companyId", "==", company).get();
      staffAccountPeople = usersSnap.docs.map(d => ({ id:d.id, ...d.data() })).filter(x => x.id !== OWNER_UID && x.active !== false && x.role === "staff");
      el("staffAccountPerson").innerHTML = staffAccountPeople.map(x => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.name || x.email || "Staff")}</option>`).join("");
    } else {
      staffAccountPeople = [{ id:user.uid, ...profile }];
    }
    let query = db.collection("staffTransactions").where("companyId", "==", company);
    if (!isAdmin()) query = query.where("staffUid", "==", user.uid);
    const snap = await query.get();
    const items = snap.docs.map(d => ({id:d.id,...d.data()})).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
    const total = type => items.filter(x=>x.type===type).reduce((n,x)=>n+Number(x.amount||0),0);
    const collected=total("collection"), issued=total("issued"), expense=total("expense"), returned=total("returned");
    const cards = isAdmin() ? [["Total Collection",collected],["Given to Staff",issued],["Staff Expenses",expense],["Returned to Company",returned],["Staff-held Balance",collected+issued-expense-returned]] : [["My Collection",collected],["Amount Given",issued],["My Expenses",expense],["Returned",returned],["My Cash Balance",collected+issued-expense-returned]];
    summary.innerHTML = cards.map(([label,value])=>`<div class="stat-card"><small>${label}</small><strong>₹${Number(value).toLocaleString("en-IN")}</strong></div>`).join("");
    list.innerHTML = items.length ? items.map(x=>`<div style="padding:11px;border:1px solid #dbe2ea;border-radius:9px;margin:8px 0"><b>${escapeHtml(x.staffName||"Staff")}</b> · ${escapeHtml(({collection:"Customer Collection",issued:"Amount Given to Staff",expense:"Staff Expense",returned:"Returned to Company"})[x.type]||x.type)}<div>₹${Number(x.amount||0).toLocaleString("en-IN")} · ${escapeHtml(x.date||"—")}</div>${x.customerName?`<div>Customer: ${escapeHtml(x.customerName)}</div>`:""}<div>${escapeHtml(x.details||"")}</div><small>${escapeHtml(x.mode||"")}${x.reference?" · "+escapeHtml(x.reference):""}</small></div>`).join("") : '<p class="muted">No account entries yet.</p>';
  } catch(e) { list.textContent = "Could not load staff accounts: "+err(e); }
}
if (staffAccountsCard) {
  const open = () => openStaffAccounts();
  staffAccountsCard.onclick = open;
  staffAccountsCard.onkeydown = e => { if(e.key==="Enter"||e.key===" "){e.preventDefault();open();} };
}
if (el("closeStaffAccounts")) el("closeStaffAccounts").onclick = () => { el("staffAccountsPanel").hidden=true; if(dashboardPanel) dashboardPanel.hidden=false; if(dashboardTabs) dashboardTabs.hidden=false; };
if (el("staffAccountForm")) el("staffAccountForm").onsubmit = async e => {
  e.preventDefault();
  const type=el("staffAccountType").value, staffUid=isAdmin()?el("staffAccountPerson").value:user.uid;
  const person=staffAccountPeople.find(x=>x.id===staffUid) || (staffUid===user.uid?profile:null);
  if(!person) { el("staffAccountMsg").textContent="Select a staff member."; return; }
  if(!isAdmin() && !["collection","expense"].includes(type)) { el("staffAccountMsg").textContent="Not allowed."; return; }
  const amount=Number(el("staffAccountAmount").value);
  if(!(amount>0)) { el("staffAccountMsg").textContent="Enter a valid amount."; return; }
  const save=el("staffAccountForm").querySelector('button[type="submit"]'); save.disabled=true;
  try {
    await db.collection("staffTransactions").add({companyId:company,staffUid,staffName:person.name||user.email||"Staff",type,amount,date:el("staffAccountDate").value,customerName:type==="collection"?el("staffAccountCustomer").value.trim():"",details:el("staffAccountDetails").value.trim(),mode:el("staffAccountMode").value,reference:el("staffAccountReference").value.trim(),createdBy:user.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    el("staffAccountForm").reset(); el("staffAccountDate").value=todayKey(); el("staffAccountMsg").textContent="Entry saved."; await loadStaffAccounts();
  } catch(e) { el("staffAccountMsg").textContent=err(e); }
  finally { save.disabled=false; }
};

// Admin-only Staff Management. Staff credentials are created in a secondary
// Firebase Auth app so the signed-in Admin session is never replaced.
const staffTabButton = el("staffManagementTab");
const staffPanel = el("staffManagementPanel");
const staffForm = el("staffForm");
let editingStaffUid = "";
function showStaffPanel() {
  if (!isAdmin()) return;
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  if (staffPanel) staffPanel.hidden = false;
  if (backBtn) backBtn.style.display = "inline-block";
  loadStaffList();
}
function hideStaffPanel() {
  if (staffPanel) staffPanel.hidden = true;
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  if (backBtn) backBtn.style.display = "none";
}
async function loadStaffList() {
  const list = el("staffList"); if (!list || !isAdmin()) return;
  list.textContent = "Loading staff…";
  try {
    const snap = await db.collection("users").where("companyId", "==", company).get();
    const staff = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(x => x.id !== OWNER_UID);
    if (!staff.length) { list.innerHTML = '<p class="muted">No staff accounts created yet.</p>'; return; }
    list.innerHTML = staff.map(x => `<div style="padding:12px;border:1px solid #dbe2ea;border-radius:10px;margin:8px 0"><b>${escapeHtml(x.name || "Staff")}</b><div class="actions" style="margin-top:8px"><button type="button" data-staff-edit="${escapeHtml(x.id)}">Edit</button><button type="button" data-staff-toggle="${escapeHtml(x.id)}">${x.active === false ? "Activate" : "Deactivate"}</button><button type="button" data-staff-delete="${escapeHtml(x.id)}" class="danger">Delete</button></div></div>`).join("");
    list.querySelectorAll("[data-staff-edit]").forEach(b => b.onclick = () => {
      const x = staff.find(v => v.id === b.dataset.staffEdit); if (!x) return;
      editingStaffUid = x.id;
      el("staffName").value = x.name || ""; el("staffPhone").value = x.phone || "";
      el("staffEmail").value = x.email || ""; el("staffEmail").disabled = true;
      el("staffDepartment").value = x.department || "Office";
      el("staffPassword").required = false; el("staffPassword").value = "";
      el("staffPasswordWrap").hidden = true; el("staffForm").hidden = false;
      el("staffMsg").textContent = "Editing staff details. Email and login password are not changed.";
    });
    list.querySelectorAll("[data-staff-toggle]").forEach(b => b.onclick = async () => {
      const x = staff.find(v => v.id === b.dataset.staffToggle); if (!x) return;
      const active = x.active === false;
      if (!confirm(`${active ? "Activate" : "Deactivate"} ${x.name || "this staff account"}?`)) return;
      try { await db.collection("users").doc(x.id).update({ active, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }); await loadStaffList(); }
      catch (e) { alert("Could not update staff: " + err(e)); }
    });
    list.querySelectorAll("[data-staff-delete]").forEach(b => b.onclick = async () => {
      const x = staff.find(v => v.id === b.dataset.staffDelete); if (!x || !isAdmin()) return;
      if (x.id === OWNER_UID) { alert("The Owner account cannot be deleted."); return; }
      const confirmed = confirm(`Delete ${x.name || "this staff"} profile? This removes their Prakruthi app access. This action cannot be undone.`);
      if (!confirmed) return;
      try {
        await db.collection("users").doc(x.id).delete();
        await loadStaffList();
        if (el("staffMsg")) el("staffMsg").textContent = "Staff profile deleted. Firebase Authentication login credential may still remain; remove it from Firebase Authentication or use an Admin SDK backend for complete account deletion.";
      } catch (e) { alert("Could not delete staff profile: " + err(e)); }
    });
  } catch (e) { list.textContent = "Could not load staff: " + err(e); }
}
if (staffTabButton) staffTabButton.onclick = showStaffPanel;
function showMyProfile() {
  if (!user || !profile) return;
  if (dashboardPanel) dashboardPanel.hidden = false;
  if (dashboardTabs) dashboardTabs.hidden = false;
  if (staffPanel) staffPanel.hidden = true;
  const panel = el("myProfilePanel"), details = el("myProfileDetails");
  if (!panel || !details) return;
  details.innerHTML = `<div style="display:grid;gap:10px;padding:12px 0"><div><b>Name:</b> ${escapeHtml(profile.name || "—")}</div><div><b>Mobile:</b> ${escapeHtml(profile.phone || "—")}</div><div><b>Email:</b> ${escapeHtml(profile.email || user.email || "—")}</div><div><b>Department:</b> ${escapeHtml(profile.department || "—")}</div><div><b>Role:</b> ${escapeHtml(role())}</div><div><b>Account Status:</b> ${profile.active === false ? "Inactive" : "Active"}</div></div>`;
  panel.hidden = false;
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}
function hideMyProfile() { if (el("myProfilePanel")) el("myProfilePanel").hidden = true; }
if (el("myProfileCard")) {
  const openProfile = () => showMyProfile();
  el("myProfileCard").onclick = openProfile;
  el("myProfileCard").onkeydown = event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProfile(); } };
}
if (el("closeMyProfile")) el("closeMyProfile").onclick = hideMyProfile;
if (el("staffManagementCard")) {
  const openStaffManagement = () => showStaffPanel();
  el("staffManagementCard").onclick = openStaffManagement;
  el("staffManagementCard").onkeydown = event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openStaffManagement(); }
  };
}
if (el("staffAddBtn")) el("staffAddBtn").onclick = () => {
  if (!isAdmin()) return;
  editingStaffUid = ""; staffForm.reset(); el("staffEmail").disabled = false;
  el("staffPassword").required = true; el("staffPasswordWrap").hidden = false;
  el("staffMsg").textContent = ""; staffForm.hidden = false;
};
if (el("staffCancel")) el("staffCancel").onclick = () => { staffForm.hidden = true; editingStaffUid = ""; };
if (staffForm) staffForm.onsubmit = async e => {
  e.preventDefault(); if (!isAdmin()) { alert("Only Admin can manage staff."); return; }
  const name = el("staffName").value.trim(), phone = el("staffPhone").value.trim();
  const email = staffLoginEmail(name), department = el("staffDepartment").value;
  el("staffEmail").value = email;
  const save = staffForm.querySelector('button[type="submit"]'); save.disabled = true;
  try {
    if (editingStaffUid) {
      await db.collection("users").doc(editingStaffUid).update({ name, phone, department, role: department === "Admin" ? "admin" : "staff", updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
    } else {
      const password = el("staffPassword").value;
      if (password.length < 6) throw new Error("Temporary password must be at least 6 characters.");
      const secondaryName = "prakruthi-staff-account-creator";
      const secondary = firebase.apps.find(a => a.name === secondaryName) || firebase.initializeApp(firebaseConfig, secondaryName);
      const credential = await secondary.auth().createUserWithEmailAndPassword(email, password);
      try {
        await db.collection("users").doc(credential.user.uid).set({ companyId: company, active: true, role: department === "Admin" ? "admin" : "staff", department, name, phone, email, createdAt: firebase.firestore.FieldValue.serverTimestamp(), updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
      } catch (writeError) {
        try { await credential.user.delete(); } catch (_) {}
        throw writeError;
      } finally { try { await secondary.auth().signOut(); } catch (_) {} }
    }
    staffForm.hidden = true; staffForm.reset(); editingStaffUid = ""; el("staffEmail").disabled = false;
    el("staffMsg").textContent = "Staff profile saved."; await loadStaffList();
  } catch (e) { el("staffMsg").textContent = err(e); }
  finally { save.disabled = false; }
};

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
    const adminTools = document.getElementById("adminDataTools");
    if (adminTools) adminTools.hidden = !isAdmin();
    if (profile.companyId !== company || profile.active !== true || !["admin", "manager", "staff"].includes(role())) {
      throw new Error("Your account is inactive or has no valid Prakruthi role. Contact Admin.");
    }
    updateDashboard();
    if (!isServiceStaff()) {
      updateMonthlySales();
      updateMonthlyCollection();
    }
    await load();
  } catch (e) {
    showMessage(err(e));
    await auth.signOut();
    if (el("loginmsg")) el("loginmsg").textContent = err(e);
  }
});

const isNativeCapacitorApp = !!(window.Capacitor &&
  typeof window.Capacitor.isNativePlatform === "function" &&
  window.Capacitor.isNativePlatform());
if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !isNativeCapacitorApp) {
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
    .then(registration => registration.update())
    .catch(() => {});
}

// Dashboard cards: each card opens only its own destination.
const monthlySalesCard = el("monthlySalesCard");
const monthlyCollectionCard = el("monthlyCollectionCard");
const monthlySalesDetails = el("monthlySalesDetails");
const monthlyCollectionDetails = el("monthlyCollectionDetails");
function closeDashboardHistories() {
  if (monthlySalesDetails) monthlySalesDetails.hidden = true;
  if (monthlyCollectionDetails) monthlyCollectionDetails.hidden = true;
}
if (monthlySalesCard) {
  monthlySalesCard.onclick = event => { event.stopPropagation(); closeDashboardHistories(); renderMonthlySalesProjects(); };
  monthlySalesCard.onkeydown = event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.stopPropagation(); closeDashboardHistories(); renderMonthlySalesProjects(); } };
}
if (monthlyCollectionCard) {
  monthlyCollectionCard.onclick = event => { event.stopPropagation(); closeDashboardHistories(); renderMonthlyCollectionHistory(); };
  monthlyCollectionCard.onkeydown = event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.stopPropagation(); closeDashboardHistories(); renderMonthlyCollectionHistory(); } };
}
if (el("closeMonthlySales")) el("closeMonthlySales").onclick = () => { if (monthlySalesDetails) monthlySalesDetails.hidden = true; };
if (el("closeMonthlyCollection")) el("closeMonthlyCollection").onclick = () => { if (monthlyCollectionDetails) monthlyCollectionDetails.hidden = true; };

// Dashboard card navigation
const dashboardPanel = el("records") ? el("records").closest(".panel") : null;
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
  document.body.classList.toggle("service-module-active", collection === "service");
  if (!defs[collection] || !canRead(collection)) return;
  // Any normal module navigation must close both dashboard history overlays.
  closeDashboardHistories();
  if (monthlyCollectionDetails) monthlyCollectionDetails.setAttribute("hidden", "");
  if (monthlySalesDetails) monthlySalesDetails.setAttribute("hidden", "");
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
// Robustly close dashboard history panels after any navigation tab click.
function hideHistoryAfterNavigation(event) {
  const target = event.target;
  const tabButton = target && target.closest ? target.closest("#tabs button[data-tab]") : null;
  if (!tabButton) return;
  closeDashboardHistories();
  // Run after existing tab handlers so no earlier handler can leave a history panel open.
  requestAnimationFrame(() => {
    closeDashboardHistories();
    if (monthlyCollectionDetails) monthlyCollectionDetails.setAttribute("hidden", "");
    if (monthlySalesDetails) monthlySalesDetails.setAttribute("hidden", "");
  });
}
document.addEventListener("pointerdown", hideHistoryAfterNavigation, true);
document.addEventListener("click", hideHistoryAfterNavigation, true);

// Close dashboard history overlays whenever a normal module tab is selected.
document.querySelectorAll("nav button[data-tab]").forEach(button => {
  button.addEventListener("click", () => closeDashboardHistories());
});

const adminServiceCategory = el("adminServiceCategory");
const adminGeneralCategory = el("adminGeneralCategory");
const adminDashboardBack = el("adminDashboardBack");
if (adminServiceCategory) adminServiceCategory.onclick = () => {
  if (!isAdmin()) return;
  adminDashboardView = "service";
  updateDashboard();
};
if (adminGeneralCategory) adminGeneralCategory.onclick = () => {
  if (!isAdmin()) return;
  adminDashboardView = "general";
  updateDashboard();
};
if (adminDashboardBack) adminDashboardBack.onclick = () => {
  if (!isAdmin()) return;
  adminDashboardView = "home";
  updateDashboard();
};

document.querySelectorAll(".stat-card[data-open-tab]").forEach(card => {
  card.style.cursor = "pointer";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  const openCard = () => {
    servicePaymentsOnly = false;
    serviceMonthlyCollectionOnly = card.id === "serviceTotalCollectionCard";
    closeDashboardHistories();
    openModule(card.dataset.openTab, card.dataset.recentOnly === "true");
  };
  card.onclick = event => {
    event.stopPropagation();
    openCard();
  };
  card.onkeydown = event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      openCard();
    }
  };
});
backBtn.onclick = () => {
  if (staffPanel) staffPanel.hidden = true;
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  backBtn.style.display = "none";
  if (el("recordform")) el("recordform").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

