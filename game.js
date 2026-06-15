// ECLIPSE ARENA - Jogo Principal
// Integra todos os sistemas do jogo

// Variáveis globais do jogo
let player;
let cursors;
let wasd;
let enemies = [];
let npcs = [];
let score = 0;
let camera;
let isPaused = false;

// Sistemas do jogo
let combatSystem;
let worldSystem;
let progressionSystem;
let uiSystem;

// Dados do jogo
let charactersData;
let ritualsData;
let zombiesData;
let biomesData;
let gameConfig;
let currentCharacter;
let currentRitual = null;

// Estado do Eclipse
let eclipseActive = false;
let eclipseTimer = 0;

// Cena do Lobby
class LobbyScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LobbyScene' });
    }
    
    preload() {
        // Carregar dados
        loadData();
        
        // Criar texturas básicas
        this.createLobbyTextures();
    }
    
    createLobbyTextures() {
        // Criar textura de partícula para o lobby
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(0xffd700, 0.5);
        graphics.beginPath();
        graphics.arc(10, 10, 5, 0, Math.PI * 2);
        graphics.fillPath();
        graphics.generateTexture('lobbyParticle', 20, 20);
    }
    
    create() {
        // Compartilhar dados globais
        this.charactersData = charactersData;
        this.ritualsData = ritualsData;
        this.zombiesData = zombiesData;
        this.biomesData = biomesData;
        this.gameConfig = gameConfig;
        
        // Criar sistema de lobby
        this.lobbySystem = new LobbySystem(this);
        
        // Evento de tecla ENTER para iniciar
        this.input.keyboard.on('keydown-ENTER', () => {
            if (this.lobbySystem.selectedCharacter) {
                this.lobbySystem.startGame();
            }
        });
    }
    
    update(time, delta) {
        // Update do lobby se necessário
    }
}

