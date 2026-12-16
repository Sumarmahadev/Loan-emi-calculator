import React, { useState } from "react";

function LoanForm({ onCalculate }) {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("");
  const [termType, setTermType] = useState("years");
  const [error, setError] = useState("");
const handleSubmit = (e) => {
    e.preventDefault();
    const principal = Number(amount);
    const interest = Number(rate);
    const duration = Number(loanTerm);

if (amount === "" || rate === "" || loanTerm === "") {
      setError("Please fill all the fields.");
      return;
    }
    if (principal <= 0 || interest < 0 || duration <= 0) {
      setError("Please enter valid values.");
      return;
    }

    let months = duration;
    if (termType === "years") {
      months = duration * 12;
    }

    setError("");
    onCalculate(principal, interest, months);
  };
const handleReset = () => {
    setAmount("");
    setRate("");
    setLoanTerm("");
    setTermType("years");
    setError("");
    onCalculate(null);
  };

return (
<form className="loan-form" onSubmit={handleSubmit}>
<h2>Loan Details</h2>
<label>Loan Amount (₹)</label>
<input type="number" min="1" placeholder="e.g. 500000" value={amount} onChange={(e) => setAmount(e.target.value)} />
<label>Interest Rate (% per year)</label>
<input type="number" min="0" placeholder="e.g. 10" value={rate} onChange={(e) => setRate(e.target.value)} />
<label>Loan Term</label>
<div className="tenure-input">
<input type="number" min="1" placeholder="e.g. 5" value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)} />
 <select value={termType} onChange={(e) => setTermType(e.target.value)}>
          <option value="years">Years</option>
          <option value="months">Months</option></select>
      </div>
   {error && <p className="error">{error}</p>}
      <button type="submit">Calculate EMI</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </form>
  );
}

export default LoanForm;