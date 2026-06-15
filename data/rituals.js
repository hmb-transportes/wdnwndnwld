// Sistema de Rituais do Eclipse
// Rituais que mudam completamente o estilo de luta do personagem

const RITUALS = {
    dragon: {
        id: 'dragon',
        name: 'Ritual do Dragão',
        description: 'Canaliza o poder ancestral dos dragões, aumentando força e fogo.',
        element: 'fire',
        rarity: 'legendary',
        effects: {
            attackMultiplier: 2.0,
            defenseMultiplier: 1.3,
            speedMultiplier: 0.9,
            specialAbility: 'fireBreath',
            duration: 30000
        },
        visualEffects: {
            aura: 0xff4500,
            particles: 'fire',
            glow: true
        },
        unlockRequirements: {
            level: 20,
            quests: ['dragonShrine', 'defeatDragonKnight']
        }
    },
    
    moon: {
        id: 'moon',
        name: 'Ritual da Lua',
        description: 'Concede poderes lunares que aumentam velocidade e cura.',
        element: 'ice',
        rarity: 'epic',
        effects: {
            attackMultiplier: 1.2,
            defenseMultiplier: 1.1,
            speedMultiplier: 1.8,
            specialAbility: 'moonHeal',
            duration: 25000
        },
        visualEffects: {
            aura: 0xc0c0c0,
            particles: 'moonlight',
            glow: true
        },
        unlockRequirements: {
            level: 15,
            quests: ['moonTemple', 'lunarEclipse']
        }
    },
    
    storm: {
        id: 'storm',
        name: 'Ritual da Tempestade',
        description: 'Invoca o poder das tempestades com eletricidade e vento.',
        element: 'electric',
        rarity: 'epic',
        effects: {
            attackMultiplier: 1.5,
            defenseMultiplier: 0.9,
            speedMultiplier: 1.5,
            specialAbility: 'lightningStrike',
            duration: 20000
        },
        visualEffects: {
            aura: 0x4169e1,
            particles: 'lightning',
            glow: true
        },
        unlockRequirements: {
            level: 18,
            quests: ['stormPeak', 'thunderGod']
        }
    },
    
    blood: {
        id: 'blood',
        name: 'Ritual do Sangue',
        description: 'Sacrifica vida para poder devastador.',
        element: 'blood',
        rarity: 'rare',
        effects: {
            attackMultiplier: 2.5,
            defenseMultiplier: 0.5,
            speedMultiplier: 1.2,
            specialAbility: 'bloodFrenzy',
            duration: 15000,
            healthCost: 30
        },
        visualEffects: {
            aura: 0x8b0000,
            particles: 'blood',
            glow: true
        },
        unlockRequirements: {
            level: 10,
            quests: ['bloodAltar', 'sacrifice']
        }
    },
    
    shadow: {
        id: 'shadow',
        name: 'Ritual das Sombras',
        description: 'Merge com as sombras para invisibilidade e ataques sorrateiros.',
        element: 'dark',
        rarity: 'epic',
        effects: {
            attackMultiplier: 1.8,
            defenseMultiplier: 0.8,
            speedMultiplier: 2.0,
            specialAbility: 'shadowStep',
            duration: 20000
        },
        visualEffects: {
            aura: 0x1a1a2e,
            particles: 'shadow',
            glow: false,
            invisibility: true
        },
        unlockRequirements: {
            level: 16,
            quests: ['shadowRealm', 'defeatShadowLord']
        }
    },
    
    spirit: {
        id: 'spirit',
        name: 'Ritual do Espírito',
        description: 'Canaliza energias espirituais para proteção e contra-ataques.',
        element: 'spirit',
        rarity: 'legendary',
        effects: {
            attackMultiplier: 1.3,
            defenseMultiplier: 2.0,
            speedMultiplier: 1.1,
            specialAbility: 'spiritShield',
            duration: 35000
        },
        visualEffects: {
            aura: 0x9370db,
            particles: 'spirit',
            glow: true
        },
        unlockRequirements: {
            level: 25,
            quests: ['spiritWorld', 'ancestralWisdom']
        }
    },
    
    titan: {
        id: 'titan',
        name: 'Ritual do Titã',
        description: 'Aumenta drasticamente tamanho e força.',
        element: 'earth',
        rarity: 'legendary',
        effects: {
            attackMultiplier: 3.0,
            defenseMultiplier: 2.5,
            speedMultiplier: 0.5,
            specialAbility: 'titanSmash',
            duration: 25000,
            sizeMultiplier: 2.0
        },
        visualEffects: {
            aura: 0x8b4513,
            particles: 'earth',
            glow: true
        },
        unlockRequirements: {
            level: 30,
            quests: ['titanRuins', 'awakenTitan']
        }
    },
    
    ice: {
        id: 'ice',
        name: 'Ritual do Gelo',
        description: 'Congela inimigos e cria barreiras de gelo.',
        element: 'ice',
        rarity: 'rare',
        effects: {
            attackMultiplier: 1.2,
            defenseMultiplier: 1.5,
            speedMultiplier: 0.8,
            specialAbility: 'freezeBlast',
            duration: 20000
        },
        visualEffects: {
            aura: 0x00bfff,
            particles: 'ice',
            glow: true
        },
        unlockRequirements: {
            level: 12,
            quests: ['frozenCave', 'iceQueen']
        }
    },
    
    nature: {
        id: 'nature',
        name: 'Ritual da Natureza',
        description: 'Invoca o poder da natureza com vinhas e cura.',
        element: 'nature',
        rarity: 'epic',
        effects: {
            attackMultiplier: 1.4,
            defenseMultiplier: 1.4,
            speedMultiplier: 1.2,
            specialAbility: 'natureHeal',
            duration: 30000
        },
        visualEffects: {
            aura: 0x228b22,
            particles: 'leaves',
            glow: true
        },
        unlockRequirements: {
            level: 14,
            quests: ['sacredGrove', 'forestSpirit']
        }
    },
    
    sol: {
        id: 'sol',
        name: 'Ritual do Sol',
        description: 'Purifica com luz solar intensa.',
        element: 'light',
        rarity: 'epic',
        effects: {
            attackMultiplier: 1.6,
            defenseMultiplier: 1.2,
            speedMultiplier: 1.3,
            specialAbility: 'solarFlare',
            duration: 25000
        },
        visualEffects: {
            aura: 0xffd700,
            particles: 'light',
            glow: true
        },
        unlockRequirements: {
            level: 17,
            quests: ['sunTemple', 'solarEclipse']
        }
    },
    
    sea: {
        id: 'sea',
        name: 'Ritual do Mar',
        description: 'Controla águas e ondas para defesa e ataque.',
        element: 'water',
        rarity: 'rare',
        effects: {
            attackMultiplier: 1.3,
            defenseMultiplier: 1.6,
            speedMultiplier: 1.0,
            specialAbility: 'tidalWave',
            duration: 22000
        },
        visualEffects: {
            aura: 0x006994,
            particles: 'water',
            glow: true
        },
        unlockRequirements: {
            level: 13,
            quests: ['oceanDepths', 'poseidonTrident']
        }
    },
    
    beast: {
        id: 'beast',
        name: 'Ritual da Fera',
        description: 'Desperta instintos animais primordiais.',
        element: 'beast',
        rarity: 'rare',
        effects: {
            attackMultiplier: 1.8,
            defenseMultiplier: 1.0,
            speedMultiplier: 1.6,
            specialAbility: 'beastRage',
            duration: 18000
        },
        visualEffects: {
            aura: 0x8b4513,
            particles: 'claws',
            glow: true
        },
        unlockRequirements: {
            level: 11,
            quests: ['beastDen', 'alphaWolf']
        }
    }
};

// Funções auxiliares para rituais
function getRitual(id) {
    return RITUALS[id];
}

function getAllRituals() {
    return Object.values(RITUALS);
}

function getRitualsByRarity(rarity) {
    return Object.values(RITUALS).filter(r => r.rarity === rarity);
}

function getRitualsByElement(element) {
    return Object.values(RITUALS).filter(r => r.element === element);
}

module.exports = { RITUALS, getRitual, getAllRituals, getRitualsByRarity, getRitualsByElement };
