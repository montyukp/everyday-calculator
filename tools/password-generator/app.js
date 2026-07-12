document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('password-form');
  const generateButton = document.getElementById('generate-button');
  const results = document.getElementById('results');

  if (!form || !generateButton || !results) {
    return;
  }

  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()-_=+';

  function getCharacterPool(formData) {
    let pool = '';

    if (formData.get('uppercase') === 'on') pool += uppercase;
    if (formData.get('lowercase') === 'on') pool += lowercase;
    if (formData.get('numbers') === 'on') pool += numbers;
    if (formData.get('symbols') === 'on') pool += symbols;

    return pool;
  }

  function generatePassword(length, pool) {
    const chars = Array.from({ length });
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);

    return chars.map((_, index) => pool[array[index] % pool.length]).join('');
  }

  function renderPasswords(passwords) {
    results.innerHTML = '';

    const list = document.createElement('ul');
    passwords.forEach((password) => {
      const item = document.createElement('li');
      item.textContent = password;
      list.appendChild(item);
    });

    results.appendChild(list);
  }

  function handleGenerate() {
    const formData = new FormData(form);
    const length = Number(formData.get('length'));
    const count = Number(formData.get('count'));
    const pool = getCharacterPool(formData);

    if (!pool || !Number.isFinite(length) || length < 8 || count < 1) {
      results.innerHTML = '<p>Please choose at least one character set and use a valid length.</p>';
      return;
    }

    const passwords = Array.from({ length: count }, () => generatePassword(length, pool));
    renderPasswords(passwords);
  }

  generateButton.addEventListener('click', handleGenerate);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    handleGenerate();
  });

  handleGenerate();
});
