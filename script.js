const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 400;
canvas.height = 600;

const player = {
    x: canvas.width / 2 - 20,
    y: canvas.height - 50,
    dx: 0,
    width: 35,
    height: 40,
};

const items = [];
let score = 0;
let gameOver = false;

function drawPlayer() {
    ctx.fillStyle = '#0c1338';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.fillStyle = '#c1e9ea';
    ctx.beginPath();
    ctx.arc(player.x + 15, player.y + 15, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.arc(player.x + 25, player.y + 15, 3, 0, Math.PI*2);
    ctx.fill();
}

function drawItems() {
    items.forEach((item, index) => {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
        ctx.fill();
    });
}

function drawScore() {
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px Arial';
    ctx.fillText('Score: ' + score, 10, 30);
}

function updatePlayer() {
    player.x += player.dx;
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
}

function updateItems() {
    items.forEach((item, index) => {
        item.y += item.dy;
        if (
            item.x > player.x &&
            item.x < player.x + player.width &&
            item.y > player.y &&
            item.y < player.y + player.height 
        ) {
            items.splice(index, 1);
            score += item.points;

            if (score < 0) {
                gameOver = true;
            }
        }
        if (item.y > canvas.height) {
            items.splice(index, 1);
        }
    });
}

function createLeaf() {
   items.push({
    x: Math.random() * (canvas.width - 20),
    y: -20,
    radius: 10,
    dy: 2,
    color: '#43e810',
    points: 1
   });
}

function createCarrot() {
    items.push({
        x: Math.random() * (canvas.width - 20),
        y: -20,
        radius: 8,
        dy: 3,
        color: '#df5318',
        points: 2
    });
}

function createBroccoli() {
    items.push({
        x: Math.random() * (canvas.width - 20),
        y: -20,
        radius: 5,
        dy: 4,
        color: '#037d12',
        points: 4
    });
}

function createGold() {
    items.push({
        x: Math.random() * (canvas.width - 20),
        y: -20,
        radius: 8,
        dy: 5,
        color: '#f8e408',
        points: 10
    });
}

function createJunk() {
    items.push({
        x: Math.random() * (canvas.width - 20),
        y: - 20,
        radius: 20,
        dy: 2,
        color: '#000000',
        points: -5
    })
}

function createJunk2() {
    items.push({
        x: Math.random() * (canvas.width - 20),
        y: - 20,
        radius: 10,
        dy: 5,
        color: '#000000',
        points: -4
    })
}
function gameLoop() {

    if (gameOver) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 50px Arial'
        ctx.fillText('GAME OVER', 70, 250);

        ctx.font = '30px Arial'
        ctx.fillText('Final Score: ' + score, 110, 300)

        ctx.fillText('Press R to Restart', 85, 350);

        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updatePlayer();
    updateItems();

    drawPlayer();
    drawItems();
    drawScore();

    requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') player.dx = -5;
    if (e.key === 'ArrowRight') player.dx = 5;
});

document.addEventListener('keyup', () => {
    player.dx = 0;
});

document.addEventListener('keydown', (e) => {
    if (gameOver && e.key.toLowerCase() === 'r') {
        location.reload();
    }
});

setInterval(createLeaf, 1300);
setInterval(createCarrot, 3500);
setInterval(createBroccoli, 6000);
setInterval(createJunk, 1500);
setInterval(createJunk2, 2500);
setInterval(createGold, 10000);

gameLoop();