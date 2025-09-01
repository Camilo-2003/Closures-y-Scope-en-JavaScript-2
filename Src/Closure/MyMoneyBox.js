// function moneyBox (coins) {
//     let saveCoins = 0;
//     saveCoins += coins;    
//     console.log(`MoneyBox: $${saveCoins}`);
// }

// moneyBox(5);
// moneyBox(5);

function moneyBox () {
    let saveCoins = 0;
    function countCoins (coins) {
        saveCoins += coins;    
        console.log(`MoneyBox: $${saveCoins} pesos`);
    }
    return countCoins;
}

const myMoneyBox = moneyBox(); 
myMoneyBox(5);
myMoneyBox(5);
myMoneyBox(15);

const moneyBoxCamilo = moneyBox();
moneyBoxCamilo(10);
moneyBoxCamilo(20);
moneyBoxCamilo(3);