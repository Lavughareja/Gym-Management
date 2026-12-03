import { SITE } from "./site";

/** Site-wide FAQs (Home + Pricing). Also emitted as FAQPage structured data. */
export const GENERAL_FAQS: { q: string; a: string }[] = [
  {
    q: "What is GymInvite?",
    a: "GymInvite is cloud-based gym management software. It brings members, membership plans, attendance, biometric devices, GST invoices, leads, trainers, personal training, and a member fitness app together in one dashboard.",
  },
  {
    q: "Who is GymInvite for?",
    a: "Independent gyms, fitness studios, personal trainers and gym chains, in India and worldwide. It works in any modern browser on a phone, tablet or computer.",
  },
  {
    q: "Is there a free trial?",
    a: `Yes. Every new gym starts with a ${SITE.trialDays}-day free trial with no credit card required. Choose a plan when the trial ends.`,
  },
  {
    q: "Can I move my existing members over?",
    a: "Yes. Download the CSV template, fill it in from your current register or Excel sheet, and import all your members at once.",
  },
  {
    q: "Does it support GST invoices?",
    a: "Yes. Add your GST number, address and terms once, and they appear on every membership invoice. GST is optional for gyms that are not registered.",
  },
  {
    q: "Which biometric machines does it work with?",
    a: "Fingerprint and face recognition devices from ZKTeco, eSSL, Hikvision, Matrix and Suprema, connected through ADMS cloud push, a bridge agent, direct IP or webhook.",
  },
  {
    q: "Do my members get an app?",
    a: "Yes. Members get their own app for their plan, invoices, attendance, workouts, challenges, BMI and diet plans. It runs in the browser and installs to the home screen.",
  },
  {
    q: "How do I pay for GymInvite?",
    a: "Plans are billed yearly in INR (Standard ₹15,999, Premium ₹19,999) and paid securely online through Razorpay.",
  },
];
