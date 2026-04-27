// Sidebar.js
// Left navigation menu — shows the app name and page links
// Highlights the currently active page

function Sidebar(activePage, onNavigate) {
  const navItems = [
    { id: "dashboard",    label: "Dashboard",      icon: "📊" },
    { id: "diagnosis",    label: "AI Diagnosis",   icon: "⚕️" },
    { id: "appointments", label: "Appointments",   icon: "📅" },
    { id: "patients",     label: "Patients",       icon: "👤" },
  ];

  // Build the HTML for each nav link
  const navLinks = navItems.map(item => {
    const isActive = item.id === activePage;
    const activeStyle = isActive
      ? "background:#c8a96e22; color:#c8a96e; border-left:3px solid #c8a96e; padding-left:17px;"
      : "";

    return `
      <button
        onclick="navigateTo('${item.id}')"
        style="
          display:flex; align-items:center; gap:10px;
          width:100%; padding:10px 20px;
          background:none; border:none; cursor:pointer;
          color:#a09080; font-size:15px; text-align:left;
          font-family:Georgia,serif; transition:background 0.15s;
          ${activeStyle}
        "
        onmouseover="if('${item.id}'!=='${activePage}') this.style.background='#2e2415'"
        onmouseout="if('${item.id}'!=='${activePage}') this.style.background='none'"
      >
        <span>${item.icon}</span>
        ${item.label}
      </button>
    `;
  }).join("");

  return `
    <aside style="
      width:220px; background:#1a1209;
      display:flex; flex-direction:column;
      min-height:100vh; flex-shrink:0;
    ">
      <!-- App Brand / Logo -->
      <div style="padding:24px 20px 18px; border-bottom:1px solid #2e2415;">
        <div style="font-size:22px; margin-bottom:6px;">✚</div>
        <div style="color:#f4f1eb; font-size:18px; font-family:Georgia,serif; font-weight:bold;">MediExpert</div>
        <div style="color:#6b5d46; font-size:10px; letter-spacing:2px; margin-top:2px;">HOSPITAL SYSTEM</div>
      </div>

      <!-- Navigation Links -->
      <nav style="padding:16px 0;">
        <div style="color:#6b5d46; font-size:10px; letter-spacing:2px; padding:0 20px 10px;">MENU</div>
        ${navLinks}
      </nav>
    </aside>
  `;
}
