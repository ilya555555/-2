
function openTab(evt, tabId) {
  // Скрываем все вкладки
  const tabContents = document.querySelectorAll('.tabcontent');
  tabContents.forEach(content => {
    content.classList.remove('active');
  });

  // Убираем класс active у всех кнопок
  const tabLinks = document.querySelectorAll('.tablink');
  tabLinks.forEach(link => {
    link.classList.remove('active');
  });

  // Показываем выбранную вкладку и выделяем кнопку
  document.getElementById(tabId).classList.add('active');
  evt.currentTarget.classList.add('active');
}

// Открываем первую вкладку по умолчанию
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.tablink.active').click();
});