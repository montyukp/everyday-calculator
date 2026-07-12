(function (root, factory) {
  const api = factory();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  root.PercentageCalculator = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function toNumber(value) {
    if (typeof value === 'number') {
      return Number.isFinite(value) ? value : null;
    }

    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (!trimmed) {
        return null;
      }

      const parsed = Number(trimmed.replace(/,/g, ''));
      return Number.isFinite(parsed) ? parsed : null;
    }

    return null;
  }

  function roundNumber(value, precision = 2) {
    if (value === null || value === undefined || !Number.isFinite(value)) {
      return null;
    }

    const factor = 10 ** precision;
    return Math.round(value * factor) / factor;
  }

  function formatNumber(value, precision = 2) {
    const rounded = roundNumber(value, precision);

    if (rounded === null) {
      return '—';
    }

    return rounded.toLocaleString('en-US', {
      maximumFractionDigits: precision,
      minimumFractionDigits: 0,
    });
  }

  function makeResult(resultValue, summary, mode, precision = 2) {
    const roundedValue = roundNumber(resultValue, precision);

    return {
      mode,
      result: roundedValue,
      summary,
      formattedResult: formatNumber(roundedValue, precision),
    };
  }

  function buildError(message, mode) {
    return makeResult(null, message, mode);
  }

  function calculatePercentageMode(mode, values) {
    switch (mode) {
      case 'percent-of': {
        const percent = toNumber(values.percent);
        const amount = toNumber(values.amount);

        if (percent === null || amount === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        const result = amount * (percent / 100);
        return makeResult(result, `${formatNumber(percent, 2)}% of ${formatNumber(amount, 2)} is ${formatNumber(result, 2)}`, mode);
      }
      case 'is-percent-of': {
        const value = toNumber(values.value);
        const amount = toNumber(values.amount);

        if (value === null || amount === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        if (amount === 0) {
          return buildError('Cannot divide by zero.', mode);
        }

        const result = (value / amount) * 100;
        return makeResult(result, `${formatNumber(value, 2)} is ${formatNumber(result, 2)}% of ${formatNumber(amount, 2)}`, mode);
      }
      case 'find-number': {
        const value = toNumber(values.value);
        const percent = toNumber(values.percent);

        if (value === null || percent === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        if (percent === 0) {
          return buildError('Cannot divide by zero.', mode);
        }

        const result = value / (percent / 100);
        return makeResult(result, `${formatNumber(value, 2)} is ${formatNumber(percent, 2)}% of ${formatNumber(result, 2)}`, mode);
      }
      case 'increase': {
        const amount = toNumber(values.amount);
        const percent = toNumber(values.percent);

        if (amount === null || percent === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        const result = amount * (1 + percent / 100);
        return makeResult(result, `${formatNumber(amount, 2)} increased by ${formatNumber(percent, 2)}% is ${formatNumber(result, 2)}`, mode);
      }
      case 'decrease': {
        const amount = toNumber(values.amount);
        const percent = toNumber(values.percent);

        if (amount === null || percent === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        const result = amount * (1 - percent / 100);
        return makeResult(result, `${formatNumber(amount, 2)} decreased by ${formatNumber(percent, 2)}% is ${formatNumber(result, 2)}`, mode);
      }
      case 'percent-change': {
        const oldValue = toNumber(values.oldValue);
        const newValue = toNumber(values.newValue);

        if (oldValue === null || newValue === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        if (oldValue === 0) {
          return buildError('Cannot divide by zero.', mode);
        }

        const result = ((newValue - oldValue) / oldValue) * 100;
        return makeResult(result, `The percentage change from ${formatNumber(oldValue, 2)} to ${formatNumber(newValue, 2)} is ${formatNumber(result, 2)}%`, mode);
      }
      case 'reverse': {
        const resultValue = toNumber(values.result);
        const percent = toNumber(values.percent);
        const direction = values.direction || 'increase';

        if (resultValue === null || percent === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        if (percent === 0) {
          return buildError('Cannot divide by zero.', mode);
        }

        const base = direction === 'decrease'
          ? resultValue / (1 - percent / 100)
          : resultValue / (1 + percent / 100);

        return makeResult(base, `The original number was ${formatNumber(base, 2)}`, mode);
      }
      case 'difference': {
        const valueA = toNumber(values.valueA);
        const valueB = toNumber(values.valueB);

        if (valueA === null || valueB === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        const average = (valueA + valueB) / 2;

        if (average === 0) {
          return buildError('Cannot divide by zero.', mode);
        }

        const result = (Math.abs(valueA - valueB) / average) * 100;
        return makeResult(result, `The percentage difference between ${formatNumber(valueA, 2)} and ${formatNumber(valueB, 2)} is ${formatNumber(result, 2)}%`, mode);
      }
      case 'points': {
        const oldPercent = toNumber(values.oldPercent);
        const newPercent = toNumber(values.newPercent);

        if (oldPercent === null || newPercent === null) {
          return buildError('Please enter valid numbers.', mode);
        }

        const result = newPercent - oldPercent;
        return makeResult(result, `The percentage-point difference is ${formatNumber(result, 2)} percentage points`, mode);
      }
      default:
        return buildError('Unknown mode.', mode);
    }
  }

  function getModeConfig(mode) {
    const configMap = {
      'percent-of': {
        title: 'X% of Y',
        description: 'Find a percentage of a number, such as 15% of 200.',
        fields: [
          { name: 'percent', label: 'Percent (%)', placeholder: '15' },
          { name: 'amount', label: 'Amount', placeholder: '200' },
        ],
      },
      'is-percent-of': {
        title: 'X is what % of Y',
        description: 'Find what percentage one number is of another.',
        fields: [
          { name: 'value', label: 'Value', placeholder: '40' },
          { name: 'amount', label: 'Amount', placeholder: '200' },
        ],
      },
      'find-number': {
        title: 'X is Y% of what number',
        description: 'Work backward to find the original number.',
        fields: [
          { name: 'value', label: 'Value', placeholder: '40' },
          { name: 'percent', label: 'Percent (%)', placeholder: '20' },
        ],
      },
      increase: {
        title: 'Percentage increase',
        description: 'Increase an amount by a percentage.',
        fields: [
          { name: 'amount', label: 'Amount', placeholder: '200' },
          { name: 'percent', label: 'Percent (%)', placeholder: '15' },
        ],
      },
      decrease: {
        title: 'Percentage decrease',
        description: 'Decrease an amount by a percentage.',
        fields: [
          { name: 'amount', label: 'Amount', placeholder: '200' },
          { name: 'percent', label: 'Percent (%)', placeholder: '15' },
        ],
      },
      'percent-change': {
        title: 'Percentage change',
        description: 'See the change from an old value to a new value.',
        fields: [
          { name: 'oldValue', label: 'Original value', placeholder: '200' },
          { name: 'newValue', label: 'New value', placeholder: '230' },
        ],
      },
      reverse: {
        title: 'Reverse percentage',
        description: 'Find the original value after an increase or decrease.',
        fields: [
          { name: 'result', label: 'Result value', placeholder: '230' },
          { name: 'percent', label: 'Percent (%)', placeholder: '15' },
        ],
      },
      difference: {
        title: 'Percentage difference',
        description: 'Compare two values without a direction.',
        fields: [
          { name: 'valueA', label: 'Value A', placeholder: '180' },
          { name: 'valueB', label: 'Value B', placeholder: '220' },
        ],
      },
      points: {
        title: 'Percentage points vs percentage change',
        description: 'Show the point difference and explain the distinction.',
        fields: [
          { name: 'oldPercent', label: 'Old percentage', placeholder: '20' },
          { name: 'newPercent', label: 'New percentage', placeholder: '25' },
        ],
      },
    };

    return configMap[mode] || configMap['percent-of'];
  }

  return {
    calculatePercentageMode,
    formatNumber,
    getModeConfig,
  };
});
