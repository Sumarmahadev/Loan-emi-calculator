import React from "react";

function EmiResults({ results }) {// no result yet, show a message
if (results == null) {
return (
<div className="results-card">
<h2>Your Loan Summary</h2>
<p>Enter your loan details to calculate EMI.</p>
</div>
);}
return (
<div className="results-card">
<h2>Your Loan Summary</h2>
<div className="result-item">
<span>Monthly EMI</span>
<h1>₹ {results.emi.toLocaleString("en-IN")}</h1>
</div>
<div className="result-item">
<span>Total Interest</span>
<h3>₹ {results.totalInterest.toLocaleString("en-IN")}</h3>
</div>
<div className="result-item">
<span>Total Payment</span>
<h3>₹ {results.totalPayment.toLocaleString("en-IN")}</h3>
</div></div>);}
export default EmiResults;