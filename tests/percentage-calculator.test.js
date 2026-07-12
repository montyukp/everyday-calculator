const assert = require('assert');
const { calculatePercentageMode, formatNumber } = require('../js/percentage-calculator');

function run() {
  const cases = [
    {
      mode: 'percent-of',
      values: { percent: 15, amount: 200 },
      expected: 30,
      expectedText: '15% of 200 is 30',
    },
    {
      mode: 'is-percent-of',
      values: { value: 40, amount: 200 },
      expected: 20,
      expectedText: '40 is 20% of 200',
    },
    {
      mode: 'increase',
      values: { amount: 200, percent: 15 },
      expected: 230,
      expectedText: '200 increased by 15% is 230',
    },
    {
      mode: 'decrease',
      values: { amount: 200, percent: 15 },
      expected: 170,
      expectedText: '200 decreased by 15% is 170',
    },
    {
      mode: 'percent-change',
      values: { oldValue: 200, newValue: 230 },
      expected: 15,
      expectedText: 'The percentage change from 200 to 230 is 15%',
    },
    {
      mode: 'reverse',
      values: { result: 230, percent: 15, direction: 'increase' },
      expected: 200,
      expectedText: 'The original number was 200',
    },
    {
      mode: 'difference',
      values: { valueA: 180, valueB: 220 },
      expected: 20,
      expectedText: 'The percentage difference between 180 and 220 is 20%',
    },
    {
      mode: 'points',
      values: { oldPercent: 20, newPercent: 25 },
      expected: 5,
      expectedText: 'The percentage-point difference is 5 percentage points',
    },
  ];

  cases.forEach(({ mode, values, expected, expectedText }) => {
    const result = calculatePercentageMode(mode, values);
    assert.strictEqual(result.result, expected, `${mode} result should match expected`);
    assert.strictEqual(result.summary, expectedText, `${mode} summary should match expected`);
  });

  assert.strictEqual(formatNumber(12.3456, 2), '12.35');
  assert.strictEqual(formatNumber(0, 2), '0');
  console.log('All percentage calculator tests passed');
}

run();
