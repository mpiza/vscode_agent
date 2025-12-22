const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Load todos from localStorage on page load
document.addEventListener('DOMContentLoaded', loadTodos);

// Add todo on button click
addBtn.addEventListener('click', addTodo);

// Add todo on Enter key press
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const todoText = todoInput.value.trim();
    
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create todo item
    createTodoElement(todoText, false);
    
    // Save to localStorage
    saveTodos();
    
    // Clear input
    todoInput.value = '';
    todoInput.focus();
}

function createTodoElement(text, completed) {
    // Create list item
    const li = document.createElement('li');
    li.className = 'todo-item';
    
    // Create text span
    const span = document.createElement('span');
    span.className = 'todo-text';
    if (completed) {
        span.classList.add('completed');
    }
    span.textContent = text;
    
    // Toggle completed on click
    span.addEventListener('click', () => {
        span.classList.toggle('completed');
        saveTodos();
    });
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveTodos();
    });
    
    // Append elements
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

function saveTodos() {
    const todos = [];
    document.querySelectorAll('.todo-item').forEach(item => {
        const textElement = item.querySelector('.todo-text');
        const text = textElement.textContent;
        const completed = textElement.classList.contains('completed');
        todos.push({ text, completed });
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    try {
        const storedTodos = localStorage.getItem('todos');
        const todos = storedTodos ? JSON.parse(storedTodos) : [];
        todos.forEach(todo => {
            createTodoElement(todo.text, todo.completed);
        });
    } catch (error) {
        console.error('Error loading todos from localStorage:', error);
        localStorage.removeItem('todos');
    }
}
