export function calculateEMI(amount, rate, months) {
  const monthlyRate = rate / 12 / 100;
  let emi;
if (monthlyRate === 0) {
emi = amount / months;
} else {
const power = Math.pow(1 + monthlyRate, months);
emi = (amount * monthlyRate * power) / (power - 1);
}
const totalPayment = emi * months;
const totalInterest = totalPayment - amount;
return {
emi: Math.round(emi),
totalPayment: Math.round(totalPayment),
totalInterest: Math.round(totalInterest),
};}