// Cena do Jogo Principal
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }
    
    preload() {
        // Carregar personagem selecionado
        const savedCharacterId = localStorage.getItem('eclipseArena_selectedCharacter') || 'warrior';
        currentCharacter = charactersData.getCharacter(savedCharacterId);
        
        // Criar texturas programaticamente
        this.createPlayerTexture(currentCharacter.colors);
        this.createEnemyTexture();
        this.createGroundTexture();
        this.createAttackTexture();
        this.createBackgroundTexture();
    }
    
    create() {
        // Compartilhar dados globais
        this.charactersData = charactersData;
        this.ritualsData = ritualsData;
        this.zombiesData = zombiesData;
        this.biomesData = biomesData;
        this.gameConfig = gameConfig;
        
        // Criar câmera
        camera = this.cameras.main;
        
        // Configurar controles
        this.setupControls();
        
        // Criar jogador
        this.createPlayer();
        
        // Configurar câmera
        camera.startFollow(player);
        camera.setZoom(1);
        
        // Carregar bioma inicial
        this.loadBiome('city');
        
        // Configurar combate
        this.setupCombat();
        
        // Inicializar sistemas
        this.initSystems();
        
        // Configurar eventos
        this.setupEvents();
    }
    
    createPlayerTexture(colors) {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Corpo do jogador
        graphics.fillStyle(colors.primary, 1);
        graphics.fillRect(0, 0, 40, 50);
        
        // Cabeça
        graphics.fillStyle(colors.accent, 1);
        graphics.fillRect(5, -15, 30, 20);
        
        // Olhos
        graphics.fillStyle(0x000000, 1);
        graphics.fillRect(10, -10, 5, 5);
        graphics.fillRect(25, -10, 5, 5);
        
        // Braços
        graphics.fillStyle(colors.secondary, 1);
        graphics.fillRect(-10, 5, 10, 25);
        graphics.fillRect(40, 5, 10, 25);
        
        // Pernas
        graphics.fillStyle(colors.primary, 1);
        graphics.fillRect(5, 50, 12, 20);
        graphics.fillRect(23, 50, 12, 20);
        
        graphics.generateTexture('player', 60, 70);
    }
    
    createEnemyTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Corpo do inimigo
        graphics.fillStyle(0xe94560, 1);
        graphics.fillRect(0, 0, 45, 55);
        
        // Cabeça
        graphics.fillStyle(0x8b0000, 1);
        graphics.fillRect(5, -18, 35, 22);
        
        // Olhos (vermelhos)
        graphics.fillStyle(0xff0000, 1);
        graphics.fillRect(10, -12, 8, 6);
        graphics.fillRect(27, -12, 8, 6);
        
        // Braços
        graphics.fillStyle(0xc73e54, 1);
        graphics.fillRect(-12, 8, 12, 28);
        graphics.fillRect(45, 8, 12, 28);
        
        // Pernas
        graphics.fillStyle(0x8b2a3a, 1);
        graphics.fillRect(5, 55, 15, 22);
        graphics.fillRect(25, 55, 15, 22);
        
        graphics.generateTexture('enemy', 60, 80);
    }
    
    createGroundTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        graphics.fillStyle(0x2d5a27, 1);
        graphics.fillRect(0, 0, 64, 64);
        
        graphics.fillStyle(0x3d7a37, 1);
        for (let i = 0; i < 10; i++) {
            const x = Math.random() * 64;
            const y = Math.random() * 64;
            graphics.fillRect(x, y, 4, 8);
        }
        
        graphics.generateTexture('ground', 64, 64);
    }
    
    createAttackTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        graphics.fillStyle(0xffffff, 0.8);
        graphics.beginPath();
        graphics.arc(30, 30, 25, 0, Math.PI * 2);
        graphics.fillPath();
        
        graphics.fillStyle(0xffd700, 0.6);
        graphics.beginPath();
        graphics.arc(30, 30, 15, 0, Math.PI * 2);
        graphics.fillPath();
        
        graphics.generateTexture('attack', 60, 60);
    }
    
    createBackgroundTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        graphics.fillStyle(0x1a1a2e, 1);
        graphics.fillRect(0, 0, 100, 100);
        
        graphics.fillStyle(0xffffff, 0.5);
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            graphics.fillRect(x, y, 2, 2);
        }
        
        graphics.generateTexture('background', 100, 100);
    }
    
    setupControls() {
        cursors = this.input.keyboard.createCursorKeys();
        wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            lightAttack: Phaser.Input.Keyboard.KeyCodes.J,
            heavyAttack: Phaser.Input.Keyboard.KeyCodes.K,
            block: Phaser.Input.Keyboard.KeyCodes.L,
            dodge: Phaser.Input.Keyboard.KeyCodes.I,
            grab: Phaser.Input.Keyboard.KeyCodes.O,
            ultimate: Phaser.Input.Keyboard.KeyCodes.U,
            sprint: Phaser.Input.Keyboard.KeyCodes.SHIFT,
            interact: Phaser.Input.Keyboard.KeyCodes.E,
            menu: Phaser.Input.Keyboard.KeyCodes.ESC
        });
    }
    
    createPlayer() {
        const biome = biomesData.getBiome('city');
        player = this.physics.add.sprite(
            biome.size.width / 2,
            biome.size.height / 2,
            'player'
        );
        player.setCollideWorldBounds(true);
        player.setScale(1.2);
        player.health = currentCharacter.stats.health;
        player.maxHealth = currentCharacter.stats.health;
        player.invincible = false;
    }
    
    loadBiome(biomeId) {
        const biome = biomesData.getBiome(biomeId);
        
        // Alterar cor de fundo
        this.cameras.main.setBackgroundColor('#' + biome.backgroundColor.toString(16).padStart(6, '0'));
        
        // Criar terreno
        const ground = this.add.tileSprite(
            0,
            0,
            biome.size.width,
            biome.size.height,
            'ground'
        );
        ground.setOrigin(0, 0);
        ground.setTint(biome.groundColor);
        
        // Configurar limites da câmera
        this.cameras.main.setBounds(0, 0, biome.size.width, biome.size.height);
        
        // Configurar limites do mundo
        this.physics.world.setBounds(0, 0, biome.size.width, biome.size.height);
        
        // Spawnar inimigos do bioma
        this.spawnBiomeEnemies(biome);
        
        this.currentBiome = biome;
    }
    
    spawnBiomeEnemies(biome) {
        const enemyCount = Phaser.Math.Between(5, 10);
        
        for (let i = 0; i < enemyCount; i++) {
            const enemyType = biome.enemies[Math.floor(Math.random() * biome.enemies.length)];
            this.spawnEnemy(enemyType, biome.size.width, biome.size.height);
        }
    }
    
    spawnEnemy(type, mapWidth, mapHeight) {
        const zombieData = zombiesData.getZombie(type);
        const x = Phaser.Math.Between(100, mapWidth - 100);
        const y = Phaser.Math.Between(100, mapHeight - 100);
        
        const distance = Phaser.Math.Distance.Between(x, y, player.x, player.y);
        if (distance < 200) {
            this.spawnEnemy(type, mapWidth, mapHeight);
            return;
        }
        
        const enemy = this.physics.add.sprite(x, y, 'enemy');
        enemy.setCollideWorldBounds(true);
        enemy.setScale(1.1);
        enemy.health = zombieData.stats.health;
        enemy.maxHealth = zombieData.stats.health;
        enemy.speed = zombieData.stats.speed;
        enemy.damage = zombieData.stats.damage;
        enemy.xpReward = zombieData.xpReward;
        enemy.type = type;
        enemy.lastAttackTime = 0;
        
        enemies.push(enemy);
    }
    
    setupCombat() {
        this.combatConfig = gameConfig.combat;
        
        // Eventos de combate
        this.input.keyboard.on('keydown-J', () => {
            if (combatSystem) combatSystem.lightAttack();
        });
        
        this.input.keyboard.on('keydown-K', () => {
            if (combatSystem) combatSystem.heavyAttack();
        });
        
        this.input.keyboard.on('keydown-L', () => {
            if (combatSystem) combatSystem.block();
        });
        
        this.input.keyboard.on('keydown-I', () => {
            if (combatSystem) combatSystem.dodge();
        });
        
        this.input.keyboard.on('keydown-O', () => {
            if (combatSystem) combatSystem.grab();
        });
        
        this.input.keyboard.on('keydown-U', () => {
            if (combatSystem) combatSystem.ultimate();
        });
    }
    
    initSystems() {
        // Inicializar sistema de combate (simplificado para MVP)
        combatSystem = {
            lightAttack: () => this.performLightAttack(),
            heavyAttack: () => this.performHeavyAttack(),
            block: () => this.performBlock(),
            dodge: () => this.performDodge(),
            grab: () => this.performGrab(),
            ultimate: () => this.performUltimate(),
            combatState: {
                isAttacking: false,
                isBlocking: false,
                isDodging: false,
                attackCooldown: 0,
                currentCombo: 0
            }
        };
        
        // Sistema de progressão (simplificado)
        progressionSystem = {
            playerData: {
                level: 1,
                currentXP: 0,
                xpToNextLevel: 100,
                skillPoints: 0
            },
            addXP: (amount) => this.addXP(amount)
        };
        
        // Sistema de UI (simplificado)
        uiSystem = {
            updateHealthBar: (current, max) => this.updateHealthBarUI(current, max),
            updateScore: (s) => this.updateScoreUI(s),
            updateXPBar: (current, max, level) => this.updateXPBarUI(current, max, level),
            showNotification: (msg) => this.showNotificationUI(msg)
        };
    }
    
    setupEvents() {
        // Menu de pausa
        this.input.keyboard.on('keydown-ESC', () => {
            if (isPaused) {
                isPaused = false;
                this.physics.resume();
            } else {
                isPaused = true;
                this.physics.pause();
            }
        });
    }
    
    performLightAttack() {
        if (combatSystem.combatState.isAttacking) return;
        
        combatSystem.combatState.isAttacking = true;
        combatSystem.combatState.currentCombo++;
        
        const damage = currentCharacter.abilities.lightPunch.damage;
        const attack = this.physics.add.sprite(player.x, player.y, 'attack');
        attack.setScale(1.2);
        attack.setAlpha(0.8);
        
        // Posicionar ataque
        if (cursors.left.isDown || wasd.left.isDown) {
            attack.x -= 40;
        } else if (cursors.right.isDown || wasd.right.isDown) {
            attack.x += 40;
        } else if (cursors.up.isDown || wasd.up.isDown) {
            attack.y -= 40;
        } else if (cursors.down.isDown || wasd.down.isDown) {
            attack.y += 40;
        }
        
        // Verificar colisões
        enemies.forEach((enemy, index) => {
            if (Phaser.Math.Distance.Between(attack.x, attack.y, enemy.x, enemy.y) < 50) {
                enemy.health -= damage;
                enemy.setTint(0xff0000);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 100;
                    progressionSystem.addXP(enemy.xpReward);
                    
                    this.time.delayedCall(2000, () => {
                        this.spawnEnemy('common', this.currentBiome.size.width, this.currentBiome.size.height);
                    });
                }
            }
        });
        
        this.time.delayedCall(200, () => {
            attack.destroy();
            combatSystem.combatState.isAttacking = false;
        });
    }
    
    performHeavyAttack() {
        if (combatSystem.combatState.isAttacking) return;
        
        combatSystem.combatState.isAttacking = true;
        combatSystem.combatState.currentCombo++;
        
        const damage = currentCharacter.abilities.heavyPunch.damage;
        const attack = this.physics.add.sprite(player.x, player.y, 'attack');
        attack.setScale(1.8);
        attack.setAlpha(0.9);
        attack.setTint(0xff6600);
        
        if (cursors.left.isDown || wasd.left.isDown) {
            attack.x -= 50;
        } else if (cursors.right.isDown || wasd.right.isDown) {
            attack.x += 50;
        } else if (cursors.up.isDown || wasd.up.isDown) {
            attack.y -= 50;
        } else if (cursors.down.isDown || wasd.down.isDown) {
            attack.y += 50;
        }
        
        enemies.forEach((enemy, index) => {
            if (Phaser.Math.Distance.Between(attack.x, attack.y, enemy.x, enemy.y) < 60) {
                enemy.health -= damage;
                enemy.setTint(0xff0000);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 150;
                    progressionSystem.addXP(enemy.xpReward * 1.5);
                    
                    this.time.delayedCall(2000, () => {
                        this.spawnEnemy('common', this.currentBiome.size.width, this.currentBiome.size.height);
                    });
                }
            }
        });
        
        this.time.delayedCall(300, () => {
            attack.destroy();
            combatSystem.combatState.isAttacking = false;
        });
    }
    
    performBlock() {
        if (combatSystem.combatState.isBlocking) return;
        
        combatSystem.combatState.isBlocking = true;
        player.setTint(0x0066ff);
        
        this.time.delayedCall(500, () => {
            combatSystem.combatState.isBlocking = false;
            player.clearTint();
        });
    }
    
    performDodge() {
        if (combatSystem.combatState.isDodging) return;
        
        combatSystem.combatState.isDodging = true;
        player.invincible = true;
        
        const dodgeSpeed = 400;
        if (cursors.left.isDown || wasd.left.isDown) {
            player.setVelocityX(-dodgeSpeed);
        } else if (cursors.right.isDown || wasd.right.isDown) {
            player.setVelocityX(dodgeSpeed);
        } else if (cursors.up.isDown || wasd.up.isDown) {
            player.setVelocityY(-dodgeSpeed);
        } else if (cursors.down.isDown || wasd.down.isDown) {
            player.setVelocityY(dodgeSpeed);
        }
        
        this.time.delayedCall(200, () => {
            combatSystem.combatState.isDodging = false;
            player.invincible = false;
        });
    }
    
    performGrab() {
        if (combatSystem.combatState.isAttacking) return;
        
        combatSystem.combatState.isAttacking = true;
        
        const damage = currentCharacter.abilities.grab.damage;
        enemies.forEach((enemy, index) => {
            if (Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y) < 50) {
                enemy.health -= damage;
                enemy.setTint(0x00ff00);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 200;
                    progressionSystem.addXP(enemy.xpReward * 2);
                }
            }
        });
        
        this.time.delayedCall(500, () => {
            combatSystem.combatState.isAttacking = false;
        });
    }
    
    performUltimate() {
        const ultimate = currentCharacter.ultimate;
        
        // Efeito visual
        const effect = this.add.circle(player.x, player.y, 100, 0xffd700, 0.8);
        this.tweens.add({
            targets: effect,
            scale: 3,
            alpha: 0,
            duration: 1000,
            onComplete: () => effect.destroy()
        });
        
        this.cameras.main.shake(500, 0.01);
        
        // Dano em área
        enemies.forEach((enemy, index) => {
            const distance = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
            if (distance <= ultimate.range) {
                enemy.health -= ultimate.damage;
                enemy.setTint(0xff0000);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 500;
                    progressionSystem.addXP(enemy.xpReward * 5);
                }
            }
        });
    }
    
    addXP(amount) {
        progressionSystem.playerData.currentXP += amount;
        
        while (progressionSystem.playerData.currentXP >= progressionSystem.playerData.xpToNextLevel) {
            progressionSystem.playerData.currentXP -= progressionSystem.playerData.xpToNextLevel;
            progressionSystem.playerData.level++;
            progressionSystem.playerData.xpToNextLevel = Math.floor(100 * Math.pow(1.5, progressionSystem.playerData.level - 1));
            progressionSystem.playerData.skillPoints += 3;
            
            uiSystem.showNotification(`LEVEL UP! Nível ${progressionSystem.playerData.level}`);
            this.cameras.main.flash(500, 255, 215, 0);
        }
        
        uiSystem.updateXPBar(
            progressionSystem.playerData.currentXP,
            progressionSystem.playerData.xpToNextLevel,
            progressionSystem.playerData.level
        );
    }
    
    updateHealthBarUI(current, max) {
        const healthFill = document.getElementById('health-fill');
        if (healthFill) {
            healthFill.style.width = Math.max(0, (current / max) * 100) + '%';
        }
    }
    
    updateScoreUI(s) {
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = 'Score: ' + s;
        }
    }
    
    updateXPBarUI(current, max, level) {
        const xpText = document.getElementById('xp-text');
        if (xpText) {
            xpText.textContent = `Nível ${level} - ${Math.floor(current)}/${max} XP`;
        }
    }
    
    showNotificationUI(message) {
        const notification = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 100,
            message,
            {
                fontSize: '32px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        notification.setOrigin(0.5);
        
        this.tweens.add({
            targets: notification,
            y: this.scale.height / 2 - 150,
            alpha: 0,
            duration: 2000,
            onComplete: () => notification.destroy()
        });
    }
    
    update(time, delta) {
        if (isPaused || !player) return;
        
        // Movimento do jogador
        let speed = gameConfig.player.baseSpeed;
        if (wasd.sprint.isDown) {
            speed *= gameConfig.player.sprintMultiplier;
        }
        
        player.setVelocity(0);
        
        if (cursors.left.isDown || wasd.left.isDown) {
            player.setVelocityX(-speed);
            player.setFlipX(true);
        } else if (cursors.right.isDown || wasd.right.isDown) {
            player.setVelocityX(speed);
            player.setFlipX(false);
        }
        
        if (cursors.up.isDown || wasd.up.isDown) {
            player.setVelocityY(-speed);
        } else if (cursors.down.isDown || wasd.down.isDown) {
            player.setVelocityY(speed);
        }
        
        // IA dos inimigos
        enemies.forEach(enemy => {
            if (!enemy.active) return;
            
            const angle = Phaser.Math.Angle.Between(enemy.x, enemy.y, player.x, player.y);
            enemy.setVelocity(
                Math.cos(angle) * enemy.speed,
                Math.sin(angle) * enemy.speed
            );
            
            const distance = Phaser.Math.Distance.Between(enemy.x, enemy.y, player.x, player.y);
            if (distance < 40 && time - enemy.lastAttackTime > 1000) {
                enemy.lastAttackTime = time;
                
                if (!player.invincible) {
                    let damage = enemy.damage;
                    if (combatSystem.combatState.isBlocking) {
                        damage *= (1 - gameConfig.combat.blockDamageReduction);
                    }
                    
                    player.health -= damage;
                    player.setTint(0xff0000);
                    this.time.delayedCall(100, () => player.clearTint());
                    
                    uiSystem.updateHealthBar(player.health, player.maxHealth);
                    
                    if (player.health <= 0) {
                        this.gameOver();
                    }
                }
            }
        });
        
        // Atualizar UI
        uiSystem.updateScore(score);
        uiSystem.updateHealthBar(player.health, player.maxHealth);
        
        // Resetar combo se não atacar
        if (combatSystem.combatState.currentCombo > 0) {
            combatSystem.combatState.comboTimer = (combatSystem.combatState.comboTimer || 0) + delta;
            if (combatSystem.combatState.comboTimer > 500) {
                combatSystem.combatState.currentCombo = 0;
                combatSystem.combatState.comboTimer = 0;
            }
        }
    }
    
    gameOver() {
        alert(`Game Over! Score: ${score} | Nível: ${progressionSystem.playerData.level}`);
        location.reload();
    }
}

