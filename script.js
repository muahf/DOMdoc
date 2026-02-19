
window.onload = function() {

    let shapes = document.querySelectorAll('.shape');
    let btnSize = document.getElementById('razmer');
    let btnForm = document.getElementById('forma');
    

    let sizeState = 0; 
    let formState = 0; 

    btnSize.onclick = function() {
        if (sizeState == 0) {
            for (let i = 0; i < shapes.length; i++) {
                shapes[i].style.width = '200px';
                shapes[i].style.height = '200px';
            }
            btnSize.textContent = 'Вернуть размер';
            sizeState = 1;
        } else {
            for (let i = 0; i < shapes.length; i++) {
                shapes[i].style.width = '150px';
                shapes[i].style.height = '150px';
            }
            btnSize.textContent = 'Изменить размер';
            sizeState = 0;
        }
    };

    btnForm.onclick = function() {
        if (formState == 0) {

            for (let i = 0; i < shapes.length; i++) {
                shapes[i].classList.remove('shape1', 'shape2', 'shape3', 'shape4', 'shape5');
                if (i == 0) shapes[i].classList.add('shape1');
                if (i == 1) shapes[i].classList.add('shape2');
                if (i == 2) shapes[i].classList.add('shape3');
                if (i == 3) shapes[i].classList.add('shape4');
                if (i == 4) shapes[i].classList.add('shape5');

                shapes[i].classList.remove('style-state-1');
                shapes[i].classList.add('style-state-2');
            }
            btnForm.textContent = 'Вернуть форму';
            formState = 1;
        } else {

            for (let i = 0; i < shapes.length; i++) {

                shapes[i].classList.remove('shape1', 'shape2', 'shape3', 'shape4', 'shape5');
                shapes[i].classList.remove('style-state-2');
                shapes[i].classList.add('style-state-1');
            }
            btnForm.textContent = 'Изменить форму и фильтр';
            formState = 0;
        }
    };

    for (let i = 0; i < shapes.length; i++) {
        shapes[i].classList.add('style-state-1');
    }
};
document.addEventListener('DOMContentLoaded', function() {

    let field = document.getElementById('field');
    

    let markersContainer = document.createElement('div');
    markersContainer.className = 'markers-container';
    field.appendChild(markersContainer);
    

    field.oncontextmenu = function(e) {
        e.preventDefault(); 

        let rect = field.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        let marker = document.createElement('div');
        marker.className = 'marker';
        marker.style.left = x + 'px';
        marker.style.top = y + 'px';
        marker.innerHTML = `<span class="marker-text">(${Math.round(x)}, ${Math.round(y)})</span>`;
        
        markersContainer.appendChild(marker);

        marker.onclick = function(e) {
            e.stopPropagation(); 
            this.remove();
        };
    };
    

    field.ondblclick = function() {
        markersContainer.innerHTML = ''; 
    };
});
  document.addEventListener('DOMContentLoaded', function() {
            const area = document.getElementById('interactiveArea');
            const container = document.getElementById('elementsContainer');
            const activeKeysDisplay = document.getElementById('activeKeys');
            const densityIndicator = document.getElementById('densityIndicator');
            const colorPanel = document.getElementById('colorPanel');
            
            let selectedColor = '#2196f3'; // синий по умолчанию
            let isCreating = false;
            let lastX = 0, lastY = 0;
            let creationInterval = null;
            let density = 1; // 1 = нормальная плотность, 2 = высокая плотность
            
            // Текущие активные модификаторы
            let activeModifiers = {
                ctrl: false,
                alt: false,
                shift: false
            };

            // Выбор цвета
            colorPanel.querySelectorAll('.color-item').forEach(item => {
                item.addEventListener('click', function() {
                    colorPanel.querySelectorAll('.color-item').forEach(i => i.classList.remove('selected'));
                    this.classList.add('selected');
                    const color = this.dataset.color;
                    switch(color) {
                        case 'blue': selectedColor = '#2196f3'; break;
                        case 'green': selectedColor = '#4caf50'; break;
                        case 'orange': selectedColor = '#ff9800'; break;
                        case 'red': selectedColor = '#f44336'; break;
                    }
                });
            });

            // Функция определения типа элемента на основе модификаторов
            function getElementType() {
                if (activeModifiers.ctrl && activeModifiers.alt && !activeModifiers.shift) {
                    return 'triangle';
                } else if (activeModifiers.ctrl && !activeModifiers.alt && !activeModifiers.shift) {
                    return 'circle';
                } else if (!activeModifiers.ctrl && activeModifiers.alt && !activeModifiers.shift) {
                    return 'square';
                } else {
                    return null; // не создаем элементы если нет нужной комбинации
                }
            }

            // Функция создания элемента
            function createElement(x, y) {
                const type = getElementType();
                if (!type) return null;

                const element = document.createElement('div');
                element.className = `element ${type}`;
                element.style.left = x + 'px';
                element.style.top = y + 'px';
                
                // Устанавливаем цвет в зависимости от выбранного
                if (type !== 'triangle') {
                    element.style.backgroundColor = selectedColor;
                } else {
                    element.style.borderBottomColor = selectedColor;
                }

                // Добавляем возможность удалить элемент по клику
                element.addEventListener('click', function(e) {
                    e.stopPropagation();
                    this.remove();
                });

                return element;
            }

            // Функция создания элементов в зависимости от плотности
            function createElementsWithDensity(x, y) {
                const type = getElementType();
                if (!type) return;

                if (density === 1) {
                    const element = createElement(x, y);
                    if (element) container.appendChild(element);
                } else {
                    // Создаем несколько элементов вокруг точки
                    for (let i = -1; i <= 1; i++) {
                        for (let j = -1; j <= 1; j++) {
                            if (Math.random() > 0.3) { // 70% шанс создания элемента
                                const offsetX = x + (i * 15) + (Math.random() * 20 - 10);
                                const offsetY = y + (j * 15) + (Math.random() * 20 - 10);
                                
                                // Проверяем границы
                                if (offsetX >= 0 && offsetX <= area.clientWidth && 
                                    offsetY >= 0 && offsetY <= area.clientHeight) {
                                    const element = createElement(offsetX, offsetY);
                                    if (element) container.appendChild(element);
                                }
                            }
                        }
                    }
                }
            }

            // Обновление отображения активных клавиш
            function updateActiveKeys() {
                const active = [];
                if (activeModifiers.ctrl) active.push('Ctrl');
                if (activeModifiers.alt) active.push('Alt');
                if (activeModifiers.shift) active.push('Shift');
                
                if (active.length === 0) {
                    activeKeysDisplay.textContent = 'Активные клавиши: нет';
                } else {
                    activeKeysDisplay.textContent = 'Активные клавиши: ' + active.join(' + ');
                }

                // Обновляем плотность
                density = activeModifiers.shift ? 2 : 1;
                densityIndicator.textContent = `Текущая плотность: ${density}x`;
            }

            // Обработчики клавиш
            document.addEventListener('keydown', function(e) {
                let changed = false;
                
                if (e.key === 'Control' || e.key === 'Ctrl') {
                    if (!activeModifiers.ctrl) changed = true;
                    activeModifiers.ctrl = true;
                }
                if (e.key === 'Alt') {
                    if (!activeModifiers.alt) changed = true;
                    activeModifiers.alt = true;
                }
                if (e.key === 'Shift') {
                    if (!activeModifiers.shift) changed = true;
                    activeModifiers.shift = true;
                }

                if (changed) {
                    updateActiveKeys();
                }
            });

            document.addEventListener('keyup', function(e) {
                let changed = false;
                
                if (e.key === 'Control' || e.key === 'Ctrl') {
                    if (activeModifiers.ctrl) changed = true;
                    activeModifiers.ctrl = false;
                }
                if (e.key === 'Alt') {
                    if (activeModifiers.alt) changed = true;
                    activeModifiers.alt = false;
                }
                if (e.key === 'Shift') {
                    if (activeModifiers.shift) changed = true;
                    activeModifiers.shift = false;
                }

                if (changed) {
                    updateActiveKeys();
                    
                    // Если нет активных модификаторов для создания, останавливаем создание
                    if (!getElementType()) {
                        isCreating = false;
                        if (creationInterval) {
                            clearInterval(creationInterval);
                            creationInterval = null;
                        }
                    }
                }
            });

            // Обработчики мыши
            area.addEventListener('mousedown', function(e) {
                e.preventDefault(); // Предотвращаем выделение текста
                
                const type = getElementType();
                if (!type) return;

                isCreating = true;
                
                const rect = area.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                createElementsWithDensity(x, y);
            });

            area.addEventListener('mousemove', function(e) {
                if (!isCreating) return;
                
                const type = getElementType();
                if (!type) {
                    isCreating = false;
                    return;
                }

                const rect = area.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Проверяем расстояние от последней точки создания
                const distance = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));
                
                if (distance > (density === 1 ? 30 : 15)) { // Уменьшаем расстояние при высокой плотности
                    createElementsWithDensity(x, y);
                    lastX = x;
                    lastY = y;
                }
            });

            document.addEventListener('mouseup', function() {
                isCreating = false;
            });

            // Обработка выхода мыши за пределы области
            area.addEventListener('mouseleave', function() {
                isCreating = false;
            });

            // Очистка области
            document.getElementById('clearBtn').addEventListener('click', function() {
                container.innerHTML = '';
            });

            // Двойной клик для очистки
            area.addEventListener('dblclick', function() {
                container.innerHTML = '';
            });

            // Предотвращаем контекстное меню
            area.addEventListener('contextmenu', function(e) {
                e.preventDefault();
            });

            // Инициализация
            updateActiveKeys();
        });
