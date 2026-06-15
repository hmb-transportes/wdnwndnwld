// Configuração Principal do Eclipse Arena
// Define todas as configurações globais do jogo

const GAME_CONFIG = {
    // Configurações do Phaser
    phaser: {
        type: Phaser.AUTO,
        width: 1280,
        height: 720,
        parent: 'game-container',
        backgroundColor: '#1a1a2e',
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 0 },
                debug: false,
                fps: 60
            }
        },
        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH
        }
    },
    
    // Configurações de desempenho
    performance: {
        targetFPS: 60,
        maxParticles: 500,
        maxEnemies: 100,
        maxProjectiles: 50,
        objectPooling: true,
        culling: true
    },
    
    // Configurações do jogador
    player: {
        defaultCharacter: 'warrior',
        maxHealth: 100,
        baseSpeed: 200,
        sprintMultiplier: 1.75,
        jumpForce: 400,
        collisionRadius: 25
    },
    
    // Configurações de combate
    combat: {
        // Tempos de cooldown (ms)
        lightAttackCooldown: 200,
        heavyAttackCooldown: 400,
        blockDuration: 500,
        dodgeCooldown: 600,
        parryWindow: 100,
        grabCooldown: 1000,
        ultimateCooldown: 15000,
        
        // Dano base
        lightAttackDamage: 10,
        heavyAttackDamage: 25,
        grabDamage: 20,
        
        // Combos
        maxComboLength: 5,
        comboWindow: 500,
        comboDamageMultiplier: 1.1,
        
        // Defesa
        blockDamageReduction: 0.7,
        parryDamageMultiplier: 1.5,
        dodgeInvincibilityFrames: 15
    },
    
    // Configurações do Eclipse
    eclipse: {
        // Chance do Eclipse acontecer (0.01 = 1%)
        spawnChance: 0.01,
        
        // Duração do Eclipse (ms)
        duration: 300000, // 5 minutos
        
        // Intervalo mínimo entre Eclipses (ms)
        minInterval: 600000, // 10 minutos
        
        // Efeitos visuais
        darkenSky: true,
        particleEffects: true,
        screenShake: true,
        colorShift: true
    },
    
    // Configurações de progressão
    progression: {
        maxLevel: 100,
        baseXP: 100,
        xpMultiplier: 1.5,
        skillPointsPerLevel: 3,
        attributePointsPerLevel: 2
    },
    
    // Configurações de save/load
    saveSystem: {
        autoSaveInterval: 60000, // 1 minuto
        maxSaveSlots: 5,
        saveKey: 'eclipseArena_save'
    },
    
    // Configurações de UI
    ui: {
        healthBarWidth: 200,
        healthBarHeight: 20,
        ultimateBarWidth: 150,
        ultimateBarHeight: 15,
        comboDisplayDuration: 2000,
        damageNumberDuration: 1000,
        notificationDuration: 3000
    },
    
    // Configurações de input
    input: {
        // Teclado
        keyboard: {
            moveUp: ['W', 'ArrowUp'],
            moveDown: ['S', 'ArrowDown'],
            moveLeft: ['A', 'ArrowLeft'],
            moveRight: ['D', 'ArrowRight'],
            lightAttack: ['J'],
            heavyAttack: ['K'],
            block: ['L'],
            dodge: ['I'],
            grab: ['O'],
            ultimate: ['U'],
            sprint: ['Shift'],
            interact: ['E'],
            menu: ['Escape']
        },
        
        // Gamepad
        gamepad: {
            enabled: true,
            deadzone: 0.1,
            vibration: true
        }
    },
    
    // Configurações de áudio
    audio: {
        masterVolume: 0.8,
        musicVolume: 0.6,
        sfxVolume: 0.8,
        voiceVolume: 1.0
    },
    
    // Configurações de multiplayer (futuro)
    multiplayer: {
        enabled: false,
        maxPlayers: 4,
        latencyCompensation: true,
        prediction: true
    }
};

// Configurações de desenvolvimento
const DEV_CONFIG = {
    debugMode: false,
    showFPS: false,
    showHitboxes: false,
    godMode: false,
    infiniteAmmo: false,
    skipIntro: false,
    fastLevelUp: false
};

// Funções auxiliares
function getConfig() {
    return GAME_CONFIG;
}

function getDevConfig() {
    return DEV_CONFIG;
}

function setConfig(path, value) {
    // Função para modificar configurações em runtime
    const keys = path.split('.');
    let obj = GAME_CONFIG;
    
    for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
    }
    
    obj[keys[keys.length - 1]] = value;
}

module.exports = { 
    GAME_CONFIG, 
    DEV_CONFIG, 
    getConfig, 
    getDevConfig, 
    setConfig 
};
