// REVEAL OBSERVER
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
},{ threshold:0.2 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// SKILL BARS
const skillsSection = document.querySelector('.skills');

const skillObserver = new IntersectionObserver(entries => {
  if(!entries[0].isIntersecting) return;

  document.querySelectorAll('.bar div').forEach((bar, i) => {
    const level = bar.dataset.level;
    bar.animate(
      [{width:'0%'},{width:level+'%'}],
      {
        duration:1200,
        easing:'ease-out',
        fill:'forwards',
        delay:i*150
      }
    );
  });

  skillObserver.disconnect();
},{ threshold:0.3 });

skillObserver.observe(skillsSection);
