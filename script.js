const botonEscapa = document.getElementById("siEscapa");

botonEscapa.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    botonEscapa.style.left = x + "px";
    botonEscapa.style.top = y + "px";
});

function respuestaSi() {
    alert("💖 Sabía que me amabas muajjajajajjajajajaja, TE AMOOOOOOOOOOOOOOOO! 💖");

    for (let i = 0; i < 20; i++) {
        crearCorazon();
    }
}

function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "💖";

    corazon.style.left = Math.random() * window.innerWidth + "px";
    corazon.style.bottom = "0px";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 4000);
}
