// Carrega todos os dados dos JSONs
const gameData = {
    acao: {
        "1": [
            {"item": "Você tropeça em uma raiz", "descricao": "Você está caminhando pela floresta e, de repente, tropeça em uma raiz escondida. Sua ação é interrompida. Como você vai se equilibrar ou evitar cair?"},
            {"item": "A lâmpada de óleo apaga", "descricao": "Durante a exploração de uma caverna escura, sua lâmpada de óleo se apaga. Você está em total escuridão. Como você vai reacendê-la ou encontrar uma saída?"},
            {"item": "Você encontra um buraco no chão", "descricao": "Ao caminhar, você dá um passo em falso e cai em um pequeno buraco. Ele não é muito profundo, mas você precisa decidir como sair dele sem se machucar."},
            {"item": "Uma folha espinhosa gruda em sua roupa", "descricao": "Você passa por um arbusto e uma folha espinhosa se prende em sua roupa. O que você faz para removê-la sem se ferir?"},
            {"item": "Barulho estranho vindo da floresta", "descricao": "Você ouve um barulho estranho vindo da floresta à sua esquerda. Não parece ser um animal comum. Você investiga ou se afasta?"},
            {"item": "Você perde a direção em um labirinto", "descricao": "Você está em um labirinto de corredores e acaba se perdendo. Como você vai decidir qual caminho seguir ou encontrar a saída?"},
            {"item": "Uma folha de papel que caiu do bolso", "descricao": "Enquanto você corre, uma folha de papel cai do seu bolso. Ela parece importante, mas você não tem tempo para pegá-la agora. Vai buscar a folha ou continuar?"},
            {"item": "Você escorrega em uma pedra escorregadia", "descricao": "Você está cruzando um riacho e escorrega em uma pedra molhada. Você está prestes a cair na água gelada! Como você tenta se segurar?"},
            {"item": "Você encontra uma pequena criatura", "descricao": "Uma pequena criatura, como um roedor ou inseto, aparece na sua frente. Ela parece estar bloqueando seu caminho. Você tenta afastá-la ou seguir por outro caminho?"},
            {"item": "O vento começa a aumentar", "descricao": "O vento começa a ficar mais forte enquanto você caminha pelas colinas. Há sinais de uma tempestade se aproximando. Você tenta encontrar abrigo ou continuar sua jornada?"}
        ],
        "2": [
            {"item": "Você é atingido por uma pedra", "descricao": "Uma pedra grande rola de uma colina e acerta você no ombro, causando dor. Aparentemente, foi um acidente, mas você pode ficar mais ferido. Como reage a essa situação?"},
            {"item": "Você fica preso em uma teia de aranha", "descricao": "Ao caminhar, você se vê preso em uma teia de aranha gigante. Está visivelmente em um local muito perigoso. Como você se solta rapidamente e o que faz em seguida?"},
            {"item": "Um grupo de goblins surge de repente", "descricao": "De repente, um grupo de goblins aparece do nada, bloqueando o seu caminho. Eles parecem hostis e prontos para atacar. O que você faz para se defender ou fugir?"},
            {"item": "A ponte quebra sob seu peso", "descricao": "Você está atravessando uma ponte estreita e enfraquecida, e de repente ela começa a se quebrar. Como você vai atravessar ou escapar antes que a ponte desabe completamente?"},
            {"item": "Você encontra uma fechadura antiga e complicada", "descricao": "Uma porta de ferro antiga à sua frente está trancada por uma fechadura extremamente complexa. Você pode tentar forçá-la ou buscar uma chave. O que você faz?"},
            {"item": "Você sente a presença de um monstro por perto", "descricao": "Você sente um arrepio na espinha, uma sensação de estar sendo observado. Você olha ao redor, mas não vê nada. Como você investiga a área ou se prepara para o perigo?"},
            {"item": "Seu mapa está rasgado", "descricao": "Enquanto você tenta se orientar, percebe que seu mapa está rasgado e difícil de ler. Isso torna a navegação muito mais difícil. O que você faz para encontrar a direção correta?"},
            {"item": "A caverna começa a desmoronar", "descricao": "Enquanto você explora uma caverna, começa a ouvir estalos vindo do teto. De repente, pedras começam a cair ao seu redor. Você precisa escapar rapidamente! Como você faz isso?"},
            {"item": "Você encontra uma armadilha", "descricao": "Você vê um brilho metálico e percebe que está prestes a pisar em uma armadilha. Ela pode ser uma lâmina afiada ou um mecanismo de pressão. Como você desarma ou evita a armadilha?"},
            {"item": "Você cai em um buraco profundo", "descricao": "Você cai em um buraco profundo, que parece ser uma armadilha escondida. Não há muito espaço para se mover, e a queda causou alguns danos. Como você vai sair?"}
        ],
        "3": [
            {"item": "Inimigos surtem em uma emboscada", "descricao": "Você e seu grupo são surpreendidos por uma emboscada. Inimigos surgem de todas as direções. Você precisa decidir rapidamente: atacar, se defender ou tentar escapar?"},
            {"item": "O teto desaba na masmorra", "descricao": "Você está em uma masmorra quando de repente o teto começa a desabar. As pedras caem ao seu redor, criando um cenário de caos. Como você encontra uma forma de escapar ou se proteger?"},
            {"item": "Você fica sem comida e água", "descricao": "Seu suprimento de comida e água acabou. O deserto ou a floresta selvagem é vasto e inexplorado. Como você vai encontrar comida e água agora?"},
            {"item": "Uma criatura mística aparece e desafia você", "descricao": "De repente, uma criatura mística aparece diante de você. Ela pede um desafio: um combate, um quebra-cabeça, ou uma prova de valor. Como você responde?"}
        ]
    },
    armadilha: {
        "1": [
            {"item": "Flechas Mágicas", "descricao": "Você entra em uma sala silenciosa, mas ao pisar em uma pedra no chão, uma série de flechas mágicas é disparada das paredes. Elas se desintegram antes de atingir o alvo, mas não sem deixar uma marca luminosa que causa dano radiante. As flechas mágicas causam 2d6 de dano radiante."},
            {"item": "Teia de Fogo", "descricao": "Enquanto você atravessa uma sala aparentemente tranquila, teias de fogo se estendem do teto, prontas para se ativar com o peso de qualquer intruso. Se ativada, as teias vão lançar fogo flamejante que causa 3d6 de dano em área."},
            {"item": "Túmulo Caindo", "descricao": "Ao abrir um sarcófago em um antigo templo, um grande túmulo preso por cordas começa a cair, criando uma pressão crescente. Atrapalha quem estiver perto, esmagando tudo em seu caminho. Causa 4d6 de dano quando colide com um jogador ou com o chão."}
        ],
        "2": [
            {"item": "Sala da Ilusão Mortal", "descricao": "Ao entrar em uma nova sala, tudo parece normal... até que portas ilusórias se abrem, revelando corredores ocultos cheios de armadilhas de lâminas afiadas. As lâminas caem do teto e giram, causando 2d6 de dano cortante."},
            {"item": "Explosão de Cristais", "descricao": "O chão da sala está coberto por cristais brilhantes, e ao pisar em um deles, uma explosão de cristais afiados é disparada. Causa 3d6 de dano cortante e pode cegar temporariamente."},
            {"item": "Porta da Destruição", "descricao": "Você encontra uma porta imensa com um painel antigo. Se a porta for aberta, uma enorme rocha esférica rolará em direção ao intruso, esmagando tudo em seu caminho. Causa 5d6 de dano esmagador."}
        ],
        "3": [
            {"item": "Lâmina Fantasma", "descricao": "Uma lâmina invisível e fantasmagórica aparece de repente. Ela atinge o jogador com grande velocidade, causando 3d6 de dano cortante e podendo causar sangramento (1d4 de dano por turno)."},
            {"item": "Armadilha de Relâmpagos", "descricao": "Ao abrir um baú antigo, um raio de relâmpago atinge qualquer intruso, causando 5d6 de dano elétrico em uma área ao redor do baú. Quem for atingido pela armadilha pode ficar paralisado por 1d4 turnos."},
            {"item": "Piso Despencando", "descricao": "Um piso frágil se quebra ao peso dos jogadores, fazendo com que caiam em um poço coberto de espinhos afiados e venenosos. Causa 2d8 de dano cortante, e o veneno causa 1d4 de dano por turno."}
        ]
    },
    bonus: {
        "1": [
            {"item": "Força Temporária", "descricao": "Você ganha +2 de força por 1 hora. Esse bônus aumenta sua capacidade de causar dano em combate e a eficácia de suas ações físicas."},
            {"item": "Resistência ao Fogo", "descricao": "Você ganha resistência ao fogo por 1 hora. Qualquer dano de fogo é reduzido pela metade durante esse período."},
            {"item": "Visão no Escuro", "descricao": "Você adquire visão no escuro por 1 hora. Você pode ver claramente no escuro até 18 metros, como se fosse luz normal."},
            {"item": "Aumento de Destreza", "descricao": "Sua destreza aumenta em +2 por 1 hora. Você se torna mais ágil, melhorando sua capacidade de esquiva e ataques à distância."},
            {"item": "Velocidade Extra", "descricao": "Sua velocidade de movimento aumenta em 10 metros por 1 hora. Isso permite que você se mova mais rapidamente durante o combate ou em fuga."}
        ],
        "2": [
            {"item": "Aumento de Constituição", "descricao": "Sua constituição aumenta em +2 por 1 hora. Você ganha resistência a danos físicos e pode aguentar mais tempo em ambientes adversos."},
            {"item": "Escudo Mágico", "descricao": "Você cria um escudo mágico que absorve 10 pontos de dano durante 10 minutos. O escudo pode ser dissipado antes se sofrer dano suficiente."},
            {"item": "Passo Fantasma", "descricao": "Você ganha a habilidade de passar silenciosamente por 1 hora. Não pode ser detectado por qualquer inimigo em até 10 metros."},
            {"item": "Vigor Sobrenatural", "descricao": "Você se sente renovado e pode usar uma habilidade de ação extra durante o seu próximo turno, sem penalidade."},
            {"item": "Explosão de Energia", "descricao": "Você pode liberar uma explosão de energia que causa 3d6 de dano a todos os inimigos em um raio de 3 metros."}
        ],
        "3": [
            {"item": "Visão Aprimorada", "descricao": "Sua visão se torna extremamente aguçada. Você pode ver através de objetos opacos, como paredes finas ou neblina, até 6 metros de distância."},
            {"item": "Força de Titã", "descricao": "Sua força aumenta em +4 por 1 hora, permitindo que você tenha a força de um gigante para destruir objetos e inimigos."},
            {"item": "Voz Enfeitiçante", "descricao": "Sua voz adquire uma qualidade hipnótica por 10 minutos. Você pode encantar criaturas próximas, fazendo-as acreditar em suas palavras (salvamento de Sabedoria)."},
            {"item": "Resistência a Magias", "descricao": "Você ganha resistência a magias por 1 hora, reduzindo o dano de magias pela metade e aumentando suas chances de resistir a efeitos mágicos."}
        ]
    },
    caos: {
        "1": [
            {"item": "Uma janela se abre sozinha", "descricao": "De repente, uma janela da taverna se abre com um estrondo, deixando o vento entrar."},
            {"item": "Uma chaleira começa a ferver", "descricao": "No meio da conversa, uma chaleira começa a ferver sozinha, provocando uma grande confusão."},
            {"item": "Chuva repentina", "descricao": "Uma chuva começa a cair de maneira inesperada, molhando todos ao redor em segundos."},
            {"item": "Luz inesperada", "descricao": "Uma luz intensa brilha do nada, cegando temporariamente todos ao redor."},
            {"item": "Uma pedra rola do nada", "descricao": "Uma pedra grande rola sozinha de uma encosta, quase atingindo um dos aventureiros."}
        ],
        "2": [
            {"item": "Um baú desaparece", "descricao": "Um baú de tesouro que estava em uma sala desaparece repentinamente, deixando todos perplexos."},
            {"item": "Rato gigante aparece", "descricao": "Um rato gigante corre pelas ruas, causando pânico e fazendo todos se esconderem."},
            {"item": "Trovoada no céu", "descricao": "O céu escurece repentinamente, e uma grande trovoada começa a causar estragos por toda a área."},
            {"item": "Uma poça de ácido aparece", "descricao": "Uma grande poça de ácido aparece no chão, começando a corroer tudo ao redor."},
            {"item": "Uma rocha gigante cai", "descricao": "Uma rocha gigante cai do céu, quebrando uma parte do telhado e causando grande alvoroço."}
        ],
        "3": [
            {"item": "Tempestade mágica de energia", "descricao": "Uma tempestade de pura energia mágica começa a se formar, ameaçando destruir tudo em seu caminho."},
            {"item": "Feitiço de invisibilidade falha", "descricao": "Um feitiço de invisibilidade falha, fazendo o mago brilhar com uma luz visível que todos podem ver."},
            {"item": "Zumbis começam a surgir", "descricao": "Zumbis começam a emergir do solo, arrastando-se lentamente em direção ao grupo."}
        ]
    },
    dano: {
        "1": [
            {"item": "Ombro", "descricao": "Você recebe um golpe de espada no ombro. Role 1d100 para determinar a gravidade do dano. Adicione um bônus de dor multiplicado por 1d4 para a intensidade da lesão."},
            {"item": "Perna Direita", "descricao": "Uma pedra atinge sua perna direita com grande força. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 1d6, afetando a capacidade de movimentação."},
            {"item": "Braço Esquerdo", "descricao": "Uma lâmina corta seu braço esquerdo de forma superficial. Role 1d100 para verificar a gravidade do corte. O bônus de dor será multiplicado por 1d4."},
            {"item": "Peito", "descricao": "Você é atingido por uma flecha no peito, que perfura sua armadura. Role 1d100 para determinar a gravidade do ferimento. A dor será multiplicada por 1d6."},
            {"item": "Cabeça", "descricao": "Uma rocha atinge sua cabeça, causando grande desorientação. Role 1d100 para determinar a gravidade da lesão. A dor será multiplicada por 1d4."}
        ],
        "2": [
            {"item": "Ombro", "descricao": "Você recebe um golpe forte de machado no ombro. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 2d4, dificultando o movimento."},
            {"item": "Joelho", "descricao": "Você recebe um golpe no joelho, que causa uma dor intensa. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 1d6, prejudicando sua agilidade."},
            {"item": "Costas", "descricao": "Você é atingido por um golpe nas costas. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 2d4, diminuindo sua resistência."},
            {"item": "Abdômen", "descricao": "Uma lâmina afiada atinge seu abdômen. Role 1d100 para determinar a gravidade da lesão. O bônus de dor será multiplicado por 1d6, causando dificuldades em suas ações."},
            {"item": "Torso", "descricao": "Você recebe um impacto forte no torso. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 1d6, afetando sua capacidade de lutar."}
        ],
        "3": [
            {"item": "Ombro Direito", "descricao": "Você é atingido por uma lâmina pesada no ombro. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 2d6, dificultando gravemente o movimento."},
            {"item": "Coxa Esquerda", "descricao": "Uma pedra gigantesca atinge sua coxa esquerda, causando dor profunda. Role 1d100 para determinar a gravidade da lesão. O bônus de dor será multiplicado por 2d6, afetando sua capacidade de correr."},
            {"item": "Pescoço", "descricao": "Você é atingido em cheio no pescoço por um golpe mortal. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 2d6, afetando sua respiração e movimento."},
            {"item": "Espinha", "descricao": "Você recebe um golpe direto na espinha. Role 1d100 para determinar o dano. O bônus de dor será multiplicado por 2d6, dificultando seus movimentos e ataques."},
            {"item": "Pernas (Ambas)", "descricao": "Você é atingido nas duas pernas por uma explosão. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 2d6, reduzindo severamente sua velocidade de movimento."}
        ],
        "4": [
            {"item": "Pernas (Ambas)", "descricao": "Você é atingido por um impacto brutal em ambas as pernas, causando fraturas. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 3d6, causando uma severa perda de movimento."},
            {"item": "Torso", "descricao": "Um golpe maciço atinge seu torso, quebrando suas costelas. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 3d6, afetando sua capacidade de respirar e lutar."},
            {"item": "Braços (Ambos)", "descricao": "Você é atingido com força nas duas mãos, quebrando os ossos. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 3d4, dificultando suas ações de combate."},
            {"item": "Cabeça", "descricao": "Você recebe um golpe forte na cabeça, causando uma concussão. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 3d4, afetando sua capacidade de agir."},
            {"item": "Estômago", "descricao": "Uma lâmina afiada atinge seu estômago. Role 1d100 para determinar o dano. O bônus de dor será multiplicado por 3d4, prejudicando sua capacidade de se manter em combate."}
        ],
        "5": [
            {"item": "Pernas (Ambas)", "descricao": "Você é atingido em ambas as pernas por um ataque que quase as parte. Role 1d100 para calcular a gravidade do dano. O bônus de dor será multiplicado por 4d6, reduzindo drasticamente sua capacidade de movimento."},
            {"item": "Cabeça", "descricao": "Você é atingido com uma força mortal na cabeça. Role 1d100 para determinar o dano. O bônus de dor será multiplicado por 4d6, deixando você desorientado e incapaz de agir por um tempo."},
            {"item": "Torso", "descricao": "Você é atingido diretamente no torso por um ataque devastador. Role 1d100 para determinar a gravidade. O bônus de dor será multiplicado por 4d6, impossibilitando qualquer ação de combate."},
            {"item": "Braços (Ambos)", "descricao": "Você perde a função de ambos os braços devido a um ataque brutal, com as articulações e ossos quebrados. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 5d6, impossibilitando o uso das mãos por vários turnos."},
            {"item": "Coração", "descricao": "Uma lâmina afiada perfura seu peito, atingindo o coração. O dano é imenso. Role 1d100 para determinar a gravidade do ferimento. O bônus de dor será multiplicado por 5d6, resultando em uma perda de 10 pontos de vida imediatamente."}
        ],
        "6": [
            {"item": "Corpo Inteiro", "descricao": "Você sofre um ataque devastador que atinge todo o seu corpo. Role 1d100 para determinar a gravidade do dano. O bônus de dor será multiplicado por 6d6, deixando você à beira da morte."},
            {"item": "Sistema Nervoso", "descricao": "Um ataque mágico atinge seu sistema nervoso, causando paralisia parcial. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 6d6, impossibilitando qualquer movimento por vários turnos."},
            {"item": "Medula Espinhal", "descricao": "Você recebe um golpe que atingiu sua medula espinhal, causando dano crítico. Role 1d100 para determinar a gravidade. O bônus de dor será multiplicado por 6d6, resultando em paralisia permanente ou severa incapacidade."},
            {"item": "Cérebro", "descricao": "Um golpe catastrófico atinge sua cabeça, afetando o cérebro. Role 1d100 para calcular o dano. O bônus de dor será multiplicado por 6d6, resultando em coma ou morte cerebral."},
            {"item": "Alma (Dano Mágico)", "descricao": "Um ataque mágico poderoso fere sua própria alma. Role 1d100 para determinar a gravidade. O bônus de dor será multiplicado por 6d6, resultando em dano permanente à sua essência vital."}
        ]
    },
    masmorra: {
        "1": [
            {"item": "Caverna Úmida e Escura", "descricao": "Uma caverna úmida e escura, com estalactites e estalagmites ao redor. O som da água pingando pode ser ouvido ao fundo, e o ar é denso e frio. Há pouca luz, mas algumas pequenas criaturas como morcegos podem ser vistas ao longe."},
            {"item": "Ruínas Antigas", "descricao": "Você se encontra diante de ruínas antigas, com pedras cobertas de musgo e vegetação. As paredes de pedra são grossas, mas rachadas, e há símbolos enigmáticos gravados em algumas superfícies."},
            {"item": "Mina Abandonada", "descricao": "Uma mina abandonada, com trilhos enferrujados e vagões de minério quebrados. O som de correntes balançando é perturbador e ecoa pelo lugar."},
            {"item": "Cemitério Esquecido", "descricao": "Um cemitério de pedras antigas e quebradas. As lápides estão quase enterradas pela vegetação densa, e a névoa toma conta do ambiente."},
            {"item": "Templo Abandonado", "descricao": "Você entra em um templo abandonado, com colunas quebradas e altares antigos cobertos por poeira."}
        ],
        "2": [
            {"item": "Caverna de Cristais", "descricao": "A caverna está cheia de cristais de vários tamanhos, emitindo uma luz suave e colorida. O ambiente é quente e abafado."},
            {"item": "Biblioteca Enfumaçada", "descricao": "Uma biblioteca esquecida, cheia de estantes cobertas de livros empoeirados. O ar está pesado com o cheiro de papel envelhecido."},
            {"item": "Castelo dos Condenados", "descricao": "Um castelo em ruínas, com torres caídas e portas de ferro enferrujadas. O vento passa pelas rachaduras, fazendo um som assobiando."}
        ],
        "3": [
            {"item": "Caverna de Lava", "descricao": "Uma caverna onde rios de lava fluem por canais de pedra. O calor é intenso, e a fumaça cobre a maior parte da visão. Você precisa atravessar com cuidado."},
            {"item": "Catacumbas Profundas", "descricao": "Você entra em um labirinto de catacumbas profundas e escuras, com corredores estreitos e um cheiro forte de decomposição."},
            {"item": "Templo dos Deuses Antigos", "descricao": "Um templo de arquitetura imponente, com estátuas gigantes de deuses antigos e símbolos místicos gravados em suas paredes."}
        ]
    },
    mobs: {
        "1": [
            {"item": "Goblin", "descricao": "Um pequeno goblin, ágil e traiçoeiro, armado com uma adaga enferrujada. Vida: 15 HP. Ataques: 1) Adaga Enferrujada (1d6) | 2) Grito Assustador (1d4) | 3) Salto Tático (1d4)", "dano": "1d6", "hp": 15, "poder": 2, "ataques": [{"nome": "Adaga Enferrujada", "dano": "1d6"}, {"nome": "Grito Assustador", "dano": "1d4"}, {"nome": "Salto Tático", "dano": "1d4"}]},
            {"item": "Esqueleto", "descricao": "Um esqueleto reanimado, armado com uma espada curta ou arco. Vida: 20 HP. Ataques: 1) Golpe de Espada Curta (1d6) | 2) Disparo de Arco (1d6) | 3) Cutilada (1d5)", "dano": "1d6", "hp": 20, "poder": 3, "ataques": [{"nome": "Golpe de Espada Curta", "dano": "1d6"}, {"nome": "Disparo de Arco", "dano": "1d6"}, {"nome": "Cutilada", "dano": "1d5"}]},
            {"item": "Lobo", "descricao": "Um lobo faminto que ataca com rapidez. Vida: 18 HP. Ataques: 1) Mordida Rápida (1d6) | 2) Garrada (1d5) | 3) Investida (1d6)", "dano": "2d4", "hp": 18, "poder": 2, "ataques": [{"nome": "Mordida Rápida", "dano": "1d6"}, {"nome": "Garrada", "dano": "1d5"}, {"nome": "Investida", "dano": "1d6"}]},
            {"item": "Zumbi", "descricao": "Um morto-vivo reanimado, com aparência cadavérica. Vida: 22 HP. Ataques: 1) Mordida Voraz (1d6) | 2) Arranhadela (1d5) | 3) Soco Podre (1d4)", "dano": "1d7", "hp": 22, "poder": 3, "ataques": [{"nome": "Mordida Voraz", "dano": "1d6"}, {"nome": "Arranhadela", "dano": "1d5"}, {"nome": "Soco Podre", "dano": "1d4"}]},
            {"item": "Orc", "descricao": "Um orc forte e selvagem, armado com uma grande espada. Vida: 30 HP. Ataques: 1) Grande Espada (1d6) | 2) Golpe Fúrico (1d6) | 3) Investida de Chifre (1d5)", "dano": "1d12", "hp": 30, "poder": 4, "ataques": [{"nome": "Grande Espada", "dano": "1d6"}, {"nome": "Golpe Fúrico", "dano": "1d6"}, {"nome": "Investida de Chifre", "dano": "1d5"}]}
        ],
        "2": [
            {"item": "Troll", "descricao": "Um troll, uma criatura enorme e regenerativa. Vida: 50 HP. Ataques: 1) Mordida Poderosa (2d8) | 2) Garrada Devastadora (2d6) | 3) Investida Regenerativa (2d6)", "dano": "2d8", "hp": 50, "poder": 6, "ataques": [{"nome": "Mordida Poderosa", "dano": "2d8"}, {"nome": "Garrada Devastadora", "dano": "2d6"}, {"nome": "Investida Regenerativa", "dano": "2d6"}]},
            {"item": "Aranha Gigante", "descricao": "Uma aranha gigantesca, venenosa e mortal. Vida: 45 HP. Ataques: 1) Picada Venenosa (2d8) | 2) Fio de Teia (2d6) | 3) Salto Predador (2d6)", "dano": "2d6", "hp": 45, "poder": 5, "ataques": [{"nome": "Picada Venenosa", "dano": "2d8"}, {"nome": "Fio de Teia", "dano": "2d6"}, {"nome": "Salto Predador", "dano": "2d6"}]},
            {"item": "Lich", "descricao": "Um lich, um mago imortal. Vida: 55 HP. Ataques: 1) Raio de Gelo (3d8) | 2) Drenagem de Vida (2d8) | 3) Explosão Mágica (2d10)", "dano": "2d6", "hp": 55, "poder": 7, "ataques": [{"nome": "Raio de Gelo", "dano": "3d8"}, {"nome": "Drenagem de Vida", "dano": "2d8"}, {"nome": "Explosão Mágica", "dano": "2d10"}]},
            {"item": "Dragão Jovem", "descricao": "Um dragão jovem, com grandes garras e sopro de fogo. Vida: 70 HP. Ataques: 1) Sopro de Fogo (3d10) | 2) Garrada com Chamas (3d8) | 3) Investida Ardente (2d10)", "dano": "2d10", "hp": 70, "poder": 8, "ataques": [{"nome": "Sopro de Fogo", "dano": "3d10"}, {"nome": "Garrada com Chamas", "dano": "3d8"}, {"nome": "Investida Ardente", "dano": "2d10"}]},
            {"item": "Golem de Pedra", "descricao": "Um golem de pedra, pesado e imenso. Vida: 60 HP. Ataques: 1) Soco Esmagador (3d8) | 2) Pancada com Bloco (3d8) | 3) Pisada Devastadora (2d10)", "dano": "2d6", "hp": 60, "poder": 7, "ataques": [{"nome": "Soco Esmagador", "dano": "3d8"}, {"nome": "Pancada com Bloco", "dano": "3d8"}, {"nome": "Pisada Devastadora", "dano": "2d10"}]}
        ],
        "3": [
            {"item": "Dragão Ancião", "descricao": "Um dragão ancião, com poder incomensurável. Vida: 120 HP. Ataques: 1) Sopro Infernal Devastador (5d12) | 2) Garrada Ancestral (4d10) | 3) Mordida Cataclísmica (4d12)", "dano": "4d10", "hp": 120, "poder": 12, "ataques": [{"nome": "Sopro Infernal Devastador", "dano": "5d12"}, {"nome": "Garrada Ancestral", "dano": "4d10"}, {"nome": "Mordida Cataclísmica", "dano": "4d12"}]},
            {"item": "Beholder", "descricao": "Uma criatura flutuante com múltiplos olhos. Vida: 100 HP. Ataques: 1) Raio Petrificante (4d8) | 2) Raio de Desintegração (4d10) | 3) Raio de Morte Lenta (3d12)", "dano": "3d6", "hp": 100, "poder": 10, "ataques": [{"nome": "Raio Petrificante", "dano": "4d8"}, {"nome": "Raio de Desintegração", "dano": "4d10"}, {"nome": "Raio de Morte Lenta", "dano": "3d12"}]},
            {"item": "Demônio Infernal", "descricao": "Um demônio infernal com poder destrutivo. Vida: 110 HP. Ataques: 1) Punho Infernal (5d10) | 2) Toque de Fogo Eterno (4d10) | 3) Investida Ardente (4d12)", "dano": "3d8", "hp": 110, "poder": 11, "ataques": [{"nome": "Punho Infernal", "dano": "5d10"}, {"nome": "Toque de Fogo Eterno", "dano": "4d10"}, {"nome": "Investida Ardente", "dano": "4d12"}]},
            {"item": "Manticora", "descricao": "Uma manticora, uma criatura com corpo de leão. Vida: 95 HP. Ataques: 1) Cauda Venenosa (4d10) | 2) Mordida Cortante (4d8) | 3) Varredura de Garras (4d8)", "dano": "2d8", "hp": 95, "poder": 10, "ataques": [{"nome": "Cauda Venenosa", "dano": "4d10"}, {"nome": "Mordida Cortante", "dano": "4d8"}, {"nome": "Varredura de Garras", "dano": "4d8"}]},
            {"item": "Kraken", "descricao": "O Kraken, uma enorme criatura marinha. Vida: 130 HP. Ataques: 1) Tentáculo Arrebatador (5d10) | 2) Prensagem Abissal (5d12) | 3) Mordida do Abismo (5d12)", "dano": "4d6", "hp": 130, "poder": 13, "ataques": [{"nome": "Tentáculo Arrebatador", "dano": "5d10"}, {"nome": "Prensagem Abissal", "dano": "5d12"}, {"nome": "Mordida do Abismo", "dano": "5d12"}]}
        ],
        "4": [
            {"item": "Dragão Negro", "descricao": "Um dragão negro especializado em veneno. Vida: 150 HP. Ataques: 1) Sopro Venenoso Letal (6d12) | 2) Garrada Tóxica (5d12) | 3) Mordida Corrosiva (6d12)", "dano": "5d10", "hp": 150, "poder": 14, "ataques": [{"nome": "Sopro Venenoso Letal", "dano": "6d12"}, {"nome": "Garrada Tóxica", "dano": "5d12"}, {"nome": "Mordida Corrosiva", "dano": "6d12"}]},
            {"item": "Devorador de Almas", "descricao": "Uma entidade cósmica que drena a essência. Vida: 140 HP. Ataques: 1) Drenagem Psíquica (5d12) | 2) Toque Mortal (6d12) | 3) Grito da Perdição (6d10)", "dano": "4d8", "hp": 140, "poder": 13, "ataques": [{"nome": "Drenagem Psíquica", "dano": "5d12"}, {"nome": "Toque Mortal", "dano": "6d12"}, {"nome": "Grito da Perdição", "dano": "6d10"}]},
            {"item": "Tyrannosaurus Rex", "descricao": "Um tiranossauro gigante com força bruta imensurável. Vida: 160 HP. Ataques: 1) Mordida Esmagadora (7d12) | 2) Investida Destrutiva (6d12) | 3) Varredura de Cauda (6d12)", "dano": "4d12", "hp": 160, "poder": 15, "ataques": [{"nome": "Mordida Esmagadora", "dano": "7d12"}, {"nome": "Investida Destrutiva", "dano": "6d12"}, {"nome": "Varredura de Cauda", "dano": "6d12"}]},
            {"item": "Dragão de Prata", "descricao": "Um dragão de prata com poder de gelo. Vida: 145 HP. Ataques: 1) Sopro de Gelo Ancestral (6d12) | 2) Garrada Congelante (5d12) | 3) Mordida Gélida (6d12)", "dano": "4d10", "hp": 145, "poder": 14, "ataques": [{"nome": "Sopro de Gelo Ancestral", "dano": "6d12"}, {"nome": "Garrada Congelante", "dano": "5d12"}, {"nome": "Mordida Gélida", "dano": "6d12"}]},
            {"item": "Baalzebul", "descricao": "O príncipe dos demônios com controle das pragas. Vida: 155 HP. Ataques: 1) Toque Pestilente (6d12) | 2) Rajada Ácida (6d12) | 3) Chama Infernal (7d12)", "dano": "4d8", "hp": 155, "poder": 15, "ataques": [{"nome": "Toque Pestilente", "dano": "6d12"}, {"nome": "Rajada Ácida", "dano": "6d12"}, {"nome": "Chama Infernal", "dano": "7d12"}]}
        ],
        "5": [
            {"item": "Tiamat", "descricao": "Tiamat, a rainha dos dragões com cinco cabeças. Vida: 200 HP. Ataques: 1) Sopro Elemental Múltiplo (8d12) | 2) Mordida das Cinco Cabeças (8d12) | 3) Investida Devastadora (8d12)", "dano": "6d10", "hp": 200, "poder": 18, "ataques": [{"nome": "Sopro Elemental Múltiplo", "dano": "8d12"}, {"nome": "Mordida das Cinco Cabeças", "dano": "8d12"}, {"nome": "Investida Devastadora", "dano": "8d12"}]},
            {"item": "Aboleth", "descricao": "Uma criatura cósmica de tentáculos com domínio sobre as mentes. Vida: 190 HP. Ataques: 1) Toque Psíquico Devastador (8d12) | 2) Controle Mental (7d12) | 3) Lança Tentáculo (8d12)", "dano": "5d10", "hp": 190, "poder": 17, "ataques": [{"nome": "Toque Psíquico Devastador", "dano": "8d12"}, {"nome": "Controle Mental", "dano": "7d12"}, {"nome": "Lança Tentáculo", "dano": "8d12"}]},
            {"item": "Demônio Primordial", "descricao": "Um demônio de poder incomensurável. Vida: 210 HP. Ataques: 1) Punho Infernal Primordial (8d12) | 2) Magia Infernal Devastadora (8d12) | 3) Explosão de Necrose (9d12)", "dano": "6d6", "hp": 210, "poder": 19, "ataques": [{"nome": "Punho Infernal Primordial", "dano": "8d12"}, {"nome": "Magia Infernal Devastadora", "dano": "8d12"}, {"nome": "Explosão de Necrose", "dano": "9d12"}]},
            {"item": "Leviatã", "descricao": "Uma monstruosidade marinha colossal. Vida: 220 HP. Ataques: 1) Prensagem de Tentáculos Abissais (9d12) | 2) Mordida do Abismo Eterno (9d12) | 3) Vórtice Destruidor (8d12)", "dano": "5d12", "hp": 220, "poder": 20, "ataques": [{"nome": "Prensagem de Tentáculos Abissais", "dano": "9d12"}, {"nome": "Mordida do Abismo Eterno", "dano": "9d12"}, {"nome": "Vórtice Destruidor", "dano": "8d12"}]},
            {"item": "Deus da Morte", "descricao": "O próprio deus da morte com poder necromântico. Vida: 230 HP. Ataques: 1) Aura Necrosada Eterna (9d12) | 2) Toque da Morte Suprema (9d12) | 3) Grito Cataclismo da Morte (10d12)", "dano": "6d8", "hp": 230, "poder": 20, "ataques": [{"nome": "Aura Necrosada Eterna", "dano": "9d12"}, {"nome": "Toque da Morte Suprema", "dano": "9d12"}, {"nome": "Grito Cataclismo da Morte", "dano": "10d12"}]}
        ],
        "6": [
            {"item": "Cthulhu", "descricao": "Cthulhu, o grande deus alienígena. Vida: 300 HP. Ataques: 1) Toque da Loucura Cósmica (10d20) | 2) Grito Psíquico Alienígena (10d20) | 3) Tentáculo do Abismo (10d20)", "dano": "8d10", "hp": 300, "poder": 22, "ataques": [{"nome": "Toque da Loucura Cósmica", "dano": "10d20"}, {"nome": "Grito Psíquico Alienígena", "dano": "10d20"}, {"nome": "Tentáculo do Abismo", "dano": "10d20"}]},
            {"item": "O Grande Dragão Vermelho", "descricao": "O dragão supremo do poder infernal. Vida: 280 HP. Ataques: 1) Sopro de Fogo Cataclísmico (10d20) | 2) Garrada da Perdição (10d20) | 3) Cauda do Apocalipse (10d20)", "dano": "8d10", "hp": 280, "poder": 21, "ataques": [{"nome": "Sopro de Fogo Cataclísmico", "dano": "10d20"}, {"nome": "Garrada da Perdição", "dano": "10d20"}, {"nome": "Cauda do Apocalipse", "dano": "10d20"}]},
            {"item": "Azathoth", "descricao": "Azathoth, o núcleo cósmico esquecido. Vida: 320 HP. Ataques: 1) Ondas de Loucura Cósmica (10d20) | 2) Explosão do Universo (10d20) | 3) Distorção Cósmica (10d20)", "dano": "9d10", "hp": 320, "poder": 23, "ataques": [{"nome": "Ondas de Loucura Cósmica", "dano": "10d20"}, {"nome": "Explosão do Universo", "dano": "10d20"}, {"nome": "Distorção Cósmica", "dano": "10d20"}]},
            {"item": "Serpente Primordial", "descricao": "A serpente primordial do caos. Vida: 290 HP. Ataques: 1) Envenenamento Absoluto (10d20) | 2) Constrição Cósmica (10d20) | 3) Mordida do Fim (10d20)", "dano": "8d10", "hp": 290, "poder": 22, "ataques": [{"nome": "Envenenamento Absoluto", "dano": "10d20"}, {"nome": "Constrição Cósmica", "dano": "10d20"}, {"nome": "Mordida do Fim", "dano": "10d20"}]},
            {"item": "O Deus Esquecido", "descricao": "Uma deidade antiga e esquecida de poder supremo. Vida: 310 HP. Ataques: 1) Execução Divina (10d20) | 2) Aniquilação Absoluta (10d20) | 3) Fim de Todas as Coisas (10d20)", "dano": "9d10", "hp": 310, "poder": 23, "ataques": [{"nome": "Execução Divina", "dano": "10d20"}, {"nome": "Aniquilação Absoluta", "dano": "10d20"}, {"nome": "Fim de Todas as Coisas", "dano": "10d20"}]}
        ]
    },
    recompensa: {
        "1": [
            {"item": "Uma poção de cura menor", "descricao": "Uma poção simples que cura pequenas feridas e restaura 10 pontos de vida."},
            {"item": "10 peças de ouro", "descricao": "O suficiente para comprar uma refeição ou alguns itens básicos."},
            {"item": "Um mapa antigo rasgado", "descricao": "Um mapa envelhecido que pode levar a uma área misteriosa ou perdida no tempo."},
            {"item": "Uma carta de um desconhecido", "descricao": "Uma carta selada com um símbolo misterioso, sem destinatário claro."},
            {"item": "Uma lanterna que nunca apaga", "descricao": "Uma lanterna mágica que brilha sem parar, mesmo sem combustível."}
        ],
        "2": [
            {"item": "Uma espada curta +1", "descricao": "Uma espada afiada que proporciona um bônus de +1 em ataques."},
            {"item": "50 peças de ouro", "descricao": "Uma quantidade razoável de ouro, o suficiente para uma boa compra."},
            {"item": "Um pergaminho de Identificação", "descricao": "Permite identificar itens mágicos desconhecidos com um toque."},
            {"item": "Uma capa de invisibilidade temporária", "descricao": "Esta capa confere invisibilidade por 1 hora."},
            {"item": "Uma corda mágica de 10 metros", "descricao": "Uma corda que pode ser esticada ou encolhida conforme a necessidade."}
        ],
        "3": [
            {"item": "Um anel de proteção", "descricao": "Este anel oferece resistência contra ataques mágicos, reduzindo o dano recebido."},
            {"item": "Um favor de um nobre local", "descricao": "Receberá ajuda de um nobre, que pode fornecer informações ou recursos úteis."},
            {"item": "200 peças de ouro", "descricao": "Uma soma considerável de ouro, suficiente para compras de médio porte."},
            {"item": "Uma armadura de couro +1", "descricao": "Uma armadura leve e resistente que oferece proteção melhorada."},
            {"item": "Um talismã de sorte", "descricao": "Este talismã aumenta sua sorte em testes de habilidade."}
        ]
    }
};
