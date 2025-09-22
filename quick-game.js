// QUICK-GAME.JS COMPLETO E ATUALIZADO
console.log("quick-game.js carregado!");

// Variáveis do jogo rápido
let playerCards = [];
let iaCards = [];
let round = 1;
let playerScore = 0;
let iaScore = 0;
let selectedStat = '';
let selectedCardIndex = null;
let gameInProgress = false;

// Elementos do DOM
const playerCardsContainer = document.getElementById('player-cards');
const iaCardsContainer = document.getElementById('ia-cards');
const roundNumberElement = document.getElementById('round-number');
const selectedStatElement = document.getElementById('selected-stat');
const playRoundButton = document.getElementById('play-round');
const roundResultElement = document.getElementById('round-result');
const gameResultElement = document.getElementById('game-result');
const playerScoreElement = document.getElementById('player-score');
const iaScoreElement = document.getElementById('ia-score');
const battleScreen = document.getElementById('battle-screen');

// Obtém os nomes dos stats
let statNames = [];
if (typeof cartas !== 'undefined' && cartas.length > 0) {
    statNames = Object.keys(cartas[0].stats);
}

// Inicializa o jogo
function initGame() {
    console.log('Iniciando jogo rápido...');
    
    // Inicializar sistema de música
    if (typeof inicializarSistemaMusica === 'function') {
        inicializarSistemaMusica();
    }
    
    // Carregar dados do jogador
    carregarDadosJogador();
    
    // Aplicar configurações salvas
    setTimeout(() => {
        if (typeof aplicarConfiguracoesSalvas === 'function') {
            aplicarConfiguracoesSalvas();
        }
    }, 100);
    
    // Reset do estado do jogo
    resetGameState();
    
    // Embaralha as cartas
   function dealHands() {
  // Cria uma cópia embaralhada de cartas[]
  const shuffled = cartas.sort(() => Math.random() - 0.5);

  // Pega 6 cartas para o jogador
  playerCards = shuffled.slice(0, 6);

  // Pega 6 cartas para a IA a partir do restante
  iaCards = shuffled.slice(6, 12);
}

// Substitua onde for feita a divisão anterior por:
dealHands();
    
    // Esconde resultado final
    if (gameResultElement) {
        gameResultElement.style.display = 'none';
    }
    
    // Configura o botão de jogar
    if (playRoundButton) {
        playRoundButton.onclick = playRound;
        playRoundButton.disabled = false;
    }
    
    gameInProgress = true;
    
    // Atualiza interface
    updateUI();
    renderCards();
    selectRandomStat();
    
    console.log('Jogo rápido iniciado!');
}

// Função para carregar dados do jogador do localStorage
function carregarDadosJogador() {
    try {
        const dadosJogador = JSON.parse(localStorage.getItem("bluelockPlayer"));
        if (dadosJogador && dadosJogador.nome) {
            const playerNameElement = document.getElementById("player-name");
            if (playerNameElement) {
                playerNameElement.textContent = dadosJogador.nome;
            }
        }
    } catch (error) {
        console.log("Erro ao carregar dados do jogador:", error);
    }
}

// Função para voltar ao menu principal
function voltarParaMenu() {
    salvarEstadoJogo();
    window.location.href = "index.html";
}

// Função para salvar estado do jogo
function salvarEstadoJogo() {
    try {
        const estadoJogo = {
            modo: "quick-game",
            timestamp: new Date().getTime(),
            pontuacaoJogador: playerScore,
            pontuacaoIA: iaScore,
            rodadaAtual: round,
            jogoEmAndamento: gameInProgress
        };
        
        localStorage.setItem("gameState", JSON.stringify(estadoJogo));
    } catch (error) {
        console.log("Erro ao salvar estado do jogo:", error);
    }
}

// Reset do estado do jogo
function resetGameState() {
    playerScore = 0;
    iaScore = 0;
    round = 1;
    selectedCardIndex = null;
    selectedStat = '';
    gameInProgress = false;
}

// Atualiza a interface
function updateUI() {
    if (roundNumberElement) roundNumberElement.textContent = round;
    if (playerScoreElement) playerScoreElement.textContent = playerScore;
    if (iaScoreElement) iaScoreElement.textContent = iaScore;
    if (selectedStatElement) {
        selectedStatElement.textContent = `Status: ${formatStatName(selectedStat) || 'Aguardando...'}`;
    }
}

