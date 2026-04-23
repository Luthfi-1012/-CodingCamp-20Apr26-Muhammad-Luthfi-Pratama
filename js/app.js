document.addEventListener('DOMContentLoaded', () => {
    const greetingEl = document.getElementById('greeting');
    const dateTimeEl = document.getElementById('date-time');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');

    const timerMinutesEl = document.getElementById('timer-minutes');
    const timerSecondsEl = document.getElementById('timer-seconds');
    const timerDurationInput = document.getElementById('timer-duration');
    const timerProgressBar = document.querySelector('.timer-progress-bar');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const resetBtn = document.getElementById('reset-btn');

    const todoInput = document.getElementById('todo-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const todoList = document.getElementById('todo-list');
    const taskCountEl = document.getElementById('task-count');
    const filterBtns = document.querySelectorAll('.filter-btn');

    const linkNameInput = document.getElementById('link-name');
    const linkUrlInput = document.getElementById('link-url');
    const addLinkBtn = document.getElementById('add-link-btn');
    const quickLinksContainer = document.getElementById('quick-links');

    const editModal = document.getElementById('edit-modal');
    const editInput = document.getElementById('edit-input');
    const saveEditBtn = document.getElementById('save-edit-btn');
    const cancelEditBtn = document.getElementById('cancel-edit-btn');

    const nameModal = document.getElementById('name-modal');
    const nameInput = document.getElementById('name-input');
    const saveNameBtn = document.getElementById('save-name-btn');

    let timerInterval = null;
    let timerDuration = 25 * 60;
    let remainingTime = timerDuration;
    let isRunning = false;
    let currentFilter = 'all';

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let links = JSON.parse(localStorage.getItem('links')) || [];
    let userName = localStorage.getItem('userName') || '';
    let currentTheme = localStorage.getItem('theme') || 'light';
    let editingTaskIndex = null;

    function applyTheme() {
        document.body.setAttribute('data-theme', currentTheme);
        themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    }

    function updateGreeting() {
        const hour = new Date().getHours();
        let greeting = 'Hello';
        if (hour >= 5 && hour < 12) greeting = 'Good morning';
        else if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
        else if (hour >= 17 && hour < 21) greeting = 'Good evening';
        else greeting = 'Good night';

        if (userName) {
            greetingEl.textContent = `${greeting}, ${userName}!`;
        } else {
            greetingEl.textContent = `${greeting}!`;
        }
    }

    function updateDateTime() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateTimeEl.textContent = now.toLocaleDateString('en-US', options);
        const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
        dateTimeEl.textContent += ` | ${now.toLocaleTimeString('en-US', timeOptions)}`;
    }

    function updateTimerDisplay() {
        const mins = Math.floor(remainingTime / 60);
        const secs = remainingTime % 60;
        timerMinutesEl.textContent = mins.toString().padStart(2, '0');
        timerSecondsEl.textContent = secs.toString().padStart(2, '0');

        const timerDisplay = document.querySelector('.timer-display');
        if (isRunning) {
            timerDisplay.classList.add('running');
        } else {
            timerDisplay.classList.remove('running');
        }

        const progress = ((timerDuration - remainingTime) / timerDuration) * 100;
        timerProgressBar.style.width = `${100 - progress}%`;
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        startBtn.disabled = true;
        stopBtn.disabled = false;
        timerInterval = setInterval(() => {
            remainingTime--;
            updateTimerDisplay();
            if (remainingTime <= 0) {
                stopTimer();
                alert('Time\'s up! Take a break.');
            }
        }, 1000);
    }

    function stopTimer() {
        isRunning = false;
        clearInterval(timerInterval);
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }

    function resetTimer() {
        stopTimer();
        remainingTime = timerDuration;
        updateTimerDisplay();
    }

    function setTimerDuration() {
        const mins = parseInt(timerDurationInput.value) || 25;
        const clampedMins = Math.min(Math.max(mins, 1), 60);
        timerDurationInput.value = clampedMins;
        timerDuration = clampedMins * 60;
        remainingTime = timerDuration;
        updateTimerDisplay();
        localStorage.setItem('timerDuration', clampedMins);
    }

    function updateTaskCount() {
        const pending = tasks.filter(t => !t.done).length;
        const done = tasks.filter(t => t.done).length;
        taskCountEl.textContent = `${pending} pending`;
    }

    function renderTasks() {
        todoList.innerHTML = '';

        let filteredTasks = tasks;
        if (currentFilter === 'pending') {
            filteredTasks = tasks.filter(t => !t.done);
        } else if (currentFilter === 'done') {
            filteredTasks = tasks.filter(t => t.done);
        }

        if (filteredTasks.length === 0) {
            const emptyIcon = currentFilter === 'done' ? '✅' : currentFilter === 'pending' ? '📝' : '📋';
            const emptyText = currentFilter === 'done' ? 'No completed tasks yet' : currentFilter === 'pending' ? 'No pending tasks' : 'No tasks yet. Add one above!';
            todoList.innerHTML = `
                <li class="empty-state">
                    <span class="empty-state-icon">${emptyIcon}</span>
                    <span>${emptyText}</span>
                </li>`;
            updateTaskCount();
            return;
        }

        filteredTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${task.done ? 'done' : ''}`;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = task.done;
            checkbox.addEventListener('change', () => {
                const actualIndex = tasks.findIndex(t => t.text === task.text);
                toggleTask(actualIndex);
            });

            const span = document.createElement('span');
            span.textContent = task.text;

            const editBtn = document.createElement('button');
            editBtn.textContent = '✏️';
            editBtn.addEventListener('click', () => {
                const actualIndex = tasks.findIndex(t => t.text === task.text);
                openEditModal(actualIndex);
            });

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '🗑️';
            deleteBtn.addEventListener('click', () => {
                const actualIndex = tasks.findIndex(t => t.text === task.text);
                deleteTask(actualIndex);
            });

            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'task-actions';
            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(actionsDiv);
            todoList.appendChild(li);
        });

        updateTaskCount();
    }

    function addTask() {
        const text = todoInput.value.trim();
        if (!text) return;

        const isDuplicate = tasks.some(t => t.text.toLowerCase() === text.toLowerCase());
        if (isDuplicate) {
            todoInput.classList.add('shake');
            setTimeout(() => todoInput.classList.remove('shake'), 500);
            return;
        }

        tasks.unshift({ text, done: false });
        localStorage.setItem('tasks', JSON.stringify(tasks));
        todoInput.value = '';
        renderTasks();
    }

    function toggleTask(index) {
        tasks[index].done = !tasks[index].done;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function deleteTask(index) {
        const items = todoList.querySelectorAll('.todo-item');
        if (items[index]) {
            items[index].classList.add('removing');
            setTimeout(() => {
                tasks.splice(index, 1);
                localStorage.setItem('tasks', JSON.stringify(tasks));
                renderTasks();
            }, 300);
        }
    }

    function openEditModal(index) {
        editingTaskIndex = index;
        editInput.value = tasks[index].text;
        editModal.classList.remove('hidden');
        editInput.focus();
    }

    function closeEditModal() {
        editModal.classList.add('hidden');
        editingTaskIndex = null;
    }

    function saveEdit() {
        const newText = editInput.value.trim();
        if (newText && editingTaskIndex !== null) {
            tasks[editingTaskIndex].text = newText;
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTasks();
        }
        closeEditModal();
    }

    function openNameModal() {
        nameInput.value = userName;
        nameModal.classList.remove('hidden');
        nameInput.focus();
    }

    function closeNameModal() {
        nameModal.classList.add('hidden');
    }

    function saveName() {
        userName = nameInput.value.trim();
        localStorage.setItem('userName', userName);
        updateGreeting();
        closeNameModal();
    }

    function renderLinks() {
        quickLinksContainer.innerHTML = '';

        if (links.length === 0) {
            quickLinksContainer.innerHTML = `
                <div class="empty-state">
                    <span class="empty-state-icon">🔗</span>
                    <span>No links saved yet</span>
                </div>`;
            return;
        }

        links.forEach((link, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'quick-link-item';

            const a = document.createElement('a');
            a.href = link.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = link.name;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-link';
            deleteBtn.textContent = '×';
            deleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                deleteLink(index);
            });

            itemDiv.appendChild(a);
            itemDiv.appendChild(deleteBtn);
            quickLinksContainer.appendChild(itemDiv);
        });
    }

    function addLink() {
        const name = linkNameInput.value.trim();
        let url = linkUrlInput.value.trim();
        if (!name || !url) return;

        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }

        links.push({ name, url });
        localStorage.setItem('links', JSON.stringify(links));
        linkNameInput.value = '';
        linkUrlInput.value = '';
        renderLinks();
    }

    function deleteLink(index) {
        links.splice(index, 1);
        localStorage.setItem('links', JSON.stringify(links));
        renderLinks();
    }

    function setFilter(filter) {
        currentFilter = filter;
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        renderTasks();
    }

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', currentTheme);
        applyTheme();
    });

    greetingEl.addEventListener('click', openNameModal);

    startBtn.addEventListener('click', startTimer);
    stopBtn.addEventListener('click', stopTimer);
    resetBtn.addEventListener('click', resetTimer);
    timerDurationInput.addEventListener('change', setTimerDuration);

    addTaskBtn.addEventListener('click', addTask);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => setFilter(btn.dataset.filter));
    });

    saveEditBtn.addEventListener('click', saveEdit);
    cancelEditBtn.addEventListener('click', closeEditModal);
    editInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveEdit();
        if (e.key === 'Escape') closeEditModal();
    });

    saveNameBtn.addEventListener('click', saveName);
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveName();
    });

    addLinkBtn.addEventListener('click', addLink);
    linkNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addLink();
    });
    linkUrlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addLink();
    });

    const savedDuration = localStorage.getItem('timerDuration');
    if (savedDuration) {
        timerDurationInput.value = savedDuration;
        timerDuration = parseInt(savedDuration) * 60;
        remainingTime = timerDuration;
    }

    applyTheme();
    updateGreeting();
    updateTimerDisplay();
    renderTasks();
    renderLinks();

    setInterval(() => {
        updateDateTime();
        updateGreeting();
    }, 1000);
    updateDateTime();
});