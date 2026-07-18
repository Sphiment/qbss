(() => {
  const student = document.body.dataset.student;
  if (!student) return;
  const key = `qbslabs:${student}`;
  const fields = [...document.querySelectorAll('[data-field]')];
  const status = document.querySelector('#saveStatus');
  const updated = document.querySelector('#updatedTime');
  let timer;

  const read = () => Object.fromEntries(fields.map((node) => [node.dataset.field, node.innerText.trim()]));
  const stamp = () => {
    updated.textContent = new Intl.DateTimeFormat('en', { month:'short', day:'numeric', hour:'numeric', minute:'2-digit' }).format(new Date());
  };
  const save = () => {
    localStorage.setItem(key, JSON.stringify(read()));
    stamp();
    status.classList.add('visible');
    clearTimeout(timer);
    timer = setTimeout(() => status.classList.remove('visible'), 1200);
  };

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved) fields.forEach((node) => { if (saved[node.dataset.field] != null) node.innerText = saved[node.dataset.field]; });
  } catch (_) { localStorage.removeItem(key); }

  fields.forEach((node) => node.addEventListener('input', save));
  document.querySelector('#resetButton').addEventListener('click', () => {
    if (confirm('Reset this canvas to its original prompts?')) { localStorage.removeItem(key); location.reload(); }
  });
  document.querySelector('#exportButton').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ student, exportedAt:new Date().toISOString(), notes:read() }, null, 2)], { type:'application/json' });
    const link = Object.assign(document.createElement('a'), { href:URL.createObjectURL(blob), download:`${student}-ideas.json` });
    link.click();
    URL.revokeObjectURL(link.href);
  });
})();
