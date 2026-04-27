// Patients.js
// Displays the patient records list and summary statistics

function PatientsPage() {

  // Build a patient card for each patient using the reusable PatientCard component
  const patientListHTML = PATIENTS.map(p => PatientCard(p)).join("");

  // Summary statistics
  const avgAge = Math.round(PATIENTS.reduce((sum, p) => sum + p.age, 0) / PATIENTS.length);

  return `
    <div style="display:grid; grid-template-columns:2fr 1fr; gap:20px;">

      <!-- Left: Patient List -->
      <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
        <h2 style="font-size:16px; margin:0 0 16px; font-family:Georgia,serif;">
          Patient Registry (${PATIENTS.length} records)
        </h2>
        ${patientListHTML}
      </div>

      <!-- Right: Summary Stats -->
      <div>
        <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px; margin-bottom:16px;">
          <h2 style="font-size:16px; margin:0 0 16px; font-family:Georgia,serif;">Summary</h2>
          ${[
            { label: "Total Patients",  val: PATIENTS.length     },
            { label: "Average Age",     val: avgAge + " yrs"     },
            { label: "Blood Type A+",   val: "1"                 },
            { label: "Blood Type B+",   val: "1"                 },
            { label: "Blood Type O-",   val: "1"                 },
          ].map((s, i, arr) => `
            <div style="
              display:flex; justify-content:space-between;
              padding:9px 0; font-size:14px;
              border-bottom:${i < arr.length - 1 ? "1px solid #e8e0d0" : "none"};
            ">
              <span style="color:#3a2e1f;">${s.label}</span>
              <span style="font-family:monospace; font-weight:bold;">${s.val}</span>
            </div>
          `).join("")}
        </div>

        <!-- Departments covered -->
        <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
          <h2 style="font-size:16px; margin:0 0 14px; font-family:Georgia,serif;">Departments</h2>
          ${DEPARTMENTS.map(d => `
            <div style="
              display:flex; align-items:center; gap:10px;
              padding:7px 0; border-bottom:1px solid #e8e0d0;
              font-size:14px; color:#2e2415;
            ">
              <span>${d.icon}</span>
              <span style="flex:1;">${d.name}</span>
              <span style="font-family:monospace; font-size:12px; color:#7a6a55;">${d.doctors} doctors</span>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}
