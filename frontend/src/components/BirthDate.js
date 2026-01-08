// Dates (1–31)
export const dates = Array.from({ length: 31 }, (_, i) => i + 1);

// Months
export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Years (last 250 years)
const currentYear = new Date().getFullYear();
export const years = Array.from({ length: 150 }, (_, i) => currentYear - i);
