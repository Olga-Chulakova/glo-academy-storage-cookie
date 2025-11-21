const input = document.querySelector('.form-control__input');
const toDoControlForm = document.querySelector('.form-control');
const toDoListSimple = document.querySelector('.todo__list.todo__list--simple')
const toDoListComplited = document.querySelector('.todo__list.todo__list--complited')

let toDoData = [];

function saveToLocalStorage() {
    const jsonString = JSON.stringify(toDoData);
    localStorage.setItem('todos', jsonString);
    console.log('Сохранено в localStorage:', jsonString);
}

function loadFromLocalStorage() {
    const jsonString = localStorage.getItem('todos');
    if (jsonString) {
        toDoData = JSON.parse(jsonString);
    }
}

const render = function () {
    toDoListSimple.innerHTML = '';
    toDoListComplited.innerHTML = '';

    toDoData.forEach((item) => {
        const li = document.createElement('li');
        li.classList.add('todo__item')
        li.innerHTML = '<span class="todo__text">' + item.text + '</span>' +
            '<div class="todo__buttons">' +
            '<button class="todo__remove-btn">Удалить</button>' +
            '<button class="todo__complete-btn">Отметить</button>' +
            '</div>'

        if (item.complited) {
            toDoListComplited.append(li)
        } else {
            toDoListSimple.append(li)
        }

        li.querySelector('.todo__complete-btn').addEventListener('click', () => {
            item.complited = !item.complited;
            saveToLocalStorage();
            render()
        })

        li.querySelector('.todo__remove-btn').addEventListener('click', () => {
            const index = toDoData.indexOf(item);
            toDoData.splice(index, 1)
            saveToLocalStorage();
            render()
        })
    })
}

toDoControlForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newToDo = {
        text: input.value,
        complited: false
    }

    if (input.value.trim() === '') {
        return
    } else {
        toDoData.push(newToDo);
    }

    input.value = '';

    saveToLocalStorage();
    render()
})

loadFromLocalStorage();
render();