// ── Mockups toggle (mobile) ──────────────────
const mockupsToggle = document.getElementById('mockupsToggle');
const mockupsList   = document.getElementById('mockupsList');

mockupsToggle.addEventListener('click', () => {
  const isOpen = mockupsList.classList.toggle('is-open');
  mockupsToggle.classList.toggle('is-open', isOpen);
  mockupsToggle.setAttribute('aria-expanded', isOpen);
});