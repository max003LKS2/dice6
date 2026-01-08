// Variáveis globais para controlar a aventura
let currentAdventure = {
    difficulty: 3,
    dungeon: null,
    level: 1,
    generatedItems: {
        bonuses: [],
        damages: [],
        mobs: [],
        traps: [],
        chaos: [],
        rewards: []
    }
};

// Funções Utilitárias
function rollDice(notation) {
    const match = notation.match(/(\d+)d(\d+)([\+\-]?\d*)/);
    if (!match) return 0;

    const numDices = parseInt(match[1]);
    const diceSize = parseInt(match[2]);
    const modifier = parseInt(match[3]) || 0;

    let total = 0;
    for (let i = 0; i < numDices; i++) {
        total += Math.floor(Math.random() * diceSize) + 1;
    }
    return total + modifier;
}

function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getDifficulty() {
    return parseInt(document.getElementById('difficulty').value);
}

function getLevelFromDifficulty(diffValue) {
    if (diffValue <= 2) return 1;
    if (diffValue <= 4) return 2;
    return 3;
}

// Atualizar slider de dificuldade
document.addEventListener('DOMContentLoaded', function() {
    const difficulty = document.getElementById('difficulty');
    if (difficulty) {
        difficulty.addEventListener('input', function() {
            document.getElementById('difficultyValue').textContent = this.value;
        });
    }
});

// Gerar Aventura Principal
function generateAdventure() {
    const difficulty = getDifficulty();
    const level = getLevelFromDifficulty(difficulty);
    
    currentAdventure.difficulty = difficulty;
    currentAdventure.level = level;
    currentAdventure.generatedItems = {
        bonuses: [],
        damages: [],
        mobs: [],
        traps: [],
        chaos: [],
        rewards: []
    };

    // Selecionar masmorra aleatória
    const dungeon = getRandomElement(gameData.masmorra[level]);
    currentAdventure.dungeon = dungeon;

    document.getElementById('mainMenu').classList.add('hidden');
    document.getElementById('adventureResult').classList.remove('hidden');

    // Mostrar masmorra
    const dungeonContent = `
        <div class="dungeon-card">
            <h3>📍 ${dungeon.item}</h3>
            <p>${dungeon.descricao}</p>
            <p style="margin-top: 10px; font-size: 0.9em; color: #b0b0b0;"><strong>⚔️ Dificuldade:</strong> ${difficulty}/6 | <strong>Nível:</strong> ${level}</p>
        </div>
    `;
    document.getElementById('dungeonInfo').innerHTML = dungeonContent;
    document.getElementById('dungeonInfo').style.display = 'block';

    // Limpar conteúdo anterior
    document.getElementById('adventureContent').innerHTML = `<h2>🗺️ Aventura em Andamento</h2>`;
    
    // Mostrar opções de ação
    showAdventureActions();
}

// Mostrar botões de ações na aventura
function showAdventureActions() {
    const actions = `
        <div class="adventure-buttons">
            <button class="btn-adventure" onclick="showPlayerAttackGenerator()">⚔️ Ataque do Jogador</button>
            <button class="btn-adventure" onclick="generateBonus()">✨ Gerar Bônus</button>
            <button class="btn-adventure" onclick="generateDamage()">💢 Gerar Dano</button>
            <button class="btn-adventure" onclick="showMobGenerator()">👹 Gerar Mob</button>
            <button class="btn-adventure" onclick="generateTrap()">🔒 Gerar Armadilha</button>
            <button class="btn-adventure" onclick="generateChaos()">🌀 Gerar Caos</button>
            <button class="btn-adventure" onclick="generateReward()">🎁 Gerar Recompensa</button>
            <button class="btn-adventure" onclick="showNextEvent()">🔮 Próximo Evento</button>
        </div>
    `;
    
    document.getElementById('actionButtons').innerHTML = actions;
    document.getElementById('actionButtons').style.display = 'grid';
}

// Gerar Bônus para Jogador
function generateBonus() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>✨ Gerar Bônus</h3>
            <div class="slider-config">
                <label for="bonusLevel">📊 Nível do Bônus (1-6):</label>
                <input type="range" id="bonusLevel" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="bonusLevelValue">3</span></span>
            </div>
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateBonusWithLevel()">Gerar Bônus</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const levelInput = modal.querySelector('#bonusLevel');
    const levelValue = modal.querySelector('#bonusLevelValue');
    levelInput.addEventListener('input', function() {
        levelValue.textContent = this.value;
    });
}