document.addEventListener('DOMContentLoaded', function() {
            const area = document.getElementById('interactiveArea');
            const container = document.getElementById('elementsContainer');
            const activeKeysDisplay = document.getElementById('activeKeys');
            const densityIndicator = document.getElementById('densityIndicator');
            const colorPanel = document.getElementById('colorPanel');
            
            let selectedColor = '#2196f3'; // синий по умолчанию
            let isCreating = false;
            let lastX = 0, lastY = 0;
            let creationInterval = null;
            let density = 1; // 1 = нормальная плотность, 2 = высокая плотность
            
            // Текущие активные модификаторы
            let activeModifiers = {
                ctrl: false,
                alt: false,
                shift: false
            };

            // Выбор цвета
            colorPanel.querySelectorAll('.color-item').forEach(item => {
                item.addEventListener('click', function() {
                    colorPanel.querySelectorAll('.color-item').forEach(i => i.classList.remove('selected'));
                    this.classList.add('selected');
                    const color = this.dataset.color;
                    switch(color) {
                        case 'blue': selectedColor = '#2196f3'; break;
                        case 'green': selectedColor = '#4caf50'; break;
                        case 'orange': selectedColor = '#ff9800'; break;
                        case 'red': selectedColor = '#f44336'; break;
                    }
                });
            });

            // Функция определения типа элемента на основе модификаторов
            function getElementType() {
                    if (activeModifiers.ctrl && activeModifiers.alt) {
        return 'triangle';  // Ctrl+Alt = треугольники (с Shift или без)
    }
    
    // Одиночные клавиши
    if (activeModifiers.ctrl) {
        return 'circle';     // Ctrl (с Shift или без) = круги
    }
    
    if (activeModifiers.alt) {
        return 'square';     // Alt (с Shift или без) = квадраты
    }
    
    if (activeModifiers.shift) {
        return 'circle';     // Только Shift = круги
    }
    
    return null; // ничего не нажато
            }

            // Функция создания элемента
            function createElement(x, y) {
                const type = getElementType();
                if (!type) return null;

                const element = document.createElement('div');
                element.className = `element ${type}`;
                element.style.left = x + 'px';
                element.style.top = y + 'px';
                
                // Устанавливаем цвет в зависимости от выбранного
                if (type !== 'triangle') {
                    element.style.backgroundColor = selectedColor;
                } else {
                    element.style.borderBottomColor = selectedColor;
                }

                // Добавляем возможность удалить элемент по клику
                element.addEventListener('click', function(e) {
                    e.stopPropagation();
                    this.remove();
                });

                return element;
            }

            // Функция создания элементов в зависимости от плотности
            function createElementsWithDensity(x, y) {
                const type = getElementType();
                if (!type) return;

                if (density === 1) {
                    const element = createElement(x, y);
                    if (element) container.appendChild(element);
                } else {
                    // Создаем несколько элементов вокруг точки
                    for (let i = -1; i <= 1; i++) {
                        for (let j = -1; j <= 1; j++) {
                            if (Math.random() > 0.3) { // 70% шанс создания элемента
                                const offsetX = x + (i * 15) + (Math.random() * 20 - 10);
                                const offsetY = y + (j * 15) + (Math.random() * 20 - 10);
                                
                                // Проверяем границы
                                if (offsetX >= 0 && offsetX <= area.clientWidth && 
                                    offsetY >= 0 && offsetY <= area.clientHeight) {
                                    const element = createElement(offsetX, offsetY);
                                    if (element) container.appendChild(element);
                                }
                            }
                        }
                    }
                }
            }

            // Обновление отображения активных клавиш
            function updateActiveKeys() {
                const active = [];
                if (activeModifiers.ctrl) active.push('Ctrl');
                if (activeModifiers.alt) active.push('Alt');
                if (activeModifiers.shift) active.push('Shift');
                
                if (active.length === 0) {
                    activeKeysDisplay.textContent = 'Активные клавиши: нет';
                } else {
                    activeKeysDisplay.textContent = 'Активные клавиши: ' + active.join(' + ');
                }

                // Обновляем плотность
                density = activeModifiers.shift ? 2 : 1;
                densityIndicator.textContent = `Текущая плотность: ${density}x`;
            }

            // Обработчики клавиш
            document.addEventListener('keydown', function(e) {
                let changed = false;
                
                if (e.key === 'Control' || e.key === 'Ctrl') {
                    if (!activeModifiers.ctrl) changed = true;
                    activeModifiers.ctrl = true;
                }
                if (e.key === 'Alt') {
                    if (!activeModifiers.alt) changed = true;
                    activeModifiers.alt = true;
                }
                if (e.key === 'Shift') {
                    if (!activeModifiers.shift) changed = true;
                    activeModifiers.shift = true;
                }

                if (changed) {
                    updateActiveKeys();
                }
            });

            document.addEventListener('keyup', function(e) {
                let changed = false;
                
                if (e.key === 'Control' || e.key === 'Ctrl') {
                    if (activeModifiers.ctrl) changed = true;
                    activeModifiers.ctrl = false;
                }
                if (e.key === 'Alt') {
                    if (activeModifiers.alt) changed = true;
                    activeModifiers.alt = false;
                }
                if (e.key === 'Shift') {
                    if (activeModifiers.shift) changed = true;
                    activeModifiers.shift = false;
                }

                if (changed) {
                    updateActiveKeys();
                    
                    // Если нет активных модификаторов для создания, останавливаем создание
                    if (!getElementType()) {
                        isCreating = false;
                        if (creationInterval) {
                            clearInterval(creationInterval);
                            creationInterval = null;
                        }
                    }
                }
            });

            // Обработчики мыши
            area.addEventListener('mousedown', function(e) {
                e.preventDefault(); // Предотвращаем выделение текста
                
                const type = getElementType();
                if (!type) return;

                isCreating = true;
                
                const rect = area.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                createElementsWithDensity(x, y);
            });

            area.addEventListener('mousemove', function(e) {
                if (!isCreating) return;
                
                const type = getElementType();
                if (!type) {
                    isCreating = false;
                    return;
                }

                const rect = area.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Проверяем расстояние от последней точки создания
                const distance = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));
                
                if (distance > (density === 1 ? 30 : 15)) { // Уменьшаем расстояние при высокой плотности
                    createElementsWithDensity(x, y);
                    lastX = x;
                    lastY = y;
                }
            });

            document.addEventListener('mouseup', function() {
                isCreating = false;
            });

            // Обработка выхода мыши за пределы области
            area.addEventListener('mouseleave', function() {
                isCreating = false;
            });

            // Очистка области
            document.getElementById('clearBtn').addEventListener('click', function() {
                container.innerHTML = '';
            });

            // Двойной клик для очистки
            area.addEventListener('dblclick', function() {
                container.innerHTML = '';
            });

            // Предотвращаем контекстное меню
            area.addEventListener('contextmenu', function(e) {
                e.preventDefault();
            });

            // Инициализация
            updateActiveKeys();
        });
