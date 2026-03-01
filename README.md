
Jogo de Cartas em JavaScript – Puzzle/Card Game

 Descrição do Projeto

Este projeto consiste em um jogo de cartas desenvolvido em JavaScript puro, com foco em lógica de programação, manipulação de estado e construção de componentes dinâmicos no navegador. A aplicação foi construída sem o uso de frameworks, utilizando apenas JavaScript, HTML5 e CSS3, com o objetivo de aprofundar o domínio da linguagem e da arquitetura de aplicações front-end baseadas em estado.

O sistema simula mecânicas clássicas de jogos de cartas, incluindo compra, descarte, ativação de poderes e progressão, exigindo controle rigoroso de regras internas, fluxo de turnos e atualização dinâmica da interface.

O projeto foi idealizado como um exercício avançado de estruturação lógica e organização de código no front-end, priorizando clareza, separação de responsabilidades e manutenção da consistência do estado da aplicação.



 Objetivos Técnicos

O desenvolvimento teve como principais objetivos:

* Consolidar fundamentos avançados de JavaScript
* Trabalhar com gerenciamento de estado manual
* Manipular o DOM de forma eficiente
* Criar mecânicas baseadas em regras condicionais complexas
* Estruturar componentes reutilizáveis sem framework
* Simular arquitetura modular em ambiente vanilla JS



 Arquitetura e Estrutura

O projeto segue uma organização baseada em separação lógica de responsabilidades:

* Camada de lógica do jogo: regras, validações e controle de fluxo
* Camada de estado: controle de cartas, baralho, descarte e jogador
* Camada de renderização: atualização dinâmica da interface via DOM
* Camada de interação: eventos e ações do usuário

A aplicação opera com atualização reativa manual, onde qualquer alteração no estado do jogo dispara uma nova renderização dos elementos necessários.



 Mecânicas Implementadas

* Sistema de compra de cartas a partir de um baralho embaralhado
* Sistema de descarte com controle de pilha
* Ativação de cartas com efeitos específicos
* Sistema de poderes com regras condicionais
* Controle de turnos
* Atualização dinâmica da interface
* Validação de ações inválidas
* Progressão baseada em eventos internos



 Tecnologias Utilizadas

* JavaScript (ES6+)
* HTML5
* CSS3

Não foram utilizados frameworks ou bibliotecas externas, reforçando o domínio da linguagem base e da manipulação direta do DOM.



 Conceitos Aplicados

* Manipulação de arrays e objetos complexos
* Estruturação de lógica condicional
* Controle de fluxo baseado em eventos
* Modularização de funções
* Encapsulamento de regras do jogo
* Sincronização entre estado interno e interface
* Organização semântica de código



 Desafios Técnicos Enfrentados

Durante o desenvolvimento, os principais desafios envolveram:

* Garantir consistência do estado do jogo após múltiplas interações
* Evitar duplicação de lógica entre renderização e regras internas
* Organizar o código de forma escalável sem utilizar frameworks
* Controlar efeitos encadeados entre cartas e poderes

A solução adotada foi centralizar o controle do estado em funções específicas e desacoplar regras da renderização sempre que possível.



 Possíveis Evoluções Futuras

* Implementação de modo multiplayer
* Sistema de pontuação persistente
* Integração com backend para ranking
* Refatoração para arquitetura baseada em componentes
* Implementação de testes automatizados
* Conversão para framework como React ou Vue



 Contexto do Projeto

Projeto acadêmico desenvolvido com foco em aprimoramento da lógica de programação e aprofundamento em JavaScript puro. Representa um exercício estruturado de construção de sistema interativo sem dependência de bibliotecas externas.
