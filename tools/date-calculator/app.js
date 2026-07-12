document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('date-form');
  const calculateButton = document.getElementById('calculate-button');
  const startDateInput = document.getElementById('start-date');
  const endDateInput = document.getElementById('end-date');
  const useTodayCheckbox = document.getElementById('use-today');
  const resultValue = document.getElementById('result-value');
  const resultSummary = document.getElementById('result-summary');

  if (!form || !calculateButton || !startDateInput || !endDateInput || !useTodayCheckbox || !resultValue || !resultSummary) {
    return;
  }

  function toDateInputValue(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseDate(value) {
    if (!value) return null;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function dateDiffInYearsMonthsDays(startDate, endDate) {
    let years = endDate.getUTCFullYear() - startDate.getUTCFullYear();
    let months = endDate.getUTCMonth() - startDate.getUTCMonth();
    let days = endDate.getUTCDate() - startDate.getUTCDate();

    if (days < 0) {
      months -= 1;
      const previousMonth = new Date(Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), 0));
      days += previousMonth.getUTCDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return { years, months, days };
  }

  function calculateDifference() {
    const startDate = parseDate(startDateInput.value);
    let endDate = parseDate(endDateInput.value);

    if (useTodayCheckbox.checked) {
      endDate = new Date();
      endDateInput.value = toDateInputValue(endDate);
    }

    if (!startDate || !endDate) {
      resultValue.textContent = '—';
      resultSummary.textContent = 'Pick two dates to get started.';
      return;
    }

    if (startDate > endDate) {
      resultValue.textContent = '—';
      resultSummary.textContent = 'The start date must be earlier than the end date.';
      return;
    }

    const diff = dateDiffInYearsMonthsDays(startDate, endDate);
    const totalDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24));
    resultValue.textContent = `${diff.years} years, ${diff.months} months, ${diff.days} days`;
    resultSummary.textContent = `Total days: ${totalDays}`;
  }

  calculateButton.addEventListener('click', calculateDifference);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    calculateDifference();
  });
  useTodayCheckbox.addEventListener('change', () => {
    endDateInput.disabled = useTodayCheckbox.checked;
    if (useTodayCheckbox.checked) {
      endDateInput.value = toDateInputValue(new Date());
    }
  });

  startDateInput.value = '1990-01-01';
  endDateInput.value = toDateInputValue(new Date());
  calculateDifference();
});
