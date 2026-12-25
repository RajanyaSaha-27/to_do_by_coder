// SimpleTodoApp JavaScript
// No external imports, vanilla JS only

// Global todos array
let todos = [];

// Helper to save todos to localStorage with error handling
function saveTodos() {
  try {
    localStorage.setItem('todos', JSON.stringify(todos));
  } catch (e) {
    console.error('Failed to save todos to localStorage', e);
  }
}

// Helper to load todos from localStorage
function loadTodos() {
  const stored = localStorage.getItem('todos');
  if (stored) {
    try {
      todos = JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse todos from localStorage', e);
      todos = [];
    }
  }
}

// Render a single todo item
function renderTodo(todo) {
  const li = document.createElement('li');
  li.dataset.id = todo.id;
  li.className = 'todo-item';
  if (todo.completed) li.classList.add('completed');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.className = 'todo-checkbox';
  checkbox.addEventListener('change', () => toggleComplete(todo.id));

  const span = document.createElement('span');
  span.textContent = todo.text;
  span.className = 'todo-text';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  // Use class name that matches CSS selector
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  const list = document.getElementById('todo-list');
  list.appendChild(li);
}

// Render all todos
function renderTodos() {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(renderTodo);
}

// Add a new todo
function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input.value.trim();
  if (!text) return;
  const newTodo = {
    id: Date.now(),
    text,
    completed: false,
  };
  todos.push(newTodo);
  saveTodos();
  renderTodo(newTodo);
  input.value = '';
  input.focus();
}

// Toggle completed state
function toggleComplete(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;
  todo.completed = !todo.completed;
  saveTodos();
  // Update DOM element class
  const li = document.querySelector(`li[data-id='${id}']`);
  if (li) {
    li.classList.toggle('completed', todo.completed);
    const checkbox = li.querySelector('.todo-checkbox');
    if (checkbox) checkbox.checked = todo.completed;
  }
}

// Delete a todo
function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  const li = document.querySelector(`li[data-id='${id}']`);
  if (li) li.remove();
}

// Initialize app on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  renderTodos();

  const addBtn = document.getElementById('add-button');
  const input = document.getElementById('todo-input');

  addBtn.addEventListener('click', addTodo);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  });
});
