let nextId = 1;
let draggedItem = null;//перетаскиваемый элемент

//необходимые элементы
const items = document.querySelectorAll(".item");//все перетаскиваемые элементы
const dropZones = document.querySelectorAll(".drop-zone");//зоны сброса
//кнопка добавления
const addBtn = document.querySelector("#add-btn");

//обработчики событий для перетаскиваемых элементов
items.forEach(item => {
    item.addEventListener("dragstart", handleDragStart);
    item.addEventListener("dragend", handleDragEnd);
})

//обработчики событий для зон сброса
dropZones.forEach(zone => {
    zone.addEventListener("dragenter", handleDragEnter);
    zone.addEventListener("dragover", handleDragOver);
    zone.addEventListener("dragleave", handleDragLeave);
    zone.addEventListener("drop", handleDrop);
})


//кнопка добавления
const nameInput = document.getElementById("nameEvent1");
const dateInput = document.getElementById("dateEvent1");
addBtn.addEventListener("click", () => {
    const nameEvent = nameInput.value;
    const dateEvent = dateInput.value;

    const newItem = document.createElement("div");
    newItem.className = "item";
    newItem.setAttribute("draggable", true);
    newItem.dataset.id = nextId;

    newItem.innerHTML = `
        <div class="event">
            <div class="id-event">Задача ${nextId}</div>
            <div class="info-event">
                <div class="name-event">${nameEvent}</div>
                <div class="date-event">Выполнить до: ${dateEvent}</div>
            </div>
        </div>
    `;

    newItem.addEventListener("dragstart", handleDragStart);
    newItem.addEventListener("dragend", handleDragEnd);

    document.querySelector("#zone1").appendChild(newItem);

    nextId++;
    nameInput.value = "";
    dateInput.value = "";
});

//функции обработчиков
function handleDragStart(e) {
    draggedItem = this;//запоминаем перетаскиваемый элемент
    this.classList.add("dragging");//класс перетаскивания
    //записываем id элемента в событие
    e.dataTransfer.setData("text/plain", this.dataset.id);
}

function handleDragEnd() {
    draggedItem = null;//очищаем перетаскиваемый элемент
    this.classList.remove("dragging");//удаляем класс перетаскивания
}

function handleDragOver(e) {
    e.preventDefault();//отмена действия события
}

//перетаскиваемый элемент находится над зоной сброса
function handleDragEnter(e) {
    e.stopPropagation();
    this.classList.add("highlight");
}

//перетаскиваемый элемент вышел из зоны сброса
function handleDragLeave() {
    this.classList.remove("highlight");
}

function handleDrop(e) {
    this.classList.remove("highlight");
    //извлекаем id перетаскиваемого элемента
    const id = e.dataTransfer.getData("text/plain");
    //проверяем, нет ли в зоне сброса элемента с таким же id
    const existingItem = this.querySelector(`[data-id="${id}"]`);
    //если элемента с таким id нет - добавляем, иначе ничего не делаем
    if(!existingItem) {
        this.appendChild(draggedItem);
    }
}