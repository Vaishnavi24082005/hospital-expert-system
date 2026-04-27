// hospitalData.js
// All the static data used across the application
// In a real project, this would come from a database (MySQL, MongoDB, etc.)

const DEPARTMENTS = [
  { id: "general",     name: "General Medicine",   icon: "🏥", doctors: 8  },
  { id: "cardiology",  name: "Cardiology",          icon: "❤️", doctors: 4  },
  { id: "neurology",   name: "Neurology",           icon: "🧠", doctors: 3  },
  { id: "orthopedics", name: "Orthopedics",         icon: "🦴", doctors: 5  },
  { id: "pediatrics",  name: "Pediatrics",          icon: "👶", doctors: 6  },
  { id: "gastro",      name: "Gastroenterology",    icon: "🫀", doctors: 3  },
];

const SYMPTOMS = [
  "Fever", "Headache", "Chest Pain", "Shortness of Breath",
  "Nausea", "Fatigue", "Dizziness", "Back Pain",
  "Joint Pain", "Cough", "Vomiting", "Stomach Ache",
];

const PATIENTS = [
  { id: "P001", name: "Priya Sharma",   age: 34, blood: "B+", dept: "Cardiology",       phone: "9876543210" },
  { id: "P002", name: "Rahul Mehta",    age: 52, blood: "O-", dept: "Neurology",         phone: "9812345678" },
  { id: "P003", name: "Anjali Singh",   age: 28, blood: "A+", dept: "General Medicine",  phone: "9988776655" },
  { id: "P004", name: "Vikram Rao",     age: 45, blood: "AB+",dept: "Orthopedics",       phone: "9123456789" },
  { id: "P005", name: "Sunita Patil",   age: 61, blood: "B-", dept: "Gastroenterology",  phone: "9001234567" },
];

const APPOINTMENTS = [
  { id: "A001", patient: "Priya Sharma",  dept: "Cardiology",       date: "2026-04-15", time: "10:00", status: "Confirmed" },
  { id: "A002", patient: "Rahul Mehta",   dept: "Neurology",         date: "2026-04-16", time: "14:30", status: "Pending"   },
  { id: "A003", patient: "Anjali Singh",  dept: "General Medicine",  date: "2026-04-17", time: "09:00", status: "Confirmed" },
];

const STATS = {
  totalPatients:   247,
  pendingAppoints: 18,
  doctorsOnDuty:   12,
  criticalCases:   3,
};
