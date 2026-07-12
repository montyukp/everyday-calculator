document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('vat-form');
  const amountInput = document.getElementById('amount');
  const rateInput = document.getElementById('rate');
  const directionSelect = document.getElementById('direction');
  const resultValue = document.getElementById('result-value');
  const resultSummary = document.getElementById('result-summary');

  if (!form || !amountInput || !rateInput || !directionSelect || !resultValue || !resultSummary) {
    return;
  }

  function parseNumber(value) {
    if (value === null || value === '') {
      return null;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function formatNumber(value) {
    return Number(value).toLocaleString('en-US', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    });
  }

  function calculateVat() {
    const amount = parseNumber(amountInput.value);
    const rate = parseNumber(rateInput.value);
    const direction = directionSelect.value;

    if (amount === null || rate === null) {
      resultValue.textContent = '—';
      resultSummary.textContent = 'Enter a value to see the breakdown.';
      return;
    }

    const rateDecimal = rate / 100;
    const gross = direction === 'add' ? amount * (1 + rateDecimal) : amount / (1 + rateDecimal);
    const vat = gross - amount;
    const net = direction === 'add' ? amount : gross;

    const label = direction === 'add' ? 'Gross total' : 'Net amount';

    resultValue.textContent = formatNumber(gross);
    resultSummary.textContent = `${label}: ${formatNumber(gross)} • VAT: ${formatNumber(vat)} • Net: ${formatNumber(net)}`;
  }

  form.addEventListener('input', calculateVat);
  form.addEventListener('change', calculateVat);
  calculateVat();
});
