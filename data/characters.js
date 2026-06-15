// Sistema de Personagens do Eclipse Arena
// Dados estruturados para todos os personagens jogáveis

const CHARACTERS = {
    // Personagem 1: Guerreiro Solar
    warrior: {
        id: 'warrior',
        name: 'Kael',
        title: 'Guerreiro Solar',
        description: 'Um mestre das artes marciais que canaliza o poder do sol.',
        personality: 'Honrado, corajoso, protetor',
        voice: 'Grave e firme',
        favoriteRitual: 'sol',
        stats: {
            health: 120,
            attack: 15,
            defense: 12,
            speed: 8,
            combo: 10
        },
        abilities: {
            lightPunch: { damage: 10, range: 40, cooldown: 200, animation: 'lightPunch' },
            heavyPunch: { damage: 25, range: 50, cooldown: 400, animation: 'heavyPunch' },
            lightKick: { damage: 12, range: 45, cooldown: 250, animation: 'lightKick' },
            heavyKick: { damage: 30, range: 55, cooldown: 450, animation: 'heavyKick' },
            block: { damageReduction: 0.7, duration: 500, animation: 'block' },
            dodge: { invincibilityFrames: 15, cooldown: 800, animation: 'dodge' },
            parry: { perfectBlockWindow: 100, counterDamage: 1.5, animation: 'parry' },
            grab: { damage: 20, range: 35, cooldown: 1000, animation: 'grab' }
        },
        ultimate: {
            name: 'Explosão Solar',
            damage: 80,
            range: 200,
            duration: 2000,
            cooldown: 15000,
            description: 'Libera uma explosão de energia solar que atinge todos os inimigos ao redor.'
        },
        quotes: {
            intro: ['O sol brilha sobre nós!', 'Pela honra!', 'Nenhuma escuridão prevalecerá!'],
            victory: ['A luz vence!', 'Justiça foi feita!', 'O sol nunca se põe!'],
            defeat: ['A escuridão... me engoliu...', 'Não... ainda tenho...', 'O sol... se pôs...']
        },
        rivalries: {
            shadow: 'Oponente natural - luz vs escuridão',
            blood: 'Desconfiança - honra vs brutalidade'
        },
        colors: {
            primary: 0xffd700,
            secondary: 0xff6b00,
            accent: 0xffffff
        }
    },
    
    // Personagem 2: Assassina das Sombras
    shadow: {
        id: 'shadow',
        name: 'Nyx',
        title: 'Assassina das Sombras',
        description: 'Uma guerreira misteriosa que domina as artes das sombras.',
        personality: 'Calculista, silenciosa, letal',
        voice: 'Suave e sussurrante',
        favoriteRitual: 'sombras',
        stats: {
            health: 90,
            attack: 18,
            defense: 8,
            speed: 15,
            combo: 14
        },
        abilities: {
            lightPunch: { damage: 12, range: 35, cooldown: 150, animation: 'lightPunch' },
            heavyPunch: { damage: 28, range: 45, cooldown: 350, animation: 'heavyPunch' },
            lightKick: { damage: 14, range: 40, cooldown: 200, animation: 'lightKick' },
            heavyKick: { damage: 32, range: 50, cooldown: 400, animation: 'heavyKick' },
            block: { damageReduction: 0.5, duration: 400, animation: 'block' },
            dodge: { invincibilityFrames: 20, cooldown: 600, animation: 'dodge' },
            parry: { perfectBlockWindow: 80, counterDamage: 2.0, animation: 'parry' },
            grab: { damage: 25, range: 30, cooldown: 800, animation: 'grab' }
        },
        ultimate: {
            name: 'Dance das Sombras',
            damage: 100,
            range: 150,
            duration: 3000,
            cooldown: 12000,
            description: 'Teleporta-se entre sombras, atacando múltiplos inimigos instantaneamente.'
        },
        quotes: {
            intro: ['A escuridão me chama...', 'Sua luz... vai falhar.', 'Nada escapa das sombras.'],
            victory: ['As sombras... sempre vencem.', 'Mais um... para a escuridão.', 'Silêncio eterno.'],
            defeat: ['Luz... demais...', 'As sombras... me abandonaram...', 'Não... posso... ver...']
        },
        rivalries: {
            warrior: 'Oponente natural - escuridão vs luz',
            spirit: 'Aliança ocasional - ambos místicos'
        },
        colors: {
            primary: 0x1a1a2e,
            secondary: 0x4a4a6a,
            accent: 0x8b5cf6
        }
    },
    
    // Personagem 3: Berserker de Sangue
    blood: {
        id: 'blood',
        name: 'Grom',
        title: 'Berserker de Sangue',
        description: 'Um guerreiro brutal que fica mais forte com cada ferida.',
        personality: 'Agresivo, impulsivo, implacável',
        voice: 'Rouca e selvagem',
        favoriteRitual: 'sangue',
        stats: {
            health: 150,
            attack: 20,
            defense: 10,
            speed: 6,
            combo: 8
        },
        abilities: {
            lightPunch: { damage: 15, range: 45, cooldown: 250, animation: 'lightPunch' },
            heavyPunch: { damage: 35, range: 55, cooldown: 500, animation: 'heavyPunch' },
            lightKick: { damage: 18, range: 50, cooldown: 300, animation: 'lightKick' },
            heavyKick: { damage: 40, range: 60, cooldown: 550, animation: 'heavyKick' },
            block: { damageReduction: 0.4, duration: 300, animation: 'block' },
            dodge: { invincibilityFrames: 10, cooldown: 1000, animation: 'dodge' },
            parry: { perfectBlockWindow: 60, counterDamage: 2.5, animation: 'parry' },
            grab: { damage: 35, range: 40, cooldown: 1200, animation: 'grab' }
        },
        ultimate: {
            name: 'Fúria de Sangue',
            damage: 120,
            range: 100,
            duration: 5000,
            cooldown: 20000,
            description: 'Entra em estado de fúria, aumentando drasticamente o dano e velocidade.'
        },
        quotes: {
            intro: ['SANGUE!', 'Vou destruir você!', 'Mais carne para moer!'],
            victory: ['Delicioso!', 'Mais sangue!', 'NINGUÉM ME PARE!'],
            defeat: ['Preciso... de mais... sangue...', 'Não... estou... forte...', 'Ainda... posso... lutar...']
        },
        rivalries: {
            warrior: 'Desconfiança - brutalidade vs honra',
            nature: 'Inimizade - destruição vs preservação'
        },
        colors: {
            primary: 0x8b0000,
            secondary: 0xdc143c,
            accent: 0xff4500
        }
    }
};

// Funções auxiliares para personagens
function getCharacter(id) {
    return CHARACTERS[id];
}

function getAllCharacters() {
    return Object.values(CHARACTERS);
}

function getCharacterStats(id) {
    const character = CHARACTERS[id];
    return character ? character.stats : null;
}

module.exports = { CHARACTERS, getCharacter, getAllCharacters, getCharacterStats };
