document.addEventListener('DOMContentLoaded', () => {
  const tabs = Array.from(document.querySelectorAll('.mode-tab'));
  const form = document.getElementById('percentage-form');
  const fieldGrid = document.getElementById('field-grid');
  const resultValue = document.getElementById('result-value');
  const resultSummary = document.getElementById('result-summary');
  const directionGroup = document.getElementById('direction-group');
  const directionSelect = document.getElementById('direction');

  if (!form || !fieldGrid || !resultValue || !resultSummary) return;

  const calculator = window.PercentageCalculator;
  let activeMode = 'percent-of';

  function getFormValues() {
    const values = {};
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach((input) => {
      values[input.name] = input.value;
    });

    return values;
  }

  function renderFields(mode) {
    const config = calculator.getModeConfig(mode);
    fieldGrid.innerHTML = '';

    config.fields.forEach((field) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'field';

      const label = document.createElement('label');
      label.setAttribute('for', field.name);
      label.textContent = field.label;

      const input = document.createElement('input');
      input.id = field.name;
      input.name = field.name;
      input.type = 'number';
      input.step = 'any';
      input.placeholder = field.placeholder;
      input.value = '';

      wrapper.appendChild(label);
      wrapper.appendChild(input);
      fieldGrid.appendChild(wrapper);
    });

    if (mode === 'reverse') {
      directionGroup.hidden = false;
    } else {
      directionGroup.hidden = true;
    }
  }

  function updateResult() {
    const config = calculator.getModeConfig(activeMode);
    const values = getFormValues();
    const result = calculator.calculatePercentageMode(activeMode, values);

    resultValue.textContent = result.result === null ? '—' : calculator.formatNumber(result.result, 2);
    resultSummary.textContent = result.summary || 'Start typing to calculate.';
    resultSummary.classList.toggle('error', result.result === null);

    const heading = document.querySelector('.result-panel .result-label');
    if (heading) {
      heading.textContent = config.title;
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeMode = tab.dataset.mode;
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      renderFields(activeMode);
      updateResult();
    });
  });

  form.addEventListener('input', updateResult);
  form.addEventListener('change', updateResult);

  renderFields(activeMode);
  updateResult();
});
