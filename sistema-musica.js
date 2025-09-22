// Sistema de Música Global para Blue Lock
console.log("sistema-musica.js carregado!");

// Classe para gerenciar música globalmente
class SistemaMusicaGlobal {
    constructor() {
        this.audio = null;
        this.volumeAtual = 70;
        this.musicaTocando = false;
        this.arquivoMusica = "audio/BLUELOCK.mp3"; // Caminho para o arquivo de música
        this.inicializar();
    }

    inicializar() {
        // Buscar elemento de áudio existente ou criar um novo
        this.audio = document.getElementById("musica-fundo");
        
        if (!this.audio) {
            this.criarElementoAudio();
        }

        // Carregar configurações salvas
        this.carregarConfiguracoes();
        
        // Configurar eventos
        this.configurarEventos();
        
        // Tentar iniciar música
        this.tentarIniciarMusica();
    }

    criarElementoAudio() {
        this.audio = document.createElement("audio");
        this.audio.id = "musica-fundo";
        this.audio.src = this.arquivoMusica;
        this.audio.loop = true;
        this.audio.preload = "auto";
        document.body.appendChild(this.audio);
    }

    configurarEventos() {
        if (!this.audio) return;

        // Evento quando a música carrega
        this.audio.addEventListener("loadeddata", () => {
            console.log("Música carregada e pronta para tocar");
        });

        // Evento quando a música começa
        this.audio.addEventListener("play", () => {
            this.musicaTocando = true;
            console.log("Música iniciada");
        });

        // Evento quando a música pausa
        this.audio.addEventListener("pause", () => {
            this.musicaTocando = false;
            console.log("Música pausada");
        });

        // Evento de erro
        this.audio.addEventListener("error", (e) => {
            console.error("Erro ao carregar música:", e);
        });

        // Salvar estado quando a página for fechada
        window.addEventListener("beforeunload", () => {
            this.salvarEstado();
        });

        // Event listener para primeiro clique (necessário para autoplay em alguns browsers)
        document.addEventListener("click", () => {
            if (!this.musicaTocando) {
                this.tocar();
            }
        }, { once: true });
    }

    tentarIniciarMusica() {
        if (!this.audio) return;

        // Tentar reproduzir automaticamente
        const playPromise = this.audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.musicaTocando = true;
                console.log("Música iniciada automaticamente");
            }).catch(error => {
                console.log("Autoplay bloqueado pelo navegador:", error);
                // A música será iniciada no primeiro clique do usuário
            });
        }
    }

    tocar() {
        if (this.audio && this.audio.paused) {
            const playPromise = this.audio.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.musicaTocando = true;
                }).catch(error => {
                    console.error("Erro ao tocar música:", error);
                });
            }
        }
    }

    pausar() {
        if (this.audio && !this.audio.paused) {
            this.audio.pause();
            this.musicaTocando = false;
        }
    }

    alternarReproducao() {
        if (this.musicaTocando) {
            this.pausar();
        } else {
            this.tocar();
        }
    }

    definirVolume(volume) {
        if (this.audio) {
            this.volumeAtual = Math.max(0, Math.min(100, volume));
            this.audio.volume = this.volumeAtual / 100;
            this.salvarConfiguracoes();
        }
    }

    obterVolume() {
        return this.volumeAtual;
    }

    estaeTocando() {
        return this.musicaTocando && this.audio && !this.audio.paused;
    }

    carregarConfiguracoes() {
        try {
            const configuracoes = JSON.parse(localStorage.getItem("gameSettings"));
            if (configuracoes && configuracoes.volumeMusica !== undefined) {
                this.definirVolume(configuracoes.volumeMusica);
            }
        } catch (error) {
            console.log("Erro ao carregar configurações de música:", error);
        }
    }

    salvarConfiguracoes() {
        try {
            let configuracoes = JSON.parse(localStorage.getItem("gameSettings")) || {};
            configuracoes.volumeMusica = this.volumeAtual;
            configuracoes.musicaTocando = this.musicaTocando;
            localStorage.setItem("gameSettings", JSON.stringify(configuracoes));
        } catch (error) {
            console.log("Erro ao salvar configurações de música:", error);
        }
    }

    salvarEstado() {
        this.salvarConfiguracoes();
    }

    // Método para sincronizar com controles de UI
    sincronizarComUI() {
        const volumeSlider = document.getElementById("volume-musica");
        const valorVolume = document.getElementById("valor-volume");
        
        if (volumeSlider) {
            volumeSlider.value = this.volumeAtual;
            
            // Adicionar event listener se ainda não existir
            if (!volumeSlider.hasAttribute("data-listener-adicionado")) {
                volumeSlider.addEventListener("input", (e) => {
                    this.definirVolume(parseInt(e.target.value));
                    if (valorVolume) {
                        valorVolume.textContent = e.target.value;
                    }
                });
                volumeSlider.setAttribute("data-listener-adicionado", "true");
            }
        }
        
        if (valorVolume) {
            valorVolume.textContent = this.volumeAtual;
        }
    }
}

// Instância global do sistema de música
let sistemaMusicaGlobal = null;

// Função para inicializar o sistema (chamada por todas as páginas)
function inicializarSistemaMusica() {
    if (!sistemaMusicaGlobal) {
        sistemaMusicaGlobal = new SistemaMusicaGlobal();
    }
    return sistemaMusicaGlobal;
}

// Função para obter a instância do sistema
function obterSistemaMusica() {
    return sistemaMusicaGlobal || inicializarSistemaMusica();
}

// Funções de conveniência para usar nas páginas
function atualizarVolumeMusica(valor) {
    const sistema = obterSistemaMusica();
    sistema.definirVolume(valor);
}

function alternarMusica() {
    const sistema = obterSistemaMusica();
    sistema.alternarReproducao();
}

function musicaEstaeTocando() {
    const sistema = obterSistemaMusica();
    return sistema.estaeTocando();
}

// Inicialização automática quando o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
    // Pequeno delay para garantir que outros scripts tenham carregado
    setTimeout(() => {
        inicializarSistemaMusica();
        
        // Sincronizar com UI se existir
        if (sistemaMusicaGlobal) {
            sistemaMusicaGlobal.sincronizarComUI();
        }
    }, 100);
});

// Exportar para uso global
window.SistemaMusicaGlobal = SistemaMusicaGlobal;
window.sistemaMusicaGlobal = sistemaMusicaGlobal;
window.inicializarSistemaMusica = inicializarSistemaMusica;
window.obterSistemaMusica = obterSistemaMusica;
window.atualizarVolumeMusica = atualizarVolumeMusica;
window.alternarMusica = alternarMusica;
window.musicaEstaeTocando = musicaEstaeTocando;