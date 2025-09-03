const form = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask(taskInput.value);
    taskInput.value = '';
});

function addTask(task) {
    const li = document.createElement('li');
    li.textContent = task;

    // Botão de remover
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remover';
    removeBtn.addEventListener('click', () => {
        taskList.removeChild(li);
    });

    // Clicar para marcar como concluída
    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    li.appendChild(removeBtn);
    taskList.appendChild(li);
}
