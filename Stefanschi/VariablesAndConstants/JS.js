    //№1 Variable Declaration and Types

var _name = "Вова Штефанский";
console.log("Имя Фамилия", _name);

let age = 22;
console.log("Возраст", age);

const _status = "student";
console.log(_status);


    //№2 Constant vs Variable

const pi = 3.14;
let r = 5;

console.log('pi =', pi)
console.log('r =', r)

let area = pi * r * r;
console.log('Area =', area);


    //№3 Type Conversion

let v = 42;

console.log("Вывод Int") 

let vPari = parseInt(v);
let piPari = parseInt(pi);
console.log (vPari);
console.log (piPari);

console.log("Вывод Float") 

let vFl = parseFloat(v);
let piFl = parseFloat(pi);
console.log (vFl);
console.log (piFl);

console.log("Вывод Number") 

let vNu = Number(v);
let piNu = Number(pi);
console.log (vNu);
console.log (piNu);


//№4 Variable Naming and Scope

var globVar = "Глобальная функция"
console.log (globVar);

function functest()
{
var locVar = "Локальная функция"
console.log (locVar);

if (true) {
    var varfu = "Переменная var"
    let letfu = "Переменная let"
    const constfu = "Переменная const"

    console.log (varfu)
    console.log (letfu)
    console.log (constfu)
}
}
functest()

//№5 Working with Multiple Declarations

let znac = [ Name, Surname, Age, Position, City ] =
[
"Stefanschi",
"Vladimir",
"22",
"Student",
"Balti"
]
console.log ("Basic information:",znac);

[ Name, Surname, Age, Position, City ] = [ Position, Age, City,  Surname, Name ]
console.log ("Secondary information:", Name, Surname, Age, Position, City);
