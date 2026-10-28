"use strict";
let todos = [];
let currentFilter = 'all';
const inputEl = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const listEl = document.getElementById('todo-list');
const itemsLeftEl = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const clearAllBtn = document.getElementById('clear-all-btn');
const filterBtns = document.querySelectorAll('.filter-btn');
function renderTodos() {
    listEl.innerHTML = '';
    let filteredTodos = todos;
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    }
    else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }
    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        if (todo.completed)
            li.classList.add('completed');
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
            <span>${todo.text}</span>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">🗑️</button>
        `;
        listEl.appendChild(li);
    });
    const activeCount = todos.filter(t => !t.completed).length;
    itemsLeftEl.textContent = `${activeCount} items left`;
}
function addTodo() {
    const text = inputEl.value.trim();
    if (text === '')
        return;
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    todos.push(newTodo);
    inputEl.value = '';
    renderTodos();
}
window.toggleTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
};
window.deleteTodo = (id) => {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
};
addBtn.addEventListener('click', addTodo);
inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter')
        addTodo();
});
clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(t => !t.completed);
    renderTodos();
});
clearAllBtn.addEventListener('click', () => {
    todos = [];
    renderTodos();
});
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        const clickedBtn = e.target;
        clickedBtn.classList.add('active');
        currentFilter = clickedBtn.getAttribute('data-filter');
        renderTodos();
    });
});
renderTodos();
