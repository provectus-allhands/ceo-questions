// Paste your Firebase web app config here (Firebase console → Project settings → Your apps → Web app → SDK setup and configuration → Config).
// These values are not secret: the security rules in firestore.rules decide who can read and write.
export const firebaseConfig = {
  apiKey: "AIzaSyD_ER3NLla8VMFZ10JkKgqzFupk6iqgaKw",
  authDomain: "proj-questionnaire.firebaseapp.com",
  projectId: "proj-questionnaire",
  appId: "1:900452760349:web:cfd67afb132636aca0fff4"
};

// Topics shown in the form. Keep this list in sync with the one in firestore.rules.
export const topics = [
  "Strategy and growth",
  "Clients and projects",
  "Team and culture",
  "Career and development",
  "Benefits and policies",
  "Something else"
];

export const isConfigured = !firebaseConfig.apiKey.startsWith("PASTE_");