function generateBonusWithLevel() {
    const bonusLevel = parseInt(document.querySelector('#bonusLevel').value);
    const levelIndex = bonusLevel <= 2 ? 1 : bonusLevel <= 4 ? 2 : 3;
    const bonus = getRandomElement(gameData.bonus[levelIndex]);
    currentAdventure.generatedItems.bonuses.push({
        ...bonus,
        level: bonusLevel
    });

    document.querySelector('.modal-overlay').remove();

    const log = `
        <div class="adventure-log">
            <h4>✨ Bônus Encontrado (Nível: ${bonusLevel}/6)</h4>
            <p><strong>${bonus.item}</strong></p>
            <p>${bonus.descricao}</p>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Mostrar gerador de ataque do jogador
function showPlayerAttackGenerator() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>⚔️ Ataque do Jogador</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">Selecione a dificuldade do ataque:</p>
            
            <div class="slider-config">
                <label for="playerAttackDifficulty">📊 Dificuldade do Ataque (1-6):</label>
                <input type="range" id="playerAttackDifficulty" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="playerAttackDifficultyValue">3</span></span>
            </div>
            
            <div style="margin-top: 20px; padding: 15px; background: rgba(212, 175, 55, 0.1); border: 2px solid #d4af37; border-radius: 8px;">
                <p style="color: #d4af37; margin-bottom: 10px;"><strong>📋 Dado Sugerido:</strong></p>
                <p style="color: #90caf9;" id="suggestedDiceDisplay">1d6 - Cada ponto = 5 HP</p>
            </div>
            
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="proceedWithPlayerAttack()">Continuar</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const difficultyInput = modal.querySelector('#playerAttackDifficulty');
    const difficultyValue = modal.querySelector('#playerAttackDifficultyValue');
    const suggestedDiceDisplay = modal.querySelector('#suggestedDiceDisplay');
    
    difficultyInput.addEventListener('input', function() {
        difficultyValue.textContent = this.value;
        updateSuggestedDice(parseInt(this.value), suggestedDiceDisplay);
    });
}

// Atualizar o dado sugerido baseado na dificuldade
function updateSuggestedDice(difficulty, displayElement) {
    const diceMap = {
        1: '1d6 - Cada ponto = 5 HP',
        2: '1d6 - Cada ponto = 5 HP',
        3: '1d20 - Cada ponto = 2 HP',
        4: '1d20 - Cada ponto = 2 HP',
        5: '3d20 - Cada ponto = 1 HP (3 dados)',
        6: '1d100 - Cada ponto = 1 HP'
    };
    
    displayElement.textContent = diceMap[difficulty] || '1d6 - Cada ponto = 5 HP';
}

// Proceder com ataque baseado na dificuldade
function proceedWithPlayerAttack() {
    const difficulty = parseInt(document.querySelector('#playerAttackDifficulty').value);
    document.querySelector('.modal-overlay').remove();
    
    // Definir tipo de dado baseado na dificuldade
    let diceType;
    if (difficulty <= 2) diceType = 'd6';
    else if (difficulty <= 4) diceType = 'd20';
    else if (difficulty === 5) diceType = '3d20';
    else diceType = 'd100';
    
    showPlayerAttackRoll(diceType, difficulty);
}

// Mostrar interface de rolo do dado
function showPlayerAttackRoll(diceType, difficulty) {
    const diceInfo = {
        'd6': { display: '1d6', max: 6, multiplier: 5 },
        'd20': { display: '1d20', max: 20, multiplier: 2 },
        '3d20': { display: '3d20', max: 20, multiplier: 1, isMultiple: true },
        'd100': { display: '1d100', max: 100, multiplier: 1 }
    };
    
    const info = diceInfo[diceType];
    
    let inputHTML = '';
    if (diceType === '3d20') {
        inputHTML = `
            <div style="margin: 20px 0;">
                <p style="color: #d4af37; margin-bottom: 15px;"><strong>Informe o resultado de cada d20:</strong></p>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px;">
                    <div>
                        <label style="color: #90caf9; display: block; margin-bottom: 5px;"><strong>1º d20</strong></label>
                        <input type="number" id="playerAttackResult1" min="1" max="20" value="1" class="attack-input">
                    </div>
                    <div>
                        <label style="color: #90caf9; display: block; margin-bottom: 5px;"><strong>2º d20</strong></label>
                        <input type="number" id="playerAttackResult2" min="1" max="20" value="1" class="attack-input">
                    </div>
                    <div>
                        <label style="color: #90caf9; display: block; margin-bottom: 5px;"><strong>3º d20</strong></label>
                        <input type="number" id="playerAttackResult3" min="1" max="20" value="1" class="attack-input">
                    </div>
                </div>
            </div>
        `;
    } else {
        inputHTML = `
            <div class="slider-config">
                <label for="playerAttackResult">📊 Resultado do Dado (1-${info.max}):</label>
                <input type="number" id="playerAttackResult" min="1" max="${info.max}" value="1" class="attack-input">
            </div>
        `;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>⚔️ Rolar ${info.display}</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">Rode o dado${diceType === '3d20' ? 's' : ''} fisicamente ou use nosso dado virtual e informe o resultado:</p>
            
            <div style="text-align: center; margin-bottom: 20px;">
                <button class="btn btn-primary" onclick="rollVirtualDice('${diceType}')" style="width: 200px; margin-bottom: 15px;">🎲 Rodar Dado${diceType === '3d20' ? 's' : ''} Virtual</button>
            </div>
            
            ${inputHTML}
            
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="calculatePlayerDamage('${diceType}', ${info.multiplier}, ${difficulty})">Calcular Dano</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Rolar dado(s) virtual(is)
function rollVirtualDice(diceType) {
    const diceConfig = {
        'd6': { max: 6, display: '1d6' },
        'd20': { max: 20, display: '1d20' },
        '3d20': { max: 20, display: '3d20' },
        'd100': { max: 100, display: '1d100' }
    };
    
    const config = diceConfig[diceType];
    
    if (diceType === '3d20') {
        const result1 = Math.floor(Math.random() * config.max) + 1;
        const result2 = Math.floor(Math.random() * config.max) + 1;
        const result3 = Math.floor(Math.random() * config.max) + 1;
        
        document.querySelector('#playerAttackResult1').value = result1;
        document.querySelector('#playerAttackResult2').value = result2;
        document.querySelector('#playerAttackResult3').value = result3;
        
        // Highlight com animação
        [1, 2, 3].forEach(i => {
            const input = document.querySelector(`#playerAttackResult${i}`);
            input.style.borderColor = '#4caf50';
            input.style.boxShadow = '0 0 10px rgba(76, 175, 80, 0.5)';
        });
    } else {
        const result = Math.floor(Math.random() * config.max) + 1;
        const resultInput = document.querySelector('#playerAttackResult');
        if (resultInput) {
            resultInput.value = result;
            resultInput.style.borderColor = '#4caf50';
            resultInput.style.boxShadow = '0 0 10px rgba(76, 175, 80, 0.5)';
        }
    }
}

