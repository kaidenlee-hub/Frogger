function animate() {
    ctx3.clearRect(0, 0, canvas3.width, canvas3.height);
    ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
    ctx5.clearRect(0, 0, canvas5.width, canvas5.height);
    ctx1.clearRect(0, 0, canvas1.width, canvas1.height);
    handleRipples();
    handleParticles();
    frogger.draw();
    frogger.update();
    handleObstacles();
    ctx4.clearRect(0, 0, canvas4.width, canvas4.height);
    handleScoreBoard();
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('keydown', function(e) {
keys = [];
keys[e.keyCode] = true;
if (keys[37] || keys[38] || keys[39] || keys[40]) {
    frogger.jump();
}});

window.addEventListener('keyup', function(e) {
    delete keys[e.keyCode];
    frogger.moving = false;
})

function scored() {
    score++;
    gameSpeed += 0.05;
    frogger.x = canvas.width/2 - frogger.width/2;
    frogger.y = canvas.height - frogger.height - 40;
}

function handleScoreBoard() {
    ctx4.fillStyle = 'black';
    ctx4.strokeStyle = 'black';
    ctx4.font = '15px Verdana';
    ctx4.strokeText('Score', 265, 15)
    ctx4.font = '50px Verdana';
    ctx4.fillText(score, 270, 65);
    ctx4.font = '15px Verdana';
    ctx4.strokeText('Collisions: ' + collisionsCount, 10, 175);
    ctx4.strokeText('Game Speed: ' + gameSpeed.toFixed(1), 10, 195);
}

function collision(first, second) {
    return !(first.x > second.x + second.width || 
             first.x + first.width < second.x ||
             first.y > second.y + second.height ||
             first.y + first.height < second.y);
}

function resetGame() {
    frogger.x = canvas.width/2 - frogger.width/2;
    frogger.y = canvas.height - frogger.height - 40;
    score = 0;
    collisionsCount++;
    gameSpeed = 1;
}