console.log("config-melhorado.js carregado!");

document.addEventListener("DOMContentLoaded", () => {
    // Elementos do modal de configurações
    const btnConfig = document.getElementById("btn-config");
    const modalConfig = document.getElementById("modal-config");
    const fecharConfig = document.getElementById("fechar-config");
    const categorias = document.querySelectorAll(".config-categoria");
    const secoes = document.querySelectorAll(".config-secao");

    // Controles de áudio
    const volumeSlider = document.getElementById("volume-musica");
    const valorVolume = document.getElementById("valor-volume");

    // Controles de vídeo
    const brilhoSlider = document.getElementById("brilho-tela");
    const valorBrilho = document.getElementById("valor-brilho");

    // Abrir modal de configurações
    btnConfig?.addEventListener("click", () => {
        modalConfig.style.display = "flex";
        carregarConfiguracoes();
    });

    // Fechar modal de configurações
    fecharConfig?.addEventListener("click", () => {
        modalConfig.style.display = "none";
    });

    // Fechar modal clicando fora
    modalConfig?.addEventListener("click", (e) => {
        if (e.target === modalConfig) {
            modalConfig.style.display = "none";
        }
    });

    // Fechar modal com ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalConfig.style.display === "flex") {
            modalConfig.style.display = "none";
        }
    });

    // Navegação entre categorias
    categorias.forEach(categoria => {
        categoria.addEventListener("click", () => {
            const categoriaNome = categoria.getAttribute("data-categoria");
            
            // Remove ativo de todas as categorias
            categorias.forEach(cat => cat.classList.remove("ativo"));
            // Adiciona ativo à categoria clicada
            categoria.classList.add("ativo");
            
            // Remove ativo de todas as seções
            secoes.forEach(secao => secao.classList.remove("ativo"));
            // Mostra a seção correspondente
            const secaoAlvo = document.getElementById(`secao-${categoriaNome}`);
            if (secaoAlvo) {
                secaoAlvo.classList.add("ativo");
            }
        });
    });

    // Controle de volume da música
    volumeSlider?.addEventListener("input", (e) => {
        const volume = parseInt(e.target.value);
        valorVolume.textContent = volume;
        
        // Atualizar sistema de música global
        if (window.atualizarVolumeMusica) {
            window.atualizarVolumeMusica(volume);
        } else {
            // Fallback para sistema local
            const audio = document.getElementById("musica-fundo");
            if (audio) {
                audio.volume = volume / 100;
            }
        }
        
        salvarConfiguracoes();
    });

    // Controle de brilho da tela
    brilhoSlider?.addEventListener("input", (e) => {
        const brilho = parseInt(e.target.value);
        valorBrilho.textContent = brilho;
        
        // Aplicar filtro de brilho ao body
        document.body.style.filter = `brightness(${brilho}%)`;
        
        salvarConfiguracoes();
    });

    // Modal de ajuda (tutorial)
    const abrirAjudaBtn = document.getElementById("abrir-ajuda");
    abrirAjudaBtn?.addEventListener("click", () => {
        // Mudar para a seção de ajuda
        categorias.forEach(cat => cat.classList.remove("ativo"));
        secoes.forEach(secao => secao.classList.remove("ativo"));
        
        const ajudaCategoria = document.querySelector('[data-categoria="ajuda"]');
        const ajudaSecao = document.getElementById("secao-ajuda");
        
        if (ajudaCategoria && ajudaSecao) {
            ajudaCategoria.classList.add("ativo");
            ajudaSecao.classList.add("ativo");
        }
        
        // Abrir modal de configurações
        modalConfig.style.display = "flex";
    });

    // Função para carregar configurações salvas
    function carregarConfiguracoes() {
        try {
            const configuracoes = JSON.parse(localStorage.getItem("gameSettings")) || {};
            
            // Carregar volume
            if (configuracoes.volumeMusica !== undefined) {
                if (volumeSlider) volumeSlider.value = configuracoes.volumeMusica;
                if (valorVolume) valorVolume.textContent = configuracoes.volumeMusica;
                
                // Aplicar volume
                if (window.atualizarVolumeMusica) {
                    window.atualizarVolumeMusica(configuracoes.volumeMusica);
                }
            } else {
                // Valores padrão
                if (volumeSlider) volumeSlider.value = 40;
                if (valorVolume) valorVolume.textContent = 40;
            }
            
            // Carregar brilho
            if (configuracoes.brilhoTela !== undefined) {
                if (brilhoSlider) brilhoSlider.value = configuracoes.brilhoTela;
                if (valorBrilho) valorBrilho.textContent = configuracoes.brilhoTela;
                
                // Aplicar brilho
                document.body.style.filter = `brightness(${configuracoes.brilhoTela}%)`;
            } else {
                // Valores padrão
                if (brilhoSlider) brilhoSlider.value = 100;
                if (valorBrilho) valorBrilho.textContent = 100;
                document.body.style.filter = "brightness(100%)";
            }
            
        } catch (error) {
            console.log("Erro ao carregar configurações:", error);
            // Aplicar valores padrão em caso de erro
            if (volumeSlider) volumeSlider.value = 40;
            if (valorVolume) valorVolume.textContent = 40;
            if (brilhoSlider) brilhoSlider.value = 100;
            if (valorBrilho) valorBrilho.textContent = 100;
            document.body.style.filter = "brightness(100%)";
        }
    }

    // Função para salvar configurações
    function salvarConfiguracoes() {
        try {
            const configuracoes = {
                volumeMusica: parseInt(volumeSlider?.value || 70),
                brilhoTela: parseInt(brilhoSlider?.value || 80),
                timestamp: new Date().getTime()
            };
            
            localStorage.setItem("gameSettings", JSON.stringify(configuracoes));
        } catch (error) {
            console.log("Erro ao salvar configurações:", error);
        }
    }

    // Função para aplicar configurações em todas as páginas
    function aplicarConfiguracoes() {
        carregarConfiguracoes();
    }

    // Aplicar configurações na inicialização
    setTimeout(aplicarConfiguracoes, 100);

    // Exportar funções para uso global
    window.carregarConfiguracoes = carregarConfiguracoes;
    window.salvarConfiguracoes = salvarConfiguracoes;
    window.aplicarConfiguracoes = aplicarConfiguracoes;
});

