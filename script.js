// Select DOM Elements
const addBtn = document.getElementById('add-btn');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

// Load saved todos
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a DOM node for each todo
function createTodoNode(todo, index) {
  const li = document.createElement('li');

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener('change', () => {
    todo.completed = checkbox.checked;
    textSpan.style.textDecoration = todo.completed ? 'line-through' : '';
    saveTodos();
  });

  // Text
  const textSpan = document.createElement('span');
  textSpan.textContent = todo.text;
  textSpan.style.margin = '0 8px';
  if (todo.completed) textSpan.style.textDecoration = 'line-through';

  // Edit on double click
  textSpan.addEventListener('dblclick', () => {
    const newText = prompt('Edit todo', todo.text);
    if (newText !== null) {
      todo.text = newText.trim();
      textSpan.textContent = todo.text;
      saveTodos();
    }
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });

  // Append
  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);

  return li;
}

// Render the list
function render() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

// Add todo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, completed: false });
  input.value = '';
  render();
  saveTodos();
}

// Event listeners
addBtn.addEventListener('click', addTodo);

// Press Enter to add todo
input.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTodo();
  }
});

// Initial render
render();


