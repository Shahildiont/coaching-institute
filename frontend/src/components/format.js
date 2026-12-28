// Course text typed in capitals reads better in sentence case. Exam names stay as they are.
export function tidy(text = "") {
  if (!text || text !== text.toUpperCase()) return text;
  const lower = text.toLowerCase().replace(/\b(jee|neet|mcq)\b/g, (word) => word.toUpperCase());
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export const rupees = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