let containerA = [
    {id: 'a1', value: 67, opacity: 1.0},
    {id: 'a2', value: 69, opacity: 1.0},
    {id: 'a3', value: 666, opacity: 1.0},
    {id: 'a4', value: 13, opacity: 1.0},
    {id: 'a5', value: 11, opacity: 1.0},
    {id: 'a6', value: 3, opacity: 1.0} 
];

let containerB = [];

let selectedElement = null;
let draggedItem = null;
let dragSource = null;

const containerAElements = document.getElementById('containerA-elements');
const containerBElements = document.getElementById('containerB-elements');
const counterA = document.getElementById('counterA');
const counterB = document.getElementById('counterB');
const selectedDisplay = document.getElementById('selectedDisplay');

// Функция для получения цвета на основе значения
function getColorByValue(value) {
    const hue = (value * 50) % 360;
    return `hsl(${hue}, 80%, 60%)`;
}

// Обновление счетчиков
function updateCounts() {
    if (counterA) {
        counterA.textContent = containerA.length;
    }
    if (counterB) {
        counterB.textContent = containerB.length;
    }
}

// Рендеринг контейнеров
function renderContainers() {
    containerAElements.innerHTML = '';
    containerBElements.innerHTML = '';

    function createElementDOM(item, containerType) {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'element';
        elementDiv.id = item.id;
        elementDiv.draggable = true;
        elementDiv.style.backgroundColor = getColorByValue(item.value);
        elementDiv.style.opacity = item.opacity;

        if (selectedElement && selectedElement.id === item.id) {
            elementDiv.classList.add("selected");
        }

        elementDiv.innerHTML = `
            <div class="element-value">${item.value}</div>
            <div class="element-id">${item.id}</div>
        `;

        elementDiv.addEventListener("dragstart", (e) => {
            draggedItem = item;
            dragSource = containerType;
            e.dataTransfer.setData("text/plain", item.id);
            e.dataTransfer.effectAllowed = "move"; // Меняем на move вместо copy
            elementDiv.style.opacity = "0.5";
        });

        elementDiv.addEventListener("dragend", () => {
            draggedItem = null;
            dragSource = null;
            // Восстанавливаем прозрачность после перетаскивания
            renderContainers();
        });

        elementDiv.addEventListener("click", (e) => {
            e.stopPropagation();
            selectElement(item, containerType);
        });

        return elementDiv;
    }

    // Рендерим элементы контейнера A
    containerA.forEach(item => {
        containerAElements.appendChild(createElementDOM(item, "A"));
    });

    // Рендерим элементы контейнера B
    containerB.forEach(item => {
        containerBElements.appendChild(createElementDOM(item, "B"));
    });

    // Показываем сообщение, если контейнеры пусты
    if (containerA.length === 0) {
        containerAElements.innerHTML = '<div class="empty-message">Контейнер пуст</div>';
    }
    if (containerB.length === 0) {
        containerBElements.innerHTML = '<div class="empty-message">Контейнер пуст</div>';
    }

    updateCounts();
}