// Calcular dano do jogador
function calculatePlayerDamage(diceType, multiplier, difficulty) {
    let totalResult = 0;
    const diceNames = {
        'd6': '1d6',
        'd20': '1d20',
        '3d20': '3d20',
        'd100': '1d100'
    };
    
    let resultDetails = '';
    
    // Get values BEFORE removing modal
    if (diceType === '3d20') {
        const result1Element = document.querySelector('#playerAttackResult1');
        const result2Element = document.querySelector('#playerAttackResult2');
        const result3Element = document.querySelector('#playerAttackResult3');
        
        if (!result1Element || !result2Element || !result3Element) {
            console.error('Elements not found for 3d20 calculation');
            return;
        }
        
        const result1 = parseInt(result1Element.value) || 0;
        const result2 = parseInt(result2Element.value) || 0;
        const result3 = parseInt(result3Element.value) || 0;
        
        totalResult = result1 + result2 + result3;
        resultDetails = `${result1} + ${result2} + ${result3} = ${totalResult}`;
    } else {
        const resultElement = document.querySelector('#playerAttackResult');
        if (!resultElement) {
            console.error('Element #playerAttackResult not found');
            return;
        }
        
        totalResult = parseInt(resultElement.value);
        resultDetails = totalResult.toString();
    }
    
    if (totalResult === 0) {
        console.error('Total result is 0, calculation aborted');
        return;
    }
    
    const damage = totalResult * multiplier;
    
    // Remover modal
    const modalElement = document.querySelector('.modal-overlay');
    if (modalElement) {
        modalElement.remove();
    }
    
    // Adicionar ao histórico
    currentAdventure.generatedItems.playerAttacks = currentAdventure.generatedItems.playerAttacks || [];
    currentAdventure.generatedItems.playerAttacks.push({
        dice: diceNames[diceType],
        result: totalResult,
        damage: damage,
        difficulty: difficulty,
        timestamp: new Date().toLocaleTimeString()
    });
    
    // Exibir resultado
    const log = `
        <div class="adventure-log" style="border-left-color: #4caf50; background: rgba(76, 175, 80, 0.1);">
            <h4>⚔️ Ataque do Jogador</h4>
            <div class="player-attack-card">
                <div class="attack-info">
                    <div class="attack-detail">
                        <span class="attack-label">Dificuldade:</span>
                        <span class="attack-value">${difficulty}/6</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Dado Usado:</span>
                        <span class="attack-value">${diceNames[diceType]}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Resultado:</span>
                        <span class="attack-value">${resultDetails}</span>
                    </div>
                </div>
                <div class="attack-damage">
                    <span class="damage-label">Multiplicador: ${multiplier} HP/ponto</span>
                    <span class="damage-value">${damage} HP</span>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Gerar Dano para Jogador
function generateDamage() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>💢 Gerar Dano</h3>
            <div class="slider-config">
                <label for="damageLevel">📊 Nível do Dano (1-6):</label>
                <input type="range" id="damageLevel" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="damageLevelValue">3</span></span>
            </div>
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateDamageWithLevel()">Gerar Dano</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const levelInput = modal.querySelector('#damageLevel');
    const levelValue = modal.querySelector('#damageLevelValue');
    levelInput.addEventListener('input', function() {
        levelValue.textContent = this.value;
    });
}

function generateDamageWithLevel() {
    const damageLevel = parseInt(document.querySelector('#damageLevel').value);
    // Mapear 1-6 para índices 1-6 do JSON
    const levelIndex = damageLevel;
    
    const damage = getRandomElement(gameData.dano[levelIndex]);
    const diceMatch = damage.descricao.match(/\d+d\d+/);
    const damageRoll = diceMatch ? rollDice(diceMatch[0]) : rollDice('1d6');
    
    currentAdventure.generatedItems.damages.push({
        location: damage.item,
        damage: damageRoll,
        description: damage.descricao,
        level: damageLevel
    });

    document.querySelector('.modal-overlay').remove();

    const log = `
        <div class="adventure-log" style="border-left-color: #f44336;">
            <h4>💢 Dano Recebido (Nível: ${damageLevel}/6)</h4>
            <p><strong>${damage.item}</strong></p>
            <p>${damage.descricao}</p>
            <p style="margin-top: 10px;"><strong style="color: #f44336;">Dano: ${damageRoll} pontos</strong></p>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Mostrar gerador de Mob com seletor de sorte
function showMobGenerator() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>👹 Gerar Mob</h3>
            <div class="slider-config">
                <label for="mobLuck">🍀 Sorte do Mob (1-6):</label>
                <input type="range" id="mobLuck" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="mobLuckValue">3</span></span>
            </div>
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateMobWithLuck()">Gerar Mob</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const luckInput = modal.querySelector('#mobLuck');
    const luckValue = modal.querySelector('#mobLuckValue');
    luckInput.addEventListener('input', function() {
        luckValue.textContent = this.value;
    });
}

