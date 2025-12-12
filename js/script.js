document.addEventListener('DOMContentLoaded', function() {
  const arrow = document.querySelector('.arrow-animation');
  
  if (!arrow) return;
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          arrow.classList.add('show');
          arrow.classList.remove('hide');
        } else {
          if (entry.boundingClientRect.top < 0) {
            arrow.classList.remove('show');
            arrow.classList.add('hide');
          } else {
            arrow.classList.remove('show', 'hide');
          }
        }
      });
    },
    {
      threshold: 0.5,
      rootMargin: '-100px 0px -100px 0px'
    }
  );
  
  observer.observe(arrow);
});