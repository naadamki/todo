async function loadTasks() {
    const response = await fetch('/api/tasks');
    const tasks = await response.json();
    const list = document.getElementById('taskList');
    
    list.innerHTML = ''; // Clear current list
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = `${task.title} - [${task.project}]`;
        list.appendChild(li);
    });
}

async function createNewTask() {
    const title = document.getElementById('taskInput').value;
    
    await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title, project: 'General' })
    });
    
    document.getElementById('taskInput').value = '';
    loadTasks(); // Refresh the list
}

// Initial load
loadTasks();
