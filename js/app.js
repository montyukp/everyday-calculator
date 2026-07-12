document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display');

  if (!display) return;

  display.textContent = '0';

  document.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const label = button.textContent.trim();

      if (label === 'C') {
        display.textContent = '0';
        return;
      }

      if (display.textContent === '0') {
        display.textContent = label;
      } else {
        display.textContent += label;
      }
    });
  });
});
