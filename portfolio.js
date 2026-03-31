// Portfolio Filter JavaScript
(function () {
  'use strict';

  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filter cards with animation
      portfolioCards.forEach((card, i) => {
        const categories = card.getAttribute('data-category') || 'all';
        const matches = filter === 'all' || categories.includes(filter);

        if (matches) {
          card.style.display = '';
          card.style.animationDelay = (i * 0.08) + 's';
          card.classList.remove('hidden');
          card.style.animation = 'none';
          card.offsetHeight; // Force reflow
          card.style.animation = '';
        } else {
          card.classList.add('hidden');
        }
      });

      // Reset featured span on filter
      portfolioCards.forEach(card => {
        if (filter !== 'all') {
          card.classList.remove('portfolio-featured');
        } else {
          if (card.id === 'project-1') {
            card.classList.add('portfolio-featured');
          }
        }
      });
    });
  });
})();
