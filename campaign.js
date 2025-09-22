// CAMPAIGN.JS COMPLETO E ATUALIZADO
console.log("campaign.js carregado!");

// Variáveis do modo campanha
let campaignData = {
    currentLevel: 0,
    unlockedLevels: 1,
    playerDeck: [],
    playerTeam: 0, // 0 = nenhum time selecionado, 1-5 = times
    levels: {
        1: { 
            completed: false, 
            team: "Manshine City",
            rewards: [17, 7, 29], 
            enemyDeck: [7, 10, 17, 24, 29, 20]
        },
        2: { 
            completed: false, 
            team: "Bastard München",
            rewards: [2, 1, 30], 
            enemyDeck: [1, 2, 5, 22, 28, 30]
        },
        3: { 
            completed: false, 
            team: "Ubers",
            rewards: [6, 25, 3], 
            enemyDeck: [3, 6, 13, 15, 25, 9]
        },
        4: { 
            completed: false, 
            team: "Barcha",
            rewards: [21, 31, 8], 
            enemyDeck: [8, 21, 31, 23, 18, 26]
        },
        5: { 
            completed: false, 
            team: "Paris X Gen",
            rewards: [ 4, 19, 11], 
            enemyDeck: [4, 11, 19, 16, 14, 27]
        }
    }
};

// Decks iniciais para cada time
const initialTeamDecks = {
    1: [7, 10, 17, 24, 29, 20], // Manshine City - Equilibrado
    2: [1, 2, 5, 22, 28, 30],  // Bastard München - Ofensivo
    3: [3, 6, 13, 15, 25, 9], // Ubers - Defensivo
    4: [8, 21, 31, 23, 18, 26],  // Barcha - Técnico
    5: [4, 11, 19, 16, 14, 27]   // Paris X Gen - Criativo
};

// Nomes dos times
const teamNames = {
    1: "Manshine City",
    2: "Bastard München", 
    3: "Ubers",
    4: "Barcha",
    5: "Paris X Gen"
};

// Descrições dos times
const teamDescriptions = {
    1: "Velocidade, Força e Treino",
    2: "Estratégia e disciplina tática", 
    3: "Defesa sólida e contra-ataques",
    4: "Posse de bola, passes rápidos e dribles",
    5: "Criatividade e improviso"
};

// Variáveis do jogo
let playerCards = [];
let enemyCards = [];
let round = 1;
let playerScore = 0;
let enemyScore = 0;
let selectedStat = '';
let selectedCardIndex = null;
let selectedRewardCard = null;
let selectedTeam = 0;
let currentBattleLevel = 0;

// Elementos do DOM
const campaignMenu = document.getElementById('campaign-menu');
const gameScreen = document.getElementById('game-screen');
const rewardScreen = document.getElementById('reward-screen');
const deckScreen = document.getElementById('deck-screen');
const teamSelectionScreen = document.getElementById('team-selection');
const battleScreen = document.getElementById('battle-screen');

// Elementos de UI
const deckCountElement = document.getElementById('deck-count');
const playerTeamNameElement = document.getElementById('player-team-name');
const currentTeamElement = document.getElementById('current-team');
const enemyTeamElement = document.getElementById('enemy-team');

// Elementos de jogo
const playerCardsContainer = document.getElementById('player-cards');
const enemyCardsContainer = document.getElementById('ia-cards');
const roundNumberElement = document.getElementById('round-number');
const selectedStatElement = document.getElementById('selected-stat');
const playRoundButton = document.getElementById('play-round');
const roundResultElement = document.getElementById('round-result');
const playerScoreElement = document.getElementById('player-score');
const enemyScoreElement = document.getElementById('ia-score');

// Obtém os nomes dos stats
let statNames = [];
if (typeof cartas !== 'undefined' && cartas.length > 0) {
    statNames = Object.keys(cartas[0].stats);
}

