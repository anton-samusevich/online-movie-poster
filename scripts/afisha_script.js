let currentSlide = 1; //переменная для хранения текущего слайда
let autoSlideInterval; //переменная для хранения интервала переключения

//функция для переключения темы 
function toggleTheme() { 
    const themeToggle = document.querySelector('.theme-toggle'); //получение элемента переключателя темы
    themeToggle.classList.toggle('dark'); 
    const oval = document.querySelector('.menu .theme-toggle'); 
    oval.classList.toggle('dark'); 
    const body = document.body;
    body.classList.toggle('dark-mode'); 
    body.classList.toggle('light-mode');
    const isDarkMode = body.classList.contains('dark-mode'); //проверка, включен ли темный режим
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light'); //сохранение текущей темы в localStorage
    updateBackgrounds();
} 
 
//событие, выполняющееся, когда DOM полностью загружен
document.addEventListener('DOMContentLoaded', () => { 
    const savedTheme = localStorage.getItem('theme'); //получение сохраненной темы из localStorage
    const body = document.body; 
    if (savedTheme === 'dark') { 
        body.classList.remove('light-mode'); 
        body.classList.add('dark-mode'); 
    } else { 
        body.classList.remove('dark-mode');
        body.classList.add('light-mode'); 
    } 
    updateBackgrounds(); //вызов функции для обновления фонов (не определена в этом фрагменте)

    //настройка переключателя темы в зависимости от сохраненной темы
    if (savedTheme === 'light') { 
        const themeToggle = document.querySelector('.theme-toggle'); //получение элемента переключателя темы
        themeToggle.classList.add('dark');
        const oval = themeToggle.querySelector('.oval');
        oval.classList.add('moved'); //добавление класса 'moved' на элемент овала
    } 
}); 
 
//функция для отображения контента на основе выбранной вкладки
function showContent(tab) { 
    const nowPlayingCards = document.querySelectorAll('.now-playing'); 
    const comingSoonCards = document.querySelectorAll('.coming-soon'); 
    const nowLink = document.getElementById('nowLink'); // Получение элемента ссылки 
    const soonLink = document.getElementById('soonLink'); // Получение элемента ссылки

    //показать текущие фильмы и скрыть будущие фильмы
    if (tab === 'now') { 
        nowPlayingCards.forEach(card => card.style.display = 'flex'); 
        comingSoonCards.forEach(card => card.style.display = 'none'); 
        nowLink.classList.add('active'); 
        soonLink.classList.remove('active');
    //показать будущие фильмы и скрыть текущие фильмы
    } else if (tab === 'soon') { 
        nowPlayingCards.forEach(card => card.style.display = 'none'); // Установка стиля 'display: none' для всех элементов 'now-playing'
comingSoonCards.forEach(card => card.style.display = 'flex'); // Установка стиля 'display: flex' для всех элементов 'coming-soon'
        nowLink.classList.remove('active'); 
        soonLink.classList.add('active');
    } 
} 
 
//событие, выполняющееся, когда DOM полностью загружен
document.addEventListener('DOMContentLoaded', function () { 
    const nowLink = document.getElementById('nowLink');
    const soonLink = document.getElementById('soonLink'); 

    //добавление события клика для ссылки 'nowLink'
    nowLink.addEventListener('click', function (event) { 
        event.preventDefault(); //предотвращение стандартного поведения ссылки
        showContent('now'); // Вызов функции для отображения контента текущих показов
    }); 

    //добавление события клика для ссылки 'soonLink'
    soonLink.addEventListener('click', function (event) { 
        event.preventDefault(); 
        showContent('soon'); 
    }); 
}); 
 
//событие, выполняющееся, когда DOM полностью загружен
document.addEventListener('DOMContentLoaded', function () { 
    showContent('now'); //первоначальный вызов функции для отображения контента
});

function changeBackgroundVK(isHover) {
    var imgElement = document.getElementById('vk');
    var isLightMode = document.body.classList.contains('light-mode');
    if (isHover && isLightMode) {
        imgElement.src = '../svg/vk-full-black.svg'; 
    } else if (isHover && !isLightMode) {
        imgElement.src = '../svg/vk-full-white.svg';
    } else if (!isHover && isLightMode) {
        imgElement.src = '../svg/vk-black.svg'; 
    } else {
        imgElement.src = '../svg/vk-white.svg'; 
    }
}

function changeBackgroundInst(isHover) {
    var imgElement = document.getElementById('instagram');
    var isLightMode = document.body.classList.contains('light-mode');
    if (isHover && isLightMode) {
        imgElement.src = '../svg/instagram-full-black.svg'; 
    } else if (isHover && !isLightMode) {
        imgElement.src = '../svg/instagram-full-white.svg';
    } else if (!isHover && isLightMode) {
        imgElement.src = '../svg/instagram-black.svg'; 
    } else {
        imgElement.src = '../svg/instagram-white.svg'; 
    }
}

function changeBackgroundFace(isHover) {
    var imgElement = document.getElementById('facebook');
    var isLightMode = document.body.classList.contains('light-mode');
    if (isHover && isLightMode) {
        imgElement.src = '../svg/facebook-full-black.svg'; 
    } else if (isHover && !isLightMode) {
        imgElement.src = '../svg/facebook-full-white.svg';
    } else if (!isHover && isLightMode) {
        imgElement.src = '../svg/facebook-black.svg'; 
    } else {
        imgElement.src = '../svg/facebook-white.svg'; 
    }
}

function changeBackgroundLink(isHover) {
    var imgElement = document.getElementById('linkedin');
    var isLightMode = document.body.classList.contains('light-mode');
    if (isHover && isLightMode) {
        imgElement.src = '../svg/linkedin-full-black.svg'; 
    } else if (isHover && !isLightMode) {
        imgElement.src = '../svg/linkedin-full-white.svg';
    } else if (!isHover && isLightMode) {
        imgElement.src = '../svg/linkedin-black.svg'; 
    } else {
        imgElement.src = '../svg/linkedin-white.svg'; 
    }
}

function updateBackgrounds() {
    changeBackgroundVK();
    changeBackgroundInst();
    changeBackgroundFace();
    changeBackgroundLink();
}

const menuCheckbox = document.getElementById('burger-checkbox');
const body = document.body;

menuCheckbox.addEventListener('change', function() {
  if (this.checked) {
    body.style.overflow = 'hidden';
  } else {
    body.style.overflow = 'auto';
  }
});
