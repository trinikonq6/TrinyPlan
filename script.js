// id - номер
// text - строка
// completed  - булева логика  (да нет)

let tasks =[];

//сохраняем в локальное хранилищем
function saveToLocalStorage() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

//загрузка данных при прогрузке страницы
function loadFromLocalStorage() {
    const saved = localStorage.getItem('todoTasks');
    if (saved) {
        // parse превращает строку в массив
        tasks = JSON.parse(saved);
    } else {
        //json пустой - значит пишем примеры для демо
        tasks = [
            { id: Date.now() + 1, text: 'Написать список дел', completed: true },
            { id: Date.now() + 2, text: 'Проверить функцию удаления', completed: false },
            { id: Date.now() + 3, text: 'Убедиться, что сохранение работает', completed: false }
        ];
    }
}

// РЕНДЕР интерфейса
// функция обновления счётчиков
function render() {
    const container = document.getElementById('tasksContainer');
    if (!container) return;
    //очистка для повторного рендера
    container.innerHTML = '';

    //для массива
    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        //задача
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item';
        taskDiv.setAttribute('data-id', task.id); //id в аттрибуте

        //текст и чекбокс
        const leftDiv = document.createElement('div');
        leftDiv.className = 'task-left';

        //чекбокс
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed; //отмечаем выполненную задачу

        //текст задачи
        const textSpan = document.createElement('span');
        textSpan.className = 'task-text';
        if (task.completed) {
            textSpan.classList.add('completed');
        }
        textSpan.textContent = task.text;
        
        //кнопка удалить
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Стереть';
        deleteButton.className = 'delete-btn';
        
        //сборка осн части
        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(textSpan);

        //сборка задачи
        taskDiv.appendChild(leftDiv);
        taskDiv.appendChild(deleteButton);
        
        //события

        //событие чекбокса
        checkbox.addEventListener('change', function(){
            task.completed = checkbox.checked;//меняется свойство completed задачи
            saveToLocalStorage(); //сохранение в локальное хранилище
            render(); //рендерится ui
        });
        //удаление 
        deleteButton.addEventListener('click', function(){
            tasks = tasks.filter(t => t.id !== task.id);
            saveToLocalStorage();
            render(); //повторный рендер
        });

        //кинуть задачу в контейнер
        container.appendChild(taskDiv);
    }
    //статы
    const totalSpan = document.getElementById('total');
    const completedSpan = document.getElementById('completed');
    if (totalSpan && completedSpan) {
        totalSpan.textContent = tasks.length;
        const completedCount = tasks.filter(t => t.completed === true).length;
        completedSpan.textContent = completedCount;
    }
}

// скрипт добавления задачи
function addNewTask(){
    const inputField = document.getElementById('taskInput');
    const text = inputField.value.trim();

    if (text === '') {
        alert('Не оставляй поле пустым') // защита от дурака;
        return;
    }
    //создание объекта
    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };
    //добавляем задачу в массив
    tasks.push(newTask);

    //чистится поле ввода
    inputField.value = '';

    //рендер изменений
    render();

    saveToLocalStorage();
}

//ИНИЦИАЛИЗАЦИЯ! ВАЖНО
document.addEventListener('DOMContentLoaded', function() {
    //загрузка данных и рендер
    loadFromLocalStorage();
    render();

    //привязка обработки к кнопке
    const addButton = document.getElementById('addButton');
    if (addButton) {
        addButton.addEventListener('click', addNewTask);
    }

    //полезная фича: прожатие enter
    const taskInput = document.getElementById('taskInput');
    if (taskInput) {
        taskInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addNewTask();
            }
        });
    }
});