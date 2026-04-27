// Dashboard.js
// The home page — shows hospital stats, department load, and recent activity

function DashboardPage() {
  // Stat cards at the top
  const statCards = [
    { num: STATS.totalPatients,   label: "Patients Today"    },
    { num: STATS.pendingAppoints, label: "Pending Appts"     },
    { num: STATS.doctorsOnDuty,   label: "Doctors On Duty"   },
    { num: STATS.criticalCases,   label: "Critical Cases"    },
  ];

  const statsHTML = statCards.map(s => `
    <div style="
      background:#fffdf8; border:1px solid #d4c9b5;
      border-radius:8px; padding:18px; text-align:center;
    ">
      <div style="font-size:28px; font-weight:bold; font-family:monospace;">${s.num}</div>
      <div style="font-size:12px; color:#7a6a55; margin-top:4px; font-style:italic;">${s.label}</div>
    </div>
  `).join("");

  // Department load bars
  const deptLoad = [
    { name: "General Medicine", pct: 87 },
    { name: "Cardiology",       pct: 72 },
    { name: "Neurology",        pct: 55 },
    { name: "Orthopedics",      pct: 40 },
    { name: "Pediatrics",       pct: 65 },
  ];

  const deptHTML = deptLoad.map(d => `
    <div style="margin-bottom:14px;">
      <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:4px;">
        <span>${d.name}</span>
        <span style="font-family:monospace; color:#7a6a55;">${d.pct}%</span>
      </div>
      <!-- Progress bar -->
      <div style="height:5px; background:#e8e0d0; border-radius:3px;">
        <div style="height:100%; width:${d.pct}%; background:#c8a96e; border-radius:3px;"></div>
      </div>
    </div>
  `).join("");

  // Recent activity log
  const activities = [
    "New patient registered — Orthopedics (2 min ago)",
    "Dr. Joshi completed rounds — Ward B (15 min ago)",
    "Lab results uploaded — Patient P0042 (1 hr ago)",
    "Pharmacy dispensed 14 prescriptions (1.5 hrs ago)",
  ];

  const activityHTML = activities.map((a, i) => `
    <div style="
      padding:9px 0; font-size:14px; color:#2e2415;
      border-bottom:${i < activities.length - 1 ? "1px solid #e8e0d0" : "none"};
    ">${a}</div>
  `).join("");

  return `
    <!-- Stats Row -->
    <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:24px;">
      ${statsHTML}
    </div>

    <!-- Two Column Layout -->
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:24px;">

      <!-- Department Load Card -->
      <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
        <h2 style="font-size:16px; margin:0 0 16px; font-family:Georgia,serif;">Department Load</h2>
        ${deptHTML}
      </div>

      <!-- Activity Card -->
      <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
        <h2 style="font-size:16px; margin:0 0 16px; font-family:Georgia,serif;">Recent Activity</h2>
        ${activityHTML}
      </div>
    </div>

    <!-- Quick Action Buttons -->
    <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
      <h2 style="font-size:16px; margin:0 0 14px; font-family:Georgia,serif;">Quick Actions</h2>
      <div style="display:flex; gap:12px;">
        <button onclick="navigateTo('diagnosis')"    class="btn-primary">⚕️ AI Diagnosis</button>
        <button onclick="navigateTo('appointments')" class="btn-gold">📅 Book Appointment</button>
        <button onclick="navigateTo('patients')"     class="btn-outline">👤 View Patients</button>
      </div>
    </div>
  `;
}
