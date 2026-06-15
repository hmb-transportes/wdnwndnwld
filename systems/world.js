// Sistema de Mundo do Eclipse Arena
// Gerencia biomas, transições, e exploração do mundo aberto

class WorldSystem {
    constructor(scene) {
        this.scene = scene;
        this.currentBiome = null;
        this.biomeInstances = {};
        this.worldObjects = [];
        this.transitionZones = [];
        this.weatherSystem = null;
        this.dayNightCycle = null;
        
        this.initWorldSystem();
    }
    
    initWorldSystem() {
        // Configurar eventos do mundo
        this.scene.events.on('update', this.update, this);
        
        // Inicializar sistemas
        this.initWeatherSystem();
        this.initDayNightCycle();
    }
    
    // Carregar bioma
    loadBiome(biomeId) {
        const biomeData = this.scene.biomesData.getBiome(biomeId);
        
        if (!biomeData) {
            console.error(`Biome ${biomeId} not found`);
            return;
        }
        
        // Limpar bioma anterior
        if (this.currentBiome) {
            this.unloadBiome();
        }
        
        this.currentBiome = biomeData;
        
        // Alterar cor de fundo
        this.scene.cameras.main.setBackgroundColor(biomeData.backgroundColor);
        
        // Criar terreno
        this.createTerrain(biomeData);
        
        // Criar objetos do bioma
        this.createBiomeObjects(biomeData);
        
        // Criar zonas de transição
        this.createTransitionZones(biomeData);
        
        // Aplicar clima
        this.setWeather(biomeData.weather);
        
        // Aplicar ciclo dia/noite
        this.setTimeOfDay(biomeData.timeOfDay);
        
        // Spawnar inimigos do bioma
        this.spawnBiomeEnemies(biomeData);
        
        // Spawnar NPCs do bioma
        this.spawnBiomeNPCs(biomeData);
        
        console.log(`Loaded biome: ${biomeData.name}`);
    }
    
    // Descarregar bioma atual
    unloadBiome() {
        // Destruir objetos do bioma
        this.worldObjects.forEach(obj => {
            if (obj && obj.destroy) {
                obj.destroy();
            }
        });
        this.worldObjects = [];
        
        // Destruir zonas de transição
        this.transitionZones.forEach(zone => {
            if (zone && zone.destroy) {
                zone.destroy();
            }
        });
        this.transitionZones = [];
        
        this.currentBiome = null;
    }
    
    // Criar terreno
    createTerrain(biomeData) {
        const { width, height } = biomeData.size;
        
        // Criar tilemap do terreno
        const ground = this.scene.add.tileSprite(
            0, 
            0, 
            width, 
            height, 
            'ground'
        );
        ground.setOrigin(0, 0);
        ground.setTint(biomeData.groundColor);
        
        this.worldObjects.push(ground);
        
        // Adicionar detalhes baseados no bioma
        this.addBiomeDetails(biomeData);
    }
    
    // Adicionar detalhes do bioma
    addBiomeDetails(biomeData) {
        const { width, height } = biomeData.size;
        const features = biomeData.features;
        
        // Adicionar árvores se o bioma tiver
        if (features.trees) {
            this.addTrees(width, height, 50);
        }
        
        // Adicionar construções se o bioma tiver
        if (features.buildings) {
            this.addBuildings(width, height, 20);
        }
        
        // Adicionar água se o bioma tiver
        if (features.water || features.rivers) {
            this.addWaterFeatures(width, height);
        }
        
        // Adicionar rochas/detritos
        if (features.debris) {
            this.addDebris(width, height, 100);
        }
    }
    