// Configuração principal do jogo
const config = {
    type: Phaser.AUTO,
    width: 1200,
    height: 800,
    parent: 'game-container',
    backgroundColor: '#1a1a2e',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [LobbyScene, GameScene]
};

// Variáveis globais do jogo
let player;
let cursors;
let wasd;
let enemies = [];
let npcs = [];
let score = 0;
let camera;
let isPaused = false;

// Sistemas do jogo
let combatSystem;
let worldSystem;
let progressionSystem;
let uiSystem;

// Dados do jogo
let charactersData;
let ritualsData;
let zombiesData;
let biomesData;
let gameConfig;
let currentCharacter;
let currentRitual = null;

// Estado do Eclipse
let eclipseActive = false;
let eclipseTimer = 0;

// Cena do Lobby
class LobbyScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LobbyScene' });
    }
    
    preload() {
        // Carregar dados
        loadData();
        
        // Criar texturas básicas
        this.createLobbyTextures();
    }
    
    createLobbyTextures() {
        // Criar textura de partícula para o lobby
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(0xffd700, 0.5);
        graphics.beginPath();
        graphics.arc(10, 10, 5, 0, Math.PI * 2);
        graphics.fillPath();
        graphics.generateTexture('lobbyParticle', 20, 20);
    }
    
    create() {
        // Compartilhar dados globais
        this.charactersData = charactersData;
        this.ritualsData = ritualsData;
        this.zombiesData = zombiesData;
        this.biomesData = biomesData;
        this.gameConfig = gameConfig;
        
        // Criar sistema de lobby
        this.lobbySystem = new LobbySystem(this);
        
        // Evento de tecla ENTER para iniciar
        this.input.keyboard.on('keydown-ENTER', () => {
            if (this.lobbySystem.selectedCharacter) {
                this.lobbySystem.startGame();
            }
        });
    }
    
    update(time, delta) {
        // Update do lobby se necessário
    }
}

