document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('mortgage-form');
  const loanAmountInput = document.getElementById('loan-amount');
  const interestRateInput = document.getElementById('interest-rate');
  const termYearsInput = document.getElementById('term-years');
  const repaymentTypeSelect = document.getElementById('repayment-type');
  const resultValue = document.getElementById('result-value');
  const resultSummary = document.getElementById('result-summary');

  if (!form || !loanAmountInput || !interestRateInput || !termYearsInput || !repaymentTypeSelect || !resultValue || !resultSummary) {
    return;
  }

  function parseNumber(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits: 2,
    }).format(value);
  }

  function calculateMortgage() {
    const principal = parseNumber(loanAmountInput.value);
    const annualRate = parseNumber(interestRateInput.value);
    const years = parseNumber(termYearsInput.value);
    const type = repaymentTypeSelect.value;

    if (principal === null || annualRate === null || years === null || principal <= 0 || years <= 0) {
      resultValue.textContent = '—';
      resultSummary.textContent = 'Enter valid loan details to estimate the repayment.';
      return;
    }

    if (annualRate < 0) {
      resultValue.textContent = '—';
      resultSummary.textContent = 'Interest rate cannot be negative.';
      return;
    }

    const monthlyRate = annualRate / 100 / 12;
    const totalPayments = years * 12;

    if (type === 'interest-only') {
      const monthlyPayment = principal * monthlyRate;
      const totalRepaid = monthlyPayment * totalPayments;
      resultValue.textContent = formatCurrency(monthlyPayment);
      resultSummary.textContent = `Interest-only monthly payment • Total repaid: ${formatCurrency(totalRepaid)} • Total interest: ${formatCurrency(totalRepaid - principal)}`;
      return;
    }

    if (monthlyRate === 0) {
      const monthlyPayment = principal / totalPayments;
      const totalRepaid = monthlyPayment * totalPayments;
      resultValue.textContent = formatCurrency(monthlyPayment);
      resultSummary.textContent = `Monthly payment • Total repaid: ${formatCurrency(totalRepaid)} • Total interest: ${formatCurrency(totalRepaid - principal)}`;
      return;
    }

    const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const totalRepaid = monthlyPayment * totalPayments;

    resultValue.textContent = formatCurrency(monthlyPayment);
    resultSummary.textContent = `Monthly payment • Total repaid: ${formatCurrency(totalRepaid)} • Total interest: ${formatCurrency(totalRepaid - principal)}`;
  }

  form.addEventListener('input', calculateMortgage);
  form.addEventListener('change', calculateMortgage);
  calculateMortgage();
});
