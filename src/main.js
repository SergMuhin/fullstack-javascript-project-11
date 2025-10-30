import './styles.css';

// Promise-based (no async/await) submit handler
const initApp = () => {
  const form = document.getElementById('rss-form');
  const input = document.getElementById('rss-url');
  const feedback = document.getElementById('feedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = input.value.trim();
    if (!url) {
      feedback.textContent = 'Введите корректный URL';
      feedback.className = 'form-text text-danger';
      return;
    }

    // Демонстрация промисов (имитация валидации/обработки)
    Promise.resolve(url)
      .then((value) => {
        // Простая валидация URL
        try {
          // eslint-disable-next-line no-new
          new URL(value);
          return value;
        } catch (_) {
          throw new Error('Некорректный URL');
        }
      })
      .then(() => {
        feedback.textContent = 'RSS добавлен (заглушка)';
        feedback.className = 'form-text text-success';
        input.value = '';
      })
      .catch((err) => {
        feedback.textContent = err.message || 'Ошибка добавления RSS';
        feedback.className = 'form-text text-danger';
      });
  });
};

initApp();
