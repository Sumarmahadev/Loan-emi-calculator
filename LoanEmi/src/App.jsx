import React, { useState } from "react";

import LoanForm from "./components/LoanForm";
import EMIResults from "./components/EmiResults";
import Logo from "./components/Logo";
import { calculateEMI } from "./Emi/EmiCalculator";

import "./App.css";

function App() {
  const [results, setResults] = useState(null);

  const handleCalculate = (amount, rate, months) => {
    // reset clicked
    if (amount === null) {
      setResults(null);
      return;
    }

    try {
      const calculated = calculateEMI(amount, rate, months);
      setResults(calculated);
    } catch (error) {
      console.log(error.message);
      setResults(null);
    }
  };

  return (
    <div className="app">
      {/* Navigation Header */}
      <header className="header">
        <nav className="navbar">
          <Logo />
          <span className="nav-label">Smart Financial Tools</span>
        </nav>

        {/* Main Heading */}
        <div className="hero">
          <h1>Loan EMI Calculator</h1>
          <p>
            Plan your loans smarter.
            Calculate your monthly EMI easily.
          </p>
        </div>
      </header>

      {/* Calculator Section */}
      <main className="calculator-container">
        <LoanForm onCalculate={handleCalculate} />
        <EMIResults results={results} />
      </main>

      {/* Footer */}
      <footer className="footer">
        <Logo />
<p>Making loan calculations simple</p>
<span>© 2026 Loan EMI Calculator. Created by sumar</span>
      </footer>
    </div>
  );
}

export default App;