// Inicializa a campanha
function initCampaign() {
    console.log('Iniciando modo campanha...');
    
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
    
    loadCampaignProgress();
    
    // Verifica se o jogador já selecionou um time
    if (campaignData.playerTeam === 0) {
        showTeamSelection();
    } else {
        updateCampaignUI();
    }
    
    // Configura eventos dos nós de nível
    document.querySelectorAll('.level-node').forEach(node => {
        const level = parseInt(node.dataset.level);
        node.addEventListener('click', () => startLevel(level));
    });
    
    // Configura eventos de seleção de time
    document.querySelectorAll('.team-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.team-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            selectedTeam = parseInt(option.dataset.team);
        });
    });
    
    // Configura botão de jogar
    if (playRoundButton) {
        playRoundButton.addEventListener('click', playRound);
    }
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
            modo: "campanha",
            timestamp: new Date().getTime(),
            level: campaignData.currentLevel,
            pontuacaoJogador: playerScore,
            pontuacaoIA: enemyScore,
            rodadaAtual: round
        };
        localStorage.setItem("gameState", JSON.stringify(estadoJogo));
        saveCampaignProgress();
    } catch (error) {
        console.log("Erro ao salvar estado do jogo:", error);
    }
}

// Mostra tela de seleção de time
function showTeamSelection() {
    if (campaignMenu) campaignMenu.style.display = 'none';
    if (teamSelectionScreen) teamSelectionScreen.style.display = 'flex';
}

// Confirma a seleção de time
function confirmTeamSelection() {
    if (selectedTeam === 0) {
        alert('Por favor, selecione um time para começar!');
        return;
    }
    
    campaignData.playerTeam = selectedTeam;
    
    // Cria deck inicial baseado no time selecionado
    const initialDeckIds = initialTeamDecks[selectedTeam];
    campaignData.playerDeck = initialDeckIds.map(id => cartas.find(card => card.id === id)).filter(Boolean);
    
    // Garantir que a música esteja tocando
    if (typeof obterSistemaMusica === 'function') {
        const sistema = obterSistemaMusica();
        if (!sistema.estaeTocando()) {
            sistema.tocar();
        }
    }
    
    saveCampaignProgress();
    updateCampaignUI();
    
    if (teamSelectionScreen) teamSelectionScreen.style.display = 'none';
    if (campaignMenu) campaignMenu.style.display = 'block';
    
    alert(`${teamNames[selectedTeam]} selecionado com sucesso!\n${teamDescriptions[selectedTeam]}`);
}



// Atualiza a UI da campanha
function updateCampaignUI() {
    updateCampaignMap();
    updateDeckCount();
    if (playerTeamNameElement) {
        playerTeamNameElement.textContent = teamNames[campaignData.playerTeam] || "Nenhum";
    }
}

// Troca de time (reinicia progresso)
function changeTeam() {
    if (confirm('Ao trocar de time, todo o seu progresso será resetado. Tem certeza?')) {
        campaignData.playerTeam = 0;
        campaignData.playerDeck = [];
        campaignData.currentLevel = 0;
        campaignData.unlockedLevels = 1;
        
        // Reseta todos os níveis
        for (let i = 1; i <= 5; i++) {
            campaignData.levels[i].completed = false;
        }
        
        saveCampaignProgress();
        showTeamSelection();
    }
}

// Carrega o progresso salvo
function loadCampaignProgress() {
    const saved = localStorage.getItem('blueLockCampaign');
    if (saved) {
        try {
            campaignData = JSON.parse(saved);
            console.log('Progresso carregado:', campaignData);
        } catch (error) {
            console.log('Erro ao carregar progresso:', error);
        }
    }
}

// Salva o progresso
function saveCampaignProgress() {
    try {
        localStorage.setItem('blueLockCampaign', JSON.stringify(campaignData));
    } catch (error) {
        console.log('Erro ao salvar progresso:', error);
    }
}

// Atualiza o mapa da campanha
function updateCampaignMap() {
    document.querySelectorAll('.level-node').forEach(node => {
        const level = parseInt(node.dataset.level);
        const statusElement = node.querySelector('.level-status');
        
        if (!statusElement) return;
        
        node.classList.remove('locked', 'current', 'completed');
        
        if (level > campaignData.unlockedLevels) {
            node.classList.add('locked');
            statusElement.style.background = '#8B0000';
        } else if (level === campaignData.currentLevel) {
            node.classList.add('current');
            statusElement.style.background = '#6e8efb';
        } else if (campaignData.levels[level] && campaignData.levels[level].completed) {
            node.classList.add('completed');
            statusElement.style.background = '#4CAF50';
        } else {
            statusElement.style.background = '#FFA500';
        }
    });
}

// Atualiza contador do deck
function updateDeckCount() {
    if (deckCountElement) {
        deckCountElement.textContent = campaignData.playerDeck.length;
    }
}

