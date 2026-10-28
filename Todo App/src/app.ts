interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

let todos: Todo[] = [];
let currentFilter: 'all' | 'active' | 'completed' = 'all';

const inputEl = document.getElementById('todo-input') as HTMLInputElement;
const addBtn = document.getElementById('add-btn') as HTMLButtonElement;
const listEl = document.getElementById('todo-list') as HTMLUListElement;
const itemsLeftEl = document.getElementById('items-left') as HTMLSpanElement;
const clearCompletedBtn = document.getElementById('clear-completed-btn') as HTMLButtonElement;
const clearAllBtn = document.getElementById('clear-all-btn') as HTMLButtonElement;
const filterBtns = document.querySelectorAll('.filter-btn');


function renderTodos() {
    listEl.innerHTML = '';
    
    let filteredTodos = todos;
    if (currentFilter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        if (todo.completed) li.classList.add('completed');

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
    if (text === '') return;

    const newTodo: Todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    inputEl.value = '';
    renderTodos();
}

(window as any).toggleTodo = (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
};

(window as any).deleteTodo = (id: number) => {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
};


addBtn.addEventListener('click', addTodo);
inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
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
        const clickedBtn = e.target as HTMLButtonElement;
        clickedBtn.classList.add('active');

        currentFilter = clickedBtn.getAttribute('data-filter') as 'all' | 'active' | 'completed';
        renderTodos();
    });
});

renderTodos();