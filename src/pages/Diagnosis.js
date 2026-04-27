// Diagnosis.js
// The AI Expert System page
// User picks symptoms → clicks "Diagnose" → Claude API returns diagnosis

// ─── State (stored as simple variables) ──────────────────────────────────────
let selectedSymptoms  = [];   // chips the user clicked
let selectedDept      = "";   // chosen department
let diagnosisResult   = "";   // text returned from Claude API
let isDiagnosing      = false;// true while waiting for API response

// ─── Toggle a symptom chip on/off ─────────────────────────────────────────────
function toggleSymptom(symptom) {
  if (selectedSymptoms.includes(symptom)) {
    selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
  } else {
    selectedSymptoms.push(symptom);
  }
  renderPage("diagnosis"); // re-render to show updated chip state
}

// ─── Set chosen department ────────────────────────────────────────────────────
function setDept(deptId) {
  selectedDept = deptId;
  renderPage("diagnosis");
}

// ─── Main function: call the Claude API ───────────────────────────────────────
async function runDiagnosis() {
  const age    = document.getElementById("diag-age").value.trim();
  const gender = document.getElementById("diag-gender").value;
  const extra  = document.getElementById("diag-extra").value.trim();

  // Combine selected chips + any typed symptoms
  const allSymptoms = [...selectedSymptoms];
  if (extra) allSymptoms.push(extra);

  if (allSymptoms.length === 0) {
    alert("Please select at least one symptom.");
    return;
  }

  // Build the prompt we'll send to Claude
  const prompt = `
You are a medical expert system in a hospital. A patient presents:
- Age: ${age || "not specified"}
- Gender: ${gender || "not specified"}
- Department: ${selectedDept || "General Medicine"}
- Symptoms: ${allSymptoms.join(", ")}

Please provide a structured response with these 5 sections:
1. POSSIBLE CONDITIONS — list 2-3 likely diagnoses
2. RECOMMENDED TESTS — list 2-3 diagnostic tests
3. INITIAL TREATMENT — general care steps
4. URGENCY LEVEL — Low / Medium / High with one-line reason
5. SPECIALIST REFERRAL — which doctor to see

Keep it short and clear. End with a disclaimer that this is AI-assisted only.
  `.trim();

  // Show loading state
  isDiagnosing = true;
  renderPage("diagnosis");

  try {
    // ── Call the Anthropic Claude API ──
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 800,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();

    // Extract the text from the API response
    diagnosisResult = data.content
      .filter(block => block.type === "text")
      .map(block => block.text)
      .join("\n");

  } catch (err) {
    diagnosisResult = "Error: Could not reach the AI engine. Please try again.";
  }

  isDiagnosing = false;
  renderPage("diagnosis");
}

// ─── Build the Diagnosis page HTML ────────────────────────────────────────────
function DiagnosisPage() {

  // Symptom chips
  const chipsHTML = SYMPTOMS.map(s => {
    const isOn = selectedSymptoms.includes(s);
    return `
      <button
        onclick="toggleSymptom('${s}')"
        style="
          padding:6px 14px; border-radius:16px; cursor:pointer;
          font-size:13px; font-family:Georgia,serif;
          border:1px solid ${isOn ? "#c8a96e" : "#d4c9b5"};
          background:${isOn ? "#c8a96e" : "#fffdf8"};
          color:${isOn ? "#1a1209" : "#3a2e1f"};
          font-weight:${isOn ? "600" : "400"};
        "
      >${s}</button>
    `;
  }).join("");

  // Department buttons
  const deptsHTML = DEPARTMENTS.map(d => {
    const isOn = selectedDept === d.id;
    return `
      <button
        onclick="setDept('${d.id}')"
        style="
          padding:7px 14px; border-radius:20px; cursor:pointer;
          font-size:13px; font-family:Georgia,serif;
          border:1px solid ${isOn ? "#1a1209" : "#d4c9b5"};
          background:${isOn ? "#1a1209" : "#fffdf8"};
          color:${isOn ? "#f4f1eb" : "#3a2e1f"};
        "
      >${d.icon} ${d.name}</button>
    `;
  }).join("");

  // Result section
  let resultHTML = "";

  if (isDiagnosing) {
    resultHTML = `
      <div style="padding:20px; color:#7a6a55; font-style:italic; font-size:15px;">
        ⏳ Consulting AI knowledge base...
      </div>
    `;
  } else if (diagnosisResult) {
    // Convert plain text to simple HTML — turn newlines into <br> tags
    const formattedResult = diagnosisResult
      .replace(/\n\n/g, "<br><br>")
      .replace(/\n/g, "<br>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    resultHTML = `
      <div style="
        background:#f9f6ef; border:1px solid #d4c9b5;
        border-radius:10px; padding:20px; margin-top:20px;
      ">
        <div style="
          font-family:monospace; font-size:11px; color:#c8a96e;
          background:#1a1209; padding:4px 12px; border-radius:10px;
          display:inline-block; margin-bottom:14px; letter-spacing:1px;
        ">AI DIAGNOSIS REPORT</div>
        <div style="font-size:15px; line-height:1.8; color:#2e2415;">
          ${formattedResult}
        </div>
      </div>
    `;
  }

  return `
    <!-- Warning banner -->
    <div style="
      background:#fff8ec; border:1px solid #e8c97a;
      border-radius:8px; padding:12px 16px; margin-bottom:20px;
      font-size:13px; color:#6b4a0f;
    ">
      ⚠️ This is an AI-assisted tool. Always consult a qualified doctor for medical decisions.
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">

      <!-- Left: Patient Info -->
      <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
        <h2 style="font-size:16px; margin:0 0 16px; font-family:Georgia,serif;">Patient Information</h2>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px;">
          <div>
            <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Age</label>
            <input id="diag-age" type="number" placeholder="e.g. 35"
              style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
          </div>
          <div>
            <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Gender</label>
            <select id="diag-gender"
              style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif;">
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div style="margin-bottom:14px;">
          <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:8px;">Department</label>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${deptsHTML}
          </div>
        </div>
      </div>

      <!-- Right: Symptoms -->
      <div style="background:#fffdf8; border:1px solid #d4c9b5; border-radius:10px; padding:20px;">
        <h2 style="font-size:16px; margin:0 0 12px; font-family:Georgia,serif;">Select Symptoms</h2>

        <!-- Quick-pick chips -->
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          ${chipsHTML}
        </div>

        <!-- Free-text input -->
        <label style="display:block; font-size:11px; color:#7a6a55; font-family:monospace; text-transform:uppercase; margin-bottom:5px;">Other Symptoms / Notes</label>
        <textarea id="diag-extra" rows="3" placeholder="Describe additional symptoms, duration, severity..."
          style="width:100%; padding:9px 12px; border:1px solid #d4c9b5; border-radius:7px; background:#fffdf8; font-size:14px; font-family:Georgia,serif; resize:vertical;">
        </textarea>
      </div>
    </div>

    <!-- Diagnose Button -->
    <div style="text-align:right; margin-top:16px;">
      <button onclick="runDiagnosis()" class="btn-primary" style="font-size:16px; padding:11px 28px;">
        ⚕️ Run AI Diagnosis
      </button>
    </div>

    <!-- Result appears here -->
    ${resultHTML}
  `;
}
