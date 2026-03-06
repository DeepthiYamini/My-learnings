class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
        this.editingIndex = -1;
        this.init();
    }

    init() {
        this.input = document.getElementById('todo-input');
        this.addBtn = document.getElementById('add-btn');
        this.list = document.getElementById('todo-list');
        
        this.addBtn.addEventListener('click', () => this.addOrUpdateTodo());
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.addOrUpdateTodo();
        });
        
        this.render();
    }

    addOrUpdateTodo() {
        const text = this.input.value.trim();
        if (!text) return;

        if (this.editingIndex >= 0) {
            // Update existing
            this.todos[this.editingIndex].text = text;
            this.editingIndex = -1;
            this.addBtn.textContent = 'Add Task';
            this.addBtn.className = 'btn btn-primary';
        } else {
            // Add new
            this.todos.push({ text, completed: false, id: Date.now() });
        }

        this.input.value = '';
        this.save();
        this.render();
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.save();
        this.render();
    }

    toggleComplete(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.save();
            this.render();
        }
    }

    editTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            this.input.value = todo.text;
            this.input.focus();
            this.editingIndex = this.todos.indexOf(todo);
            this.addBtn.textContent = 'Update Task';
            this.addBtn.className = 'btn btn-warning';
        }
    }

    render() {
        this.list.innerHTML = '';
        
        this.todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `list-group-item d-flex justify-content-between align-items-center todo-item`;
            li.innerHTML = `
                <span class="todo-text ${todo.completed ? 'completed' : ''} flex-grow-1 ms-2">
                    ${todo.text}
                </span>
                <div>
                    <button class="btn btn-sm btn-${todo.completed ? 'secondary' : 'success'} me-1" 
                            onclick="todoApp.toggleComplete(${todo.id})">
                        ${todo.completed ? 'Undo' : 'Done'}
                    </button>
                    <button class="btn btn-sm btn-warning me-1" onclick="todoApp.editTodo(${todo.id})">
                        Edit
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="todoApp.deleteTodo(${todo.id})">
                        Delete
                    </button>
                </div>
            `;
            this.list.appendChild(li);
        });

        // Update stats
        this.updateStats();
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const pending = total - completed;

        document.getElementById('total-tasks').textContent = total;
        document.getElementById('completed-tasks').textContent = completed;
        document.getElementById('pending-tasks').textContent = pending;
    }

    save() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
}

// Initialize app
const todoApp = new TodoApp();
