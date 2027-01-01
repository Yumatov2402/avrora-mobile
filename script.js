function toggleMenu() {
  document.getElementById('nav').classList.toggle('open');
}

function openSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.getElementById('nav').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterCards() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('#cardsGrid .card');
  
  cards.forEach(card => {
    const tags = card.getAttribute('data-tags').toLowerCase();
    const text = card.innerText.toLowerCase();
    if (tags.includes(query) || text.includes(query)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}