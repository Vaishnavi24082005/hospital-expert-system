// Appointments.js
// Two tabs: Book a new appointment, or View existing ones

// Local list of appointments (starts with sample data from hospitalData.js)
let appointmentList = [...APPOINTMENTS];
let activeTab = "book";  // "book" or "list"

// Switch between tabs
function setApptTab(tab) {
  activeTab = tab;
  renderPage("appointments");
}

// Called when user submits the booking form
function bookAppointment() {
  const name   = document.getElementById("appt-name").value.trim();
  const age    = document.getElementById("appt-age").value.trim();
  const dept   = document.getElementById("appt-dept").value;
  const date   = document.getElementById("appt-date").value;
  const time   = document.getElementById("appt-time").value;
  const reason = document.getElementById("appt-reason").value.trim();

  // Basic validation
  if (!name || !dept || !date) {
    alert("Please fill in Name, Department, and Date.");
    return;
  }

  // Create a new appointment object and add to the list
  const newAppt = {
    id:      "A" + String(appointmentList.length + 1).padStart(3, "0"),
    patient: name,
    dept:    dept,
    date:    date,
    time:    time || "09:00",
    status:  "Pending",
  };

  appointmentList.unshift(newAppt); // add to top of list

  alert(`✅ Appointment booked for ${name} on ${date} at ${time}`);
  activeTab = "list"; // switch to list view after booking
  renderPage("appointments");
}

// ─── Build the Appointments page HTML ─────────────────────────────────────────
function AppointmentsPage() {

  // Tab buttons
  const tabsHTML = `
    <div style="display:flex; border-bottom:1px solid #d4c9b5; margin-bottom:20px;">
      <button onclick="setApptTab('book')" style="
        padding:9px 22px; background:none; cursor:pointer; font-size:14px;
        font-family:Georgia,serif; border:none;
        color:${activeTab === "book" ? "#1a1209" : "#7a6a55"};
        border-bottom:${activeTab === "book" ? "2px solid #c8a96e" : "2px solid transparent"};
        font-weight:${activeTab === "book" ? "600" : "400"};
        margin-bottom:-1px;
      ">Book Appointment</button>
      <button onclick="setApptTab('list')" style="
        padding:9px 22px; background:none; cursor:pointer; font-size:14px;
        font-family:Georgia,serif; border:none;
        color:${activeTab === "list" ? "#1a1209" : "#7a6a55"};
        border-bottom:${activeTab === "list" ? "2px solid #c8a96e" : "2px solid transparent"};
        font-weight:${activeTab === "list" ? "600" : "400"};
        margin-bottom:-1px;
      ">All Appointments (${appointmentList.length})</button>
    </div>
  `;

  // ── TAB 1: Booking Form ──
  const bookFormHTML = `
    <div style="
      background:#fffdf8; border:1px solid #d4c9b5;
      border-radius:10px; padding:24px; max-width:520px;
    ">
      <h2 style="font-size:16px; margin:0 0 18px; font-family:Georgia,serif;">New Appointment</h2>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px;">
        <div>
          <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Patient Name *</label>
          <input id="appt-name" placeholder="Full name"
            style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
        </div>
        <div>
          <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Age</label>
          <input id="appt-age" type="number" placeholder="Age"
            style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px;">
        <div>
          <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Department *</label>
          <select id="appt-dept"
            style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
            <option value="">Select department</option>
            ${DEPARTMENTS.map(d => `<option value="${d.name}">${d.icon} ${d.name}</option>`).join("")}
          </select>
        </div>
        <div>
          <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Date *</label>
          <input id="appt-date" type="date"
            min="${new Date().toISOString().split("T")[0]}"
            style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Preferred Time</label>
        <select id="appt-time"
          style="width:200px; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
          ${["09:00","10:00","11:00","14:00","15:00","16:00"].map(t => `<option>${t}</option>`).join("")}
        </select>
      </div>

      <div style="margin-bottom:18px;">
        <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Reason / Chief Complaint</label>
        <textarea id="appt-reason" rows="3" placeholder="Brief reason for visit..."
          style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif; resize:vertical;"></textarea>
      </div>

      <button onclick="bookAppointment()" class="btn-primary">📅 Confirm Booking</button>
    </div>
  `;

  // ── TAB 2: Appointments List ──
  const listHTML = `
    <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
      <h2 style="font-size:16px; margin:0 0 16px; font-family:Georgia,serif;">All Appointments</h2>
      ${appointmentList.map((appt, i) => `
        <div style="
          display:flex; align-items:center; gap:14px;
          padding:11px 0;
          border-bottom:${i < appointmentList.length - 1 ? "1px solid #e8e0d0" : "none"};
        ">
          <!-- Initials avatar -->
          <div style="
            width:38px; height:38px; border-radius:50%;
            background:#c8a96e22; border:1px solid #c8a96e55;
            display:flex; align-items:center; justify-content:center;
            font-size:12px; font-weight:bold; color:#8a6b32; flex-shrink:0;
          ">
            ${appt.patient.split(" ").map(w => w[0]).join("").slice(0,2)}
          </div>

          <div style="flex:1;">
            <div style="font-size:15px; font-weight:bold; color:#1a1209;">${appt.patient}</div>
            <div style="font-size:12px; color:#7a6a55; font-style:italic;">
              ${appt.dept} &nbsp;·&nbsp; ${appt.date} at ${appt.time}
            </div>
          </div>

          <!-- Status badge -->
          <span style="
            font-size:11px; padding:3px 12px; border-radius:12px;
            font-family:monospace;
            background:${appt.status === "Confirmed" ? "#EAF3DE" : "#FAEEDA"};
            color:${appt.status === "Confirmed" ? "#3B6D11" : "#854F0B"};
          ">${appt.status}</span>
        </div>
      `).join("")}
    </div>
  `;

  return `
    ${tabsHTML}
    ${activeTab === "book" ? bookFormHTML : listHTML}
  `;
}