// Inicia um nível específico
function startLevel(level) {
  

    if (level > campaignData.unlockedLevels) {
        alert('Este nível ainda está bloqueado!');
        return;
    }
    
    if (campaignData.playerDeck.length === 0) {
        alert('Você precisa ter cartas no seu deck!');
        return;
    }
    
    currentBattleLevel = level;
    campaignData.currentLevel = level;

    
    // Configurar cartas para a batalha
    playerCards = [...campaignData.playerDeck];
     encurrentBattleLevel = level;

     // Usar sempre o array definido em levels[level].enemyDeck
const enemyIds = campaignData.levels[level].enemyDeck;
enemyCards = enemyIds.map(id => cartas.find(c => c.id === id)).filter(Boolean);

console.log("DEBUG enemyCards IDs:", enemyCards.map(c => c.id));
    
    // Reset das pontuações
    playerScore = 0;
    enemyScore = 0;
    round = 1;
    selectedCardIndex = null;

      if (playRoundButton) {
    playRoundButton.disabled = false;
    playRoundButton.textContent = "Jogar Rodada";
  }
    
    // Atualizar UI do jogo
    if (currentTeamElement) currentTeamElement.textContent = `Nível ${level}`;
    if (enemyTeamElement) enemyTeamElement.textContent = campaignData.levels[level].team;
    
    // Mostrar tela de jogo
    if (campaignMenu) campaignMenu.style.display = 'none';
    if (gameScreen) gameScreen.style.display = 'block';
    
    updateGameUI();
    renderGameCards();
    selectRandomStat();
    
    console.log(`Iniciando nível ${level} contra ${campaignData.levels[level].team}`);
}

// Atualiza a UI do jogo
function updateGameUI() {
    if (roundNumberElement) roundNumberElement.textContent = round;
    if (playerScoreElement) playerScoreElement.textContent = playerScore;
    if (enemyScoreElement) enemyScoreElement.textContent = enemyScore;
    if (selectedStatElement) {
        selectedStatElement.textContent = `Status: ${formatStatName(selectedStat) || 'Aguardando...'}`;
    }
}

function renderGameCards() {
    // Cartas do jogador
    playerCardsContainer.innerHTML = '';
    playerCards.forEach((card, index) => {
        const cardElement = createCardElement(card, index === selectedCardIndex, false);
        cardElement.addEventListener('click', () => selectCard(index));
        playerCardsContainer.appendChild(cardElement);
    });

    // Cartas da IA — exatamente enemyCards.length versos
    enemyCardsContainer.innerHTML = '';
    for (let i = 0; i < enemyCards.length; i++) {
        const back = document.createElement('div');
        back.className = 'card ia-card';
        back.style.background = 'url("assets/fundo_carta.png") center/cover no-repeat';
        enemyCardsContainer.appendChild(back);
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
        updateGameUI();
    }
}

// Seleciona carta
function selectCard(index) {
    if (index >= 0 && index < playerCards.length && playerCards[index]) {
        selectedCardIndex = index;
        renderGameCards();
    }
}

// Joga uma rodada
async function playRound() {
    if (selectedCardIndex === null) {
        alert('Selecione uma carta primeiro!');
        return;
    }
    
    if (playRoundButton) playRoundButton.disabled = true;
    
    const playerCard = playerCards[selectedCardIndex];
    const iaCardIndex = Math.floor(Math.random() * enemyCards.length);
    const iaCard = enemyCards[iaCardIndex];
    
    // Mostrar batalha
    await showBattleScreen(playerCard, iaCard);
    
    // Comparar stats
    const playerStat = playerCard.stats[selectedStat];
    const iaStat = iaCard.stats[selectedStat];
    
    let result = '';
    if (playerStat > iaStat) {
        playerScore++;
        result = `Você venceu! ${formatStatName(selectedStat)}: ${playerStat} vs ${iaStat}`;
    } else if (playerStat < iaStat) {
        enemyScore++;
        result = `Você perdeu! ${formatStatName(selectedStat)}: ${playerStat} vs ${iaStat}`;
    } else {
        result = `Empate! ${formatStatName(selectedStat)}: ${playerStat} vs ${iaStat}`;
    }
    
    // Remover cartas usadas
    playerCards.splice(selectedCardIndex, 1);
    enemyCards.splice(iaCardIndex, 1);
    
    selectedCardIndex = null;
    round++;
    
    if (roundResultElement) roundResultElement.textContent = result;
    
    updateGameUI();
    renderGameCards();
    
    // Verificar fim do jogo
    if (playerCards.length === 0 || enemyCards.length === 0) {
        setTimeout(() => checkGameEnd(), 1000);
    } else {
        selectRandomStat();
        if (playRoundButton) playRoundButton.disabled = false;
    }
}

