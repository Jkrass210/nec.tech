export function dropdownType1() {
  // Делегирование навешиваем один раз на document — переживает AJAX-замены
  // разметки и не плодит дубли обработчиков при повторных вызовах
  if (dropdownType1._bound) return;
  dropdownType1._bound = true;

  document.addEventListener('click', event => {
    const btn = event.target.closest('.drop-down-type-1__btn');
    if (!btn) return;

    const dropdown = btn.closest('.drop-down-type-1');
    if (!dropdown) return;

    const isActive = dropdown.classList.contains('active');

    // закрываем все (актуальный список берём на лету)
    document.querySelectorAll('.drop-down-type-1').forEach(el => el.classList.remove('active'));

    // если был закрыт — открываем
    if (!isActive) {
      dropdown.classList.add('active');
    }
  });

  // закрытие по ESC
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.drop-down-type-1').forEach(el => el.classList.remove('active'));
    }
  });
}