// Gerar Mob com sorte selecionada
function generateMobWithLuck() {
    const mobLuck = parseInt(document.querySelector('#mobLuck').value);
    const mobLevel = mobLuck <= 2 ? 1 : mobLuck <= 4 ? 2 : 3;
    
    const mob = getRandomElement(gameData.mobs[mobLevel]);
    currentAdventure.generatedItems.mobs.push({
        ...mob,
        luck: mobLuck
    });

    // Remover modal
    document.querySelector('.modal-overlay').remove();

    // Gerar HTML para ataques
    const ataquesHTML = mob.ataques && mob.ataques.length > 0 
        ? `<div class="mob-ataques">
            <h5>⚔️ Ataques</h5>
            <div class="ataque-list">
                ${mob.ataques.map(ataque => `
                    <div class="ataque-item">
                        <div class="ataque-nome">${ataque.nome}</div>
                        <div class="ataque-dano">Dano: ${ataque.dano}</div>
                    </div>
                `).join('')}
            </div>
          </div>`
        : '';

    const log = `
        <div class="adventure-log">
            <h4>👹 Mob Encontrado (Sorte: ${mobLuck}/6)</h4>
            <div class="mob-card">
                <div class="mob-header">
                    <div class="mob-name">${mob.item}</div>
                    <div style="display: flex; gap: 20px;">
                        <div class="mob-hp">
                            <span>❤️ HP:</span>
                            <span style="color: #ff4444; font-weight: bold;">${mob.hp}</span>
                        </div>
                        <div class="mob-hp" style="border-left: 2px solid #d4af37; padding-left: 20px;">
                            <span>💪 Poder:</span>
                            <span style="color: #ffaa00; font-weight: bold;">${mob.poder}</span>
                        </div>
                    </div>
                </div>
                <p class="mob-descricao">${mob.descricao}</p>
                ${ataquesHTML}
                <div class="mob-stats">
                    <span><strong>Dano Base:</strong> ${mob.dano}</span>
                    <span><strong>Nível:</strong> ${mobLevel}</span>
                </div>
                <div style="margin-top: 15px; text-align: center;">
                    <button class="btn btn-primary" id="mobAttackBtn_${mobLevel}_${currentAdventure.generatedItems.mobs.length}">🎲 Calcular Dano do Mob</button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    
    // Adicionar event listener ao botão depois de criar o HTML
    const btnId = `mobAttackBtn_${mobLevel}_${currentAdventure.generatedItems.mobs.length}`;
    const btn = document.getElementById(btnId);
    if (btn) {
        btn.addEventListener('click', function() {
            showMobDamageCalculator(mob.item, mob.poder);
        });
    }
    
    showAdventureActions();
}

// Mostrar calculadora de dano simples do mob
function showMobDamageCalculator(mobName, mobPoder) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🎲 Calcular Dano - ${mobName}</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">O mob possui <strong style="color: #ffaa00;">${mobPoder}</strong> de poder.</p>
            
            <div style="margin-bottom: 25px;">
                <label style="color: #90caf9; display: block; margin-bottom: 8px;"><strong>Resultado da Rolagem do Mob:</strong></label>
                <input type="number" id="mobRollInput" min="0" value="0" style="width: 100%; padding: 10px; font-size: 16px; color: #fff; background: rgba(0,0,0,0.3); border: 2px solid #ffaa00; border-radius: 4px; text-align: center;">
            </div>
            
            <div style="margin-bottom: 25px;">
                <label style="color: #90caf9; display: block; margin-bottom: 8px;"><strong>Defesa do Personagem (0-10):</strong></label>
                <input type="number" id="mobDefenseInput" min="0" max="10" value="0" style="width: 100%; padding: 10px; font-size: 16px; color: #fff; background: rgba(0,0,0,0.3); border: 2px solid #ffaa00; border-radius: 4px; text-align: center;">
            </div>
            
            <div style="margin-bottom: 25px;">
                <label style="color: #90caf9; display: block; margin-bottom: 8px;"><strong>Resultado do D6 do Mob (1-6):</strong></label>
                <div class="attack-dice-grid" style="grid-template-columns: repeat(6, 1fr); gap: 8px;">
                    ${[1,2,3,4,5,6].map(num => `
                        <button class="btn btn-primary d6-simple-btn" data-d6="${num}" data-poder="${mobPoder}">
                            ${num}
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="modal-buttons">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Adicionar event listeners aos botões de d6
    document.querySelectorAll('.d6-simple-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const mobRoll = parseInt(document.getElementById('mobRollInput').value) || 0;
            const defense = parseInt(document.getElementById('mobDefenseInput').value) || 0;
            const d6Result = parseInt(this.dataset.d6);
            const poder = parseInt(this.dataset.poder);
            
            if (mobRoll === 0) {
                alert('Informe o resultado da rolagem do mob!');
                return;
            }
            
            calculateSimpleMobDamage(poder, mobRoll, defense, d6Result);
        });
    });
}

