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
  customers: { title: "Customers", hint: "Customer contact records", fields: [["name", "Customer name", "text", 1], ["phone", "Phone", "tel", 1], ["email", "Email", "email"], ["address", "Address", "textarea"], ["service", "Interested service", "text"], ["notes", "Notes", "textarea"]] },
 followups: {
  title: "Follow-ups",
  hint: "Next actions and reminders",
  fields: [
    ["customerName", "Customer name", "text", 1],
    ["phone", "Phone", "tel"],
    ["dueDate", "Next follow-up date", "date", 1],
    ["reminder", "Reminder", "datetime-local"],
    ["status", "Status", "select", 1, ["Pending", "In Progress", "Completed"]],
    ["notes", "Remarks", "textarea"]
  ]
},
  projects: { title: "Projects", hint: "Track project work", fields: [["name", "Project name", "text", 1], ["customerName", "Customer name", "text", 1], ["siteAddress", "Site address", "textarea"], ["startDate", "Start date", "date"], ["status", "Status", "select", 1, ["Enquiry", "Planning", "In progress", "Completed", "On hold"]], ["value", "Project value (INR)", "number"]] },
  quotations: { title: "Quotations", hint: "Quotation register", fields: [["quotationNo", "Quotation number", "text", 1], ["customerName", "Customer name", "text", 1], ["date", "Date", "date", 1], ["amount", "Amount (INR)", "number", 1], ["status", "Status", "select", 1, ["Draft", "Sent", "Approved", "Rejected"]], ["notes", "Notes", "textarea"]] },
  payments: { title: "Payments", hint: "Record received payments", fields: [["customerName", "Customer name", "text", 1], ["projectName", "Project name", "text"], ["amount", "Amount received (INR)", "number", 1], ["date", "Payment date", "date", 1], ["method", "Method", "select", 0, ["UPI", "Bank transfer", "Cash", "Cheque", "Other"]], ["reference", "Transaction reference", "text"]] }
};

let tab = "customers", user = null, profile = null, rows = [];
const el = id => document.getElementById(id);
const coll = () => db.collection(tab);

