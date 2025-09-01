var a; //Declarando la variable
var b = 10; //Declaramos y Asignamos el valor
b = 20; //Reasignamos el valor
var a = 30; //Redeclaración de la variable

//Global Scope
var fruit = "Apple"; //Global
console.log(fruit);

function bestFruit () {
    console.log(fruit);
}
bestFruit();

function countries () {
    country = "Colombia"; //Global
    console.log(country);
}
countries();
console.log(country);