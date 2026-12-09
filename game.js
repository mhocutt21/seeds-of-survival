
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
    alert("Plant, grow, harvest, and preserve Cherokee heirloom seeds. Manage your resources and make decisions to protect your crops.");
});

document.getElementById("about-button").addEventListener("click", () => {
    alert("Seeds of Survival is an educational game inspired by the Cherokee Nation Seed Bank and the importance of preserving plant biodiversity.");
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

    const farmCanvas =
        document.getElementById("growing-farm");

    const farmContext =
        farmCanvas.getContext("2d");

    farmContext.imageSmoothingEnabled = false;

    farmContext.drawImage(canvas, 0, 0);

    showScreen(
        document.getElementById("growing-screen")
    );
}

document.getElementById("water-button")
    .addEventListener("click", () => {

        if (player.water >= 10 && !player.watered) {
            player.water -= 10;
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
            document.getElementById("growing-message")
                .textContent = "Harvest season has arrived!";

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
        player.watered = false;

        document.getElementById("growing-message")
            .textContent = "";

        renderGrowingScreen();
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
