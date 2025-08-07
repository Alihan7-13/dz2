const h1 = document.querySelector('.text')
const a = prompt('backgound')
if (CSS.supports("background-color", a) ) {
    document.body.style.backgroundColor = a
    h1.innerText = `Фон изменен на цвет ${a}`
}else {
    h1.innerText = 'Ошибка! Введите корректный цвет'
}

const red = document.querySelector('.red')
const yellow = document.querySelector('.yellow')
const green = document.querySelector('.green')

const b = prompt("введите цвет светафора").toLowerCase()
if (b === 'red') {
    red.style.opacity= 1;
    red.innerHTML = "stop";
}
else if (b === 'yellow') {
    yellow.style.opacity= 1;
    yellow.innerHTML = "wait";
}
else if (b === 'green') {
    green.style.opacity= 1;
    green.innerHTML = "go";
}
else {
    alert('введите цвет светафора')
}