// Verifica fim do jogo
function checkGameEnd() {
    const victory = playerScore > enemyScore;
    
    if (victory) {
        // Vitória - marcar nível como completo e desbloquear próximo
        campaignData.levels[currentBattleLevel].completed = true;
        if (currentBattleLevel < 5 && campaignData.unlockedLevels <= currentBattleLevel) {
            campaignData.unlockedLevels = currentBattleLevel + 1;
        }
        
        saveCampaignProgress();
        showRewardScreen();
    } else {
        // Derrota - voltar ao menu da campanha
        if (!victory) {
        alert(`Você perdeu contra ${campaignData.levels[currentBattleLevel].team}!`);
          // Limpa seleção e texto de instrução
    selectedCardIndex = null;
    const roundResult = document.getElementById('round-result');
    if (roundResult) {
      roundResult.textContent = 'Selecione uma carta';
    }
    // Habilita botão de jogar
    const playBtn = document.getElementById('play-round');
    if (playBtn) playBtn.disabled = false;
  backToCampaignMenu();
    }
}}

// Habilita o botão de confirmar troca somente quando ambas seleções existirem
let selectedReplaceIndex = null;

function checkEnableConfirm() {
  const btn = document.getElementById('btn-confirm-reward');
  if (selectedRewardCard !== null && selectedReplaceIndex !== null) {
    btn.disabled = false;
  } else {
    btn.disabled = true;
  }
}


// Mostra a tela de recompensa com seleção e substituição
function showRewardScreen() {
  const campaignMenu = document.getElementById('campaign-menu');
  const rewardScreen = document.getElementById('reward-screen');
  const rewardContainer = document.getElementById('reward-cards');
  const replaceContainer = document.getElementById('replace-cards');
  const confirmBtn = document.getElementById('btn-confirm-reward');

  // Esconde menu e mostra reward
  campaignMenu.style.display = 'none';
  rewardScreen.style.display = 'flex';

  // Renderiza cartas de recompensa
  rewardContainer.innerHTML = '';
  selectedRewardCard = null;
  campaignData.levels[currentBattleLevel].rewards.forEach(id => {
    const card = cartas.find(c => c.id === id);
    const elem = createCardElement(card, false, false);
    elem.classList.add('reward-card');
    elem.dataset.cardId = card.id;
    elem.addEventListener('click', () => {
      document.querySelectorAll('.reward-card').forEach(c => c.classList.remove('selected'));
      elem.classList.add('selected');
      selectedRewardCard = card;
      checkEnableConfirm();
    });
    rewardContainer.appendChild(elem);
  });

  // Renderiza cartas do deck para substituição
  replaceContainer.innerHTML = '';
  selectedReplaceIndex = null;
  campaignData.playerDeck.forEach((card, idx) => {
    const elem = createCardElement(card, false, false);
    elem.classList.add('deck-replace-card');
    elem.addEventListener('click', () => {
      document.querySelectorAll('.deck-replace-card').forEach(c => c.classList.remove('selected'));
      elem.classList.add('selected');
      selectedReplaceIndex = idx;
      checkEnableConfirm();
    });
    replaceContainer.appendChild(elem);
  });

  // Inicializa botão confirmar
  confirmBtn.disabled = true;
  confirmBtn.onclick = () => {
  // Substitui no deck
  campaignData.playerDeck[selectedReplaceIndex] = selectedRewardCard;
  saveCampaignProgress();

  // Marca nível completo e desbloqueia próximo
  campaignData.levels[currentBattleLevel].completed = true;
  if (currentBattleLevel < 5) {
    campaignData.unlockedLevels = Math.max(campaignData.unlockedLevels, currentBattleLevel + 1);
  }

  // Fecha reward screen
  rewardScreen.style.display = 'none';

  // Inicia próximo nível imediatamente
  if (currentBattleLevel < 5) {
    startLevel(currentBattleLevel + 1);
  } else {
    alert('Campanha concluída!');
    backToCampaignMenu();
  }
};}

