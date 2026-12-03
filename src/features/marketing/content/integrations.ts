// Real integrations only — each one is implemented in the app today.
export interface Integration {
  name: string;
  category: "Biometric devices" | "Payments" | "Notifications" | "Data";
  description: string;
}

export const INTEGRATIONS: Integration[] = [
  { name: "ZKTeco", category: "Biometric devices", description: "Fingerprint and face recognition attendance devices." },
  { name: "eSSL", category: "Biometric devices", description: "Biometric attendance machines popular in Indian gyms." },
  { name: "Hikvision", category: "Biometric devices", description: "Face recognition access and attendance terminals." },
  { name: "Matrix", category: "Biometric devices", description: "Biometric time-attendance and access devices." },
  { name: "Suprema", category: "Biometric devices", description: "Fingerprint and face access-control devices." },
  { name: "Razorpay", category: "Payments", description: "Secure online payments for GymInvite plans and AI credits." },
  { name: "Push notifications", category: "Notifications", description: "Browser and phone notifications for members (Firebase Cloud Messaging)." },
  { name: "CSV / Excel import", category: "Data", description: "Bulk-import members from a spreadsheet template." },
  { name: "PDF export", category: "Data", description: "Download invoices, BMI, calorie and diet reports as PDF." },
];

export const DEVICE_CONNECTIONS = [
  { name: "Cloud Push (ADMS)", description: "The device pushes scans straight to GymInvite over the internet." },
  { name: "Bridge agent", description: "A small agent on a PC at the gym relays scans from devices on your network." },
  { name: "Direct IP", description: "GymInvite connects to the device's IP address." },
  { name: "Webhook / API", description: "Devices or middleware post scans to a secure endpoint." },
];
