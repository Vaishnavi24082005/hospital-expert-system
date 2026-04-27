// Header.js
// Top bar of the app — shows the current page title and today's date

function Header(pageId) {
  // Map page IDs to human-readable titles and subtitles
  const titles = {
    dashboard:    { title: "Hospital Dashboard",    sub: "Real-time overview"             },
    diagnosis:    { title: "AI Diagnosis Engine",   sub: "Symptom checker powered by AI"  },
    appointments: { title: "Appointments",          sub: "Schedule and manage visits"      },
    patients:     { title: "Patient Records",       sub: "View and manage patient info"    },
  };

  const { title, sub } = titles[pageId] || titles.dashboard;

  // Format today's date nicely
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });

  return `
    <header style="
      background:#f4f1eb; border-bottom:1px solid #d4c9b5;
      padding:14px 32px; display:flex;
      justify-content:space-between; align-items:center;
    ">
      <div>
        <h1 style="font-size:22px; font-family:Georgia,serif; color:#1a1209; margin:0;">${title}</h1>
        <p style="font-size:13px; color:#7a6a55; margin:2px 0 0; font-style:italic;">${sub}</p>
      </div>
      <div style="font-size:12px; color:#7a6a55; font-family:monospace;">${today}</div>
    </header>
  `;
}
