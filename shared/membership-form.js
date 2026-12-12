// The existing public Google registration form, not a new response destination.
// These are the question IDs and option values from its currently published form.
const form = "https://docs.google.com/forms/d/e/1FAIpQLSfs3lYavirKq8_RgJg5Je32tL423JYWqD-Fh_OqfhcAhz0cBw";
export const membershipViewUrl = form + "/viewform";
export const membershipResponseUrl = form + "/formResponse";
export const pittEmailPattern = "[^\\s@]+@[pP][iI][tT][tT]\\.[eE][dD][uU]";
export const membershipQuestions = {
  name: { entry: "854408468", label: "Full name", required: true, type: "text" },
  year: { entry: "755116893", label: "Year:", required: true, type: "radio", options: ["Freshman", "Sophomore", "Junior", "Senior", "Grad School / Other"] },
  email: { entry: "1182020542", label: "Pitt email", required: true, type: "email" },
  phone: { entry: "1570210186", label: "Phone Number", required: true, type: "tel" },
  mainGroup: { entry: "1087881364", label: "Have you been added to the main MSA groupchat?", required: true, type: "radio", options: ["Yes", "No"] },
  groups: { entry: "6192314", label: "Which group chat would you like to join?", required: false, type: "radio", options: ["Brothers groupchat", "Sisters groupchat", "Neither"] },
  instagram: { entry: "697986772", label: "Have you followed us on Instagram (@msa.at.pitt)?", required: true, type: "radio", options: ["Yes", "No"] },
  suggestions: { entry: "1595409905", label: "Any suggestions for MSA?", required: false, type: "textarea" },
};
