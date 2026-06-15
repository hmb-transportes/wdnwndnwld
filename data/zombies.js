// Sistema de Zumbis do Eclipse Arena
// Tipos de zumbis com comportamentos e habilidades diferentes

const ZOMBIES = {
    common: {
        id: 'common',
        name: 'Zumbi Comum',
        description: 'Infected básico, lento mas persistente.',
        stats: {
            health: 30,
            attack: 5,
            defense: 2,
            speed: 40,
            damage: 8
        },
        behavior: 'chase',
        spawnRate: 0.7,
        xpReward: 10,
        abilities: []
    },
    
    runner: {
        id: 'runner',
        name: 'Corredor',
        description: 'Zumbi extremamente rápido e agressivo.',
        stats: {
            health: 20,
            attack: 8,
            defense: 1,
            speed: 180,
            damage: 12
        },
        behavior: 'aggressive',
        spawnRate: 0.15,
        xpReward: 25,
        abilities: ['sprint', 'leap']
    },
    
    giant: {
        id: 'giant',
        name: 'Gigante',
        description: 'Zumbi enorme com força devastadora.',
        stats: {
            health: 200,
            attack: 25,
            defense: 15,
            speed: 30,
            damage: 35
        },
        behavior: 'tank',
        spawnRate: 0.05,
        xpReward: 100,
        abilities: ['smash', 'stomp']
    },
    
    explosive: {
        id: 'explosive',
        name: 'Explosivo',
        description: 'Explode ao morrer, causando dano em área.',
        stats: {
            health: 15,
            attack: 0,
            defense: 0,
            speed: 50,
            damage: 50
        },
        behavior: 'kamikaze',
        spawnRate: 0.1,
        xpReward: 30,
        abilities: ['explode']
    },
    
    mutant: {
        id: 'mutant',
        name: 'Mutante',
        description: 'Zumbi com mutações estranhas e habilidades especiais.',
        stats: {
            health: 60,
            attack: 15,
            defense: 8,
            speed: 70,
            damage: 20
        },
        behavior: 'tactical',
        spawnRate: 0.08,
        xpReward: 50,
        abilities: ['acidSpit', 'regeneration']
    },
    
    armored: {
        id: 'armored',
        name: 'Blindado',
        description: 'Zumbi com armadura resistente a ataques físicos.',
        stats: {
            health: 80,
            attack: 10,
            defense: 25,
            speed: 35,
            damage: 15
        },
        behavior: 'tank',
        spawnRate: 0.07,
        xpReward: 40,
        abilities: ['armor', 'shield']
    },
    
    poisonous: {
        id: 'poisonous',
        name: 'Infectado Venenoso',
        description: 'Ataques causam dano contínuo por veneno.',
        stats: {
            health: 40,
            attack: 8,
            defense: 5,
            speed: 55,
            damage: 10
        },
        behavior: 'chase',
        spawnRate: 0.12,
        xpReward: 35,
        abilities: ['poison', 'toxicCloud']
    },
    
    eclipse: {
        id: 'eclipse',
        name: 'Zumbi do Eclipse',
        description: 'Zumbi transformado pelo poder do Eclipse, extremamente perigoso.',
        stats: {
            health: 100,
            attack: 20,
            defense: 12,
            speed: 90,
            damage: 25
        },
        behavior: 'aggressive',
        spawnRate: 0.03,
        xpReward: 150,
        abilities: ['eclipsePower', 'portalSummon'],
        eclipseOnly: true
    },
    
    boss: {
        id: 'boss',
        name: 'Chefe Zumbi',
        description: 'Líder das hordas com múltiplas fases.',
        stats: {
            health: 500,
            attack: 30,
            defense: 20,
            speed: 60,
            damage: 40
        },
        behavior: 'boss',
        spawnRate: 0.01,
        xpReward: 500,
        abilities: ['summonHorde', 'rageMode', 'areaAttack'],
        isBoss: true
    }
};

// Sistema de hordas
const HORDE_TYPES = {
    small: {
        name: 'Horda Pequena',
        zombieCount: 10,
        composition: ['common', 'common', 'common', 'runner', 'runner'],
        difficulty: 1
    },
    medium: {
        name: 'Horda Média',
        zombieCount: 25,
        composition: ['common', 'common', 'common', 'common', 'runner', 'runner', 'mutant', 'poisonous'],
        difficulty: 2
    },
    large: {
        name: 'Horda Grande',
        zombieCount: 50,
        composition: ['common', 'common', 'common', 'common', 'runner', 'runner', 'runner', 'mutant', 'mutant', 'poisonous', 'armored'],
        difficulty: 3
    },
    massive: {
        name: 'Horda Massiva',
        zombieCount: 100,
        composition: ['common', 'common', 'common', 'common', 'runner', 'runner', 'runner', 'runner', 'mutant', 'mutant', 'mutant', 'poisonous', 'poisonous', 'armored', 'armored', 'explosive', 'explosive'],
        difficulty: 4
    },
    eclipse: {
        name: 'Horda do Eclipse',
        zombieCount: 30,
        composition: ['eclipse', 'eclipse', 'eclipse', 'eclipse', 'eclipse', 'mutant', 'mutant', 'poisonous', 'armored', 'boss'],
        difficulty: 5,
        eclipseOnly: true
    }
};

// Funções auxiliares para zumbis
function getZombie(id) {
    return ZOMBIES[id];
}

function getAllZombies() {
    return Object.values(ZOMBIES);
}

function getZombiesByBehavior(behavior) {
    return Object.values(ZOMBIES).filter(z => z.behavior === behavior);
}

function getHorde(type) {
    return HORDE_TYPES[type];
}

function getRandomZombie(excludeEclipse = true) {
    const zombies = Object.values(ZOMBIES).filter(z => 
        !z.isBoss && (!excludeEclipse || !z.eclipseOnly)
    );
    
    // Seleção ponderada por spawnRate
    const totalRate = zombies.reduce((sum, z) => sum + z.spawnRate, 0);
    let random = Math.random() * totalRate;
    
    for (const zombie of zombies) {
        random -= zombie.spawnRate;
        if (random <= 0) {
            return zombie;
        }
    }
    
    return zombies[0];
}

module.exports = { 
    ZOMBIES, 
    HORDE_TYPES, 
    getZombie, 
    getAllZombies, 
    getZombiesByBehavior, 
    getHorde,
    getRandomZombie 
};
