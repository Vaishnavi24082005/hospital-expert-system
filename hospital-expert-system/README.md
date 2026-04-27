# Hospital Expert System

A simple full-stack hospital management system with AI-powered diagnosis.

## Project Structure

```
hospital-expert-system/
│
├── index.html              ← Entry point (opens in browser)
├── README.md               ← This file
│
└── src/
    ├── data/
    │   └── hospitalData.js    ← All static data (departments, symptoms, patients)
    │
    ├── components/
    │   ├── Sidebar.js         ← Left navigation menu
    │   ├── Header.js          ← Top bar with page title
    │   └── PatientCard.js     ← Reusable patient info card
    │
    └── pages/
        ├── Dashboard.js       ← Overview with stats and charts
        ├── Diagnosis.js       ← AI symptom checker (calls Claude API)
        ├── Appointments.js    ← Book and view appointments
        └── Patients.js        ← Patient records list
```

## How to Run

1. Open `index.html` in any browser (no install needed)
2. Navigate using the left sidebar
3. Go to "AI Diagnosis" to use the expert system

## How It Works

- **Frontend**: Plain HTML + CSS + JavaScript (no frameworks needed)
- **AI Backend**: Calls Anthropic Claude API for medical diagnosis suggestions
- **Data**: Stored in `hospitalData.js` (can be replaced with a real database)