// Pedir dificuldade do ataque do jogador
function askPlayerForDifficulty(poder, attackName, damageDice, attackIndex) {
    document.querySelector('.modal-overlay').remove();
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>⚔️ Dificuldade do Ataque do Jogador</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">Qual é a dificuldade do seu ataque? (1-6)</p>
            <p style="color: #888; font-size: 14px; margin-bottom: 20px;">1 = Muito Fácil | 6 = Muito Difícil</p>
            
            <div class="attack-dice-grid" style="grid-template-columns: repeat(6, 1fr); gap: 10px; margin-bottom: 20px;">
                ${[1,2,3,4,5,6].map(num => `
                    <button class="btn btn-primary difficulty-btn" data-poder="${poder}" data-attack-name="${attackName}" data-attack-dano="${damageDice}" data-attack-index="${attackIndex}" data-difficulty="${num}">
                        ${num}
                    </button>
                `).join('')}
            </div>
            
            <div class="modal-buttons">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Adicionar event listeners aos botões de dificuldade
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const poder = parseInt(this.dataset.poder);
            const attackName = this.dataset.attackName;
            const attackDano = this.dataset.attackDano;
            const attackIndex = parseInt(this.dataset.attackIndex);
            const difficulty = parseInt(this.dataset.difficulty);
            askPlayerForDefense(poder, attackName, attackDano, attackIndex, difficulty);
        });
    });
}

// Pedir resistência/defesa do jogador
function askPlayerForDefense(poder, attackName, damageDice, attackIndex, difficulty) {
    document.querySelector('.modal-overlay').remove();
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🛡️ Defesa do Personagem</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">Qual é a defesa/resistência do seu personagem? (0-10)</p>
            
            <div class="attack-dice-grid" style="grid-template-columns: 1fr; margin-bottom: 20px;">
                <input type="number" id="defenseInput" min="0" max="10" value="0" style="width: 100%; padding: 10px; font-size: 16px; color: #fff; background: rgba(0,0,0,0.3); border: 2px solid #ffaa00; border-radius: 4px; text-align: center;">
            </div>
            
            <div class="modal-buttons">
                <button class="btn btn-primary" id="defenseNextBtn" data-poder="${poder}" data-attack-name="${attackName}" data-attack-dano="${damageDice}" data-attack-index="${attackIndex}" data-difficulty="${difficulty}">Próximo</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Adicionar event listener ao botão próximo
    const nextBtn = document.getElementById('defenseNextBtn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const defense = parseInt(document.getElementById('defenseInput').value) || 0;
            const poder = parseInt(this.dataset.poder);
            const attackName = this.dataset.attackName;
            const attackDano = this.dataset.attackDano;
            const attackIndex = parseInt(this.dataset.attackIndex);
            const difficulty = parseInt(this.dataset.difficulty);
            askPlayerForD6Roll(poder, attackName, attackDano, attackIndex, difficulty, defense);
        });
    }
}

// Pedir resultado do d6 do mob
function askPlayerForD6Roll(poder, attackName, damageDice, attackIndex, difficulty, defense) {
    document.querySelector('.modal-overlay').remove();
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🎲 Resultado do D6 do Mob</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">Quanto o mob tirou no d6? (1-6)</p>
            <p style="color: #888; font-size: 14px; margin-bottom: 20px;">1 = Dano Leve | 6 = Dano Crítico</p>
            
            <div class="attack-dice-grid" style="grid-template-columns: repeat(6, 1fr); gap: 10px; margin-bottom: 20px;">
                ${[1,2,3,4,5,6].map(num => `
                    <button class="btn btn-primary d6-btn" data-poder="${poder}" data-attack-name="${attackName}" data-attack-dano="${damageDice}" data-attack-index="${attackIndex}" data-difficulty="${difficulty}" data-defense="${defense}" data-d6="${num}">
                        ${num}
                    </button>
                `).join('')}
            </div>
            
            <div class="modal-buttons">
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Adicionar event listeners aos botões de d6
    document.querySelectorAll('.d6-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const poder = parseInt(this.dataset.poder);
            const attackName = this.dataset.attackName;
            const attackDano = this.dataset.attackDano;
            const attackIndex = parseInt(this.dataset.attackIndex);
            const difficulty = parseInt(this.dataset.difficulty);
            const defense = parseInt(this.dataset.defense);
            const d6Result = parseInt(this.dataset.d6);
            calculateMobDamage(poder, attackName, attackDano, attackIndex, difficulty, defense, d6Result);
        });
    });
}

