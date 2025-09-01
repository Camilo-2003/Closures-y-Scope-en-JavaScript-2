function fruits () {
    if (true) {
        var fruit1 = "Manzana"; //Function Scope - Global
        let fruit2 = "Kiwi"; //Block Scope -Local
        const fruit3 = "Pera"; //Block Scope -Local
    }
    console.log(fruit1);
    console.log(fruit2);
    console.log(fruit3);
}
fruits();

function fruits2 () {
    if (true) {
        var fruit = "Manzana"; //Function Scope - Global
        let fruits2 = "Kiwi"; //Block Scope -Local
        const fruits3 = "Pera"; //Block Scope -Local
        console.log(fruits2);
        console.log(fruits3);
    }
    console.log(fruit);
}
fruits2();