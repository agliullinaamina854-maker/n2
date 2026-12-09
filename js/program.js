// Загружает данные из data/program.json и подставляет их в страницу по id элементов
async function showProgram() {
  try {
    // 1. Загружаем файл (await = «подожди, пока файл загрузится»)
    let response = await fetch('data/program.json');

    // 2. Превращаем текст файла в объект JavaScript
    let data = await response.json();

    // ----- Образовательная программа -----
    document.getElementById('program-title').textContent = data.program.title;
    document.getElementById('program-format').textContent = data.program.format;
    document.getElementById('program-description').textContent = data.program.description;
    document.getElementById('program-site').href = data.program.site;

    // ----- Студент -----
    document.getElementById('student-photo').src = data.student.photo;
    document.getElementById('student-fio').textContent = data.student.fio;
    document.getElementById('student-email').textContent = data.student.email;
    document.getElementById('student-email').href = 'mailto:' + data.student.email;
    document.getElementById('student-kr1').href = data.student.kr1;
    document.getElementById('student-kr2').href = data.student.kr2;

    // ----- Руководитель программы -----
    document.getElementById('head-photo').src = data.head.photo;
    document.getElementById('head-fio').textContent = data.head.fio;
    document.getElementById('head-role').textContent = data.head.role;
    document.getElementById('head-email').textContent = data.head.email;
    document.getElementById('head-email').href = 'mailto:' + data.head.email;
    document.getElementById('head-page').href = data.head.page;

    // ----- Менеджер программы -----
    document.getElementById('manager-photo').src = data.manager.photo;
    document.getElementById('manager-fio').textContent = data.manager.fio;
    document.getElementById('manager-role').textContent = data.manager.role;
    document.getElementById('manager-email').textContent = data.manager.email;
    document.getElementById('manager-email').href = 'mailto:' + data.manager.email;
    document.getElementById('manager-page').href = data.manager.page;
  } catch (error) {
    // Если что-то пошло не так, показываем сообщение
    document.getElementById('program-title').textContent = 'Не удалось загрузить данные';
  }
}

showProgram();
