/// Temporary storage for todo items
let todos = [];

/// For filter toggle
let filterActive = false;

/// Validate form before adding item
function validateForm() {
    const task = document.getElementById('todo-input').value.trim();
    const date = document.getElementById('dateInput').value;

    if (task === '' || date === '') {
        alert('Please fill in both the todo item and the due date.');
    } else {
        addTodo(task, date);

        /// Clear fields
        document.getElementById('todo-input').value = '';
        document.getElementById('dateInput').value = '';
    }
}

/// Add new todo item
function addTodo(task, date) {
    const todoItem = {
        task: task,
        date: date,
        status: 'pending'
    };

    todos.push(todoItem);
    renderTodos();
}

/// Render todo items to table
function renderTodos() {
    const todoList = document.getElementById('todoList');

    /// Apply filter (pending only)
    const data = filterActive 
        ? todos.filter(item => item.status === 'pending')
        : todos;

    /// Empty table state
    if (data.length === 0) {
        todoList.innerHTML = `
            <tr>
                <td colspan="4" class="text-gray-400 text-center py-5">
                    No task found
                </td>
            </tr>
        `;
        return;
    }

    /// Render table rows
    todoList.innerHTML = '';
    data.forEach((todo, index) => {
        todoList.innerHTML += `
            <tr class="border-b border-[#333]">
                <td class="p-3">${todo.task}</td>
                <td class="p-3">${todo.date}</td>
                <td class="p-3">${todo.status}</td>
                <td class="p-3 flex gap-2">
                    <button onclick="toggleStatus(${index})"
                        class="text-green-400 font-bold">✓</button>

                    <button onclick="deleteTodo(${index})"
                        class="text-red-400 font-bold">X</button>
                </td>
            </tr>
        `;
    });
}

/// Toggle status: pending -> done / done -> pending
function toggleStatus(index) {
    todos[index].status = 
        todos[index].status === 'pending' ? 'done' : 'pending';

    renderTodos();
}

/// Delete 1 item
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

/// Delete ALL items
function clearTodos() {
    todos = [];
    renderTodos();
}

/// Toggle filter (pending only)
function filterTodos() {
    filterActive = !filterActive;
    renderTodos();
}

/// Event listeners for buttons
document.getElementById("addBtn").addEventListener("click", validateForm);
document.getElementById("deleteBtn").addEventListener("click", deleteTodo);
document.getElementById("filterBtn").addEventListener("click", filterTodos);

/// First render
renderTodos();
