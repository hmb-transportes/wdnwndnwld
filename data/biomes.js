// Sistema de Biomas do Eclipse Arena
// Define as diferentes áreas do mundo aberto

const BIOMES = {
    city: {
        id: 'city',
        name: 'Cidade em Ruínas',
        description: 'Uma cidade moderna destruída pela infecção.',
        backgroundColor: 0x2c3e50,
        groundColor: 0x34495e,
        size: { width: 3000, height: 3000 },
        features: {
            buildings: true,
            roads: true,
            vehicles: true,
            debris: true
        },
        enemies: ['common', 'runner', 'mutant', 'armored'],
        npcs: ['survivor', 'merchant', 'guard'],
        items: ['weapons', 'ammo', 'medical', 'food'],
        weather: 'normal',
        timeOfDay: 'day',
        dangerLevel: 3
    },
    
    forest: {
        id: 'forest',
        name: 'Floresta Maldita',
        description: 'Uma floresta densa com criaturas mutantes.',
        backgroundColor: 0x1a472a,
        groundColor: 0x2d5a27,
        size: { width: 4000, height: 4000 },
        features: {
            trees: true,
            rivers: true,
            caves: true,
            animals: true
        },
        enemies: ['common', 'mutant', 'poisonous', 'giant'],
        npcs: ['hunter', 'survivor'],
        items: ['herbs', 'materials', 'food'],
        weather: 'rain',
        timeOfDay: 'night',
        dangerLevel: 4
    },
    
    beach: {
        id: 'beach',
        name: 'Praia do Desespero',
        description: 'Uma praia deserta com destroços e perigos marinhos.',
        backgroundColor: 0x87ceeb,
        groundColor: 0xf4a460,
        size: { width: 2500, height: 2000 },
        features: {
            water: true,
            sand: true,
            ships: true,
            crabs: true
        },
        enemies: ['common', 'poisonous'],
        npcs: ['fisherman', 'survivor'],
        items: ['fish', 'water', 'materials'],
        weather: 'sunny',
        timeOfDay: 'sunset',
        dangerLevel: 2
    },
    
    cave: {
        id: 'cave',
        name: 'Cavernas Profundas',
        description: 'Sistema de cavernas subterrâneas com segredos antigos.',
        backgroundColor: 0x1a1a2e,
        groundColor: 0x2d2d44,
        size: { width: 2000, height: 3000 },
        features: {
            crystals: true,
            undergroundLakes: true,
            ancientRuins: true,
            bats: true
        },
        enemies: ['mutant', 'giant', 'boss'],
        npcs: ['scientist', 'explorer'],
        items: ['rareMaterials', 'ancientArtifacts', 'gems'],
        weather: 'none',
        timeOfDay: 'dark',
        dangerLevel: 5
    },
    
    laboratory: {
        id: 'laboratory',
        name: 'Laboratório Abandonado',
        description: 'Instalação de pesquisa onde tudo começou.',
        backgroundColor: 0x4a4a4a,
        groundColor: 0x5a5a5a,
        size: { width: 1500, height: 1500 },
        features: {
            equipment: true,
            computers: true,
            containment: true,
            experiments: true
        },
        enemies: ['mutant', 'explosive', 'boss'],
        npcs: ['scientist', 'mechanic'],
        items: ['tech', 'blueprints', 'experimental'],
        weather: 'none',
        timeOfDay: 'artificial',
        dangerLevel: 5
    },
    
    temple: {
        id: 'temple',
        name: 'Templo Antigo',
        description: 'Ruínas de uma civilização perdida com poderes místicos.',
        backgroundColor: 0x8b4513,
        groundColor: 0xa0522d,
        size: { width: 2000, height: 2000 },
        features: {
            statues: true,
            altars: true,
            traps: true,
            treasures: true
        },
        enemies: ['eclipse', 'boss'],
        npcs: ['priest', 'guardian'],
        items: ['ritualItems', 'ancientWeapons', 'relics'],
        weather: 'mystical',
        timeOfDay: 'eternal',
        dangerLevel: 6
    },
    
    desert: {
        id: 'desert',
        name: 'Deserto de Cinzas',
        description: 'Um deserto árido coberto por cinzas vulcânicas.',
        backgroundColor: 0xc2b280,
        groundColor: 0xd4c4a8,
        size: { width: 5000, height: 4000 },
        features: {
            dunes: true,
            oases: true,
            ruins: true,
            sandstorms: true
        },
        enemies: ['common', 'armored', 'giant'],
        npcs: ['nomad', 'merchant'],
        items: ['water', 'materials', 'ancientTech'],
        weather: 'sandstorm',
        timeOfDay: 'day',
        dangerLevel: 4
    },
    
    mountain: {
        id: 'mountain',
        name: 'Montanhas Congeladas',
        description: 'Picos nevados com temperaturas extremas.',
        backgroundColor: 0xe0ffff,
        groundColor: 0xffffff,
        size: { width: 3500, height: 4500 },
        features: {
            snow: true,
            ice: true,
            caves: true,
            avalanches: true
        },
        enemies: ['giant', 'armored', 'boss'],
        npcs: ['survivor', 'hunter'],
        items: ['iceCrystals', 'rareOres', 'furs'],
        weather: 'snow',
        timeOfDay: 'day',
        dangerLevel: 5
    }
};

// Sistema de transição entre biomas
const BIOME_CONNECTIONS = {
    city: ['forest', 'beach', 'desert'],
    forest: ['city', 'cave', 'mountain', 'temple'],
    beach: ['city', 'ocean'],
    cave: ['forest', 'laboratory', 'temple'],
    laboratory: ['cave', 'city'],
    temple: ['forest', 'cave', 'mountain'],
    desert: ['city', 'mountain'],
    mountain: ['forest', 'desert', 'temple']
};

// Funções auxiliares para biomas
function getBiome(id) {
    return BIOMES[id];
}

function getAllBiomes() {
    return Object.values(BIOMES);
}

function getConnectedBiomes(biomeId) {
    return BIOME_CONNECTIONS[biomeId] || [];
}

function getBiomesByDangerLevel(minLevel, maxLevel) {
    return Object.values(BIOMES).filter(b => 
        b.dangerLevel >= minLevel && b.dangerLevel <= maxLevel
    );
}

function getRandomBiome() {
    const biomes = Object.values(BIOMES);
    return biomes[Math.floor(Math.random() * biomes.length)];
}

module.exports = { 
    BIOMES, 
    BIOME_CONNECTIONS, 
    getBiome, 
    getAllBiomes, 
    getConnectedBiomes,
    getBiomesByDangerLevel,
    getRandomBiome 
};