// Calcular dano do mob com nova fórmula simplificada
function calculateSimpleMobDamage(poder, mobRoll, defense, d6Result) {
    document.querySelector('.modal-overlay').remove();
    
    // D6 multipliers: 1=leve (0.5x), 2=0.75x, 3=normal (1x), 4=1.5x, 5=2x, 6=crítico (3x)
    const d6Multipliers = {
        1: 0.5,    // Leve
        2: 0.75,   // Glancing
        3: 1.0,    // Normal
        4: 1.5,    // Forte
        5: 2.0,    // Muito Forte
        6: 3.0     // Crítico
    };
    
    const d6Multiplier = d6Multipliers[d6Result] || 1.0;
    
    // Fórmula simplificada:
    // Dano Base = Poder × Resultado da Rolagem
    // Redução de Defesa = 1 - (Defesa / 15)
    // Dano Final = Dano Base × Redução × Multiplicador D6
    
    const baseDamage = poder * mobRoll;
    const defenseReduction = Math.max(0.1, 1 - (defense / 15));  // Mínimo 10% de dano
    const damageAfterDefense = baseDamage * defenseReduction;
    const finalDamage = Math.max(0, Math.round(damageAfterDefense * d6Multiplier));
    
    // Labels para o d6
    const d6Labels = {
        1: "Leve ⚡",
        2: "Glancing 🎯",
        3: "Normal ⚔️",
        4: "Forte 💪",
        5: "Muito Forte 🔥",
        6: "Crítico ✨"
    };
    
    const defensePercentage = (1 - defenseReduction) * 100;
    
    const log = `
        <div class="adventure-log" style="border-left-color: #ff6b9d; background: rgba(255, 107, 157, 0.1);">
            <h4>💥 Ataque do Mob</h4>
            <div class="player-attack-card" style="border-color: #ff6b9d;">
                <div class="attack-info">
                    <div class="attack-detail">
                        <span class="attack-label">Poder do Mob:</span>
                        <span class="attack-value">${poder}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Resultado da Rolagem:</span>
                        <span class="attack-value">${mobRoll}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Defesa do Personagem:</span>
                        <span class="attack-value">${defense}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Resultado do D6:</span>
                        <span class="attack-value">${d6Labels[d6Result]} (${d6Multiplier}x)</span>
                    </div>
                </div>
                <div class="attack-damage" style="border-color: #ff6b9d; background: rgba(255, 107, 157, 0.2);">
                    <span class="damage-label">Base: ${Math.round(baseDamage)} HP | Redução por Defesa: ${Math.round(defensePercentage)}% | Após Defesa: ${Math.round(damageAfterDefense)} HP | D6 (${d6Multiplier}x)</span>
                    <span class="damage-value">${finalDamage} HP</span>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Calcular dano do mob com nova fórmula
function calculateMobDamage(poder, attackName, damageDice, attackIndex, difficulty, defense, d6Result) {
    document.querySelector('.modal-overlay').remove();
    
    // Rolar o dado do ataque
    const damageRoll = rollDice(damageDice);
    
    // D6 multipliers: 1=leve (0.5x), 2=0.75x, 3=normal (1x), 4=1.5x, 5=2x, 6=crítico (3x)
    const d6Multipliers = {
        1: 0.5,    // Leve
        2: 0.75,   // Glancing
        3: 1.0,    // Normal
        4: 1.5,    // Forte
        5: 2.0,    // Muito Forte
        6: 3.0     // Crítico
    };
    
    const d6Multiplier = d6Multipliers[d6Result] || 1.0;
    
    // Nova fórmula de dano:
    // Dano Base = Poder × Dificuldade
    // Redução de Defesa = 1 - (Defesa / 15) (cada 15 pontos = 100% redução)
    // Dano Final = Dano Base × (1 - Defesa/15) × Multiplicador D6
    
    const baseDamage = poder * difficulty;
    const defenseReduction = Math.max(0.1, 1 - (defense / 15));  // Mínimo 10% de dano mesmo com defesa máxima
    const damageAfterDefense = baseDamage * defenseReduction;
    const finalDamage = Math.max(0, Math.round(damageAfterDefense * d6Multiplier));
    
    // Labels para o d6
    const d6Labels = {
        1: "Leve ⚡",
        2: "Glancing 🎯",
        3: "Normal ⚔️",
        4: "Forte 💪",
        5: "Muito Forte 🔥",
        6: "Crítico ✨"
    };
    
    // Labels para a dificuldade
    const difficultyLabels = {
        1: "Muito Fácil",
        2: "Fácil",
        3: "Médio",
        4: "Difícil",
        5: "Muito Difícil",
        6: "Praticamente Impossível"
    };
    
    const log = `
        <div class="adventure-log" style="border-left-color: #ff6b9d; background: rgba(255, 107, 157, 0.1);">
            <h4>💥 Ataque do Mob</h4>
            <div class="player-attack-card" style="border-color: #ff6b9d;">
                <div class="attack-info">
                    <div class="attack-detail">
                        <span class="attack-label">Ataque Usado:</span>
                        <span class="attack-value">${attackName}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Dado de Dano:</span>
                        <span class="attack-value">${damageDice}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Resultado do Dado:</span>
                        <span class="attack-value">${damageRoll}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Dificuldade do Ataque:</span>
                        <span class="attack-value">${difficulty} - ${difficultyLabels[difficulty]}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Defesa do Personagem:</span>
                        <span class="attack-value">${defense}</span>
                    </div>
                    <div class="attack-detail">
                        <span class="attack-label">Resultado do D6:</span>
                        <span class="attack-value">${d6Labels[d6Result]} (${d6Multiplier}x)</span>
                    </div>
                </div>
                <div class="attack-damage" style="border-color: #ff6b9d; background: rgba(255, 107, 157, 0.2);">
                    <span class="damage-label">Base: ${Math.round(baseDamage)} HP | Redução por Defesa: ${Math.round((1 - defenseReduction) * 100)}% | Após Defesa: ${Math.round(damageAfterDefense)} HP | D6 (${d6Multiplier}x)</span>
                    <span class="damage-value">${finalDamage} HP</span>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Gerar Armadilha
function generateTrap() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🔒 Gerar Armadilha</h3>
            <div class="slider-config">
                <label for="trapLevel">📊 Nível da Armadilha (1-6):</label>
                <input type="range" id="trapLevel" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="trapLevelValue">3</span></span>
            </div>
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateTrapWithLevel()">Gerar Armadilha</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const levelInput = modal.querySelector('#trapLevel');
    const levelValue = modal.querySelector('#trapLevelValue');
    levelInput.addEventListener('input', function() {
        levelValue.textContent = this.value;
    });
}

