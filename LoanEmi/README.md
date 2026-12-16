# Loan EMI Calculator

A simple and responsive React application that calculates monthly loan EMI, total interest, and total repayment.

## Features

* Enter loan amount, annual interest rate, and loan term.
* Choose loan term in years or months.
* Calculate monthly EMI.
* View total interest and total repayment.
* Input validation for incorrect values.
* Reset the form with one click.
* Responsive layout for mobile and desktop devices.

## Technologies Used

* React.js (with Vite)
* JavaScript
* HTML
* CSS

## Folder Structure

```text
src/
  App.jsx
  App.css
  Emi/
    EmiCalculator.js
  components/
    Logo.jsx
    LoanForm.jsx
    EmiResults.jsx
```

## How to Run

**Requirement:** Node.js 18 or later.

1. Clone or download the repository.
2. Open the project folder in the terminal.
3. Install the dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the localhost URL displayed in the terminal (usually http://localhost:5173).

## EMI Formula

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)
```

Where:

* P = Principal loan amount.
* r = Monthly interest rate (annual interest rate / 12 / 100).
* n = Total number of monthly instalments.

For zero interest:

```text
EMI = P / n
```

## How to Use

1. Enter the loan amount (e.g., 500000).
2. Enter the annual interest rate (e.g., 10).
3. Enter the loan term.
4. Select Years or Months.
5. Click **Calculate EMI** to view the results.
6. Click **Reset** to clear the form.

## Author

Created by Sumar.

## License

This project is created for learning and technical assessment purposes.