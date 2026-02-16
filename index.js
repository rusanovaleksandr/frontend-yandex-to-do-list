let defaultTasks = [
    'Сделать проектную работу',
    'Полить цветы',
    'Пройти туториал по Реакту',
    'Сделать фронт для своего проекта',
    'Прогуляться по улице в солнечный день',
    'Помыть посуду',
];

const listElement = document.querySelector('.to-do__list');
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        return JSON.parse(savedTasks);
    }
    return defaultTasks;
}

function createItem(item) {
    const template = document.getElementById('to-do__item-template');
    const clone = template.content
        .querySelector('.to-do__item')
        .cloneNode(true);

    const textElement = clone.querySelector('.to-do__item-text');
    textElement.textContent = item;
    const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
    deleteButton.addEventListener('click', function handleDeleteButtonClick() {
        clone.remove();
        const items = getTasksFromDOM();
        saveTasks(items);
    });

    const duplicateButton = clone.querySelector(
        '.to-do__item-button_type_duplicate'
    );
    duplicateButton.addEventListener(
        'click',
        function handleDuplicateButtonClick() {
            const itemName = textElement.textContent;
            const newItem = createItem(itemName);
            listElement.prepend(newItem);
            const items = getTasksFromDOM();
            saveTasks(items);
        }
    );

    const editButton = clone.querySelector('.to-do__item-button_type_edit');
    editButton.addEventListener('click', function handleEditButtonClick() {
        textElement.setAttribute('contenteditable', 'true');
        textElement.focus();
    });
    textElement.addEventListener('blur', function handleTextElementBlur() {
        textElement.setAttribute('contenteditable', 'false');
        const items = getTasksFromDOM();
        saveTasks(items);
    });

    return clone;
}

function getTasksFromDOM() {
    const itemsNamesElements =
        listElement.querySelectorAll('.to-do__item-text');
    let tasks = [];
    itemsNamesElements.forEach((element) => tasks.push(element.textContent));
    return tasks;
}

function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

const initialTasks = loadTasks();
initialTasks.forEach((item) => listElement.append(createItem(item)));

formElement.addEventListener('submit', function handleSubmitFunction(event) {
    event.preventDefault();
    let taskName = inputElement.value.trim();
    if (!taskName) return;
    listElement.prepend(createItem(taskName));
    const items = getTasksFromDOM();
    saveTasks(items);
    inputElement.value = '';
});