// Renderiza 6 cartas do jogador e 6 cartas viradas da IA
function renderCards() {
    // Cartas do jogador
    if (playerCardsContainer) {
        playerCardsContainer.innerHTML = '';
        playerCards.forEach((card, index) => {
            const cardElement = createCardElement(card, index === selectedCardIndex, false);
            cardElement.addEventListener('click', () => selectCard(index));
            playerCardsContainer.appendChild(cardElement);
        });
    }

    // Cartas da IA (apenas verso)
    if (iaCardsContainer) {
        iaCardsContainer.innerHTML = '';
        iaCards.slice(0, 6).forEach(() => {
            const back = document.createElement('div');
            back.className = 'card ia-card';
            back.style.background = 'url("assets/fundo_carta.png") center/cover no-repeat';
            iaCardsContainer.appendChild(back);
        });
    }
}
function createCardElement(card, isSelected = false, isEnemy = false) {
    const cardElement = document.createElement('div');
    cardElement.className = `card ${isEnemy ? 'ia-card' : 'player-card'} ${isSelected ? 'selected' : ''}`;
    cardElement.style.backgroundImage = `url('${card.imagem}')`;
    cardElement.dataset.cardId = card.id;
    
    // OCULTAR os stats da carta com CSS
    const statsHTML = createStatsTooltip(card);
    cardElement.innerHTML = statsHTML;
    
    // ADICIONAR tooltip externo (só para cartas do jogador)
    if (!isEnemy) {
        let tooltipTimeout;

        cardElement.addEventListener('mouseenter', (e) => {
            clearTimeout(tooltipTimeout);
            tooltipTimeout = setTimeout(() => {
                showImprovedTooltip(e, card);
            }, 300);
        });

        cardElement.addEventListener('mouseleave', () => {
            clearTimeout(tooltipTimeout);
            hideImprovedTooltip();
        });

        cardElement.addEventListener('mousemove', (e) => {
            updateTooltipPosition(e);
        });
    }
    
    return cardElement;
}

let currentTooltip = null;

function showImprovedTooltip(event, card) {
    hideImprovedTooltip();

    const tooltip = document.createElement('div');
    tooltip.className = 'card-tooltip';
    tooltip.innerHTML = createImprovedTooltipContent(card);
    
    document.body.appendChild(tooltip);
    updateTooltipPosition(event);
    
    requestAnimationFrame(() => {
        tooltip.classList.add('show');
    });
    
    tooltip._isActive = true;
    currentTooltip = tooltip;
}

// CORRIGIR os stats do tooltip
function createImprovedTooltipContent(card) {
    return `
        <div class="tooltip-title">${card.nome}</div>
        <div class="tooltip-stats">
            <div class="stat-item">
                <span class="stat-name">Velocidade</span>
                <span class="stat-value">${card.stats.velocidade}</span>
            </div>
            <div class="stat-item">
                <span class="stat-name">Chute</span>
                <span class="stat-value">${card.stats.chute}</span>
            </div>
            <div class="stat-item">
                <span class="stat-name">Passe</span>
                <span class="stat-value">${card.stats.passe}</span>
            </div>
            <div class="stat-item">
                <span class="stat-name">Drible</span>
                <span class="stat-value">${card.stats.drible}</span>
            </div>
            <div class="stat-item">
                <span class="stat-name">Físico</span>
                <span class="stat-value">${card.stats.físico}</span>
            </div>
            <div class="stat-item">
                <span class="stat-name">Defesa</span>
                <span class="stat-value">${card.stats.defesa}</span>
            </div>
             <div class="stat-item">
                <span class="stat-name">Visão de Jogo</span>
                <span class="stat-value">${card.stats.visão_de_jogo}</span>
            </div>
        </div>
    `;
}

function updateTooltipPosition(event) {
    if (!currentTooltip) return;

    let x = event.pageX + 15;
    let y = event.pageY - 10;
    
    // Não sair da tela
    if (x + 220 > window.innerWidth) x = event.pageX - 235;
    if (y + 200 > window.innerHeight) y = event.pageY - 210;
    
    currentTooltip.style.left = x + 'px';
    currentTooltip.style.top = y + 'px';
}

