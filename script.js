const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.place-card');
const noResults = document.getElementById('noResults');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  let visible = 0;
  cards.forEach(card => {
    const show = filter === 'all' || card.dataset.category === filter;
    card.hidden = !show;
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}));

const plans = {
  classic: [
    ['08:00 AM','Start at Ramkund','Walk along the Godavari and explore the old city area.'],
    ['10:00 AM','Pandavleni Caves','Discover the historic caves and enjoy the hill views.'],
    ['01:00 PM','Lunch break','Try local food and take a relaxed break.'],
    ['03:00 PM','Sula countryside','Spend the afternoon around the vineyard landscape.']
  ],
  spiritual: [
    ['07:00 AM','Trimbakeshwar Temple','Visit the Jyotirlinga temple; check local darshan guidance.'],
    ['10:00 AM','Brahmagiri area','Explore the sacred landscape and nearby viewpoints.'],
    ['01:00 PM','Lunch break','Pause for a meal and rest.'],
    ['03:00 PM','Ramkund','End with a peaceful visit by the Godavari.']
  ],
  nature: [
    ['06:30 AM','Anjaneri Hills','Begin early for cooler conditions; check trek access locally.'],
    ['10:30 AM','Scenic break','Rest, hydrate and enjoy the surrounding landscape.'],
    ['01:00 PM','Lunch break','Have lunch in the city.'],
    ['03:00 PM','Pandavleni viewpoint','Finish with history and a wide view over Nashik.']
  ]
};
const timeline = document.getElementById('timeline');
function renderPlan(key) {
  timeline.innerHTML = plans[key].map(([time,title,desc]) =>
    `<div class="timeline-item"><div class="time">${time}</div><div><h4>${title}</h4><p>${desc}</p></div></div>`
  ).join('');
}
document.getElementById('tripStyle').addEventListener('change', event => renderPlan(event.target.value));
renderPlan('classic');
