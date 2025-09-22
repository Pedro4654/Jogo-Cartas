console.log("menu-principal.js carregado!");

document.addEventListener("DOMContentLoaded", () => {
    // Elementos do menu
    const botoesOpcoes = document.querySelectorAll(".opcao");
    const setaDireita = document.getElementById("seta-direita");
    const setaEsquerda = document.getElementById("seta-esquerda");
    const opcoesContainer = document.querySelector(".opcoes-container");
    
    // Modal para entrada de nome
    const modalNome = document.getElementById("modal-nome");
    const modoTitulo = document.getElementById("modo-titulo");
    const nomeJogador = document.getElementById("nome-jogador");
    const btnIniciar = document.getElementById("iniciar-jogo");
    
    let indiceAtual = 0;
    let animando = false;
    let modoSelecionado = "campanha";

    // Inicializar sistema de música
    inicializarSistemaMusica();

    // Função para ajustar o tamanho do container baseado no maior botão
    function ajustarContainer() {
        let maiorLargura = 0;
        botoesOpcoes.forEach(botao => {
            const largura = botao.scrollWidth;
            if (largura > maiorLargura) {
                maiorLargura = largura;
            }
        });
        
        opcoesContainer.style.width = `${maiorLargura + 40}px`;
        
        botoesOpcoes.forEach(botao => {
            botao.style.width = `${maiorLargura}px`;
        });
    }

    // Função para mostrar opção
    function mostrarOpcao(indice) {
        if (animando) return;
        
        animando = true;
        
        // Remove classe ativo de todos
        botoesOpcoes.forEach(botao => botao.classList.remove("ativo"));
        
        // Adiciona classe ativo ao atual
        if (botoesOpcoes[indice]) {
            botoesOpcoes[indice].classList.add("ativo");
        }
        
        setTimeout(() => {
            animando = false;
        }, 300);
    }

    // Função para navegar
   // Função para navegar com animação lateral (substitua esta função pela sua atual 'navegar')
async function navegar(direcao) {
    if (animando) return;              // Bloqueia múltiplos cliques enquanto anima
    animando = true;

    // Desativa os botões para evitar cliques durante animação
    setaDireita.disabled = true;
    setaEsquerda.disabled = true;

    const opcaoAtual = botoesOpcoes[indiceAtual];
    let novoIndice;

    if (direcao === "direita") {
        // Calcula novo índice para direita
        novoIndice = (indiceAtual + 1) % botoesOpcoes.length;

        opcaoAtual.classList.remove("ativo");
        opcaoAtual.classList.add("saindo-direita");

        botoesOpcoes[novoIndice].classList.add("entrando-esquerda");

    } else {
        // Calcula novo índice para esquerda
        novoIndice = indiceAtual === 0 ? botoesOpcoes.length - 1 : indiceAtual - 1;

        opcaoAtual.classList.remove("ativo");
        opcaoAtual.classList.add("saindo-esquerda");

        botoesOpcoes[novoIndice].classList.add("entrando-direita");
    }

    // Aguarda a duração da animação (300ms)
    await new Promise(resolve => setTimeout(resolve, 300));

    // Remove classes de animação para resetar estado
    opcaoAtual.classList.remove("saindo-direita", "saindo-esquerda");
    botoesOpcoes[novoIndice].classList.remove("entrando-esquerda", "entrando-direita");

    // Marca nova opção como ativa
    botoesOpcoes[novoIndice].classList.add("ativo");
    indiceAtual = novoIndice;

    // Reativa os botões
    setaDireita.disabled = false;
    setaEsquerda.disabled = false;

    animando = false;
}

    // Event Listeners das setas
    setaDireita?.addEventListener("click", () => navegar("direita"));
    setaEsquerda?.addEventListener("click", () => navegar("esquerda"));

    // Event Listeners dos botões de opção
    botoesOpcoes.forEach((botao, index) => {
        botao.addEventListener("click", () => {
            if (animando) return;
            
            const modo = botao.getAttribute("data-modo");
            
            if (modo === "continuar") {
                // Implementar lógica de continuar jogo salvo
                alert("Funcionalidade de continuar jogo em desenvolvimento!");
                return;
            }
            
            if (modo === "campanha" || modo === "versus") {
                modoSelecionado = modo;
                abrirModalNome(modo);
            }
        });
    });

    // Função para abrir modal de nome
    function abrirModalNome(modo) {
        modoTitulo.textContent = modo === "campanha" ? "Modo Campanha" : "Jogo Rápido";
        modalNome.style.display = "flex";
        nomeJogador.focus();
    }

    // Função para fechar modal
    function fecharModal() {
        modalNome.style.display = "none";
        nomeJogador.value = "";
    }

    // Event Listener do botão iniciar
    btnIniciar.addEventListener("click", () => {
        const nome = nomeJogador.value.trim();
        
        if (!nome) {
            alert("Por favor, digite seu nome!");
            nomeJogador.focus();
            return;
        }

        // Salvar nome do jogador e configurações
        salvarDadosJogador(nome, modoSelecionado);
        
        // Redirecionar para o modo escolhido
        if (modoSelecionado === "campanha") {
            window.location.href = "campaign.html";
        } else if (modoSelecionado === "versus") {
            window.location.href = "quick-game.html";
        }
    });

    // Event Listener para Enter no input
    nomeJogador.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            btnIniciar.click();
        }
    });

    // Event Listener para ESC fechar modal
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            fecharModal();
        }
    });

    // Fechar modal clicando fora
    modalNome.addEventListener("click", (e) => {
        if (e.target === modalNome) {
            fecharModal();
        }
    });

    // Função para salvar dados do jogador
    function salvarDadosJogador(nome, modo) {
        const dadosJogador = {
            nome: nome,
            modo: modo,
            timestamp: new Date().getTime(),
            configuracoes: obterConfiguracoes()
        };
        
        localStorage.setItem("bluelockPlayer", JSON.stringify(dadosJogador));
        localStorage.setItem("gameSettings", JSON.stringify(dadosJogador.configuracoes));
    }

    // Função para obter configurações atuais
    function obterConfiguracoes() {
        return {
            volumeMusica: parseInt(document.getElementById("volume-musica")?.value || 70),
            brilhoTela: parseInt(document.getElementById("brilho-tela")?.value || 80)
        };
    }

    // Inicialização
    ajustarContainer();
    mostrarOpcao(indiceAtual);
    
    // Reajustar container quando a janela redimensionar
    window.addEventListener("resize", ajustarContainer);
    
    // Carregar configurações salvas
    carregarConfiguracoesSalvas();
});