// Função específica para atualizar brilho (para uso em outras páginas)
function atualizarBrilhoTela(valor) {
    document.body.style.filter = `brightness(${valor}%)`;
    
    const valorDisplay = document.getElementById("valor-brilho");
    if (valorDisplay) {
        valorDisplay.textContent = valor;
    }
    
    // Salvar configuração
    try {
        let configuracoes = JSON.parse(localStorage.getItem("gameSettings")) || {};
        configuracoes.brilhoTela = valor;
        localStorage.setItem("gameSettings", JSON.stringify(configuracoes));
    } catch (error) {
        console.log("Erro ao salvar brilho:", error);
    }
}

// Função para aplicar configurações salvas automaticamente
function aplicarConfiguracoesSalvas() {
    try {
        const configuracoes = JSON.parse(localStorage.getItem("gameSettings"));
        if (configuracoes) {
            // Aplicar brilho
            if (configuracoes.brilhoTela !== undefined) {
                document.body.style.filter = `brightness(${configuracoes.brilhoTela}%)`;
            }
            
            // Aplicar volume se sistema de música estiver disponível
            if (configuracoes.volumeMusica !== undefined && window.atualizarVolumeMusica) {
                window.atualizarVolumeMusica(configuracoes.volumeMusica);
            }
        }
    } catch (error) {
        console.log("Erro ao aplicar configurações salvas:", error);
    }
}

// Aplicar configurações automaticamente quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(aplicarConfiguracoesSalvas, 200);
});

// Exportar para uso global
window.atualizarBrilhoTela = atualizarBrilhoTela;
window.aplicarConfiguracoesSalvas = aplicarConfiguracoesSalvas;