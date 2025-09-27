
// FAQ تفاعلي
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  item.addEventListener('click', () => {
    faqItems.forEach(i => i.classList.remove('open'));
    item.classList.toggle('open');
  });
});
