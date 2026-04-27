// PatientCard.js
// A reusable card that displays one patient's info
// Used in the Patients page and appointment list

function PatientCard(patient) {
  // Get initials from name (e.g. "Priya Sharma" → "PS")
  const initials = patient.name
    .split(" ")
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return `
    <div style="
      display:flex; align-items:center; gap:14px;
      padding:12px 0; border-bottom:1px solid #e8e0d0;
    ">
      <!-- Avatar circle with initials -->
      <div style="
        width:40px; height:40px; border-radius:50%;
        background:#c8a96e33; border:1px solid #c8a96e66;
        display:flex; align-items:center; justify-content:center;
        font-size:13px; font-weight:bold; color:#8a6b32;
        font-family:monospace; flex-shrink:0;
      ">
        ${initials}
      </div>

      <!-- Patient name, age, blood group -->
      <div style="flex:1;">
        <div style="font-size:15px; font-weight:bold; color:#1a1209;">${patient.name}</div>
        <div style="font-size:12px; color:#7a6a55; font-style:italic;">
          ID: ${patient.id} &nbsp;·&nbsp; Age: ${patient.age} &nbsp;·&nbsp; Blood: ${patient.blood}
        </div>
      </div>

      <!-- Department badge -->
      <span style="
        background:#1a120915; color:#3a2e1f;
        font-size:11px; padding:3px 10px;
        border-radius:12px; font-family:monospace;
      ">
        ${patient.dept}
      </span>
    </div>
  `;
}
