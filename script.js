document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  });
document.addEventListener('DOMContentLoaded', () => {
  
  // 2) Простая анимация карточек на index.html
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('hover'));
    card.addEventListener('mouseleave', () => card.classList.remove('hover'));
    card.addEventListener('click', () => {
      // небольшая подсказка в консоли
      console.log('Открываем:', card.getAttribute('href'));
    });
  });
// Создаём элементы управления
    const controls = document.createElement('div');
    controls.className = 'slide-controls';
    controls.innerHTML = `
      <button class="prev" aria-label="Prev slide">←</button>
      <span class="indicator"></span>
      <button class="next" aria-label="Next slide">→</button>
    `;
    // Вставляем в начало body (после заголовка)
    const firstH1 = document.querySelector('h1');
    if (firstH1) firstH1.insertAdjacentElement('afterend', controls);
    else document.body.prepend(controls);

    const prevBtn = controls.querySelector('.prev');
    const nextBtn = controls.querySelector('.next');
    const indicator = controls.querySelector('.indicator');

    function showSlide(i) {
      if (i < 0) i = slides.length - 1;
      if (i >= slides.length) i = 0;
      current = i;
      slides.forEach((s, idx) => {
        s.style.display = idx === i ? 'block' : 'none';
      });
      indicator.textContent = `${current + 1} / ${slides.length}`;
      // прокрутить к началу страницы для удобства
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    prevBtn.addEventListener('click', () => showSlide(current - 1));
    nextBtn.addEventListener('click', () => showSlide(current + 1));

    // клавиатурная навигация
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') showSlide(current - 1);
      if (e.key === 'ArrowRight') showSlide(current + 1);
      if (e.key === 'Home') showSlide(0);
      if (e.key === 'End') showSlide(slides.length - 1);
    });

    // сенсорная поддержка (свайп)
    let touchStartX = null;
    let touchEndX = null;
    document.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    });
    document.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX !== null) {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) showSlide(current + 1); // свайп влево
          else showSlide(current - 1); // свайп вправо
        }
      }
      touchStartX = null;
      touchEndX = null;
    });
 console.log('script.js загружен — интерактивность включена');