// Calcula total de stats
function calculateTotalStats(card) {
    return Object.values(card.stats).reduce((total, stat) => total + stat, 0);
}

// Seleciona carta de recompensa
function selectRewardCard() {
    if (!selectedRewardCard) {
        alert('Selecione uma carta primeiro!');
        return;
    }
    
    // Verificar se a carta já existe no deck
    const existingCard = campaignData.playerDeck.find(card => card.id === selectedRewardCard.id);
    
    if (existingCard) {
        alert('Você já possui esta carta!');
        return;
    }
    
    campaignData.playerDeck.push(selectedRewardCard);
    saveCampaignProgress();
    
    alert(`Você adicionou **${selectedRewardCard.nome}** ao seu deck!\nTotal de Stats: ${calculateTotalStats(selectedRewardCard)}`);
    
    selectedRewardCard = null;
    backToCampaignMenu();
}

// Volta para o menu da campanha
function backToCampaignMenu() {
    if (gameScreen) gameScreen.style.display = 'none';
    if (rewardScreen) rewardScreen.style.display = 'none';
    if (deckScreen) deckScreen.style.display = 'none';
    if (campaignMenu) campaignMenu.style.display = 'block';
    
    updateCampaignUI();
}

// Visualiza o deck
function viewDeck() {
  const campaignMenu = document.getElementById('campaign-menu');
  const deckScreen = document.getElementById('deck-screen');
  const deckContainer = document.getElementById('deck-cards');

  campaignMenu.style.display = 'none';
  deckScreen.style.display = 'flex';

  // Limpa e renderiza as cartas do deck
  deckContainer.innerHTML = '';
  campaignData.playerDeck.forEach(card => {
    const elem = createCardElement(card, false, false);
    deckContainer.appendChild(elem);
  });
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
            
            // Adicionar stats
            playerBattleCard.innerHTML = createStatsTooltip(playerCard);
            iaBattleCard.innerHTML = createStatsTooltip(iaCard);
            
            // Mostrar tela
            battleScreen.style.display = 'flex';
            battleScreen.classList.add('show');
            
            // Animações
            setTimeout(() => {
                playerBattleCard.classList.add('player', 'show');
                iaBattleCard.classList.add('ia', 'show');
                highlightComparedStat(playerCard, iaCard);
            }, 100);
            
            // Esconder após animação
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

// Destaca stat comparado
function highlightComparedStat(playerCard, iaCard) {
    const playerStats = document.querySelectorAll('#player-battle-card .stat-bar');
    const iaStats = document.querySelectorAll('#ia-battle-card .stat-bar');
    
    const targetStat = formatStatName(selectedStat);
    
    playerStats.forEach(stat => {
        const statName = stat.querySelector('.stat-name')?.textContent;
        if (statName === targetStat) {
            stat.style.animation = 'pulse 0.5s ease-in-out 3';
            stat.style.border = '2px solid #FFD700';
        }
    });
    
    iaStats.forEach(stat => {
        const statName = stat.querySelector('.stat-name')?.textContent;
        if (statName === targetStat) {
            stat.style.animation = 'pulse 0.5s ease-in-out 3';
            stat.style.border = '2px solid #FFD700';
        }
    });
}

// Função para resetar progresso (desenvolvimento/teste)
function resetCampaign() {
    if (confirm('Tem certeza que deseja resetar todo o progresso da campanha?')) {
        localStorage.removeItem('blueLockCampaign');
        location.reload();
    }
}

// Exportar funções principais
window.voltarParaMenu = voltarParaMenu;
window.confirmTeamSelection = confirmTeamSelection;
window.backToCampaignMenu = backToCampaignMenu;
window.changeTeam = changeTeam;
window.viewDeck = viewDeck;
window.selectRewardCard = selectRewardCard;
window.resetCampaign = resetCampaign;

// Inicialização automática
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar carregamento das cartas
    const checkCards = () => {
        if (typeof cartas !== 'undefined' && cartas.length > 0) {
            initCampaign();
        } else {
            setTimeout(checkCards, 100);
        }
    };
    checkCards();
});

// Estilos CSS para animações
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
    
    .card.reward-card.selected {
        border: 3px solid #FFD700;
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
    }
`;

document.head.appendChild(style);