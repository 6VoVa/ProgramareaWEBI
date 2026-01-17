//№1 Write a program that calculates the area of a rectangle given width and height using the multiplication operator.

let shir = 50;
let vis = 20;
let area = shir * vis;
console.log("Площадь прямоугольника:", area);


//№2 Create a function that compares two numbers and returns which one is greater using comparison operators.

let v = 3;
let r = 5;

function compares (v, r){
    if (v > r){
        return v ;
    } else if (v < r) {
        return r ;
    } else {
        return ("ravnie")
    }
}
console.log (compares( 2, 10));


//№3 Write a script that checks if a number is both greater than 10 AND less than 100 using logical operators.

let c = 120;
    if (c > 10 && c < 100 ){
        console.log ("Число больше 10 и менье 100")
    } else {
        console.log ("Условие не выполнено")
    }