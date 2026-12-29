// Индекс кнопки внутри её линии переключателей
function getBtnIndex(btn) {
  const line = btn.closest('.js-tabs-1-line-btn') || btn.closest('.js-tabs-1');
  if (!line) return -1;
  return Array.from(line.querySelectorAll('.js-tabs-1-btn')).indexOf(btn);
}

// Активация таба по индексу с синхронизацией всех линий кнопок
function setActive(tab, index) {
  const lines = tab.querySelectorAll('.js-tabs-1-line-btn');
  const btnLines = lines.length
    ? Array.from(lines).map(line => line.querySelectorAll('.js-tabs-1-btn'))
    : [tab.querySelectorAll('.js-tabs-1-btn')];
  const boxes = tab.querySelectorAll('.js-tabs-1-box');

  btnLines.forEach(btns => {
    btns.forEach((btn, i) => btn.classList.toggle('active', i === index));
  });
  boxes.forEach((box, i) => box.classList.toggle('active', i === index));
}

// Выставляем активный таб: сохраняем текущий активный бокс, иначе первый
function syncInitialActive(tab) {
  const boxes = tab.querySelectorAll('.js-tabs-1-box');
  if (!boxes.length) return;

  const activeIndex = Array.from(boxes).findIndex(box => box.classList.contains('active'));
  setActive(tab, activeIndex >= 0 ? activeIndex : 0);
}

export function initTabs1() {
  // Делегирование навешиваем один раз на document — переживает любые
  // AJAX-замены разметки и не плодит дубли обработчиков при повторных вызовах
  if (!initTabs1._bound) {
    initTabs1._bound = true;

    document.addEventListener('click', event => {
      const btn = event.target.closest('.js-tabs-1-btn');
      if (!btn) return;

      const tab = btn.closest('.js-tabs-1');
      if (!tab) return;

      const index = getBtnIndex(btn);
      if (index < 0) return;

      event.preventDefault();
      setActive(tab, index);
    });
  }

  // Инициализируем активное состояние для всех имеющихся табов
  document.querySelectorAll('.js-tabs-1').forEach(syncInitialActive);
}