// Função para carregar configurações salvas
function carregarConfiguracoesSalvas() {
    try {
        const configuracoes = JSON.parse(localStorage.getItem("gameSettings"));
        if (configuracoes) {
            const volumeSlider = document.getElementById("volume-musica");
            const brilhoSlider = document.getElementById("brilho-tela");
            
            if (volumeSlider && configuracoes.volumeMusica !== undefined) {
                volumeSlider.value = configuracoes.volumeMusica;
                atualizarVolumeMusica(configuracoes.volumeMusica);
            }
            
            if (brilhoSlider && configuracoes.brilhoTela !== undefined) {
                brilhoSlider.value = configuracoes.brilhoTela;
                atualizarBrilhoTela(configuracoes.brilhoTela);
            }
        }
    } catch (error) {
        console.log("Erro ao carregar configurações:", error);
    }
}

// Função para inicializar sistema de música
function inicializarSistemaMusica() {
    const audio = document.getElementById("musica-fundo");
    if (audio) {
        // Tentar reproduzir música automaticamente
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log("Música iniciada automaticamente");
            }).catch(error => {
                console.log("Reprodução automática bloqueada:", error);
                // Adicionar event listener para primeiro clique
                document.addEventListener("click", () => {
                    audio.play().catch(e => console.log("Erro ao reproduzir:", e));
                }, { once: true });
            });
        }
    }
}

// Função para atualizar volume da música
function atualizarVolumeMusica(valor) {
    const audio = document.getElementById("musica-fundo");
    if (audio) {
        audio.volume = valor / 100;
    }
    
    const valorDisplay = document.getElementById("valor-volume");
    if (valorDisplay) {
        valorDisplay.textContent = valor;
    }
}

// Função para atualizar brilho da tela
function atualizarBrilhoTela(valor) {
    document.body.style.filter = `brightness(${valor}%)`;
    
    const valorDisplay = document.getElementById("valor-brilho");
    if (valorDisplay) {
        valorDisplay.textContent = valor;
    }
}