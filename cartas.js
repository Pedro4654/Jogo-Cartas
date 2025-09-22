// Dados das cartas
const cartas = [
    {
        id: 1,
        nome: "Kaiser",
        imagem: "assets/carta1.png",
        stats: {
            velocidade: 80,
            chute: 99,
            passe: 75,
            drible: 85,
            físico: 80,
            defesa: 60,
            visão_de_jogo: 90
        }
    },
    {
        id: 2,
        nome: "Isagi",
        imagem: "assets/carta2.png",
        stats: {
            velocidade: 75,
            chute: 90,
            passe: 80,
            drible: 70,
            físico: 60,
            defesa: 75,
            visão_de_jogo: 99
        }
    },
    {
        id: 3,
        nome: "Aiku",
        imagem: "assets/carta3.png",
        stats: {
            velocidade: 70,
            chute: 70,
            passe: 85,
            drible: 60,
            físico: 95,
            defesa: 99,
            visão_de_jogo: 90
        }
    },
    {
        id: 4,
        nome: "Shidou",
        imagem: "assets/carta4.png",
        stats: {
            velocidade: 75,
            chute: 99,
            passe: 70,
            drible: 70,
            físico: 85,
            defesa: 50,
            visão_de_jogo: 70
        }
    },
    {
        id: 5,
        nome: "Kunigami",
        imagem: "assets/carta5.png",
        stats: {
            velocidade: 75,
            chute: 85,
            passe: 70,
            drible: 70,
            físico: 99,
            defesa: 80,
            visão_de_jogo: 70
        }
    },
    {
        id: 6,
        nome: "Barou",
        imagem: "assets/carta6.png",
        stats: {
            velocidade: 70,
            chute: 95,
            passe: 50,
            drible: 85,
            físico: 95,
            defesa: 30,
            visão_de_jogo: 60
        }
    },
    {
        id: 7,
        nome: "Chigiri",
        imagem: "assets/carta7.png",
        stats: {
            velocidade: 95,
            chute: 80,
            passe: 85,
            drible: 80,
            físico: 80,
            defesa: 50,
            visão_de_jogo: 70
        }
    },
    {
        id: 8,
        nome: "Bachira",
        imagem: "assets/carta8.png",
        stats: {
            velocidade: 80,
            chute: 90,
            passe: 80,
            drible: 99,
            físico: 50,
            defesa: 50,
            visão_de_jogo: 80
        }
    },
    {
        id: 9,
        nome: "Niko",
        imagem: "assets/carta9.png",
        stats: {
            velocidade: 75,
            chute: 75,
            passe: 85,
            drible: 70,
            físico: 80,
            defesa: 90,
            visão_de_jogo: 90
        }
    },
    {
        id: 10,
        nome: "Reo",
        imagem: "assets/carta10.png",
        stats: {
            velocidade: 70,
            chute: 80,
            passe: 90,
            drible: 80,
            físico: 75,
            defesa: 85,
            visão_de_jogo: 90
        }
    },
    {
        id: 11,
        nome: "Rin",
        imagem: "assets/carta11.png",
        stats: {
            velocidade: 95,
            chute: 99,
            passe: 85,
            drible: 90,
            físico: 75,
            defesa: 50,
            visão_de_jogo: 60
        }
    },
    {
        id: 12,
        nome: "Sae",
        imagem: "assets/carta12.png",
        stats: {
            velocidade: 80,
            chute: 95,
            passe: 99,
            drible: 99,
            físico: 60,
            defesa: 60,
            visão_de_jogo: 99
        }
    },
    // NOVAS CARTAS ADICIONADAS
    {
        id: 13,
        nome: "Lorenzo",
        imagem: "assets/carta13.png",
        stats: {
            velocidade: 80,
            chute: 70,
            passe: 90,
            drible: 80,
            físico: 50,
            defesa: 99,
            visão_de_jogo: 85
        }
    },
    {
        id: 14,
        nome: "Zantetsu",
        imagem: "assets/carta14.png",
        stats: {
            velocidade: 90,
            chute: 70,
            passe: 80,
            drible: 70,
            físico: 75,
            defesa: 40,
            visão_de_jogo: 30
        }
    },
    {
        id: 15,
        nome: "Aryu",
        imagem: "assets/carta15.png",
        stats: {
            velocidade: 60,
            chute: 65,
            passe: 85,
            drible: 50,
            físico: 80,
            defesa: 85,
            visão_de_jogo: 60
        }
    },
    {
        id: 16,
        nome: "Charles",
        imagem: "assets/carta16.png",
        stats: {
            velocidade: 75,
            chute: 70,
            passe: 99,
            drible: 70,
            físico: 60,
            defesa: 50,
            visão_de_jogo: 90
        }
    },
    {
        id: 17,
        nome: "Prince",
        imagem: "assets/carta17.png",
        stats: {
            velocidade: 90,
            chute: 95,
            passe: 85,
            drible: 80,
            físico: 99,
            defesa: 55,
            visão_de_jogo: 80
        }
    },
    {
        id: 18,
        nome: "Darai",
        imagem: "assets/carta18.png",
        stats: {
            velocidade: 80,
            chute: 60,
            passe: 65,
            drible: 50,
            físico: 70,
            defesa: 80,
            visão_de_jogo: 50
        }
    },
    {
        id: 19,
        nome: "Loki",
        imagem: "assets/carta19.png",
        stats: {
            velocidade: 99,
            chute: 90,
            passe: 80,
            drible: 80,
            físico: 50,
            defesa: 30,
            visão_de_jogo: 85
        }
    },
    {
        id: 20,
        nome: "Hiiragi",
        imagem: "assets/carta20.png",
        stats: {
            velocidade: 75,
            chute: 80,
            passe: 75,
            drible: 70,
            físico: 70,
            defesa: 70,
            visão_de_jogo: 80
        }
    },
    {
        id: 21,
        nome: "Otoya",
        imagem: "assets/carta21.png",
        stats: {
            velocidade: 90,
            chute: 85,
            passe: 70,
            drible: 70,
            físico: 80,
            defesa: 50,
            visão_de_jogo: 70
        }
    },
    {
        id: 22,
        nome: "Kurona",
        imagem: "assets/carta22.png",
        stats: {
            velocidade: 85,
            chute: 70,
            passe: 80,
            drible: 85,
            físico: 75,
            defesa: 80,
            visão_de_jogo: 80
        }
    },
    {
        id: 23,
        nome: "Hayate",
        imagem: "assets/carta23.png",
        stats: {
            velocidade: 70,
            chute: 60,
            passe: 85,
            drible: 75,
            físico: 70,
            defesa: 80,
            visão_de_jogo: 70
        }
    },
    {
        id: 24,
        nome: "Agi",
        imagem: "assets/carta24.png",
        stats: {
            velocidade: 80,
            chute: 75,
            passe: 70,
            drible: 80,
            físico: 80,
            defesa: 40,
            visão_de_jogo: 40
        }
    },
    {
        id: 25,
        nome: "Snuffy",
        imagem: "assets/carta25.png",
        stats: {
            velocidade: 80,
            chute: 90,
            passe: 99,
            drible: 80,
            físico: 80,
            defesa: 90,
            visão_de_jogo: 99
        }
    },
    {
        id: 26,
        nome: "Wakatsuki",
        imagem: "assets/carta26.png",
        stats: {
            velocidade: 70,
            chute: 60,
            passe: 80,
            drible: 70,
            físico: 50,
            defesa: 75,
            visão_de_jogo: 80
        }
    },
    {
        id: 27,
        nome: "Karasu",
        imagem: "assets/carta27.png",
        stats: {
            velocidade: 80,
            chute: 70,
            passe: 85,
            drible: 80,
            físico: 60,
            defesa: 80,
            visão_de_jogo: 90
        }
    },
    {
        id: 28,
        nome: "Hiori",
        imagem: "assets/carta28.png",
        stats: {
            velocidade: 80,
            chute: 75,
            passe: 90,
            drible: 70,
            físico: 60,
            defesa: 75,
            visão_de_jogo: 95
        }
    },
    {
        id: 29,
        nome: "Nagi",
        imagem: "assets/carta29.png",
        stats: {
            velocidade: 85,
            chute: 95,
            passe: 70,
            drible: 90,
            físico: 75,
            defesa: 40,
            visão_de_jogo: 60
        }
    },
{
        id: 30,
        nome: "Noa",
        imagem: "assets/carta30.png",
        stats: {
            velocidade: 90,
            chute: 99,
            passe: 80,
            drible: 80,
            físico: 90,
            defesa: 50,
            visão_de_jogo: 85
        }
    },
{
        id: 31,
        nome: "Lavinho",
        imagem: "assets/carta31.png",
        stats: {
            velocidade: 90,
            chute: 80,
            passe: 85,
            drible: 99,
            físico: 80,
            defesa: 40,
            visão_de_jogo: 80
        }
    },
];