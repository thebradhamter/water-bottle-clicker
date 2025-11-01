const waterBottlesCounter = document.getElementById("waterBottlesCounter");
const waterBottlesPerClickCounter = document.getElementById("waterBottlesPerClickCounter");
const rebirthCounter = document.getElementById("rebirthCounter");
const waterBottle = document.getElementById("waterBottle");
const bgMusic = document.getElementById("bgMusic");

const cheatButton = document.createElement("span");
cheatButton.innerHTML = ":";
cheatButton.style.cursor = "pointer";
const cheatsContainer = document.getElementById("cheatsContainer");
const addWaterBottlesButton = document.getElementById("addWaterBottlesButton");
const setWaterBottlesButton = document.getElementById("setWaterBottlesButton");
const addRebirthsButton = document.getElementById("addRebirthsButton");
const setRebirthsButton = document.getElementById("setRebirthsButton");

const upgrade1 = document.getElementById("upgrade1");
const upgrade1cost = 100;
const upgrade2 = document.getElementById("upgrade2");
const upgrade2cost = 500;
const upgrade3 = document.getElementById("upgrade3");
const upgrade3cost = 1000;
const rebirth1 = document.getElementById("rebirth1");
const rebirth1cost = 10000;
const upgrades = [upgrade1, upgrade2, upgrade3];

const achievementCounter = document.getElementById("achievementCounter");
const achievementContainer = document.getElementById("achievementContainer");
const totalAchievements = achievementContainer.children.length;
const validAchievements = [1,2,3,4,5];

let waterBottles = 0;
let waterBottlesPerClick = 1;
let rebirths = 0;
let achievementsUnlocked = [];

const Cheats = {};

Cheats.addWaterBottles = function(amount) {
    waterBottles += amount;
    updateUI();
};

Cheats.setWaterBottles = function(amount) {
    waterBottles = amount;
    updateUI();
};

Cheats.addRebirths = function(amount) {
    rebirths += amount;
    updateUI();
};

Cheats.setRebirths = function(amount) {
    rebirths = amount;
    updateUI();
};

function unlockAchievement(id){
    if (achievementsUnlocked.includes(id)) {
        console.info("Achievement already unlocked");
    } else {
        achievementContainer.children[id-1].hidden = false;
        achievementsUnlocked.push(id);
    };
    updateUI();
};

function getRebirthBoost(){
    return 2*rebirths;
};

function updateUI() {
    waterBottlesCounter.innerHTML = "";
    waterBottlesCounter.append("water bottles");
    waterBottlesCounter.appendChild(cheatButton);
    waterBottlesCounter.append(` ${waterBottles}`);
    waterBottlesPerClickCounter.innerHTML = `water bottles/click: ${waterBottlesPerClick} (+${getRebirthBoost()} from rebirths)`;
    rebirthCounter.innerHTML = `rebirths: ${rebirths}`;
    achievementCounter.innerHTML = `achievements unlocked: ${achievementsUnlocked.length}/${totalAchievements}`;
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
    if (waterBottles < rebirth1cost) {
        rebirth1.disabled = true;
    } else {
        rebirth1.disabled = false;
    }
};

waterBottle.addEventListener("click", () => {
    waterBottles += waterBottlesPerClick+getRebirthBoost();
    updateUI();
    unlockAchievement(1);
    bgMusic.play();
    waterBottle.style.transform = "scale(1.05)";
    setTimeout(() => {
        waterBottle.style.transform = "scale(1)";
    }, 100);
});

cheatButton.addEventListener("click", () => {
    cheatsContainer.hidden = !cheatsContainer.hidden;
    if (cheatsContainer.hidden) {
        cheatButton.style.color = "black";
    } else {
        cheatButton.style.color = "red";
    }
});

addWaterBottlesButton.addEventListener("click", () => {
    waterBottlesToAdd = prompt("How many water bottles to add?");
    waterBottlesToAdd = Number(waterBottlesToAdd);
    if (typeof waterBottlesToAdd === "number" && Number.isFinite(waterBottlesToAdd)) {
        Cheats.addWaterBottles(waterBottlesToAdd);
    } else {
        alert("Invalid number.");
    }
});

setWaterBottlesButton.addEventListener("click", () => {
    waterBottlesToSet = prompt("What do you want to set your water bottles to?");
    waterBottlesToSet = Number(waterBottlesToSet);
    if (typeof waterBottlesToSet === "number" && Number.isFinite(waterBottlesToSet)) {
        Cheats.setWaterBottles(waterBottlesToSet);
    } else {
        alert("Invalid number.");
    }
});

addRebirthsButton.addEventListener("click", () => {
    rebirthsToAdd = prompt("How many rebirths to add?");
    rebirthsToAdd = Number(rebirthsToAdd);
    if (typeof rebirthsToAdd === "number" && Number.isFinite(rebirthsToAdd)) {
        Cheats.addRebirths(rebirthsToAdd);
    } else {
        alert("Invalid number.");
    };
});

setRebirthsButton.addEventListener("click", () => {
    rebirthsToSet = prompt("What do you want to set your rebirths to?");
    rebirthsToSet = Number(rebirthsToSet);
    if (typeof rebirthsToSet === "number" && Number.isFinite(rebirthsToSet)) {
        Cheats.setRebirths(rebirthsToSet);
    } else {
        alert("Invalid number.");
    };
});

upgrade1.addEventListener("click", () => {
    waterBottles -= upgrade1cost;
    waterBottlesPerClick *= 2;
    waterBottle.src = "./static/doublewaterbottle.png";
    upgrade1.style.display = "none";
    updateUI();
    unlockAchievement(2);
});

upgrade2.addEventListener("click", () => {
    waterBottles -= upgrade2cost;
    waterBottlesPerClick *= 3;
    waterBottle.src = "./static/triplewaterbottle.png";
    upgrade2.style.display = "none";
    updateUI();
    unlockAchievement(3);
});

upgrade3.addEventListener("click", () => {
    waterBottles -= upgrade3cost;
    waterBottlesPerClick *= 5;
    waterBottle.src = "./static/bigwaterbottles.webp";
    upgrade3.style.display = "none";
    updateUI();
    unlockAchievement(4);
});

rebirth1.addEventListener("click", () => {
    waterBottles -= rebirth1cost;
    rebirths += 1;
    waterBottles = 0;
    waterBottlesPerClick = 1;
    waterBottle.src = "./static/waterbottle.png";
    for (const upgradeKey in upgrades) {
        if (!Object.hasOwn(upgrades, upgradeKey)) continue;
        const upgrade = upgrades[upgradeKey];
        upgrade.style.display = "block";
    };
    updateUI();
    unlockAchievement(5);
});

updateUI();