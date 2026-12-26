const c = window.RELAIS || {};
for (const [k, v] of [['name', c.name], ['email', c.email]]) document.querySelectorAll(`[data-${k}]`).forEach((e) => {
  e.textContent = v || `[remplis « ${k} » dans config.js]`;
  if (k === 'email' && v) e.href = `mailto:${v}`;
  if (!v) e.classList.add('todo');
});
const d = document.querySelector('[data-download]');
if (d) { if (/^https:\/\//.test(c.download || '')) d.href = c.download; else d.remove(); }