function hideImprovedTooltip() {
    if (currentTooltip) {
        currentTooltip.remove();
        currentTooltip = null;
    }
}

// MANTER sua função original
function createStatsTooltip(card) {
    let statsHTML = '<div class="stats-tooltip">';
    for (const [stat, value] of Object.entries(card.stats)) {
        statsHTML += `<div class="stat-item">
            <span class="stat-name">${formatStatName(stat)}</span>
            <span class="stat-value">${value}</span>
        </div>`;
    }
    statsHTML += '</div>';
    return statsHTML;
}


// Formatar nome do stat
function formatStatName(stat) {
    const statMap = {
        'velocidade': 'VEL',
        'chute': 'CHU',
        'passe': 'PAS',
        'drible': 'DRI',
        'físico': 'FIS',
        'defesa': 'DEF',
        'visão_de_jogo': 'VJ'
    };
    return statMap[stat] || stat.toUpperCase();
}

// Seleciona stat aleatório
function selectRandomStat() {
    if (statNames.length > 0) {
        selectedStat = statNames[Math.floor(Math.random() * statNames.length)];
        updateUI();
        
        // Garantir que a música esteja tocando
        if (typeof obterSistemaMusica === 'function') {
            const sistema = obterSistemaMusica();
            if (!sistema.estaeTocando()) {
                sistema.tocar();
            }
        }
    }
}

// Seleciona uma carta
function selectCard(index) {
    if (!gameInProgress) return;
    
    if (index >= 0 && index < playerCards.length) {
        selectedCardIndex = index;
        renderCards();
        
        if (roundResultElement) {
            roundResultElement.textContent = `Carta selecionada: ${playerCards[index].nome}`;
        }
    }
}

// Joga uma rodada
async function playRound() {
    if (!gameInProgress) {
        initGame();
        return;
    }
    
    if (selectedCardIndex === null) {
        alert('Selecione uma carta primeiro!');
        return;
    }
    
    if (playRoundButton) playRoundButton.disabled = true;
    
    const playerCard = playerCards[selectedCardIndex];
    const iaCardIndex = Math.floor(Math.random() * iaCards.length);
    const iaCard = iaCards[iaCardIndex];
    
    // Mostrar tela de batalha
    await showBattleScreen(playerCard, iaCard);
    
    // Comparar stats
    const playerStat = playerCard.stats[selectedStat];
    const iaStat = iaCard.stats[selectedStat];
    
    let result = '';
    let resultClass = '';
    
    if (playerStat > iaStat) {
        playerScore++;
        result = `🎉 Você venceu! ${formatStatName(selectedStat)}: ${playerStat} vs ${iaStat}`;
        resultClass = 'victory';
    } else if (playerStat < iaStat) {
        iaScore++;
        result = `😞 Você perdeu! ${formatStatName(selectedStat)}: ${playerStat} vs ${iaStat}`;
        resultClass = 'defeat';
    } else {
        result = `🤝 Empate! ${formatStatName(selectedStat)}: ${playerStat} vs ${iaStat}`;
        resultClass = 'draw';
    }
    
    // Remover cartas usadas
    playerCards.splice(selectedCardIndex, 1);
    iaCards.splice(iaCardIndex, 1);
    
    selectedCardIndex = null;
    round++;
    
    if (roundResultElement) {
        roundResultElement.textContent = result;
        roundResultElement.className = `result-display ${resultClass}`;
    }
    
    updateUI();
    renderCards();
    
    // Verificar fim do jogo
    if (playerCards.length === 0 || iaCards.length === 0) {
        setTimeout(() => endGame(), 1500);
    } else {
        selectRandomStat();
        if (playRoundButton) playRoundButton.disabled = false;
    }
}

