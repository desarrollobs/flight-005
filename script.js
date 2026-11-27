const departure = document.getElementById('departure');
const arrival = document.getElementById('arrival');
const openButton = document.getElementById('openMessage');
const backButton = document.getElementById('backToStart');

function showArrival() {
  departure.classList.remove('is-active');
  departure.setAttribute('aria-hidden', 'true');
  arrival.classList.add('is-active');
  arrival.setAttribute('aria-hidden', 'false');
  document.title = 'HAPPY 5 MONTHS, AMOSHITO';
}

function showDeparture() {
  arrival.classList.remove('is-active');
  arrival.setAttribute('aria-hidden', 'true');
  departure.classList.add('is-active');
  departure.setAttribute('aria-hidden', 'false');
  document.title = 'FLIGHT 005 — Five months together';
}

openButton.addEventListener('click', showArrival);
backButton.addEventListener('click', showDeparture);