function generateTrapWithLevel() {
    const trapLevel = parseInt(document.querySelector('#trapLevel').value);
    const levelIndex = trapLevel <= 2 ? 1 : trapLevel <= 4 ? 2 : 3;
    const trap = getRandomElement(gameData.armadilha[levelIndex]);
    currentAdventure.generatedItems.traps.push({
        ...trap,
        level: trapLevel
    });

    document.querySelector('.modal-overlay').remove();

    const log = `
        <div class="adventure-log" style="border-left-color: #ff9800;">
            <h4>🔒 Armadilha Ativada (Nível: ${trapLevel}/6)</h4>
            <p><strong>${trap.item}</strong></p>
            <p>${trap.descricao}</p>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Gerar Caos/Evento
function generateChaos() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🌀 Gerar Caos</h3>
            <div class="slider-config">
                <label for="chaosLevel">📊 Nível do Caos (1-6):</label>
                <input type="range" id="chaosLevel" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="chaosLevelValue">3</span></span>
            </div>
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateChaosWithLevel()">Gerar Caos</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const levelInput = modal.querySelector('#chaosLevel');
    const levelValue = modal.querySelector('#chaosLevelValue');
    levelInput.addEventListener('input', function() {
        levelValue.textContent = this.value;
    });
}

function generateChaosWithLevel() {
    const chaosLevel = parseInt(document.querySelector('#chaosLevel').value);
    const levelIndex = chaosLevel <= 2 ? 1 : chaosLevel <= 4 ? 2 : 3;
    const chaos = getRandomElement(gameData.caos[levelIndex]);
    currentAdventure.generatedItems.chaos.push({
        ...chaos,
        level: chaosLevel
    });

    document.querySelector('.modal-overlay').remove();

    const log = `
        <div class="adventure-log" style="border-left-color: #9c27b0;">
            <h4>🌀 Evento Caótico (Nível: ${chaosLevel}/6)</h4>
            <p><strong>${chaos.item}</strong></p>
            <p>${chaos.descricao}</p>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Gerar Recompensa
function generateReward() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🎁 Gerar Recompensa</h3>
            <div class="slider-config">
                <label for="rewardLevel">📊 Nível da Recompensa (1-6):</label>
                <input type="range" id="rewardLevel" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="rewardLevelValue">3</span></span>
            </div>
            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateRewardWithLevel()">Gerar Recompensa</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const levelInput = modal.querySelector('#rewardLevel');
    const levelValue = modal.querySelector('#rewardLevelValue');
    levelInput.addEventListener('input', function() {
        levelValue.textContent = this.value;
    });
}

