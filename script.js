const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}

const entrySlider = document.getElementById('entryPoints');
const entryValue = document.getElementById('entryValue');
if (entrySlider && entryValue) {
  const updateEntries = () => entryValue.textContent = `${entrySlider.value} ${entrySlider.value === '1' ? 'entry point' : 'entry points'}`;
  entrySlider.addEventListener('input', updateEntries);
  updateEntries();
}

const coverageForm = document.getElementById('coverageForm');
if (coverageForm) {
  coverageForm.addEventListener('submit', event => {
    event.preventDefault();
    const type = document.getElementById('siteType');
    const hours = document.getElementById('coverageHours');
    const scale = document.getElementById('siteScale');
    const entries = Number(entrySlider.value);
    const typeNames = {
      commercial: 'COMMERCIAL / OFFICE', residential: 'RESIDENTIAL', industrial: 'INDUSTRIAL / WORK SITE',
      event: 'EVENT / FUNCTION', institution: 'INSTITUTION / CAMPUS'
    };
    const hoursNames = {day:'daytime',night:'night-time','round':'day-and-night',event:'event hours'};
    const scaleNames = {small:'single building',medium:'multiple blocks',large:'spread-out premises'};
    document.getElementById('resultTitle').textContent = 'Your first discussion brief is ready.';
    document.getElementById('resultText').textContent = `You selected a ${scaleNames[scale.value]} ${typeNames[type.value].toLowerCase()} with ${entries} main ${entries === 1 ? 'entry point' : 'entry points'} and ${hoursNames[hours.value]} coverage. Discuss access arrangements, site layout, shift timing and responsibilities with the MR PERFECT team.`;
    document.getElementById('resultType').textContent = `PROPERTY: ${typeNames[type.value]}`;
    document.getElementById('resultAccess').textContent = `ENTRY POINTS: ${entries}`;
  });
}

const portalToggle = document.getElementById('portalToggle');
if (portalToggle) {
  portalToggle.addEventListener('click', () => {
    const active = portalToggle.getAttribute('aria-pressed') === 'true';
    portalToggle.setAttribute('aria-pressed', String(!active));
    portalToggle.innerHTML = active ? 'Preview client dashboard <span>↗</span>' : 'Dashboard preview opened <span>✓</span>';
    document.querySelector('.portal-window').classList.toggle('portal-highlight', !active);
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