function err(e) {
  if (e.code === "auth/invalid-credential") return "Email or password is incorrect.";
  if (e.code === "auth/too-many-requests") return "Too many attempts. Try later.";
  if (e.code === "permission-denied") return "Access denied by Firestore security rules.";
  return e.message || "An unexpected error occurred.";
}
function role() { return user && user.uid === OWNER_UID ? "admin" : (profile && profile.role) || ""; }
function isAdmin() { return role() === "admin"; }
function isManager() { return isAdmin() || role() === "manager"; }
function canRead(c) {
  if (isManager()) return true;
  return role() === "staff" && ["customers", "followups", "projects"].includes(c);
}
function canCreate(c) {
  if (isAdmin()) return true;
  if (role() === "manager") return ["customers", "followups", "projects", "quotations"].includes(c);
  return role() === "staff" && c === "followups";
}
function canUpdate(c) { return canCreate(c); }
function canDelete(c) { return isManager() && c !== "payments" ? true : isAdmin(); }
function showMessage(message) { if (el("records")) el("records").textContent = message; }
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}
function configureNavigation() {
  document.querySelectorAll("nav button[data-tab]").forEach(button => {
    const collection = button.dataset.tab;
    button.hidden = !canRead(collection);
    button.onclick = () => {
      if (!canRead(collection)) return;
      tab = collection;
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

auth.onAuthStateChanged(async currentUser => {
  user = currentUser;
  profile = null;
  if (el("login")) el("login").hidden = !!currentUser;
  if (el("dashboard")) el("dashboard").hidden = !currentUser;
  if (el("userbar")) el("userbar").hidden = !currentUser;
  if (!currentUser) { rows = []; if (el("loginmsg")) el("loginmsg").textContent = ""; return; }
  if (el("loginmsg")) el("loginmsg").textContent = "";
  try {
    // Read the pre-created profile. Never create or promote a user from client-side code.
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

el("loginform").onsubmit = async e => {
  e.preventDefault();
  el("loginmsg").textContent = "Signing in…";
  try { await auth.signInWithEmailAndPassword(el("email").value.trim(), el("password").value); }
  catch (x) { el("loginmsg").textContent = err(x); }
};
el("logout").onclick = () => auth.signOut();
function header() {
  el("title").textContent = defs[tab].title;
  el("hint").textContent = defs[tab].hint;
  if (el("add")) el("add").hidden = !canCreate(tab);
}
el("add").onclick = () => { if (canCreate(tab)) form(); };
el("cancel").onclick = () => { el("recordform").hidden = true; };

function form(record) {
  if (!canCreate(tab) && !(record && canUpdate(tab))) return;
  const r = record || {};
  el("fields").innerHTML = defs[tab].fields.map(([key, label, type, required, options]) => {
    const value = r[key] ?? "";
    let control;
    if (type === "textarea") control = `<textarea id="f_${key}">${escapeHtml(value)}</textarea>`;
    else if (type === "select") control = `<select id="f_${key}"><option value="">Choose…</option>${options.map(option => `<option value="${escapeHtml(option)}" ${value === option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
    else control = `<input id="f_${key}" type="${type}" value="${escapeHtml(value)}" ${required ? "required" : ""}>`;
    return `<label>${escapeHtml(label)}${control}</label>`;
  }).join("");
  el("recordform").dataset.id = r.id || "";
  el("recordform").hidden = false;
  el("formmsg").textContent = "";
}

el("recordform").onsubmit = async e => {
  e.preventDefault();
  const id = el("recordform").dataset.id;
  if (id ? !canUpdate(tab) : !canCreate(tab)) { el("formmsg").textContent = "You do not have permission to save this record."; return; }
  const data = { companyId: company, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
  defs[tab].fields.forEach(([key, , type]) => {
    const value = el("f_" + key).value.trim();
    data[key] = type === "number" ? (value ? Number(value) : 0) : value;
  });
  try {
    if (id) await coll().doc(id).update(data);
    else { data.createdAt = firebase.firestore.FieldValue.serverTimestamp(); await coll().add(data); }
    el("recordform").hidden = true;
    await load();
  } catch (x) { el("formmsg").textContent = err(x); }
};

async function load() {
  if (!user || !profile || !canRead(tab)) return;
  header(); showMessage("Loading…");
  try {
    const snapshot = await coll().where("companyId", "==", company).limit(100).get();
    rows = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    render();
    for (const [collection, countId] of [
  ["customers", "customers"],
 ["followups", "followups"],
["projects", "projects"],
["payments", "payments"]
]) {
  if (!canRead(collection) || !el(countId)) continue;

  try {
    const countSnapshot = await db.collection(collection)
      .where("companyId", "==", company).get();

    if (collection === "followups") {
      const now = new Date();
      const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
      ].join("-");

    const todayCount = countSnapshot.docs.filter(doc => {
  const data = doc.data();
  let date = data.dueDate || data.nextFollowUpDate || "";

  if (date && typeof date.toDate === "function") {
    const d = date.toDate();
    date = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
  } else {
    date = String(date).slice(0, 10);
  }

  const status = String(data.status || "").trim().toLowerCase();

  return date === today && status !== "completed";
}).length;

el(countId).textContent = todayCount;
}).length;

el(countId).textContent = todayCount;
    }
  } catch (_) {
    el(countId).textContent = "–";
  }
}
    }
  } catch (x) { rows = []; showMessage(err(x)); }
}
function render() {
  if (!rows.length) { el("records").innerHTML = '<div class="empty">No records yet. Click + Add new to create your first record.</div>'; return; }
  const fields = defs[tab].fields;
  el("records").innerHTML = rows.map(record => {
    const title = escapeHtml(record[fields[0][0]] || "Untitled");
    const secondary = escapeHtml(record[fields[1][0]] || "");
    const status = record.status ? " · " + escapeHtml(record.status) : "";
    const amount = record.amount !== undefined ? " · ₹" + escapeHtml(record.amount) : "";
    const edit = canUpdate(tab) ? `<button data-edit="${escapeHtml(record.id)}">Edit</button>` : "";
    const del = canDelete(tab) ? ` <button data-del="${escapeHtml(record.id)}">Delete</button>` : "";
    return `<div class="item"><div><b>${title}</b><small>${secondary}${status}${amount}</small></div><div>${edit}${del}</div></div>`;
  }).join("");
  el("records").querySelectorAll("[data-edit]").forEach(button => {
    button.onclick = () => { const record = rows.find(item => item.id === button.dataset.edit); if (record) form(record); };
  });
  el("records").querySelectorAll("[data-del]").forEach(button => {
    button.onclick = async () => {
      if (!canDelete(tab) || !confirm("Delete this record?")) return;
      try { await coll().doc(button.dataset.del).delete(); await load(); }
      catch (x) { alert(err(x)); }
    };
  });
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

// Dashboard cards open their respective modules
const dashboardPanel = document.querySelector("#dashboard .panel");
const dashboardStats = document.querySelector("#dashboard .stats");
const dashboardTabs = document.getElementById("tabs");
if (dashboardPanel) dashboardPanel.hidden = true;
if (dashboardTabs) dashboardTabs.hidden = true;

document.querySelectorAll(".stat-card[data-open-tab]").forEach(card => {
  card.style.cursor = "pointer";
  card.addEventListener("click", () => {
    const collection = card.dataset.openTab;
    if (!canRead(collection)) return;

    tab = collection;
    if (dashboardPanel) dashboardPanel.hidden = false;

    document.querySelectorAll("nav button[data-tab]").forEach(button => {
      button.classList.toggle("active", button.dataset.tab === collection);
    });

    load();
    if (dashboardPanel) {
      dashboardPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Back to Dashboard button
const backBtn = document.createElement("button");
backBtn.id = "backToDashboard";
backBtn.textContent = "← Back to Dashboard";
backBtn.style.cssText = "display:none;margin:12px 0;padding:12px 18px;background:#102747;color:white;border:0;border-radius:8px;font-size:15px;";

if (dashboardPanel) {
  dashboardPanel.parentNode.insertBefore(backBtn, dashboardPanel);
}

backBtn.onclick = () => {
  if (dashboardPanel) dashboardPanel.hidden = true;
  if (dashboardTabs) dashboardTabs.hidden = true;
  backBtn.style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.querySelectorAll(".stat-card[data-open-tab]").forEach(card => {
  card.addEventListener("click", () => {
    if (dashboardTabs) dashboardTabs.hidden = false;
    backBtn.style.display = "inline-block";
  });
});
