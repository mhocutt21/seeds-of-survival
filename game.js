const canvas = document.getElementById("farm");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;

function rect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

function drawFarm() {

    // Sky
    rect(0, 0, 320, 160, "#172b28");

    // Sun
    rect(264, 16, 24, 24, "#e4c36a");

    // Mountains
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 8; j++) {
            rect(
                i * 90 + j * 5,
                84 - j * 5,
                80 - j * 10,
                5,
                "#354e35"
            );
        }
    }

    // Grass
    rect(0, 89, 320, 71, "#536b32");

    // Garden rows
    for (let i = 0; i < 3; i++) {
        rect(10, 107 + i * 17, 205, 12, "#805b38");
    }

    // Corn plants
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 8; col++) {

            let x = 20 + col * 25;
            let y = 110 + row * 17;

            rect(x, y - 15, 3, 17, "#a1b54c");
            rect(x - 5, y - 9, 5, 3, "#769b40");
            rect(x + 3, y - 5, 5, 3, "#769b40");
            rect(x + 3, y - 13, 5, 7, "#dfbf58");
        }
    }

    // Seed storage building
    rect(235, 78, 65, 48, "#a67c52");

    // Roof
    for (let i = 0; i < 7; i++) {
        rect(
            225 + i * 6,
            78 - i * 4,
            85 - i * 12,
            4,
            "#65452f"
        );
    }

    // Door
    rect(260, 98, 16, 28, "#473424");

    // Windows
    rect(242, 88, 10, 10, "#e4ce86");
    rect(283, 88, 10, 10, "#e4ce86");

    // Fence
    for (let i = 0; i < 8; i++) {
        rect(i * 42, 143, 4, 17, "#c1a477");
    }

    rect(0, 147, 320, 3, "#c1a477");
    rect(0, 155, 320, 3, "#c1a477");
}

drawFarm();

// Menu controls

const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");

document.getElementById("start-button").addEventListener("click", () => {
    titleScreen.hidden = true;
    gameScreen.hidden = false;
});

document.getElementById("back-button").addEventListener("click", () => {
    gameScreen.hidden = true;
    titleScreen.hidden = false;
});

document.getElementById("instructions-button").addEventListener("click", () => {
    alert(
        "HOW TO PLAY\n\n" +
        "1. Purchase supplies for your garden.\n\n" +
        "2. Choose which heirloom seeds to plant and which to keep in storage.\n\n" +
        "3. Manage your money, water, and crop health throughout the growing season.\n\n" +
        "4. Protect your crops from weather, pests, and unwanted cross-pollination.\n\n" +
        "5. Harvest your crops in September and preserve seeds for future generations.\n\n" +
        "Your goal is to preserve all three heirloom varieties while maintaining crop health and seed purity."
    );
});

document.getElementById("about-button").addEventListener("click", () => {
    alert(
        "SEEDS OF SURVIVAL\n\n" +
        "Created by Macie Hocutt\n" +
        "Oklahoma State University\n" +
        "PBIO 3263 - Plants and People\n\n" +
        "This educational game was inspired by research into the Cherokee Nation Seed Bank and the importance of preserving heirloom seeds, agricultural heritage, and plant biodiversity.\n\n" +
        "The gameplay demonstrates some of the challenges involved in growing and preserving traditional crops.\n\n" +
        "Game statistics and event probabilities are simplified for educational purposes."
    );
});

// Additional game screens

const seedScreen = document.getElementById("seed-screen");
const plantingScreen = document.getElementById("planting-screen");

function showScreen(screen) {
    document.querySelectorAll("#game-container > section")
        .forEach(section => {
            section.hidden = true;
        });

    screen.hidden = false;
    window.scrollTo(0, 0);
}

document.getElementById("learn-button").addEventListener("click", () => {
    showScreen(seedScreen);
});

document.getElementById("seed-back-button").addEventListener("click", () => {
    showScreen(gameScreen);
});

document.getElementById("begin-button").addEventListener("click", () => {
    showScreen(plantingScreen);
});

document.getElementById("planting-back-button").addEventListener("click", () => {
    showScreen(gameScreen);
});

