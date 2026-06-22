function yesClicked() {

    document.getElementById("message").innerHTML = `
        <h2>Yay! ❤️🥰</h2>
        <h3>You made me the happiest person! 💖</h3>
        <p>I promise to love, respect and care for you forever. 🌹</p>
        <p>Thank you for saying YES! ❤️✨</p>
        <h2>💍💕 Forever Together 💕💍</h2>
    `;
}

function noClicked() {
    document.getElementById("message").innerHTML =
    "Please think again 😢";
}