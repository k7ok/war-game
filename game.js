const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
    x: 0,
    y: 0,
    size: 30,
    speed: 3
};

const controls = {
    up: false,
    down: false,
    left: false,
    right: false
};

let bullets = [];
let lastShot = 0;

// ضبط حجم اللعبة
function resizeGame() {
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    player.x = canvas.width / 2;
    player.y = canvas.height / 2;
}

resizeGame();
window.addEventListener("resize", resizeGame);

// أزرار الحركة باللمس
function setupButton(id, direction) {
    const button = document.getElementById(id);

    button.addEventListener("pointerdown", e => {
        e.preventDefault();
        controls[direction] = true;
        button.setPointerCapture(e.pointerId);
    });

    function release() {
        controls[direction] = false;
    }

    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
}

setupButton("up", "up");
setupButton("down", "down");
setupButton("left", "left");
setupButton("right", "right");

// إطلاق المقذوفات
document.getElementById("fire").addEventListener("pointerdown", e => {
    e.preventDefault();

    const now = Date.now();

    if (now - lastShot < 300) return;

    lastShot = now;

    bullets.push({
        x: player.x,
        y: player.y - 20,
        speed: 7
    });
});

// تحديث حركة اللاعب
function update() {
    if (controls.up) player.y -= player.speed;
    if (controls.down) player.y += player.speed;
    if (controls.left) player.x -= player.speed;
    if (controls.right) player.x += player.speed;

    player.x = Math.max(
        15,
        Math.min(canvas.width - 15, player.x)
    );

    player.y = Math.max(
        15,
        Math.min(canvas.height - 15, player.y)
    );

    // حركة المقذوفات
    bullets.forEach(bullet => {
        bullet.y -= bullet.speed;
    });

    bullets = bullets.filter(bullet => bullet.y > 0);
}

// رسم اللعبة
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // أرضية المعركة
    ctx.fillStyle = "#35452d";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // الجندي
    ctx.fillStyle = "#a8a8a8";
    ctx.fillRect(
        player.x - 15,
        player.y - 15,
        30,
        30
    );

    // رأس الجندي
    ctx.fillStyle = "#222";
    ctx.fillRect(
        player.x - 7,
        player.y - 12,
        14,
        10
    );

    // المقذوفات
    ctx.fillStyle = "#ffd34e";

    bullets.forEach(bullet => {
        ctx.fillRect(
            bullet.x - 3,
            bullet.y - 7,
            6,
            12
        );
    });
}

// تشغيل اللعبة
function gameLoop() {
    update();
    draw();

    requestAnimationFrame(gameLoop);
}

gameLoop();
