const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");

surpriseBtn.addEventListener("click", function () {

    message.classList.toggle("show");

    if (message.classList.contains("show")) {

        surpriseBtn.innerHTML = "💖 Surprise Opened!";

        createHearts();

    } else {

        surpriseBtn.innerHTML = "🎁 Open Your Surprise";

    }

});


function createHearts() {

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.innerHTML =
            ["❤️", "💖", "💕", "✨", "🌸"][Math.floor(Math.random() * 5)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.zIndex = "9999";
        heart.style.pointerEvents = "none";

        heart.style.animation =
            `heartFly ${Math.random() * 2 + 2}s ease-out forwards`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}


/* Create animation dynamically */

const style = document.createElement("style");

style.innerHTML = `

@keyframes heartFly {

    0% {
        transform:
            translateY(0)
            rotate(0deg)
            scale(0.5);

        opacity: 1;
    }

    100% {
        transform:
            translateY(-100vh)
            rotate(360deg)
            scale(1.3);

        opacity: 0;
    }

}

`;

document.head.appendChild(style);