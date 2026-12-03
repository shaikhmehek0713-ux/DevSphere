const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Demo-only request actions: update the visible UI without a server.
document.querySelectorAll('.accept-button, .decline-button').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.request-item');
    const name = item.querySelector('.request-title strong').textContent;
    const accepted = button.classList.contains('accept-button');
    item.querySelector('.pending-label').textContent = accepted ? 'Accepted' : 'Declined';
    item.querySelector('.pending-label').classList.toggle('accepted-label', accepted);
    item.querySelector('.request-actions').innerHTML = `<span class="request-result">${accepted ? '✓ Request accepted' : 'Request declined'}</span>`;
    const count = document.querySelectorAll('.pending-label').length;
    const pending = [...document.querySelectorAll('.pending-label')].filter(el => el.textContent === 'Pending').length;
    document.getElementById('pendingCount').textContent = String(pending).padStart(2, '0');
    showToast(`${name}'s request ${accepted ? 'accepted' : 'declined'} (local demo).`);
  });
});

const backdrop = document.getElementById('modalBackdrop');
const openModal = () => backdrop.classList.add('open');
const closeModal = () => backdrop.classList.remove('open');
document.getElementById('createProject').addEventListener('click', openModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('cancelCreate').addEventListener('click', closeModal);
backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });

document.getElementById('projectForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('projectName').value.trim();
  const description = document.getElementById('projectDescription').value.trim();
  const tech = document.getElementById('projectTech').value.trim();
  if (!name || !description || !tech) return;
  const list = document.querySelector('.project-list');
  const row = document.createElement('article');
  row.className = 'project-row';
  const initials = name.slice(0, 1).toUpperCase();
  row.innerHTML = `<div class="project-symbol symbol-orbit">${initials}</div>
    <div class="project-info"><h3></h3><p></p></div>
    <div class="project-status"><span class="status-dot"></span> Recruiting</div>
    <button class="row-arrow" aria-label="New project">↗</button>`;
  row.querySelector('h3').textContent = name;
  row.querySelector('p').textContent = tech;
  list.prepend(row);
  const headingCount = document.querySelector('.projects-panel .heading-count');
  headingCount.textContent = String(Number(headingCount.textContent) + 1);
  document.querySelector('.projects-panel .section-heading h2').childNodes[0].textContent = 'My projects ';
  e.target.reset();
  closeModal();
  showToast(`“${name}” added to your local demo projects.`);
});

document.querySelectorAll('.connect-button').forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = 'Request sent';
    button.className = 'connected-button';
    showToast('Connection request sent (local demo).');
  });
});
document.querySelectorAll('.view-project,.row-arrow,.outline-button').forEach(button => {
  button.addEventListener('click', () => showToast('This detail view is a demo placeholder.'));
});
document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    if (window.innerWidth <= 900) document.getElementById('sidebar').classList.remove('open');
  });
});
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    showToast(`${tab.textContent.trim()} requests view selected.`);
  });
});
