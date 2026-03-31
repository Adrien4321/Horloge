let follower = document.getElementById('follower');
let escaper = document.getElementById('escaper');
let followerColorPicker = document.getElementById('followerColor');
let escaperColorPicker = document.getElementById('escaperColor');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;
let escaperX = window.innerWidth / 2, escaperY = window.innerHeight / 2;
let speed = 0.1; // Vitesse de suivi
let escapeSpeed = 5; // Vitesse de fuite initiale
let gravity = 1; // Force de gravité
let escaperVX = 0, escaperVY = 0; // Vitesse de l'escaper
let speedReductionFactor = 0.99; // Facteur de réduction de la vitesse

document.addEventListener('mousemove', function(e) {
    mouseX = e.pageX;
    mouseY = e.pageY;
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'f') {
        follower.style.display = follower.style.display === 'none' ? 'block' : 'none';
    }
    if (e.key === 'e') {
        escaper.style.display = escaper.style.display === 'none' ? 'block' : 'none';
    }
    if (e.key === 't') {
        let display = followerColorPicker.style.display === 'none' ? 'block' : 'none';
        followerColorPicker.style.display = display;
        escaperColorPicker.style.display = display;
    }
});

followerColorPicker.addEventListener('input', function() {
    let color = followerColorPicker.value;
    follower.style.backgroundColor = color;
    follower.style.boxShadow = `0 0 5px ${color}, 0 0 10px ${color}, 0 0 20px ${color}`;
});

escaperColorPicker.addEventListener('input', function() {
    let color = escaperColorPicker.value;
    escaper.style.backgroundColor = color;
    escaper.style.boxShadow = `0 0 50px ${color}, 0 0 10px ${color}, 0 0 20px ${color}`;
});

function animate() {
    followerX += (mouseX - followerX) * speed;
    followerY += (mouseY - followerY) * speed;

    let deltaX = escaperX - mouseX;
    let deltaY = escaperY - mouseY;
    let distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < 100) { // Distance de détection pour la fuite
        escaperVX = (deltaX / distance) * escapeSpeed;
        escaperVY = (deltaY / distance) * escapeSpeed;
    }

    // Ajouter la gravité
    escaperVY += gravity;

    // Réduire la vitesse de l'escaper au fil du temps
    escaperVX *= speedReductionFactor;
    escaperVY *= speedReductionFactor;

    // Mettre à jour la position de l'escaper
    escaperX += escaperVX;
    escaperY += escaperVY;

    // Empêcher l'escaper de sortir des limites de la fenêtre avec une marge de 3 pixels
    if (escaperX <= 3 || escaperX >= window.innerWidth - 30) {
        escaperVX = -escaperVX; // Inverser la direction horizontale
        escaperX = Math.max(3, Math.min(window.innerWidth - 30, escaperX));
    }
    if (escaperY <= 3 || escaperY >= window.innerHeight - 30) {
        escaperVY = -escaperVY; // Inverser la direction verticale
        escaperY = Math.max(3, Math.min(window.innerHeight - 30, escaperY));
    }

    // Vérifier si le follower touche la souris
    let followerDistance = Math.sqrt((followerX - mouseX) * (followerX - mouseX) + (followerY - mouseY) * (followerY - mouseY));
    if (followerDistance < 10) { // Si la distance est inférieure à 10 pixels
        follower.style.backgroundColor = 'rgb(0, 255, 0)'; // Vert
        follower.style.boxShadow = '0 0 5px #33ff00, 0 0 10px #33ff00, 0 0 20px #33ff00'; // Néon vert
    } else {
        follower.style.backgroundColor = followerColorPicker.value; // Utiliser la couleur sélectionnée
        follower.style.boxShadow = `0 0 5px ${followerColorPicker.value}, 0 0 10px ${followerColorPicker.value}, 0 0 20px ${followerColorPicker.value}`; // Néon de la couleur sélectionnée
    }

    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    escaper.style.left = escaperX + 'px';
    escaper.style.top = escaperY + 'px';

    requestAnimationFrame(animate);
}

animate();