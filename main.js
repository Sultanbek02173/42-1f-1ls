// переменные - хранилише для данных (12 - number, {'', "" - string}, true false - boolean, undefined, null, {} [], NaN)

let num;
let num1 = 10;
let str1 = 'Julia'; // переменная
const num2 = 20; // постоянная - ее менять нельзя
var num3 = 30; // переменная

console.log(num1 + 10);
console.log(num + 10);
str1 = 'New Julia';
console.log(str1);
// num2 = 20;
console.log(num2);

// операторы сравнения

console.log(1 < 2); // true
console.log(2 < 1); // false
console.log(1 > 2); // false
console.log(3 <= 2); // true
console.log(1 >= 2); // true
console.log(1 == "1"); // false
console.log(1 != 2); // true
console.log(1 === "1"); // false
console.log(1 !== 2); // true
console.log('z' < 'b'); // true


// Условия 
let contr1 = 10;
let contr2 = 10;

if(contr1 <= contr2){
    console.log('Молодец контр2');
}else if(contr2 <= contr1){
    console.log('Молодец контр1 ');
}else{
    console.log('Плохой');
}

// циклы
let i = 1
let finish = 10
while (i < finish) {
    console.log(i);
    i++;
}

for (let index = 0; index < 10; index++) {
    console.log(index, 'for');
}

// Функция - хранилище который хранит кусок кода и вызвать в нужном месте

const calculateFunc = (a, b, c) => {
    if(c === '+'){
        console.log(a + b);
    }else if(c === '-'){
        console.log(a - b);
    } else if(c === '*'){
        console.log(a * b);
    }else if(c === '/'){
        console.log(a / b);
    }else{
        console.log('error');
    }
}

calculateFunc(10, 20, '-')

// DOM - все теги являются объектами

let obj = {
    name: 'Jonoton',
    age: 10,
    married: false,
    work: {
        name: 'Google',
        age: '1992'
    },
    print: function(text){
        console.log(text);
    } // метод - функция готовая, оно находиться внутри объекта
}

console.log(obj.work.name);
obj.print('teta atet')

let h2 = document.getElementsByTagName('h2'); // тегу 
let parag = document.getElementById('paragr'); // по id
let box = document.getElementsByClassName('box'); // по class
console.log(h2[0]);

// атрибуты
console.log(parag.getAttribute('id'));
parag.setAttribute('class', 'text')
parag.className = 'newText';
parag.removeAttribute('id');

parag.textContent = 'new text';

// стили
parag.style.fontWeight = '600';
parag.style.fontSize = '40px';
parag.style.color = 'red';
parag.style.padding = '20px';

parag.remove() // удаление тегов

// создание тегов 

let p = document.createElement('p') // создать тег paragraph

p.textContent = 'new created tag';

// box[0].appendChild(p);

let img = document.createElement('img')

img.setAttribute('src', 'https://img.freepik.com/free-photo/mountains-lake_1398-1150.jpg?semt=ais_hybrid&w=740&q=80')

box[1].append(p, img);
