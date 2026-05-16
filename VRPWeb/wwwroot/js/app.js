const canvas = document.getElementById("mapCanvas");
const ctx = canvas.getContext("2d");

// ===== DATA =====
let nodes = [];

let vehicles = [
    {
        id: 1,
        route: []
    }
];

// ===== ANIMATION =====
let step = 0;
let t = 0;

// ===== CONFIG =====
let vehicleCapacity = 40;
let vehicleCount = 2;

// ===== DRAW =====
function draw() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawRoutes();

    drawNodes();

    drawVehicle();
}

// ===== DRAW NODES =====
function drawNodes() {

    nodes.forEach(n => {

        if (n.id === 0)
            ctx.fillStyle = "blue";
        else if (n.isPickup)
            ctx.fillStyle = "green";
        else
            ctx.fillStyle = "red";

        ctx.beginPath();

        ctx.arc(
            n.x,
            n.y,
            8,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.fillStyle = "black";

        ctx.fillText(
            n.id,
            n.x + 10,
            n.y
        );
    });
}

// ===== DRAW ROUTES =====
function drawRoutes() {

    vehicles.forEach(v => {

        if (!v.route || v.route.length < 2)
            return;

        ctx.strokeStyle = "orange";

        for (let i = 0; i < v.route.length - 1; i++) {

            const a =
                nodes.find(x => x.id === v.route[i]);

            const b =
                nodes.find(x => x.id === v.route[i + 1]);

            if (!a || !b)
                continue;

            ctx.beginPath();

            ctx.moveTo(a.x, a.y);

            ctx.lineTo(b.x, b.y);

            ctx.stroke();
        }
    });
}

// ===== DRAW VEHICLE =====
function drawVehicle() {

    const vehicle = vehicles[0];

    if (!vehicle)
        return;

    if (!vehicle.route)
        return;

    if (vehicle.route.length < 2)
        return;

    const a =
        nodes.find(n => n.id === vehicle.route[step]);

    const b =
        nodes.find(n => n.id === vehicle.route[step + 1]);

    if (!a || !b)
        return;

    const x =
        a.x + (b.x - a.x) * t;

    const y =
        a.y + (b.y - a.y) * t;

    ctx.fillStyle = "orange";

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        10,
        0,
        Math.PI * 2
    );

    ctx.fill();
}

// ===== ADD NODE =====

function addNode() {

    const x =
        parseFloat(
            document.getElementById("x").value
        );

    const y =
        parseFloat(
            document.getElementById("y").value
        );

    const demand =
        parseInt(
            document.getElementById("demand").value
        );

    vehicleCapacity =
        parseInt(
            document.getElementById("capacity").value
        );

    const pickup =
        document.getElementById("pickup").checked;

    // kiểm tra dữ liệu
    if (
        isNaN(x) ||
        isNaN(y) ||
        isNaN(demand)
    ) {
        alert("Nhập đầy đủ dữ liệu");
        return;
    }

    // tính tổng tải hiện tại
    let currentLoad = 0;

    nodes.forEach(n => {

        if (n.isPickup)
            currentLoad += Math.abs(n.demand);

        else
            currentLoad -= Math.abs(n.demand);
    });

    // capacity check
    if (
        pickup &&
        currentLoad + demand > vehicleCapacity
    ) {
        alert(
            "Vượt quá Capacity của xe!"
        );

        return;
    }

    nodes.push({

        id: nodes.length,

        x: x,

        y: y,

        demand: demand,

        isPickup: pickup
    });

    draw();
}



// ===== ANIMATION =====
function animate() {

    draw();

    t += 0.01;

    const vehicle = vehicles[0];

    if (
        vehicle &&
        vehicle.route &&
        vehicle.route.length > 1
    ) {

        if (t >= 1) {

            t = 0;

            step++;

            if (
                step >= vehicle.route.length - 1
            ) {
                step = 0;
            }
        }
    }

    requestAnimationFrame(animate);
}
function solveVRP() {
    vehicles = [{
        id: 0,
        route: nodes.map(n => n.id)
    }];

    step = 0;
    t = 0;

    draw();
}

// ===== START =====
draw();

animate();
document
    .getElementById("addBtn")
    .addEventListener("click", addNode);
document
    .getElementById("solveBtn")
    .addEventListener("click", solveVRP);