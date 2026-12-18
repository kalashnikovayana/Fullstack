// Полиця — дрібна інтерактивність макетів (без залежностей).
document.addEventListener('click', (event) => {
  const btn = event.target.closest('button');
  if (!btn) return;

  // Перемикач «На полицю / На полиці»
  if (btn.hasAttribute('data-toggle')) {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    return;
  }

  // Група, де активна лише одна кнопка (жанри, статус книги)
  const single = btn.closest('[data-single-select]');
  if (single) {
    single.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    return;
  }

  // Оцінка зірками у формі відгуку
  const rate = btn.closest('[data-rate]');
  if (rate) {
    const buttons = [...rate.querySelectorAll('button')];
    const value = buttons.indexOf(btn) + 1;
    buttons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i + 1 === value));
      b.querySelector('svg').classList.toggle('on', i < value);
    });
    return;
  }

  // Вкладки з панелями (Моя полиця)
  if (btn.getAttribute('role') === 'tab' && btn.hasAttribute('aria-controls')) {
    const list = btn.closest('[role="tablist"]');
    list.querySelectorAll('[role="tab"]').forEach((tab) => {
      const on = tab === btn;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
    });
    return;
  }

  // Вхід / реєстрація
  const mode = btn.dataset.mode;
  const auth = btn.closest('.auth');
  if (mode && auth) {
    auth.dataset.mode = mode;
    auth.querySelectorAll('[role="tab"][data-mode]').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.mode === mode));
    });
    const password = auth.querySelector('#password');
    if (password) password.autocomplete = mode === 'login' ? 'current-password' : 'new-password';
  }
});

// Форми-заглушки: не відправляються, доки немає бекенду
document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.dataset.redirect) window.location.href = form.dataset.redirect;
  });
});