    // Adicionar árvores
    addTrees(width, height, count) {
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(100, width - 100);
            const y = Phaser.Math.Between(100, height - 100);
            
            const tree = this.createTree(x, y);
            this.worldObjects.push(tree);
        }
    }
    
    // Criar árvore
    createTree(x, y) {
        const tree = this.scene.add.container(x, y);
        
        // Tronco
        const trunk = this.scene.add.rectangle(0, 20, 20, 40, 0x8b4513);
        
        // Copa
        const foliage = this.scene.add.circle(0, -20, 35, 0x228b22);
        
        tree.add([trunk, foliage]);
        
        return tree;
    }
    
    // Adicionar construções
    addBuildings(width, height, count) {
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(200, width - 200);
            const y = Phaser.Math.Between(200, height - 200);
            
            const building = this.createBuilding(x, y);
            this.worldObjects.push(building);
        }
    }
    
    // Criar construção
    createBuilding(x, y) {
        const building = this.scene.add.container(x, y);
        
        // Corpo do prédio
        const body = this.scene.add.rectangle(0, 0, 100, 80, 0x696969);
        
        // Telhado
        const roof = this.scene.add.triangle(
            0, -40,
            -60, -40,
            0, -80,
            60, -40,
            0x4a4a4a
        );
        
        // Janelas
        const window1 = this.scene.add.rectangle(-25, -10, 15, 20, 0x87ceeb);
        const window2 = this.scene.add.rectangle(25, -10, 15, 20, 0x87ceeb);
        
        building.add([body, roof, window1, window2]);
        
        return building;
    }
    
    // Adicionar características de água
    addWaterFeatures(width, height) {
        // Criar rio ou lago
        const water = this.scene.add.rectangle(
            width / 2,
            height / 2,
            width * 0.3,
            height * 0.2,
            0x4169e1,
            0.7
        );
        
        this.worldObjects.push(water);
    }
    
    // Adicionar detritos
    addDebris(width, height, count) {
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(50, width - 50);
            const y = Phaser.Math.Between(50, height - 50);
            
            const debris = this.scene.add.rectangle(
                x, 
                y, 
                Phaser.Math.Between(10, 30), 
                Phaser.Math.Between(10, 30), 
                0x808080
            );
            
            this.worldObjects.push(debris);
        }
    }
    
    // Criar objetos do bioma
    createBiomeObjects(biomeData) {
        // Criar objetos interativos baseados no bioma
        if (biomeData.features.vehicles) {
            this.spawnVehicles(5);
        }
        
        if (biomeData.features.crystals) {
            this.spawnCrystals(10);
        }
        
        if (biomeData.features.altars) {
            this.spawnAltars(3);
        }
    }
    
    // Spawnar veículos
    spawnVehicles(count) {
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(200, this.currentBiome.size.width - 200);
            const y = Phaser.Math.Between(200, this.currentBiome.size.height - 200);
            
            const vehicle = this.createVehicle(x, y);
            this.worldObjects.push(vehicle);
        }
    }
    
    // Criar veículo
    createVehicle(x, y) {
        const vehicle = this.scene.add.container(x, y);
        
        // Corpo do carro
        const body = this.scene.add.rectangle(0, 0, 60, 30, 0x4169e1);
        
        // Rodas
        const wheel1 = this.scene.add.circle(-20, 15, 8, 0x1a1a1a);
        const wheel2 = this.scene.add.circle(20, 15, 8, 0x1a1a1a);
        
        vehicle.add([body, wheel1, wheel2]);
        
        return vehicle;
    }
    
    // Spawnar cristais
    spawnCrystals(count) {
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(100, this.currentBiome.size.width - 100);
            const y = Phaser.Math.Between(100, this.currentBiome.size.height - 100);
            
            const crystal = this.scene.add.polygon(
                x, 
                y, 
                [0, -30, -15, 0, 0, 20, 15, 0], 
                0x9370db
            );
            
            this.worldObjects.push(crystal);
        }
    }
    
    // Spawnar altares
    spawnAltars(count) {
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(300, this.currentBiome.size.width - 300);
            const y = Phaser.Math.Between(300, this.currentBiome.size.height - 300);
            
            const altar = this.createAltar(x, y);
            this.worldObjects.push(altar);
        }
    }
    
    // Criar altar
    createAltar(x, y) {
        const altar = this.scene.add.container(x, y);
        
        // Base
        const base = this.scene.add.rectangle(0, 20, 60, 40, 0x8b4513);
        
        // Topo
        const top = this.scene.add.rectangle(0, -10, 40, 20, 0xdaa520);
        
        altar.add([base, top]);
        
        return altar;
    }
    
    // Criar zonas de transição
    createTransitionZones(biomeData) {
        const connectedBiomes = this.scene.biomesData.getConnectedBiomes(biomeData.id);
        const { width, height } = biomeData.size;
        
        // Criar zonas nas bordas do mapa
        const zoneWidth = 100;
        
        // Zona norte
        if (connectedBiomes.length > 0) {
            const northZone = this.scene.add.rectangle(
                width / 2,
                0,
                width,
                zoneWidth,
                0x00ff00,
                0.3
            );
            northZone.setData('targetBiome', connectedBiomes[0]);
            northZone.setData('direction', 'north');
            this.transitionZones.push(northZone);
        }
        
        // Zona sul
        if (connectedBiomes.length > 1) {
            const southZone = this.scene.add.rectangle(
                width / 2,
                height,
                width,
                zoneWidth,
                0x00ff00,
                0.3
            );
            southZone.setData('targetBiome', connectedBiomes[1]);
            southZone.setData('direction', 'south');
            this.transitionZones.push(southZone);
        }
        
        // Adicionar física às zonas
        this.transitionZones.forEach(zone => {
            this.scene.physics.add.existing(zone);
            zone.body.setImmovable(true);
        });
    }
    
    // Verificar transição de bioma
    checkBiomeTransition() {
        if (!this.currentBiome) return;
        
        this.transitionZones.forEach(zone => {
            if (this.scene.physics.overlap(this.scene.player, zone)) {
                const targetBiome = zone.getData('targetBiome');
                if (targetBiome) {
                    this.loadBiome(targetBiome);
                }
            }
        });
    }
    
    // Spawnar inimigos do bioma
    spawnBiomeEnemies(biomeData) {
        const enemyTypes = biomeData.enemies;
        const enemyCount = Phaser.Math.Between(10, 20);
        
        for (let i = 0; i < enemyCount; i++) {
            const enemyType = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
            const x = Phaser.Math.Between(200, biomeData.size.width - 200);
            const y = Phaser.Math.Between(200, biomeData.size.height - 200);
            
            this.scene.spawnEnemy(enemyType, x, y);
        }
    }
    
    // Spawnar NPCs do bioma
    spawnBiomeNPCs(biomeData) {
        const npcTypes = biomeData.npcs;
        const npcCount = Phaser.Math.Between(3, 8);
        
        for (let i = 0; i < npcCount; i++) {
            const npcType = npcTypes[Math.floor(Math.random() * npcTypes.length)];
            const x = Phaser.Math.Between(300, biomeData.size.width - 300);
            const y = Phaser.Math.Between(300, biomeData.size.height - 300);
            
            this.scene.spawnNPC(npcType, x, y);
        }
    }
    
    // Sistema de clima
    initWeatherSystem() {
        this.weatherSystem = {
            current: 'normal',
            particles: null,
            intensity: 0
        };
    }
    
    // Definir clima
    setWeather(weatherType) {
        if (this.weatherSystem.current === weatherType) return;
        
        // Limpar clima anterior
        this.clearWeather();
        
        this.weatherSystem.current = weatherType;
        
        switch (weatherType) {
            case 'rain':
                this.createRain();
                break;
            case 'snow':
                this.createSnow();
                break;
            case 'sandstorm':
                this.createSandstorm();
                break;
            case 'mystical':
                this.createMysticalEffect();
                break;
            default:
                // Clima normal
                break;
        }
    }
    
    // Criar chuva
    createRain() {
        const rainParticle = this.scene.add.particles(0, 0, 'rain', {
            x: { min: 0, max: this.currentBiome.size.width },
            y: { min: -50, max: 0 },
            speedY: { min: 300, max: 500 },
            scale: { min: 0.5, max: 1 },
            alpha: { min: 0.3, max: 0.6 },
            frequency: 50,
            lifespan: 2000,
            blendMode: 'ADD'
        });
        
        this.weatherSystem.particles = rainParticle;
    }
    
    // Criar neve
    createSnow() {
        const snowParticle = this.scene.add.particles(0, 0, 'snow', {
            x: { min: 0, max: this.currentBiome.size.width },
            y: { min: -50, max: 0 },
            speedY: { min: 50, max: 100 },
            speedX: { min: -20, max: 20 },
            scale: { min: 0.3, max: 0.8 },
            alpha: { min: 0.5, max: 0.9 },
            frequency: 100,
            lifespan: 5000
        });
        
        this.weatherSystem.particles = snowParticle;
    }
    
    // Criar tempestade de areia
    createSandstorm() {
        const sandParticle = this.scene.add.particles(0, 0, 'sand', {
            x: { min: -100, max: this.currentBiome.size.width + 100 },
            y: { min: 0, max: this.currentBiome.size.height },
            speedX: { min: 200, max: 400 },
            scale: { min: 1, max: 2 },
            alpha: { min: 0.4, max: 0.7 },
            frequency: 30,
            lifespan: 3000
        });
        
        this.weatherSystem.particles = sandParticle;
        
        // Reduzir visibilidade
        this.scene.cameras.main.setFade(0.3);
    }
    
    // Criar efeito místico
    createMysticalEffect() {
        const mysticalParticle = this.scene.add.particles(0, 0, 'mystical', {
            x: { min: 0, max: this.currentBiome.size.width },
            y: { min: 0, max: this.currentBiome.size.height },
            speedX: { min: -30, max: 30 },
            speedY: { min: -30, max: 30 },
            scale: { min: 0.5, max: 1.5 },
            alpha: { min: 0.2, max: 0.5 },
            frequency: 200,
            lifespan: 4000,
            blendMode: 'ADD'
        });
        
        this.weatherSystem.particles = mysticalParticle;
    }
    
    // Limpar clima
    clearWeather() {
        if (this.weatherSystem.particles) {
            this.weatherSystem.particles.destroy();
            this.weatherSystem.particles = null;
        }
        
        this.scene.cameras.main.clearFade();
    }
    
    // Sistema de ciclo dia/noite
    initDayNightCycle() {
        this.dayNightCycle = {
            currentTime: 0,
            dayLength: 120000, // 2 minutos por dia completo
            phases: ['dawn', 'day', 'dusk', 'night'],
            currentPhase: 'day'
        };
    }
    
    // Definir hora do dia
    setTimeOfDay(timeOfDay) {
        this.dayNightCycle.currentPhase = timeOfDay;
        this.applyTimeOfDayEffects(timeOfDay);
    }
    
    // Aplicar efeitos de hora do dia
    applyTimeOfDayEffects(timeOfDay) {
        switch (timeOfDay) {
            case 'night':
            case 'dark':
                this.scene.cameras.main.setTint(0x444466);
                this.scene.cameras.main.setFade(0.4);
                break;
            case 'sunset':
                this.scene.cameras.main.setTint(0xff8844);
                break;
            case 'day':
            case 'sunny':
                this.scene.cameras.main.clearTint();
                this.scene.cameras.main.clearFade();
                break;
            case 'artificial':
                this.scene.cameras.main.setTint(0x666688);
                break;
            case 'eternal':
                this.scene.cameras.main.setTint(0xaa88aa);
                break;
            default:
                this.scene.cameras.main.clearTint();
                this.scene.cameras.main.clearFade();
        }
    }
    
    // Update do sistema
    update(time, delta) {
        // Verificar transição de bioma
        this.checkBiomeTransition();
        
        // Atualizar ciclo dia/noite
        if (this.dayNightCycle) {
            this.dayNightCycle.currentTime += delta;
            
            if (this.dayNightCycle.currentTime >= this.dayNightCycle.dayLength) {
                this.dayNightCycle.currentTime = 0;
                this.cycleDayNight();
            }
        }
    }
    
    // Ciclar dia/noite
    cycleDayNight() {
        const phases = this.dayNightCycle.phases;
        const currentIndex = phases.indexOf(this.dayNightCycle.currentPhase);
        const nextIndex = (currentIndex + 1) % phases.length;
        
        this.dayNightCycle.currentPhase = phases[nextIndex];
        this.applyTimeOfDayEffects(this.dayNightCycle.currentPhase);
    }
    
    // Limpar recursos
    destroy() {
        this.unloadBiome();
        this.clearWeather();
        
        if (this.dayNightCycle) {
            this.dayNightCycle = null;
        }
        
        this.scene.events.off('update', this.update, this);
    }
}

module.exports = WorldSystem;