function syncVisuals() {
    renderContainers();
}

function selectElement(item, containerType) {
    selectedElement = {
        ...item,
        container: containerType
    };
    selectedDisplay.textContent = `${item.id} (значение: ${item.value})`;
    renderContainers();
}

function deselectElement() {
    selectedElement = null;
    selectedDisplay.textContent = "Никто";
    renderContainers();
}

function handleKeyDown(e) {
    if (!selectedElement) return;
    
    let currentContainer = selectedElement.container === "A" ? containerA : containerB;
    let itemIndex = currentContainer.findIndex(item => item.id === selectedElement.id);
    
    if (itemIndex === -1) {
        deselectElement();
        return;
    }
    
    const item = currentContainer[itemIndex];
    
    switch (e.key) {
        case "ArrowUp":
            e.preventDefault();
            // Увеличиваем значение на 1
            item.value = item.value + 1;
            selectedDisplay.textContent = `${item.id} (значение: ${item.value})`;
            syncVisuals();
            break;

        case "ArrowDown":
            e.preventDefault();
            // Уменьшаем значение на 1
            item.value = item.value - 1;
            selectedDisplay.textContent = `${item.id} (значение: ${item.value})`;
            syncVisuals();
            break;

        case "Enter":
            e.preventDefault();
            // Применяем значение ко всем элементам в контейнере
            currentContainer.forEach(element => {
                element.value = item.value;
            });
            selectedDisplay.textContent = `${item.id} (значение: ${item.value})`;
            syncVisuals();
            break;

        case "Delete":
            e.preventDefault();
            // Удаляем элемент
            currentContainer.splice(itemIndex, 1);
            deselectElement();
            syncVisuals();
            break;
    }
}