// Pixel art crop icons

function drawCropIcon(id, pixels) {
    const cropCanvas = document.getElementById(id);
    const cropCtx = cropCanvas.getContext("2d");

    cropCtx.clearRect(0, 0, 48, 48);
    cropCtx.imageSmoothingEnabled = false;

    pixels.forEach(([x, y, w, h, color]) => {
        cropCtx.fillStyle = color;
        cropCtx.fillRect(x, y, w, h);
    });
}

// White Eagle Corn

drawCropIcon("corn-icon", [
    [20, 5, 12, 30, "#ded7a5"],
    [17, 10, 18, 20, "#ded7a5"],
    [20, 10, 4, 4, "#53658b"],
    [28, 15, 4, 4, "#53658b"],
    [20, 23, 4, 4, "#53658b"],
    [28, 28, 4, 4, "#53658b"],
    [13, 20, 7, 18, "#769b40"],
    [17, 29, 7, 13, "#536b32"],
    [32, 22, 6, 15, "#769b40"],
    [26, 32, 7, 10, "#536b32"]
]);

// Trail of Tears Beans

drawCropIcon("bean-icon", [
    [10, 8, 10, 4, "#769b40"],
    [6, 12, 14, 8, "#769b40"],
    [10, 20, 10, 4, "#536b32"],
    [23, 12, 4, 24, "#a1b54c"],
    [27, 16, 12, 6, "#769b40"],
    [32, 22, 7, 14, "#769b40"],
    [12, 30, 10, 4, "#655747"],
    [9, 34, 14, 7, "#302b29"],
    [26, 36, 12, 7, "#302b29"]
]);

// Cherokee Dipper Gourd

drawCropIcon("gourd-icon", [
    [22, 3, 4, 6, "#769b40"],
    [20, 9, 8, 18, "#bda65f"],
    [16, 25, 16, 5, "#cbb574"],
    [12, 30, 24, 10, "#cbb574"],
    [16, 40, 16, 4, "#a68b4e"],
    [16, 31, 4, 8, "#ded7a5"]
]);


// ==============================
// GAME STATE
// ==============================

const player = {
    money: 100,
    water: 100,
    health: 100,
    tools: 0,
    compost: 0,
    netting: 0,
    month: 0,
    watered: false,
    weather: "normal",
    purity: 100,
    isolation: 0,
    harvested: false,

    crops: {
        corn: {
            name: "White Eagle Corn",
            seeds: 10,
            planted: 0
        },
        beans: {
            name: "Trail of Tears Beans",
            seeds: 10,
            planted: 0
        },
        gourds: {
            name: "Cherokee Dipper Gourds",
            seeds: 10,
            planted: 0
        }
    }
};

const supplies = [
    {
        name: "Water",
        description: "Adds 25 gallons to your water supply.",
        price: 10,
        key: "water",
        amount: 25
    },
    {
        name: "Gardening Tools",
        description: "Useful for maintaining your garden.",
        price: 20,
        key: "tools",
        amount: 1
    },
    {
        name: "Compost",
        description: "Helps improve soil and crop health.",
        price: 15,
        key: "compost",
        amount: 1
    },
    {
        name: "Protective Netting",
        description: "Helps protect crops from certain pests.",
        price: 15,
        key: "netting",
        amount: 1
    }
];

const initialPlayer = JSON.stringify(player);
supplies.push({name: "Pollination Protection", description: "Plan isolation from nearby compatible varieties to reduce unwanted crossing.", price: 20, key: "isolation", amount: 1});
let shoppingDuringSeason = false;

// ==============================
// SUPPLY STORE
// ==============================