// Cena do Jogo Principal
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }
    
    preload() {
        // Carregar personagem selecionado
        const savedCharacterId = localStorage.getItem('eclipseArena_selectedCharacter') || 'warrior';
        currentCharacter = charactersData.getCharacter(savedCharacterId);
        
        // Criar texturas programaticamente
        this.createPlayerTexture(currentCharacter.colors);
        this.createEnemyTexture();
        this.createGroundTexture();
        this.createAttackTexture();
        this.createBackgroundTexture();
    }
    
    create() {
        // Compartilhar dados globais
        this.charactersData = charactersData;
        this.ritualsData = ritualsData;
        this.zombiesData = zombiesData;
        this.biomesData = biomesData;
        this.gameConfig = gameConfig;
        
        // Criar câmera
        camera = this.cameras.main;
        
        // Configurar controles
        this.setupControls();
        
        // Criar jogador
        this.createPlayer();
        
        // Configurar câmera
        camera.startFollow(player);
        camera.setZoom(1);
        
        // Carregar bioma inicial
        this.loadBiome('city');
        
        // Configurar combate
        this.setupCombat();
        
        // Inicializar sistemas
        this.initSystems();
        
        // Configurar eventos
        this.setupEvents();
    }
    
    createPlayerTexture(colors) {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Corpo do jogador
        graphics.fillStyle(colors.primary, 1);
        graphics.fillRect(0, 0, 40, 50);
        
        // Cabeça
        graphics.fillStyle(colors.accent, 1);
        graphics.fillRect(5, -15, 30, 20);
        
        // Olhos
        graphics.fillStyle(0x000000, 1);
        graphics.fillRect(10, -10, 5, 5);
        graphics.fillRect(25, -10, 5, 5);
        
        // Braços
        graphics.fillStyle(colors.secondary, 1);
        graphics.fillRect(-10, 5, 10, 25);
        graphics.fillRect(40, 5, 10, 25);
        
        // Pernas
        graphics.fillStyle(colors.primary, 1);
        graphics.fillRect(5, 50, 12, 20);
        graphics.fillRect(23, 50, 12, 20);
        
        graphics.generateTexture('player', 60, 70);
    }
    
    createEnemyTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Corpo do inimigo
        graphics.fillStyle(0xe94560, 1);
        graphics.fillRect(0, 0, 45, 55);
        
        // Cabeça
        graphics.fillStyle(0x8b0000, 1);
        graphics.fillRect(5, -18, 35, 22);
        
        // Olhos (vermelhos)
        graphics.fillStyle(0xff0000, 1);
        graphics.fillRect(10, -12, 8, 6);
        graphics.fillRect(27, -12, 8, 6);
        
        // Braços
        graphics.fillStyle(0xc73e54, 1);
        graphics.fillRect(-12, 8, 12, 28);
        graphics.fillRect(45, 8, 12, 28);
        
        // Pernas
        graphics.fillStyle(0x8b2a3a, 1);
        graphics.fillRect(5, 55, 15, 22);
        graphics.fillRect(25, 55, 15, 22);
        
        graphics.generateTexture('enemy', 60, 80);
    }
    
    createGroundTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        graphics.fillStyle(0x2d5a27, 1);
        graphics.fillRect(0, 0, 64, 64);
        
        graphics.fillStyle(0x3d7a37, 1);
        for (let i = 0; i < 10; i++) {
            const x = Math.random() * 64;
            const y = Math.random() * 64;
            graphics.fillRect(x, y, 4, 8);
        }
        
        graphics.generateTexture('ground', 64, 64);
    }
    
    createAttackTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        graphics.fillStyle(0xffffff, 0.8);
        graphics.beginPath();
        graphics.arc(30, 30, 25, 0, Math.PI * 2);
        graphics.fillPath();
        
        graphics.fillStyle(0xffd700, 0.6);
        graphics.beginPath();
        graphics.arc(30, 30, 15, 0, Math.PI * 2);
        graphics.fillPath();
        
        graphics.generateTexture('attack', 60, 60);
    }
    
    createBackgroundTexture() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        graphics.fillStyle(0x1a1a2e, 1);
        graphics.fillRect(0, 0, 100, 100);
        
        graphics.fillStyle(0xffffff, 0.5);
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            graphics.fillRect(x, y, 2, 2);
        }
        
        graphics.generateTexture('background', 100, 100);
    }
    
    setupControls() {
        cursors = this.input.keyboard.createCursorKeys();
        wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            lightAttack: Phaser.Input.Keyboard.KeyCodes.J,
            heavyAttack: Phaser.Input.Keyboard.KeyCodes.K,
            block: Phaser.Input.Keyboard.KeyCodes.L,
            dodge: Phaser.Input.Keyboard.KeyCodes.I,
            grab: Phaser.Input.Keyboard.KeyCodes.O,
            ultimate: Phaser.Input.Keyboard.KeyCodes.U,
            sprint: Phaser.Input.Keyboard.KeyCodes.SHIFT,
            interact: Phaser.Input.Keyboard.KeyCodes.E,
            menu: Phaser.Input.Keyboard.KeyCodes.ESC
        });
    }
    
    createPlayer() {
        const biome = biomesData.getBiome('city');
        player = this.physics.add.sprite(
            biome.size.width / 2,
            biome.size.height / 2,
            'player'
        );
        player.setCollideWorldBounds(true);
        player.setScale(1.2);
        player.health = currentCharacter.stats.health;
        player.maxHealth = currentCharacter.stats.health;
        player.invincible = false;
    }
    
    loadBiome(biomeId) {
        const biome = biomesData.getBiome(biomeId);
        
        // Alterar cor de fundo
        this.cameras.main.setBackgroundColor('#' + biome.backgroundColor.toString(16).padStart(6, '0'));
        
        // Criar terreno
        const ground = this.add.tileSprite(
            0,
            0,
            biome.size.width,
            biome.size.height,
            'ground'
        );
        ground.setOrigin(0, 0);
        ground.setTint(biome.groundColor);
        
        // Configurar limites da câmera
        this.cameras.main.setBounds(0, 0, biome.size.width, biome.size.height);
        
        // Configurar limites do mundo
        this.physics.world.setBounds(0, 0, biome.size.width, biome.size.height);
        
        // Spawnar inimigos do bioma
        this.spawnBiomeEnemies(biome);
        
        this.currentBiome = biome;
    }
    
    spawnBiomeEnemies(biome) {
        const enemyCount = Phaser.Math.Between(5, 10);
        
        for (let i = 0; i < enemyCount; i++) {
            const enemyType = biome.enemies[Math.floor(Math.random() * biome.enemies.length)];
            this.spawnEnemy(enemyType, biome.size.width, biome.size.height);
        }
    }
    
    spawnEnemy(type, mapWidth, mapHeight) {
        const zombieData = zombiesData.getZombie(type);
        const x = Phaser.Math.Between(100, mapWidth - 100);
        const y = Phaser.Math.Between(100, mapHeight - 100);
        
        const distance = Phaser.Math.Distance.Between(x, y, player.x, player.y);
        if (distance < 200) {
            this.spawnEnemy(type, mapWidth, mapHeight);
            return;
        }
        
        const enemy = this.physics.add.sprite(x, y, 'enemy');
        enemy.setCollideWorldBounds(true);
        enemy.setScale(1.1);
        enemy.health = zombieData.stats.health;
        enemy.maxHealth = zombieData.stats.health;
        enemy.speed = zombieData.stats.speed;
        enemy.damage = zombieData.stats.damage;
        enemy.xpReward = zombieData.xpReward;
        enemy.type = type;
        enemy.lastAttackTime = 0;
        
        enemies.push(enemy);
    }
    
    setupCombat() {
        this.combatConfig = gameConfig.combat;
        
        // Eventos de combate
        this.input.keyboard.on('keydown-J', () => {
            if (combatSystem) combatSystem.lightAttack();
        });
        
        this.input.keyboard.on('keydown-K', () => {
            if (combatSystem) combatSystem.heavyAttack();
        });
        
        this.input.keyboard.on('keydown-L', () => {
            if (combatSystem) combatSystem.block();
        });
        
        this.input.keyboard.on('keydown-I', () => {
            if (combatSystem) combatSystem.dodge();
        });
        
        this.input.keyboard.on('keydown-O', () => {
            if (combatSystem) combatSystem.grab();
        });
        
        this.input.keyboard.on('keydown-U', () => {
            if (combatSystem) combatSystem.ultimate();
        });
    }
    
    initSystems() {
        // Inicializar sistema de combate (simplificado para MVP)
        combatSystem = {
            lightAttack: () => this.performLightAttack(),
            heavyAttack: () => this.performHeavyAttack(),
            block: () => this.performBlock(),
            dodge: () => this.performDodge(),
            grab: () => this.performGrab(),
            ultimate: () => this.performUltimate(),
            combatState: {
                isAttacking: false,
                isBlocking: false,
                isDodging: false,
                attackCooldown: 0,
                currentCombo: 0
            }
        };
        
        // Sistema de progressão (simplificado)
        progressionSystem = {
            playerData: {
                level: 1,
                currentXP: 0,
                xpToNextLevel: 100,
                skillPoints: 0
            },
            addXP: (amount) => this.addXP(amount)
        };
        
        // Sistema de UI (simplificado)
        uiSystem = {
            updateHealthBar: (current, max) => this.updateHealthBarUI(current, max),
            updateScore: (s) => this.updateScoreUI(s),
            updateXPBar: (current, max, level) => this.updateXPBarUI(current, max, level),
            showNotification: (msg) => this.showNotificationUI(msg)
        };
    }
    
    setupEvents() {
        // Menu de pausa
        this.input.keyboard.on('keydown-ESC', () => {
            if (isPaused) {
                isPaused = false;
                this.physics.resume();
            } else {
                isPaused = true;
                this.physics.pause();
            }
        });
    }
    
    performLightAttack() {
        if (combatSystem.combatState.isAttacking) return;
        
        combatSystem.combatState.isAttacking = true;
        combatSystem.combatState.currentCombo++;
        
        const damage = currentCharacter.abilities.lightPunch.damage;
        const attack = this.physics.add.sprite(player.x, player.y, 'attack');
        attack.setScale(1.2);
        attack.setAlpha(0.8);
        
        // Posicionar ataque
        if (cursors.left.isDown || wasd.left.isDown) {
            attack.x -= 40;
        } else if (cursors.right.isDown || wasd.right.isDown) {
            attack.x += 40;
        } else if (cursors.up.isDown || wasd.up.isDown) {
            attack.y -= 40;
        } else if (cursors.down.isDown || wasd.down.isDown) {
            attack.y += 40;
        }
        
        // Verificar colisões
        enemies.forEach((enemy, index) => {
            if (Phaser.Math.Distance.Between(attack.x, attack.y, enemy.x, enemy.y) < 50) {
                enemy.health -= damage;
                enemy.setTint(0xff0000);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 100;
                    progressionSystem.addXP(enemy.xpReward);
                    
                    this.time.delayedCall(2000, () => {
                        this.spawnEnemy('common', this.currentBiome.size.width, this.currentBiome.size.height);
                    });
                }
            }
        });
        
        this.time.delayedCall(200, () => {
            attack.destroy();
            combatSystem.combatState.isAttacking = false;
        });
    }
    
    performHeavyAttack() {
        if (combatSystem.combatState.isAttacking) return;
        
        combatSystem.combatState.isAttacking = true;
        combatSystem.combatState.currentCombo++;
        
        const damage = currentCharacter.abilities.heavyPunch.damage;
        const attack = this.physics.add.sprite(player.x, player.y, 'attack');
        attack.setScale(1.8);
        attack.setAlpha(0.9);
        attack.setTint(0xff6600);
        
        if (cursors.left.isDown || wasd.left.isDown) {
            attack.x -= 50;
        } else if (cursors.right.isDown || wasd.right.isDown) {
            attack.x += 50;
        } else if (cursors.up.isDown || wasd.up.isDown) {
            attack.y -= 50;
        } else if (cursors.down.isDown || wasd.down.isDown) {
            attack.y += 50;
        }
        
        enemies.forEach((enemy, index) => {
            if (Phaser.Math.Distance.Between(attack.x, attack.y, enemy.x, enemy.y) < 60) {
                enemy.health -= damage;
                enemy.setTint(0xff0000);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 150;
                    progressionSystem.addXP(enemy.xpReward * 1.5);
                    
                    this.time.delayedCall(2000, () => {
                        this.spawnEnemy('common', this.currentBiome.size.width, this.currentBiome.size.height);
                    });
                }
            }
        });
        
        this.time.delayedCall(300, () => {
            attack.destroy();
            combatSystem.combatState.isAttacking = false;
        });
    }
    
    performBlock() {
        if (combatSystem.combatState.isBlocking) return;
        
        combatSystem.combatState.isBlocking = true;
        player.setTint(0x0066ff);
        
        this.time.delayedCall(500, () => {
            combatSystem.combatState.isBlocking = false;
            player.clearTint();
        });
    }
    
    performDodge() {
        if (combatSystem.combatState.isDodging) return;
        
        combatSystem.combatState.isDodging = true;
        player.invincible = true;
        
        const dodgeSpeed = 400;
        if (cursors.left.isDown || wasd.left.isDown) {
            player.setVelocityX(-dodgeSpeed);
        } else if (cursors.right.isDown || wasd.right.isDown) {
            player.setVelocityX(dodgeSpeed);
        } else if (cursors.up.isDown || wasd.up.isDown) {
            player.setVelocityY(-dodgeSpeed);
        } else if (cursors.down.isDown || wasd.down.isDown) {
            player.setVelocityY(dodgeSpeed);
        }
        
        this.time.delayedCall(200, () => {
            combatSystem.combatState.isDodging = false;
            player.invincible = false;
        });
    }
    
    performGrab() {
        if (combatSystem.combatState.isAttacking) return;
        
        combatSystem.combatState.isAttacking = true;
        
        const damage = currentCharacter.abilities.grab.damage;
        enemies.forEach((enemy, index) => {
            if (Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y) < 50) {
                enemy.health -= damage;
                enemy.setTint(0x00ff00);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 200;
                    progressionSystem.addXP(enemy.xpReward * 2);
                }
            }
        });
        
        this.time.delayedCall(500, () => {
            combatSystem.combatState.isAttacking = false;
        });
    }
    
    performUltimate() {
        const ultimate = currentCharacter.ultimate;
        
        // Efeito visual
        const effect = this.add.circle(player.x, player.y, 100, 0xffd700, 0.8);
        this.tweens.add({
            targets: effect,
            scale: 3,
            alpha: 0,
            duration: 1000,
            onComplete: () => effect.destroy()
        });
        
        this.cameras.main.shake(500, 0.01);
        
        // Dano em área
        enemies.forEach((enemy, index) => {
            const distance = Phaser.Math.Distance.Between(player.x, player.y, enemy.x, enemy.y);
            if (distance <= ultimate.range) {
                enemy.health -= ultimate.damage;
                enemy.setTint(0xff0000);
                this.time.delayedCall(100, () => enemy.clearTint());
                
                if (enemy.health <= 0) {
                    enemy.destroy();
                    enemies.splice(index, 1);
                    score += 500;
                    progressionSystem.addXP(enemy.xpReward * 5);
                }
            }
        });
    }
    
    addXP(amount) {
        progressionSystem.playerData.currentXP += amount;
        
        while (progressionSystem.playerData.currentXP >= progressionSystem.playerData.xpToNextLevel) {
            progressionSystem.playerData.currentXP -= progressionSystem.playerData.xpToNextLevel;
            progressionSystem.playerData.level++;
            progressionSystem.playerData.xpToNextLevel = Math.floor(100 * Math.pow(1.5, progressionSystem.playerData.level - 1));
            progressionSystem.playerData.skillPoints += 3;
            
            uiSystem.showNotification(`LEVEL UP! Nível ${progressionSystem.playerData.level}`);
            this.cameras.main.flash(500, 255, 215, 0);
        }
        
        uiSystem.updateXPBar(
            progressionSystem.playerData.currentXP,
            progressionSystem.playerData.xpToNextLevel,
            progressionSystem.playerData.level
        );
    }
    
    updateHealthBarUI(current, max) {
        const healthFill = document.getElementById('health-fill');
        if (healthFill) {
            healthFill.style.width = Math.max(0, (current / max) * 100) + '%';
        }
    }
    
    updateScoreUI(s) {
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = 'Score: ' + s;
        }
    }
    
    updateXPBarUI(current, max, level) {
        const xpText = document.getElementById('xp-text');
        if (xpText) {
            xpText.textContent = `Nível ${level} - ${Math.floor(current)}/${max} XP`;
        }
    }
    
    showNotificationUI(message) {
        const notification = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 100,
            message,
            {
                fontSize: '32px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        notification.setOrigin(0.5);
        
        this.tweens.add({
            targets: notification,
            y: this.scale.height / 2 - 150,
            alpha: 0,
            duration: 2000,
            onComplete: () => notification.destroy()
        });
    }
    
    update(time, delta) {
        if (isPaused || !player) return;
        
        // Movimento do jogador
        let speed = gameConfig.player.baseSpeed;
        if (wasd.sprint.isDown) {
            speed *= gameConfig.player.sprintMultiplier;
        }
        
        player.setVelocity(0);
        
        if (cursors.left.isDown || wasd.left.isDown) {
            player.setVelocityX(-speed);
            player.setFlipX(true);
        } else if (cursors.right.isDown || wasd.right.isDown) {
            player.setVelocityX(speed);
            player.setFlipX(false);
        }
        
        if (cursors.up.isDown || wasd.up.isDown) {
            player.setVelocityY(-speed);
        } else if (cursors.down.isDown || wasd.down.isDown) {
            player.setVelocityY(speed);
        }
        
        // IA dos inimigos
        enemies.forEach(enemy => {
            if (!enemy.active) return;
            
            const angle = Phaser.Math.Angle.Between(enemy.x, enemy.y, player.x, player.y);
            enemy.setVelocity(
                Math.cos(angle) * enemy.speed,
                Math.sin(angle) * enemy.speed
            );
            
            const distance = Phaser.Math.Distance.Between(enemy.x, enemy.y, player.x, player.y);
            if (distance < 40 && time - enemy.lastAttackTime > 1000) {
                enemy.lastAttackTime = time;
                
                if (!player.invincible) {
                    let damage = enemy.damage;
                    if (combatSystem.combatState.isBlocking) {
                        damage *= (1 - gameConfig.combat.blockDamageReduction);
                    }
                    
                    player.health -= damage;
                    player.setTint(0xff0000);
                    this.time.delayedCall(100, () => player.clearTint());
                    
                    uiSystem.updateHealthBar(player.health, player.maxHealth);
                    
                    if (player.health <= 0) {
                        this.gameOver();
                    }
                }
            }
        });
        
        // Atualizar UI
        uiSystem.updateScore(score);
        uiSystem.updateHealthBar(player.health, player.maxHealth);
        
        // Resetar combo se não atacar
        if (combatSystem.combatState.currentCombo > 0) {
            combatSystem.combatState.comboTimer = (combatSystem.combatState.comboTimer || 0) + delta;
            if (combatSystem.combatState.comboTimer > 500) {
                combatSystem.combatState.currentCombo = 0;
                combatSystem.combatState.comboTimer = 0;
            }
        }
    }
    
    gameOver() {
        alert(`Game Over! Score: ${score} | Nível: ${progressionSystem.playerData.level}`);
        location.reload();
    }
}

