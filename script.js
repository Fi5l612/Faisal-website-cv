// Dark mode (remembered between visits)
const root = document.documentElement;
const themeBtn = document.getElementById('theme');
function setTheme(t){
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// Course filter
const filterBtns = document.querySelectorAll('.filters button');
const courses = document.querySelectorAll('.courses li');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.toggle('on', b === btn));
  courses.forEach(li => { li.hidden = btn.dataset.f !== 'all' && li.dataset.c !== btn.dataset.f; });
}));

// Highlight current section in the menu (Contact lights up at the bottom of the page)
const links = document.querySelectorAll('#nav a');
const sections = [...document.querySelectorAll('main section')];
function spy(){
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach(s => { if (s.offsetTop <= y) current = s; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', spy, { passive: true });
window.addEventListener('resize', spy);
spy();

// Save as PDF via print dialog
document.getElementById('print').addEventListener('click', () => {
  document.querySelectorAll('details').forEach(d => d.open = true);
  window.print();
});
