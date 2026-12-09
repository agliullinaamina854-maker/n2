// Главная функция страницы: загружает данные, сортирует, ищет и показывает карточки.
// Она вызывается при загрузке страницы (последняя строка файла)
// и при каждом выборе сортировки или вводе в поиск (onchange / oninput в HTML).
async function showMaterials() {
  // 1. Находим на странице пустой список, куда будем добавлять карточки
  let node_for_insert = document.getElementById('node_for_insert');

  try {
    // 2. Загружаем файл с данными (await = «подожди, пока файл загрузится»)
    let response = await fetch('data/materials.json');

    // 3. Превращаем текст файла в массив объектов JavaScript
    let materials = await response.json();

    // 4. Сортировка: смотрим, какой переключатель выбран
    if (document.getElementById('sort_capacity').checked) {
      materials.sort((a, b) => a.capacity - b.capacity);       // по числу
    } else {
      materials.sort((a, b) => a.title.localeCompare(b.title)); // по алфавиту
    }

    // 5. Поиск: берём слово из поля и оставляем только подходящие материалы
    let word = document.getElementById('search').value.toLowerCase();
    materials = materials.filter(item => {
      return (
        item.title.toLowerCase().includes(word) ||
        item.formula.toLowerCase().includes(word) ||
        item.role.toLowerCase().includes(word) ||
        item.description.toLowerCase().includes(word) ||
        item.capacity.toString().includes(word)
      );
    });

    // 6. Очищаем список и добавляем по одной карточке на каждый материал
    node_for_insert.innerHTML = '';
    for (let item of materials) {
      node_for_insert.innerHTML += `
        <li class="d-flex flex-column m-2 p-2 border material-card">
          <h5 class="card-title">${item.title}</h5>
          <p class="card-subtitle mb-2 text-muted">${item.role}</p>
          <p class="card-text">Формула: ${item.formula}</p>
          <p class="card-text">${item.description}</p>
          <p class="card-text">Ёмкость: ${item.capacity} мА·ч/г</p>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" name="material" value="${item.title}" id="material_${item.id}">
            <label class="form-check-label" for="material_${item.id}">Положить в корзину</label>
          </div>
        </li>`;
    }
  } catch (error) {
    // 7. Если что-то пошло не так (нет файла, ошибка в JSON), показываем сообщение
    node_for_insert.textContent = 'Не удалось загрузить данные';
  }
}

// Первый запуск при открытии страницы
showMaterials();
