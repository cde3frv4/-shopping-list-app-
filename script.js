// 쇼핑 리스트 앱: 아이템 추가 / 삭제 / 체크, 브라우저 localStorage에 저장
const STORAGE_KEY = 'shopping-list-items';

const form = document.getElementById('add-form');
const input = document.getElementById('item-input');
const list = document.getElementById('item-list');
const emptyMsg = document.getElementById('empty');
const summary = document.getElementById('summary');
const clearDoneBtn = document.getElementById('clear-done');

let items = loadItems();

function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function render() {
  list.innerHTML = '';

  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'item' + (item.done ? ' done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = item.done;
    checkbox.id = `item-${item.id}`;
    checkbox.addEventListener('change', () => toggleItem(item.id));

    const label = document.createElement('label');
    label.className = 'name';
    label.htmlFor = checkbox.id;
    label.textContent = item.name; // textContent로 넣어 HTML 주입 방지

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.type = 'button';
    delBtn.textContent = '✕';
    delBtn.setAttribute('aria-label', `${item.name} 삭제`);
    delBtn.addEventListener('click', () => deleteItem(item.id));

    li.append(checkbox, label, delBtn);
    list.appendChild(li);
  });

  const doneCount = items.filter((i) => i.done).length;
  emptyMsg.hidden = items.length > 0;
  summary.textContent = items.length
    ? `전체 ${items.length}개 · 남은 것 ${items.length - doneCount}개`
    : '';
  clearDoneBtn.disabled = doneCount === 0;
}

function addItem(name) {
  items.push({ id: Date.now(), name, done: false });
  saveItems();
  render();
}

function toggleItem(id) {
  const item = items.find((i) => i.id === id);
  if (item) item.done = !item.done;
  saveItems();
  render();
}

function deleteItem(id) {
  items = items.filter((i) => i.id !== id);
  saveItems();
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  addItem(name);
  input.value = '';
  input.focus();
});

clearDoneBtn.addEventListener('click', () => {
  items = items.filter((i) => !i.done);
  saveItems();
  render();
});

render();
