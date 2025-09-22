console.log("imgs.js carregado!");
document.addEventListener("DOMContentLoaded", () => {
    const imagens = document.querySelectorAll(".imgs img");
    const areaEsq = document.querySelector(".area-esquerda");
    const areaDir = document.querySelector(".area-direita");

    let indiceAtual = 0;
    let intervalo;
    let animando = false;

    function mostrarImagem(indice) {
        imagens.forEach((img, i) => {
            img.classList.remove("ativo");
            if (i === indice) img.classList.add("ativo");
        });
    }

    function trocarImagem(direcao = "direita") {
        if (animando) return;
        animando = true;

        if (direcao === "direita") {
            indiceAtual = (indiceAtual + 1) % imagens.length;
        } else {
            indiceAtual = (indiceAtual - 1 + imagens.length) % imagens.length;
        }
        mostrarImagem(indiceAtual);

        setTimeout(() => animando = false, 500);
    }

    // inicia
    mostrarImagem(indiceAtual);

    // troca automática
    function iniciarAutoTroca() {
        intervalo = setInterval(() => trocarImagem("direita"), 3000);
    }
    function reiniciarAutoTroca() {
        clearInterval(intervalo);
        iniciarAutoTroca();
    }
    iniciarAutoTroca();

    // áreas invisíveis
    areaEsq.addEventListener("click", () => {
        trocarImagem("esquerda");
        reiniciarAutoTroca();
    });
    areaDir.addEventListener("click", () => {
        trocarImagem("direita");
        reiniciarAutoTroca();
    });
});