function renderStore() {
    document.getElementById("store-money").textContent =
        "$" + player.money;

    document.getElementById("store-water").textContent =
        player.water + " gal";

    const container = document.getElementById("store-items");

    container.innerHTML = "";

    supplies.forEach((item, index) => {
        const card = document.createElement("div");

        card.className = "shop-item";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p class="item-price">Price: $${item.price}</p>
            <p class="item-owned">
                Owned: ${player[item.key]}
            </p>
            <button ${player.money < item.price ? "disabled" : ""}>
                Purchase
            </button>
        `;

        card.querySelector("button")
            .addEventListener("click", () => {
                buySupply(index);
            });

        container.appendChild(card);
    });
}

function buySupply(index) {
    const item = supplies[index];
    const message = document.getElementById("store-message");

    if (player.money < item.price) {
        message.textContent = "You do not have enough money.";
        return;
    }

    player.money -= item.price;
    playSound("purchase");
    player[item.key] += item.amount;

    message.textContent =
        "Purchased: " + item.name;

    renderStore();
}

function openStore(duringSeason = false) {
    shoppingDuringSeason = duringSeason;

    document.getElementById("store-message").textContent = "";

    document.getElementById("planting-back-button").hidden =
        duringSeason;

    document.querySelector("#planting-screen h2").textContent =
        duringSeason
            ? "GARDEN SUPPLY STORE"
            : "MARCH - PREPARING YOUR GARDEN";

    document.querySelector("#planting-screen .description").textContent =
        duringSeason
            ? "Purchase additional supplies for your garden."
            : "Before planting your seeds, visit the supply store. Spend wisely.";

    renderStore();
    showScreen(plantingScreen);
}

document.getElementById("begin-button")
    .addEventListener("click", () => {
        openStore();
    });

document.getElementById("finish-shopping")
    .addEventListener("click", () => {
        if (shoppingDuringSeason) {
            renderGrowingScreen();
        } else {
            renderCropSelection();
        }
    });

// ==============================
// CROP SELECTION
// ==============================

function renderCropSelection() {
    const container = document.getElementById("crop-options");

    container.innerHTML = "";

    Object.entries(player.crops).forEach(([key, crop]) => {
        const card = document.createElement("div");

        card.className = "crop-option";

        card.innerHTML = `
            <h3>${crop.name}</h3>

            <p>Seeds in storage: ${crop.seeds}</p>

            <div class="quantity-control">
                <button class="minus"
                    ${crop.planted === 0 ? "disabled" : ""}>
                    -
                </button>

                <span class="quantity-number">
                    ${crop.planted}
                </span>

                <button class="plus"
                    ${crop.seeds === 0 ? "disabled" : ""}>
                    +
                </button>
            </div>

            <p>Seeds selected for planting</p>
        `;

        card.querySelector(".minus")
            .addEventListener("click", () => {
                changePlanting(key, -1);
            });

        card.querySelector(".plus")
            .addEventListener("click", () => {
                changePlanting(key, 1);
            });

        container.appendChild(card);
    });

    showScreen(
        document.getElementById("crop-selection-screen")
    );
}

function changePlanting(key, amount) {
    const crop = player.crops[key];

    if (amount === 1 && crop.seeds > 0) {
        crop.seeds--;
        crop.planted++;
        playSound("plant");
    }

    if (amount === -1 && crop.planted > 0) {
        crop.seeds++;
        crop.planted--;
    }

    renderCropSelection();
}

function totalPlanted() {
    return Object.values(player.crops)
        .reduce((total, crop) => total + crop.planted, 0);
}

function totalStoredSeeds() {
    return Object.values(player.crops)
        .reduce((total, crop) => total + crop.seeds, 0);
}

document.getElementById("finish-planting")
    .addEventListener("click", () => {

        if (totalPlanted() === 0) {
            document.getElementById("planting-message")
                .textContent = "You must plant at least one seed.";

            return;
        }

        document.getElementById("planting-message")
            .textContent = "";

        renderGrowingScreen();
    });

// ==============================
// GROWING SEASON
// ==============================

const months = [
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER"
];

const monthDescriptions = [
    "Your seeds have begun to sprout. Make sure your garden has enough water.",
    "Your plants are growing. Keep an eye out for pests and cross-pollination.",
    "The summer heat has arrived. Your crops may need additional water.",
    "Your crops are approaching maturity. Protect your future harvest.",
    "Harvest season is approaching. Your hard work is about to pay off."
];

function renderGrowingScreen() {
    document.getElementById("current-month").textContent =
        months[player.month];

    document.getElementById("game-money").textContent =
        "$" + player.money;

    document.getElementById("game-water").textContent =
        player.water + " gal";

    document.getElementById("game-health").textContent =
        player.health + "%";

    document.getElementById("game-seeds").textContent =
        totalStoredSeeds();

    document.getElementById("season-description").textContent =
        monthDescriptions[player.month];

    document.getElementById("water-button").disabled =
        player.water < 10 || player.watered;

    document.getElementById("purity-value").textContent = player.purity + "%";
    document.getElementById("continue-season").textContent = player.month === months.length - 1 ? "1. Harvest Your Crops" : "1. Continue Growing Season";
    const farmCanvas =
        document.getElementById("growing-farm");

    const farmContext =
        farmCanvas.getContext("2d");

    farmContext.imageSmoothingEnabled = false;

    drawGrowingFarm(farmContext);

    showScreen(
        document.getElementById("growing-screen")
    );
}

document.getElementById("water-button")
    .addEventListener("click", () => {

        if (player.water >= 10 && !player.watered) {
            player.water -= 10;
            playSound("water");
            player.health = Math.min(100, player.health + 10);
            player.watered = true;

            document.getElementById("growing-message")
                .textContent = "You watered your crops.";

            renderGrowingScreen();
        }
    });

document.getElementById("growing-store-button")
    .addEventListener("click", () => {
        openStore(true);
    });

document.getElementById("continue-season")
    .addEventListener("click", () => {

        if (player.month >= months.length - 1) {
            harvestGarden();

            return;
        }

        const waterNeeded = 10 + Math.ceil(totalPlanted() / 3);

        if (player.water >= waterNeeded) {
            player.water -= waterNeeded;
        } else {
            player.water = 0;
            player.health = Math.max(0, player.health - 15);
        }

        player.month++;
        playSound("nextMonth");
        player.watered = false;

        const eventMessage = randomEvent() + pollinationEvent();
        
        renderGrowingScreen();
        
        document.getElementById("growing-message")
            .textContent = eventMessage;

    });

// ==============================
// INVENTORY
// ==============================

function renderInventory() {
    const container = document.getElementById("inventory-list");

    container.innerHTML = `
        <div class="inventory-item">
            <p>Funds: $${player.money}</p>
            <p>Water: ${player.water} gallons</p>
            <p>Gardening Tools: ${player.tools}</p>
            <p>Compost: ${player.compost}</p>
            <p>Protective Netting: ${player.netting}</p>
            <p>Seed Purity: ${player.purity}%</p>
            <p>Pollination Protection: ${player.isolation > 0 ? "Yes" : "No"}</p>
        </div>
    `;

    Object.values(player.crops).forEach(crop => {
        container.innerHTML += `
            <div class="inventory-item">
                <h3>${crop.name}</h3>
                <p>Stored seeds: ${crop.seeds}</p>
                <p>Planted seeds: ${crop.planted}</p>
            </div>
        `;
    });

    showScreen(
        document.getElementById("inventory-screen")
    );
}

document.getElementById("inventory-button")
    .addEventListener("click", renderInventory);

document.getElementById("inventory-back")
    .addEventListener("click", renderGrowingScreen);


// ==============================
// RANDOM SEASONAL EVENTS
// ==============================

function randomEvent() {

    const event = Math.floor(Math.random() * 7);
    let message = "";
    player.weather = ({0: "drought", 2: "storm", 4: "rain", 5: "sunny"})[event] || "normal";

    switch (event) {

        case 0:
            player.water = Math.max(0, player.water - 20);

            message = "DROUGHT: Your garden lost 20 gallons of water.";

            playSound("warning");
            break;

        case 1:
            if (player.netting > 0) {
                message = "PESTS: Your protective netting helped protect your crops.";
            } else {
                player.health -= 15;
                message = "PESTS: Insects damaged your crops. Lost 15% health.";
                playSound("damage");
            }
            break;

        case 2:
            if (player.tools > 0) {
                message = "STORM: Your gardening tools helped you repair the damage.";
            } else {
                player.health -= 10;
                message = "STORM: Severe weather damaged your garden.";
                playSound("damage");
            }
            break;

        case 3:
            if (player.compost > 0) {
                player.compost--;
                player.health += 10;
                message = "POOR SOIL: Your compost improved the soil and crop health.";
            } else {
                player.health -= 10;
                message = "POOR SOIL: Your crops are struggling to grow.";
                playSound("damage");
            }
            break;

        case 4:
            player.water += 20;
            message = "RAINFALL: Your water supply increased by 20 gallons.";
            playSound("water");
            break;

        case 5:
            player.health += 10;
            message = "GOOD WEATHER: Your crops are thriving!";
            playSound("harvest");
            break;

        case 6:
            message = "CALM MONTH: Your garden continues to grow.";
            break;
    }

    player.health = Math.max(0, Math.min(100, player.health));

    return message;
}


// ==============================
// DYNAMIC FARM GRAPHICS
// ==============================

function drawGrowingFarm(g) {
    const stage = player.month + 1;
    const weather = player.weather;
    const dry = weather === "drought";
    const wet = weather === "rain" || weather === "storm";
    const storm = weather === "storm";
    const weak = player.health < 60;
    const leaf = weak || dry ? "#a39a4d" : "#769b40";
    const stem = weak || dry ? "#8d7946" : "#a1b54c";
    function r(x, y, w, h, color) {
        g.fillStyle = color;
        g.fillRect(x, y, w, h);
    }

    const skies = ["#172b28", "#29443b", "#35524a", "#374d42", "#665944"];
    r(0, 0, 320, 160, storm ? "#283038" : wet ? "#465d65" : dry ? "#b39a67" : skies[player.month]);
    if (!wet) r(264, 16, 24, 24, "#e4c36a");
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 8; j++) {
            r(i * 90 + j * 5, 84 - j * 5, 80 - j * 10, 5, "#354e35");
        }
    }
    r(0, 89, 320, 71, dry ? "#8d7946" : stage === 5 ? "#82753c" : "#536b32");

    // One garden row for each variety; up to ten plants per row.
    const types = ["corn", "beans", "gourds"];
    types.forEach((type, row) => {
        const y = 111 + row * 17;
        r(10, y - 4, 205, 12, dry ? "#a58a57" : "#805b38");
        for (let i = 0; i < player.crops[type].planted; i++) {
            const x = 17 + i * 20;
            if (type === "corn") {
                const h = 3 + stage * 3;
                r(x, y - h, 3, h + 2, stem);
                r(x - 4, y - h + 2, 4, 3, leaf);
                if (stage >= 2) r(x + 3, y - 5, 5, 3, leaf);
                if (stage >= 4) r(x + 3, y - h + 1, 4, 7, "#dfbf58");
            } else if (type === "beans") {
                const h = 3 + stage * 2;
                if (stage >= 2) r(x + 2, y - h - 3, 2, h + 5, "#b89a70");
                r(x, y - h, 2, h + 2, stem);
                r(x - 4, y - h, 5, 3, leaf);
                if (stage >= 3) r(x + 3, y - 6, 5, 4, leaf);
                if (stage >= 4) r(x + 4, y - 2, 2, 5, "#302b29");
            } else {
                r(x, y - 2, 3 + stage * 2, 2, stem);
                r(x - 3, y - 5, 6, 4, leaf);
                if (stage >= 3) r(x + 4, y - 5, 6, 4, leaf);
                if (stage >= 4) {
                    r(x + 5, y - 2, 3, 5, "#bda65f");
                    r(x + 3, y + 2, 7, 4, "#cbb574");
                }
            }
        }
    });

    // Original seed storage building and fence.
    r(235, 78, 65, 48, "#a67c52");
    for (let i = 0; i < 7; i++) r(225 + i * 6, 78 - i * 4, 85 - i * 12, 4, "#65452f");
    r(260, 98, 16, 28, "#473424");
    r(242, 88, 10, 10, "#e4ce86");
    r(283, 88, 10, 10, "#e4ce86");
    for (let i = 0; i < 8; i++) r(i * 42, 143, 4, 17, "#c1a477");
    r(0, 147, 320, 3, "#c1a477");
    r(0, 155, 320, 3, "#c1a477");

    if (wet) {
        for (let i = 0; i < 4; i++) {
            const x = 12 + i * 78;
            r(x, 14, 55, 12, storm ? "#59636a" : "#89999c");
            r(x + 10, 8, 30, 8, storm ? "#59636a" : "#89999c");
        }
        for (let i = 0; i < 55; i++) {
            const x = (i * 47 + 9) % 320;
            const y = 30 + (i * 23) % 113;
            r(x, y, 1, 5, "#91b6c8");
        }
        if (storm) {
            r(270, 25, 5, 12, "#efce71");
            r(262, 35, 13, 4, "#efce71");
            r(262, 39, 5, 12, "#efce71");
        }
    }
}


// SEED PRESERVATION AND HARVEST
// These values are simplified game mechanics, not agricultural yield estimates.
const purityStat = document.createElement("div");
purityStat.className = "stat";
purityStat.innerHTML = '<span>Seed Purity</span><strong id="purity-value">100%</strong>';
document.querySelector("#growing-screen .stats-grid").appendChild(purityStat);

const resultsScreen = document.createElement("section");
resultsScreen.id = "results-screen";
resultsScreen.hidden = true;
resultsScreen.innerHTML = `<h2>HARVEST RESULTS</h2>
<div id="harvest-results" class="story-box"></div>
<div class="menu"><button id="play-again">Play Again</button></div>`;
document.getElementById("game-container").appendChild(resultsScreen);

function pollinationEvent() {
    if (player.month !== 2 && player.month !== 3) return "";
    if (player.crops.corn.planted + player.crops.gourds.planted === 0) return "";
    if (Math.random() >= 0.65) return "";
    if (player.isolation > 0) return " POLLINATION: Your isolation plan reduced the risk of unwanted crossing.";
    player.purity = Math.max(0, player.purity - 20);
    playSound("warning");
    return " POLLINATION: Nearby compatible varieties may have crossed with your crops. Estimated seed purity fell by 20 points. Isolation helps preserve heirloom traits.";
}

function harvestGarden() {
    if (player.harvested) return;
    player.harvested = true;
    let harvested = 0;
    let preserved = 0;
    let varieties = 0;
    let rows = "";
    Object.entries(player.crops).forEach(([key, crop]) => {
        const yieldCount = Math.floor(crop.planted * 5 * player.health / 100);
        const saved = Math.floor(yieldCount * (key === "beans" ? 1 : player.purity / 100));
        harvested += yieldCount;
        preserved += saved;
        if (crop.seeds + saved > 0) varieties++;
        crop.seeds += saved;
        rows += `<p>${crop.name}: ${yieldCount} harvested, ${saved} suitable for preservation, ${crop.seeds} in storage.</p>`;
    });
    const score = Math.round((player.health + player.purity + Math.min(100, totalStoredSeeds() / 60 * 100)) / 3);
    const ending = preserved === 0 ? "DIFFICULT SEASON" : score >= 85 && varieties === 3 ? "SEED GUARDIAN" : score >= 60 ? "SUCCESSFUL GARDENER" : "A CHALLENGING HARVEST";
    document.getElementById("harvest-results").innerHTML = `<h3>${ending}</h3>
    <p>Final score: ${score}/100</p><p>Crop health: ${player.health}%</p><p>Estimated seed purity: ${player.purity}%</p>
    <p>Seeds harvested: ${harvested}</p><p>New seeds preserved: ${preserved}</p><p>Total seeds in storage: ${totalStoredSeeds()}</p><p>Varieties retained: ${varieties}/3</p>${rows}
    <p>Seed banks help protect plant diversity and preserve agricultural heritage for future generations. In real gardens, seed selection, isolation, drying, and storage require careful planning.</p>
    <p>Game scores and seed yields are simplified estimates for educational gameplay.</p>`;
    playSound(preserved > 0 ? "victory" : "warning");
    showScreen(resultsScreen);
}

document.getElementById("play-again").addEventListener("click", () => {
    Object.assign(player, JSON.parse(initialPlayer));
    shoppingDuringSeason = false;
    ["growing-message", "planting-message", "store-message"].forEach(id => document.getElementById(id).textContent = "");
    showScreen(titleScreen);
});
