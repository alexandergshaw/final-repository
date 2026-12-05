const toggle = document.querySelector('.notes-toggle');
const notes = document.querySelectorAll('.teaching-note');
function setNotesHidden(hidden) {
  notes.forEach(note => { note.hidden = hidden; });
  toggle.setAttribute('aria-pressed', String(hidden));
  toggle.textContent = hidden ? 'Show Teaching Notes' : 'Hide Teaching Notes';
}
if (toggle) {
  try { setNotesHidden(localStorage.getItem('notesHidden') === 'true'); } catch (error) { setNotesHidden(false); }
  toggle.addEventListener('click', () => {
    const hidden = toggle.getAttribute('aria-pressed') !== 'true';
    setNotesHidden(hidden);
    try { localStorage.setItem('notesHidden', String(hidden)); } catch (error) { /* The preference still works on this page. */ }
  });
}

document.querySelectorAll('.disclosure').forEach(button => {
  button.addEventListener('click', () => {
    const entry = document.querySelector(`#${button.getAttribute('aria-controls')}`);
    const expanded = button.getAttribute('aria-expanded') === 'true';
    entry.hidden = expanded;
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? 'Open Field Note' : 'Close Field Note';
    const note = button.closest('.entry').querySelector('.disclosure-state');
    if (note) note.textContent = expanded
      ? 'This entry is closed. Press “Open Field Note” to reveal its notes without loading another page.'
      : 'You just opened this entry without loading another page. JavaScript revealed the notes and changed this button’s expanded state. Press “Close Field Note” to collapse it.';
  });
});

const gridState = document.querySelector('#grid-state');
function updateGridState() {
  if (!gridState) return;
  const width = window.innerWidth;
  gridState.textContent = width >= 1000 ? 'The cards are in three columns.' : width >= 600 ? 'The cards are in two columns.' : 'The cards are stacked in one column.';
}
window.addEventListener('resize', updateGridState);
updateGridState();

const form = document.querySelector('#contact-form');
if (form) {
  const fields = [...form.querySelectorAll('input, textarea')];
  const validate = field => {
    const value = field.value.trim();
    let message = '';
    if (!value) message = `Please enter your ${field.name}.`;
    else if (field.type === 'email' && !field.validity.valid) message = 'Please enter a valid email address.';
    const error = document.querySelector(`#${field.id}-error`);
    error.textContent = message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  };
  fields.forEach(field => field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validate(field);
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => !validate(field));
    const preview = document.querySelector('#message-preview');
    if (invalid.length) {
      preview.hidden = true;
      invalid[0].focus();
      return;
    }
    document.querySelector('#preview-name').textContent = form.elements.name.value.trim();
    document.querySelector('#preview-email').textContent = form.elements.email.value.trim();
    document.querySelector('#preview-message').textContent = form.elements.message.value.trim();
    preview.hidden = false;
    preview.focus();
  });
}

const selfCheck = document.querySelector('#self-check');
if (selfCheck) selfCheck.addEventListener('submit', event => {
  event.preventDefault();
  const result = document.querySelector('#self-check-result');
  result.replaceChildren();
  const selected = [...selfCheck.querySelectorAll('input[name="topic"]:checked')];
  if (!selected.length) { result.textContent = 'Choose a topic or select independent work.'; return; }
  if (selected.some(input => input.value === 'independent')) {
    const message = document.createElement('p');
    message.textContent = 'Independent work: choose a portfolio feature and test it at your own pace.';
    result.append(message);
  }
  const list = document.createElement('ul');
  selected.filter(input => input.value !== 'independent').forEach(input => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    if (!/^lessons\/[a-z-]+\.html$/.test(input.value)) return;
    link.href = `lessons/${encodeURIComponent(input.value.slice(8, -5))}.html`;
    link.textContent = input.dataset.label;
    item.append(link);
    list.append(item);
  });
  if (list.children.length) result.append(list);
});
