# 🎮 Sistema de Batalha Interativa - Guia Completo

## Como Funciona o Sistema de Batalha

### 1️⃣ **Configuração da Batalha**

Quando você clica em **"⚔️ Iniciar Batalha"**, o sistema abre um modal pedindo:

1. **Número de Jogadores**: Escolha entre 1 e 6 jogadores
2. **Nomes dos Jogadores**: Configure o nome de cada jogador
3. **HP de cada Jogador**: Defina os pontos de vida (1-100 pontos recomendados)

### 2️⃣ **Cálculo do HP do Mob**

O HP do mob é calculado automaticamente com base no número de jogadores:
- **Fórmula**: 1d6 para cada jogador
- **Exemplo**: 3 jogadores → 3 dados d6 rolados → HP total (3-18)
- Isso equilibra a batalha: quanto mais jogadores, mais forte o mob!

### 3️⃣ **Sistema de Turnos**

A batalha segue um padrão cíclico:

#### **Fase 1: Ataque do Mob (Primeiro)**
- O mob ataca primeiro com dano baseado em `1d6 + número de jogadores`
- Dano é distribuído entre os jogadores vivos
- Nomes dos jogadores atingidos são mostrados
- Jogadores com HP ≤ 0 são derrotados

#### **Fase 2: Turnos dos Jogadores**
- Cada jogador, **em ordem**, ataca o mob
- Cada ataque rola **1d6** para determinar dano
- O dano é acumulado no HP do mob
- Se o mob chegar a 0 HP → **Vitória dos Jogadores!** 🎉

#### **Fase 3: Contra-Ataque do Mob**
- Após todos os jogadores atacarem, o mob contra-ataca novamente
- Dano: `1d6 + metade do número de jogadores`
- Ciclo continua até vencer ou todos os jogadores caírem

### 4️⃣ **Condições de Vitória/Derrota**

| Condição | Resultado |
|----------|-----------|
| **Mob HP ≤ 0** | ✅ **VITÓRIA** - Jogadores ganham! |
| **Todos os Jogadores com HP ≤ 0** | ❌ **DERROTA** - Mob vence! |

### 5️⃣ **Interface Visual**

#### **Status de Batalha**
- Barra de HP do Mob (vermelho)
- HP de cada jogador com código de cores:
  - 🟢 **Verde**: HP completo (>50%)
  - 🟠 **Laranja**: Ferido (≤50%)
  - 🔴 **Vermelho**: Criticamente ferido (HP muito baixo)
  - ⚫ **Cinza**: Derrotado

#### **Log de Batalha**
- Cada ação é registrada com cores:
  - 🟢 Verde: Ataques dos Jogadores
  - 🔴 Vermelho: Ataques do Mob
  - ⚫ Cinza: Status de jogadores derrotados

### 6️⃣ **Fluxo de uma Batalha Exemplo**

```
👥 Configuração:
   - Jogador 1 (Guerreiro): 30 HP
   - Jogador 2 (Mago): 25 HP
   - Mob: 15 HP (rolou 5+4+6 = 15)

RODADA 1:
  🔥 Mob ataca primeiro! (Dano: 1d6+2 = 7)
     → Guerreiro perde 4 HP (26/30)
     → Mago perde 3 HP (22/25)
  
  ⚔️ Guerreiro ataca! (Dano: 1d6 = 4)
     → Mob: 11/15 HP
  
  ⚔️ Mago ataca! (Dano: 1d6 = 5)
     → Mob: 6/15 HP
  
  🔥 Mob contra-ataca! (Dano: 1d6+1 = 6)
     → Guerreiro perde 4 HP (22/30)
     → Mago perde 2 HP (20/25)

RODADA 2:
  [Continua até alguém perder...]

... até um lado vencer!
```

### 7️⃣ **Equilíbrio da Batalha**

O sistema foi projetado para ser **equilibrado**:

- ✅ Mais jogadores = Mob mais forte (1d6 por jogador de HP)
- ✅ Ataque dos jogadores consistente (1d6 por turno)
- ✅ Mob contra-ataca a cada rodada completa
- ✅ Dano distribuído entre jogadores vivos

### 8️⃣ **Dicas para Jogar**

1. **Planeje bem o HP**: HP muito baixo = morte rápida; muito alto = batalha longa
2. **Jogue em grupo**: Um jogador só tem dificuldade contra um mob equilibrado
3. **Acompanhe o log**: Leia o histórico para entender o que aconteceu
4. **Experimente**: Teste diferentes configurações para encontrar o equilíbrio perfeito

---

## 🔧 Informações Técnicas

### Arquivos Modificados
- `script.js`: Sistema completo de batalha
- `index.html`: Seção de batalha adicionada
- `style.css`: Estilos visuais para batalha

### Variáveis Globais
```javascript
currentBattle = {
    players: [],           // Array de jogadores
    mob: null,             // Dados do mob
    mobMaxHP: 0,           // HP máximo do mob
    currentRound: 1,       // Rodada atual
    battleLog: [],         // Histórico de ações
    isInBattle: false,     // Status da batalha
    currentTurnPlayerIndex: 0, // Índice do jogador atual
    battlePhase: 'setup'   // Fase atual da batalha
}
```

### Fases da Batalha
- `setup` → Configuração inicial
- `mobAttack` → Ataque do mob
- `playerTurns` → Turnos dos jogadores
- `mobCounter` → Contra-ataque do mob
- `battleEnd` → Batalha finalizada

---

## 🎯 Próximas Melhorias Possíveis

- [ ] Sistema de habilidades especiais
- [ ] Itens de cura durante a batalha
- [ ] Modificadores de classe (Guerreiro, Mago, etc.)
- [ ] Sistema de experiência e nível
- [ ] Recompensas baseadas na dificuldade da batalha

---

**Desenvolvido com Clauber para aventureiros! ⚔️🐉**
