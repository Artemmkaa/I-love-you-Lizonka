const envelope = document.getElementById("envelope");
const effects = document.querySelector(".effects");

envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");
    burstHearts();
});

/* Сердечки */
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 18 + Math.random() * 22 + "px";
    heart.style.animationDuration = 6 + Math.random() * 4 + "s";
    effects.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}

/* love you */
function createLove() {
    const love = document.createElement("div");
    love.className = "love";
    love.textContent = "love you";
    love.style.left = Math.random() * 100 + "vw";
    love.style.fontSize = 18 + Math.random() * 28 + "px";
    love.style.animationDuration = 8 + Math.random() * 6 + "s";
    effects.appendChild(love);
    setTimeout(() => love.remove(), 14000);
}

/* Взрыв при клике */
function burstHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 40);
    }
}

setInterval(createHeart, 300);
setInterval(createLove, 1200);
