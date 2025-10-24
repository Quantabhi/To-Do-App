// Select DOM Elements
const addBtn = document.getElementById('add-btn');
// !time and date function
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const dateInput = document.getElementById('date-input');
const timeInput = document.getElementById('time-input');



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


// ! Deadline function  
   const deadlineSpan = document.createElement('small');
  deadlineSpan.textContent = todo.date || todo.time
    ? `Deadline: ${todo.date || ''} ${todo.time || ''}`
    : 'No deadline set';
  deadlineSpan.style.display = 'block';
  deadlineSpan.style.marginTop = '4px';
  deadlineSpan.style.fontSize = '0.8rem';
  // deadlineSpan.style.color = '#ddd';


   //! 🔔 Highlight overdue tasks
  if (todo.date && todo.time) {
    const now = new Date();
    const deadline = new Date(`${todo.date}T${todo.time}`);
    if (deadline < now && !todo.completed) {
      deadlineSpan.classList.add('overdue'); // uses your CSS rule
    }
  }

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

  if (todo.completed) li.classList.add('completed');
  
  // Append
li.appendChild(checkbox);
li.appendChild(textSpan);
li.appendChild(deadlineSpan); // keep deadline in the same row
li.appendChild(delBtn);


  return li;
}

// Render the todoList
function render() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    todoList.appendChild(node);
  });
}

//! Add todo new version
function addTodo() {
  const text = todoInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;

  if (!text) return;

  todos.push({ text, completed: false, date, time });
  todoInput.value = '';
  dateInput.value = '';
  timeInput.value = '';
  render();
  saveTodos();
}

//! new Event listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    addTodo();
  }
});

// Press Enter to add todo
todoInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    addTodo();
  }
});

// Initial render
render();