// Carregar dados
function loadData() {
    // Simular carregamento dos módulos (em produção, usar import real)
    charactersData = {
        getCharacter: (id) => {
            const chars = {
                warrior: {
                    id: 'warrior',
                    name: 'Kael',
                    title: 'Guerreiro Solar',
                    stats: { health: 120, attack: 15, defense: 12, speed: 8, combo: 10 },
                    abilities: {
                        lightPunch: { damage: 10, range: 40, cooldown: 200 },
                        heavyPunch: { damage: 25, range: 50, cooldown: 400 },
                        lightKick: { damage: 12, range: 45, cooldown: 250 },
                        heavyKick: { damage: 30, range: 55, cooldown: 450 },
                        block: { damageReduction: 0.7, duration: 500 },
                        dodge: { invincibilityFrames: 15, cooldown: 800 },
                        parry: { perfectBlockWindow: 100, counterDamage: 1.5 },
                        grab: { damage: 20, range: 35, cooldown: 1000 }
                    },
                    ultimate: {
                        name: 'Explosão Solar',
                        damage: 80,
                        range: 200,
                        duration: 2000,
                        cooldown: 15000
                    },
                    colors: { primary: 0xffd700, secondary: 0xff6b00, accent: 0xffffff }
                }
            };
            return chars[id];
        },
        getAllCharacters: () => ['warrior']
    };
    
    ritualsData = {
        getRitual: (id) => {
            const rituals = {
                sol: { id: 'sol', name: 'Ritual do Sol', effects: { attackMultiplier: 1.6, defenseMultiplier: 1.2, speedMultiplier: 1.3 } },
                sombras: { id: 'sombras', name: 'Ritual das Sombras', effects: { attackMultiplier: 1.8, defenseMultiplier: 0.8, speedMultiplier: 2.0 } }
            };
            return rituals[id];
        }
    };
    
    zombiesData = {
        getZombie: (id) => {
            const zombies = {
                common: { id: 'common', name: 'Zumbi Comum', stats: { health: 30, attack: 5, defense: 2, speed: 40, damage: 8 }, xpReward: 10 },
                runner: { id: 'runner', name: 'Corredor', stats: { health: 20, attack: 8, defense: 1, speed: 180, damage: 12 }, xpReward: 25 },
                giant: { id: 'giant', name: 'Gigante', stats: { health: 200, attack: 25, defense: 15, speed: 30, damage: 35 }, xpReward: 100 }
            };
            return zombies[id];
        },
        getRandomZombie: () => 'common'
    };
    
    biomesData = {
        getBiome: (id) => {
            const biomes = {
                city: { id: 'city', name: 'Cidade em Ruínas', backgroundColor: 0x2c3e50, groundColor: 0x34495e, size: { width: 3000, height: 3000 }, enemies: ['common', 'runner'], npcs: ['survivor'] },
                forest: { id: 'forest', name: 'Floresta Maldita', backgroundColor: 0x1a472a, groundColor: 0x2d5a27, size: { width: 4000, height: 4000 }, enemies: ['common', 'giant'], npcs: ['hunter'] },
                beach: { id: 'beach', name: 'Praia do Desespero', backgroundColor: 0x87ceeb, groundColor: 0xf4a460, size: { width: 2500, height: 2000 }, enemies: ['common'], npcs: ['fisherman'] }
            };
            return biomes[id];
        },
        getConnectedBiomes: (id) => ['forest', 'city', 'beach']
    };
    
    gameConfig = {
        player: {
            baseSpeed: 200,
            sprintMultiplier: 1.75
        },
        combat: {
            blockDamageReduction: 0.7
        }
    };
    currentCharacter = charactersData.getCharacter('warrior');
}

// Inicializar o jogo
const game = new Phaser.Game(config);
