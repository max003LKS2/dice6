# ⚔️ Sistema de Batalha Melhorado - Documentação

## 🎯 Novas Funcionalidades Implementadas

### 1️⃣ **Seleção Dinâmica de Mob com d6**

O sistema agora rola um dado **d6** para determinar a dificuldade do mob encontrado:

```
Rolagem do d6     → Dificuldade     → Pool de Mobs
1-2               → FÁCIL (Verde)   → Nível 1 (Goblin, Esqueleto, Lobo, etc.)
3-4               → MÉDIO (Laranja) → Nível 2 (Mobs mais fortes)
5-6               → DIFÍCIL (Vermelho) → Nível 3 (Mobs muito fortes)
```

**Exemplo na prática:**
- Você inicia uma batalha
- Sistema rola 1d6 → **Resultado: 5**
- Um Orc (dificuldade Difícil) é selecionado do `mobs.json`
- A dificuldade aparece em vermelho na interface

### 2️⃣ **Ataques Específicos do Mob**

Cada mob no `mobs.json` possui um array de ataques com:
- **Nome do Ataque**: Descrição criativa (ex: "Golpe de Garra", "Raio de Fogo")
- **Dano**: Rolagem de dado (ex: "1d6", "1d8+2")

**Estrutura do JSON:**
```json
{
    "item": "Orc",
    "descricao": "Um orc forte e selvagem...",
    "hp": 30,
    "poder": 3,
    "ataques": [
        {"nome": "Grande Espada", "dano": "1d6"},
        {"nome": "Golpe Fúrico", "dano": "1d6"},
        {"nome": "Investida de Chifre", "dano": "1d5"}
    ]
}
```

### 3️⃣ **Sistema de Ataques Detalhado**

Agora cada ataque do mob é **individual e nomeado**:

#### Antes (genérico):
```
🔥 O Mob contra-ataca!
Dano total: 8
Atingidos: Guerreiro, Mago
```

#### Depois (detalhado):
```
🔥 Orc ataca!
Grande Espada atinge Guerreiro!
   └─ Dano: 5

Golpe Fúrico atinge Mago!
   └─ Dano: 3

Total de dano: 8
```

### 4️⃣ **Nomes dos Jogadores Personalizados**

Cada ataque agora **menciona o nome exato do jogador** que foi atingido:

```
⚔️ Guerreiro da Luz ataca!
Dano rolado: 4
HP do Mob: 26 / 30
```

Invés de só dizer "um jogador atacou", mostra exatamente qual.

### 5️⃣ **Card de Apresentação do Mob**

Antes de iniciar a batalha, um card especial mostra:

```
⚔️ Mob Encontrado!
Nome: Orc
Dificuldade: Difícil (Rolou 5)
HP: 18
Descrição: Um orc forte e selvagem, armado com uma grande espada...
```

### 6️⃣ **Indicador de Dificuldade na Batalha**

Durante a batalha, a dificuldade é mostrada com cores:

- 🟢 **Verde** (1-2): Fácil - Você encontrou um oponente fraco
- 🟠 **Laranja** (3-4): Médio - Um combate justo
- 🔴 **Vermelho** (5-6): Difícil - Um desafio perigoso!

## 📊 Fluxo de Batalha Melhorado

### Antes de cada Batalha:
```
1. Configurar número de jogadores
2. Inserir nomes dos jogadores
3. Definir HP de cada jogador
4. Sistema rola 1d6 para dificuldade
5. Sistema seleciona mob apropriado
6. Mostra card apresentando o mob
```

### Durante a Batalha:
```
RODADA 1:
├─ 🔥 Orc ataca!
│  ├─ Grande Espada atinge Guerreiro! (-5 HP)
│  └─ Golpe Fúrico atinge Mago! (-3 HP)
│
├─ ⚔️ Guerreiro ataca! (Rolou 4)
│  └─ Dano ao Orc: 4 HP (Orc: 14/18)
│
├─ ⚔️ Mago ataca! (Rolou 5)
│  └─ Dano ao Orc: 5 HP (Orc: 9/18)
│
└─ 🔥 Orc contra-ataca novamente!
   ├─ Investida de Chifre atinge Guerreiro! (-2 HP)
   └─ Grande Espada atinge Mago! (-4 HP)
```

## 🎲 Exemplo Completo de Uma Batalha

```
CONFIGURAÇÃO:
• Jogador 1: "Aragorn" (30 HP)
• Jogador 2: "Gandalf" (25 HP)

SISTEMA ROLA d6 → 4 (Dificuldade MÉDIA)
→ Seleciona: Zumbi

=== CARD DO MOB ===
⚔️ Mob Encontrado!
Nome: Zumbi
Dificuldade: Médio (Rolou 4)
HP: 13 (rolou 4+3+6 = 13)
Descrição: Um morto-vivo reanimado, com aparência cadavérica...

=== RODADA 1 ===
🔥 Zumbi ataca!
Mordida Voraz atinge Aragorn!
   └─ Dano: 3
Arranhadela atinge Gandalf!
   └─ Dano: 2

Total de dano: 5

⚔️ Aragorn ataca! (Rolou 4)
Dano ao Zumbi: 4 HP (Zumbi: 9/13)

⚔️ Gandalf ataca! (Rolou 5)
Dano ao Zumbi: 5 HP (Zumbi: 4/13)

🔥 Zumbi contra-ataca!
Soco Podre atinge Aragorn!
   └─ Dano: 2
Mordida Voraz atinge Gandalf!
   └─ Dano: 3

Total de dano: 5

[Rodadas continuam até alguém ser derrotado...]
```

## 📁 Arquivos Modificados

| Arquivo | Mudanças |
|---------|----------|
| `script.js` | Função `startBattle()` agora rola d6 e seleciona mob |
| | Funções `executeMobFirstAttack()` e `mobCounterAttack()` usam ataques específicos |
| | Função `displayBattleStatus()` mostra dificuldade do mob |
| `style.css` | Novo estilo `.mob-info-card` para apresentação |

## 🔧 Código-Chave

### Seleção de Mob por Dificuldade:
```javascript
const difficultyRoll = rollDice('1d6');
let mobPool = [];

if (difficultyRoll <= 2) {
    mobPool = gameData.mobs[1]; // Fácil
} else if (difficultyRoll <= 4) {
    mobPool = gameData.mobs[2]; // Médio
} else {
    mobPool = gameData.mobs[3]; // Difícil
}

const selectedMobData = getRandomElement(mobPool);
```

### Aplicar Ataques do Mob:
```javascript
for (let i = 0; i < attacksToUse && alivePlayersIndices.length > 0; i++) {
    const attack = currentBattle.mob.ataques[i];
    const damage = rollDice(attack.dano);
    const targetPlayer = currentBattle.players[targetIndex];
    
    logMessage += `<strong>${attack.nome}</strong> atinge <strong>${targetPlayer.name}</strong>!`;
}
```

## ✨ Benefícios das Melhorias

✅ **Imersão**: Cada batalha é única com mobs diferentes
✅ **Tensão**: Dificuldade varia, jogadores nunca sabem o que enfrentarão  
✅ **Descrição**: Ataques têm nomes e histórias (Golpe de Garra, Raio de Fogo)
✅ **Personalização**: Jogadores são nomeados e mencionados especificamente
✅ **Equilíbrio**: Sistema auto-equilibra: mais jogadores = mob mais forte
✅ **Rastreabilidade**: Log detalhado de cada ação

---

**Sistema desenvolvido com Clauber para aventureiros! ⚔️🐉**