// Mostra tela de batalha
async function showBattleScreen(playerCard, iaCard) {
    return new Promise((resolve) => {
        if (!battleScreen) {
            resolve();
            return;
        }
        
        const playerBattleCard = document.getElementById('player-battle-card');
        const iaBattleCard = document.getElementById('ia-battle-card');
        
        if (playerBattleCard && iaBattleCard) {
            // Configurar cartas
            playerBattleCard.style.backgroundImage = `url('${playerCard.imagem}')`;
            iaBattleCard.style.backgroundImage = `url('${iaCard.imagem}')`;
            
            // Adicionar stats às cartas de batalha
            playerBattleCard.innerHTML = createStatsTooltip(playerCard);
            iaBattleCard.innerHTML = createStatsTooltip(iaCard);
            
            // Mostrar a tela de batalha
            battleScreen.style.display = 'flex';
            battleScreen.classList.add('show');
            
            // Animação de entrada
            setTimeout(() => {
                playerBattleCard.classList.add('player', 'show');
                iaBattleCard.classList.add('ia', 'show');
                
                // Efeito de brilho no stat comparado
                highlightComparedStat(playerCard, iaCard);
            }, 100);
            
            // Esconde após a animação
            setTimeout(() => {
                playerBattleCard.classList.remove('player', 'show');
                iaBattleCard.classList.remove('ia', 'show');
                battleScreen.classList.remove('show');
                battleScreen.style.display = 'none';
                resolve();
            }, 2500);
        } else {
            resolve();
        }
    });
}

// Destaca o stat que está sendo comparado
function highlightComparedStat(playerCard, iaCard) {
    const playerStats = document.querySelectorAll('#player-battle-card .stat-bar');
    const iaStats = document.querySelectorAll('#ia-battle-card .stat-bar');
    
    const targetStat = formatStatName(selectedStat);
    
    playerStats.forEach(stat => {
        const statName = stat.querySelector('.stat-name')?.textContent;
        if (statName === targetStat) {
            stat.style.animation = 'pulse 0.5s ease-in-out 3';
            stat.style.border = '2px solid #FFD700';
            stat.style.borderRadius = '5px';
            stat.style.padding = '2px';
        }
    });
    
    iaStats.forEach(stat => {
        const statName = stat.querySelector('.stat-name')?.textContent;
        if (statName === targetStat) {
            stat.style.animation = 'pulse 0.5s ease-in-out 3';
            stat.style.border = '2px solid #FFD700';
            stat.style.borderRadius = '5px';
            stat.style.padding = '2px';
        }
    });
}

// Finaliza o jogo
function endGame() {
    gameInProgress = false;
    
    let winner = '';
    if (playerScore > iaScore) {
        winner = 'jogador';
    } else if (iaScore > playerScore) {
        winner = 'ia';
    } else {
        winner = 'empate';
    }
    
    mostrarResultadoFinal(winner);
    salvarEstatisticas(winner);
    
    if (playRoundButton) {
        playRoundButton.textContent = 'Jogar Novamente';
        playRoundButton.disabled = false;
    }
}

// Mostra resultado final melhorado
function mostrarResultadoFinal(vencedor) {
    if (!gameResultElement) return;
    
    let mensagem = "";
    let classe = "";
    
    if (vencedor === "jogador") {
        mensagem = "🎉 Você Venceu! 🎉";
        classe = "victory";
    } else if (vencedor === "ia") {
        mensagem = "💔 Você Perdeu! 💔";
        classe = "defeat";
    } else {
        mensagem = "🤝 Empate! 🤝";
        classe = "draw";
    }
    
    gameResultElement.innerHTML = `
        <div class="resultado-final ${classe}">
            <h2>${mensagem}</h2>
            <div class="pontuacao-final">
                <div class="pontuacao-item">
                    <span class="jogador">Você</span>
                    <span class="pontos">${playerScore}</span>
                </div>
                <div class="vs">VS</div>
                <div class="pontuacao-item">
                    <span class="jogador">Oponente</span>
                    <span class="pontos">${iaScore}</span>
                </div>
            </div>
            <div class="botoes-resultado">
                <button class="btn-play" onclick="reiniciarJogo()">Jogar Novamente</button>
                <button class="back-btn" onclick="voltarParaMenu()">Menu Principal</button>
            </div>
        </div>
    `;
    
    gameResultElement.className = `result-box ${classe}`;
    gameResultElement.style.display = 'flex';
}