function generateRewardWithLevel() {
    const rewardLevel = parseInt(document.querySelector('#rewardLevel').value);
    const levelIndex = rewardLevel <= 2 ? 1 : rewardLevel <= 4 ? 2 : 3;
    const reward = getRandomElement(gameData.recompensa[levelIndex]);
    currentAdventure.generatedItems.rewards.push({
        ...reward,
        level: rewardLevel
    });

    document.querySelector('.modal-overlay').remove();

    const log = `
        <div class="adventure-log" style="border-left-color: #4caf50;">
            <h4>🎁 Recompensa Encontrada (Nível: ${rewardLevel}/6)</h4>
            <p><strong>${reward.item}</strong></p>
            <p>${reward.descricao}</p>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    showAdventureActions();
}

// Voltar ao Menu
function backToMenu() {
    document.getElementById('mainMenu').classList.remove('hidden');
    document.getElementById('adventureResult').classList.add('hidden');
    document.getElementById('dungeonInfo').innerHTML = '';
    document.getElementById('adventureContent').innerHTML = '';
    document.getElementById('actionButtons').innerHTML = '';
    document.getElementById('dungeonInfo').style.display = 'none';
    document.getElementById('actionButtons').style.display = 'none';
}

// Mostrar Próximo Evento
function showNextEvent() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>🔮 Próximo Evento</h3>
            <p style="color: #b0b0b0; margin-bottom: 20px;">O sistema determinará o próximo evento...</p>

            <div class="slider-config">
                <label for="nextEventLevel">📊 Nível (1-6):</label>
                <input type="range" id="nextEventLevel" min="1" max="6" value="3" class="slider">
                <span class="slider-config-value"><span id="nextEventLevelValue">3</span></span>
            </div>

            <div class="modal-buttons">
                <button class="btn btn-primary" onclick="generateNextEvent()">Gerar Evento</button>
                <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const levelInput = modal.querySelector('#nextEventLevel');
    const levelValue = modal.querySelector('#nextEventLevelValue');
    levelInput.addEventListener('input', function() {
        levelValue.textContent = this.value;
    });
}

function generateNextEvent() {
    const level = parseInt(document.querySelector('#nextEventLevel').value);
    document.querySelector('.modal-overlay').remove();
    
    // Seleciona tipo de evento com pesos diferentes
    // Mob: 30%, Armadilha: 30%, Recompensa: 15%, Caos: 15%, Portal: 10%
    const eventWeights = [
        { type: 'mob', weight: 3 },
        { type: 'trap', weight: 3 },
        { type: 'reward', weight: 2 },
        { type: 'chaos', weight: 2 },
        { type: 'portal', weight: 1 }
    ];
    
    // Criar array expandido com base nos pesos
    let expandedEvents = [];
    eventWeights.forEach(event => {
        for (let i = 0; i < event.weight; i++) {
            expandedEvents.push(event.type);
        }
    });
    
    const selectedEventType = getRandomElement(expandedEvents);
    
    const eventDisplay = {
        'mob': '👹 Mob',
        'trap': '🔒 Armadilha',
        'reward': '🎁 Recompensa',
        'chaos': '🌀 Caos',
        'portal': '🌀 Portal para Outra Masmorra'
    };
    
    const log = `
        <div class="adventure-log" style="border-left-color: #2196f3; background: rgba(33, 150, 243, 0.1);">
            <h4>🔮 Próximo Evento Determinado</h4>
            <p><strong>Tipo:</strong> ${eventDisplay[selectedEventType]}</p>
            <p><strong>Nível:</strong> ${level}/6</p>
            <p style="margin-top: 10px; color: #90caf9;">O que virá a seguir...</p>
        </div>
    `;
    
    document.getElementById('adventureContent').innerHTML += log;
    
    // Gerar o evento após um pequeno delay visual
    setTimeout(() => {
        generateEventByType(selectedEventType, level);
    }, 500);
}

function generateEventByType(type, level) {
    switch(type) {
        case 'mob':
            generateMobDirect(level);
            break;
        case 'trap':
            generateTrapDirect(level);
            break;
        case 'reward':
            generateRewardDirect(level);
            break;
        case 'chaos':
            generateChaosDirect(level);
            break;
        case 'portal':
            generatePortal(level);
            break;
    }
    
    showAdventureActions();
}

// Funções diretas para gerar eventos
function generateMobDirect(level) {
    const mobLevel = level <= 2 ? 1 : level <= 4 ? 2 : 3;
    const mob = getRandomElement(gameData.mobs[mobLevel]);
    
    const log = `
        <div class="adventure-log">
            <h4>👹 Mob Aparece! (Nível: ${level}/6)</h4>
            <p><strong>${mob.item}</strong></p>
            <p>${mob.descricao}</p>
            <p style="margin-top: 10px; font-size: 0.9em;"><strong>Dano:</strong> ${mob.dano}</p>
        </div>
    `;
    document.getElementById('adventureContent').innerHTML += log;
}

function generateTrapDirect(level) {
    const trapLevel = level <= 2 ? 1 : level <= 4 ? 2 : 3;
    const trap = getRandomElement(gameData.armadilha[trapLevel]);
    
    const log = `
        <div class="adventure-log" style="border-left-color: #ff9800;">
            <h4>🔒 Armadilha Aparece! (Nível: ${level}/6)</h4>
            <p><strong>${trap.item}</strong></p>
            <p>${trap.descricao}</p>
        </div>
    `;
    document.getElementById('adventureContent').innerHTML += log;
}

function generateRewardDirect(level) {
    const rewardLevel = level <= 2 ? 1 : level <= 4 ? 2 : 3;
    const reward = getRandomElement(gameData.recompensa[rewardLevel]);
    
    const log = `
        <div class="adventure-log" style="border-left-color: #4caf50;">
            <h4>🎁 Recompensa Aparece! (Nível: ${level}/6)</h4>
            <p><strong>${reward.item}</strong></p>
            <p>${reward.descricao}</p>
        </div>
    `;
    document.getElementById('adventureContent').innerHTML += log;
}

function generateChaosDirect(level) {
    const chaosLevel = level <= 2 ? 1 : level <= 4 ? 2 : 3;
    const chaos = getRandomElement(gameData.caos[chaosLevel]);
    
    const log = `
        <div class="adventure-log" style="border-left-color: #9c27b0;">
            <h4>🌀 Caos Aparece! (Nível: ${level}/6)</h4>
            <p><strong>${chaos.item}</strong></p>
            <p>${chaos.descricao}</p>
        </div>
    `;
    document.getElementById('adventureContent').innerHTML += log;
}

function generatePortal(level) {
    const newDungeon = getRandomElement(gameData.masmorra[Math.min(level, 3)]);
    
    const log = `
        <div class="adventure-log" style="border-left-color: #e91e63; background: rgba(233, 30, 99, 0.1);">
            <h4>✨ Portal Abre! Teleporte para Nova Masmorra (Nível: ${level}/6)</h4>
            <p><strong>${newDungeon.item}</strong></p>
            <p>${newDungeon.descricao}</p>
            <p style="margin-top: 10px; font-style: italic; color: #f48fb1;">Você foi transportado para um novo local...</p>
        </div>
    `;
    document.getElementById('adventureContent').innerHTML += log;
}

// Rolador de Dados Simples (d2 ao d100)
function rollDiceSimple(diceType) {
    let max = parseInt(diceType.substring(1));
    let result = Math.floor(Math.random() * max) + 1;
    
    const resultDiv = document.getElementById('diceResult');
    resultDiv.classList.remove('hidden');
    
    // Adiciona classe para animação de piscar
    resultDiv.classList.remove('result-show');
    void resultDiv.offsetWidth; // Trigger reflow
    resultDiv.classList.add('result-show');
    
    resultDiv.innerHTML = `
        <div class="dice-result-content">
            <h4>🎲 Resultado do ${diceType.toUpperCase()}</h4>
            <p class="dice-value">${result}</p>
            <p class="dice-range">(1 - ${max})</p>
        </div>
    `;
}

// Listener para o slider de dificuldade
document.addEventListener('DOMContentLoaded', function() {
    const difficulty = document.getElementById('difficulty');
    if (difficulty) {
        difficulty.addEventListener('input', function() {
            document.getElementById('difficultyValue').textContent = this.value;
        });
    }
});
