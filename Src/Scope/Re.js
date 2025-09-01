//Var
var firstName; //Undefined
firstName = "Camilo";
console.log(firstName);

var lastName = "Juan"; //Declarar y asignar
lastName = "Camilo"; //Reasignar
console.log(lastName);

var secondName = "camilo"; //Declarar y asignar 
var secondName = "juan"; //Reasignar
console.log(secondName);

//Let
let fruit = "Apple"; //Declarar y asignar
fruit = "Kiwi"; //Reasignar
console.log(fruit);

// let fruit = "Banana"; // No se puede volver a redeclarar pero se puede reasignar.
console.log(fruit);


//Const
const animal = "dog"; //Declarar y asignar
// animal = "Cat"; //No se puede reasignar 
// const animal = "Snake"; //No se puede volver a redeclarar
console.log(animal);

const vehicles = [];
vehicles.push("CAR");
console.log(vehicles);

vehicles.pop();
console.log(vehicles);