// Reinicia o jogo
function reiniciarJogo() {
    // Reset das pontuações e estado
    resetGameState();
    
    // Limpar resultado
    if (gameResultElement) {
        gameResultElement.style.display = 'none';
        gameResultElement.innerHTML = '';
    }
    
    // Resetar área de batalha
    if (battleScreen) {
        battleScreen.style.display = 'none';
        battleScreen.classList.remove('show');
    }
    
    // Limpar resultado da rodada
    if (roundResultElement) {
        roundResultElement.textContent = 'Selecione uma carta';
        roundResultElement.className = 'result-display';
    }
    
    // Resetar botão
    if (playRoundButton) {
        playRoundButton.textContent = 'Jogar Rodada';
        playRoundButton.disabled = false;
    }
    
    // Reinicializar jogo
    initGame();
    
    console.log('Jogo reiniciado!');
}

// Função para salvar estatísticas
function salvarEstatisticas(resultado) {
    try {
        let estatisticas = JSON.parse(localStorage.getItem("gameStats")) || {
            jogosRapidos: {
                total: 0,
                vitorias: 0,
                derrotas: 0,
                empates: 0
            }
        };
        
        estatisticas.jogosRapidos.total++;
        
        if (resultado === "jogador") {
            estatisticas.jogosRapidos.vitorias++;
        } else if (resultado === "ia") {
            estatisticas.jogosRapidos.derrotas++;
        } else {
            estatisticas.jogosRapidos.empates++;
        }
        
        localStorage.setItem("gameStats", JSON.stringify(estatisticas));
    } catch (error) {
        console.log("Erro ao salvar estatísticas:", error);
    }
}

// Exportar funções para uso global
window.voltarParaMenu = voltarParaMenu;
window.reiniciarJogo = reiniciarJogo;
window.mostrarResultadoFinal = mostrarResultadoFinal;

// Inicia o jogo quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar carregamento das cartas
    const checkCards = () => {
        if (typeof cartas !== 'undefined' && cartas.length > 0) {
            initGame();
        } else {
            setTimeout(checkCards, 100);
        }
    };
    checkCards();
});

// Animações CSS para a batalha
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    @keyframes playerAttack {
        0% { transform: translateX(0) scale(1); }
        50% { transform: translateX(50px) scale(1.1); }
        100% { transform: translateX(0) scale(1); }
    }
    
    @keyframes iaAttack {
        0% { transform: translateX(0) scale(1); }
        50% { transform: translateX(-50px) scale(1.1); }
        100% { transform: translateX(0) scale(1); }
    }
    
    .battle-card.player {
        animation: playerAttack 0.8s ease-in-out;
    }
    
    .battle-card.ia {
        animation: iaAttack 0.8s ease-in-out;
    }
    
    .battle-screen {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }
    
    .battle-screen.show {
        display: flex;
    }
    
    .battle-cards {
        display: flex;
        gap: 100px;
        align-items: center;
    }
    
    .vs {
        font-size: 3rem;
        color: white;
        font-weight: bold;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
    }
    
    .result-display.victory {
        color: #4CAF50;
        font-weight: bold;
    }
    
    .result-display.defeat {
        color: #f44336;
        font-weight: bold;
    }
    
    .result-display.draw {
        color: #FF9800;
        font-weight: bold;
    }
    
    .resultado-final {
        text-align: center;
        padding: 2rem;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
    }
    
    .resultado-final.victory {
        border: 3px solid #4CAF50;
        color: #4CAF50;
    }
    
    .resultado-final.defeat {
        border: 3px solid #f44336;
        color: #f44336;
    }
    
    .resultado-final.draw {
        border: 3px solid #FF9800;
        color: #FF9800;
    }
    
    .pontuacao-final {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 2rem;
        margin: 1rem 0;
        font-size: 1.5rem;
    }
    
    .pontuacao-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
    }
    
    .pontos {
        font-size: 2rem;
        font-weight: bold;
    }
    
    .botoes-resultado {
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 1.5rem;
    }
    
    .botoes-resultado button {
        padding: 0.8rem 1.5rem;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 1rem;
        transition: transform 0.2s;
    }
    
    .botoes-resultado button:hover {
        transform: scale(1.05);
    }
    
    .result-box {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 2000;
        display: none;
        justify-content: center;
        align-items: center;
    }
`;

document.head.appendChild(style);