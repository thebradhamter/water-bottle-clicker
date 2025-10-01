const waterBottlesCounter = document.getElementById("waterBottlesCounter");
const waterBottle = document.getElementById("waterBottle");

const upgrade1 = document.getElementById("upgrade1");
const upgrade1cost = 100;
const upgrade2 = document.getElementById("upgrade2");
const upgrade2cost = 500;
const upgrade3 = document.getElementById("upgrade3");
const upgrade3cost = 1000;

let waterBottles = 0;
let waterBottlesPerClick = 1;

const Cheats = {};

Cheats.setWaterBottles = function(amount) {
    waterBottles = amount;
    updateUI();
};

function updateUI() {
    waterBottlesCounter.innerHTML = `water bottles: ${waterBottles}`;
    if (waterBottles < upgrade1cost) {
        upgrade1.disabled = true;
    } else {
        upgrade1.disabled = false;
    };
    if (waterBottles < upgrade2cost) {
        upgrade2.disabled = true;
    } else {
        upgrade2.disabled = false;
    };
    if (waterBottles < upgrade3cost) {
        upgrade3.disabled = true;
    } else {
        upgrade3.disabled = false;
    };
};

waterBottle.addEventListener("click", () => {
    waterBottles += waterBottlesPerClick;
    updateUI();
});

upgrade1.addEventListener("click", () => {
    waterBottles -= upgrade1cost;
    waterBottlesPerClick *= 2;
    waterBottle.src = "./img/doublewaterbottle.png";
    upgrade1.hidden = true;
    updateUI();
});

upgrade2.addEventListener("click", () => {
    waterBottles -= upgrade2cost;
    waterBottlesPerClick *= 3;
    waterBottle.src = "./img/triplewaterbottle.png";
    upgrade2.hidden = true;
    updateUI();
});

upgrade3.addEventListener("click", () => {
    waterBottles -= upgrade3cost;
    waterBottlesPerClick *= 5;
    waterBottle.src = "./img/lotsofwaterbottles.jfif";
    upgrade3.hidden = true;
    updateUI();
});

updateUI();