function setupDropZones() {
    const containerACard = document.getElementById("containerA");
    const containerBCard = document.getElementById("containerB");
    
    [containerACard, containerBCard].forEach(container => {
        container.addEventListener("dragover", (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
        });

        container.addEventListener("drop", (e) => {
            e.preventDefault();
            
            if (!draggedItem) return;
            
            const targetContainer = container.dataset.container;
            const sourceContainer = dragSource;
            
            // Если перетаскиваем в тот же контейнер - ничего не делаем
            if (targetContainer === sourceContainer) {
                draggedItem = null;
                dragSource = null;
                renderContainers();
                return;
            }
            
            let targetArray = targetContainer === "A" ? containerA : containerB;
            let sourceArray = sourceContainer === "A" ? containerA : containerB;
            
            // Находим индекс исходного элемента
            const sourceIndex = sourceArray.findIndex(item => item.id === draggedItem.id);
            
            if (sourceIndex !== -1) {
                // Удаляем элемент из исходного контейнера
                const [movedItem] = sourceArray.splice(sourceIndex, 1);
                
                // Обновляем ID для целевого контейнера
                movedItem.id = `${targetContainer.toLowerCase()}${Date.now()}`;
                
                // Добавляем в целевой контейнер
                targetArray.push(movedItem);
            }
            
            draggedItem = null;
            dragSource = null;
            syncVisuals();
        });
    });
}

document.addEventListener("keydown", handleKeyDown);

function init() {
    renderContainers();
    setupDropZones();
}

init();