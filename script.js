// Ambil elemen DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Muat tugas dari localStorage saat halaman dimuat
document.addEventListener('DOMContentLoaded', loadTasks);

// Tambah tugas saat tombol diklik
addBtn.addEventListener('click', addTask);

// Tambah tugas saat tekan Enter
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Fungsi untuk menambah tugas
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Silakan masukkan tugas!');
        return;
    }

    // Buat objek tugas
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Simpan ke localStorage
    saveTaskToStorage(task);

    // Tampilkan tugas di UI
    renderTask(task);

    // Kosongkan input
    taskInput.value = '';
}

// Fungsi untuk menyimpan tugas ke localStorage
function saveTaskToStorage(task) {
    let tasks = getTasksFromStorage();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk mengambil semua tugas dari localStorage
function getTasksFromStorage() {
    let tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

// Fungsi untuk memuat semua tugas ke UI
function loadTasks() {
    const tasks = getTasksFromStorage();
    tasks.forEach(renderTask);
}

// Fungsi untuk menampilkan satu tugas di UI
function renderTask(task) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', toggleTask);

    // Teks tugas
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    // Tombol hapus
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', deleteTask);

    // Gabungkan elemen
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// Fungsi untuk menandai selesai/belum
function toggleTask(e) {
    const li = e.target.closest('.task-item');
    const taskId = Number(li.dataset.id);
    const completed = e.target.checked;

    // Update class
    if (completed) {
        li.classList.add('completed');
    } else {
        li.classList.remove('completed');
    }

    // Update di localStorage
    let tasks = getTasksFromStorage();
    tasks = tasks.map(task => {
        if (task.id === taskId) {
            task.completed = completed;
        }
        return task;
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fungsi untuk menghapus tugas
function deleteTask(e) {
    const li = e.target.closest('.task-item');
    const taskId = Number(li.dataset.id);

    // Hapus dari UI
    li.remove();

    // Hapus dari localStorage
    let tasks = getTasksFromStorage();
    tasks = tasks.filter(task => task.id !== taskId);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}