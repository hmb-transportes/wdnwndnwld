// Sistema de UI do Eclipse Arena
// Gerencia toda a interface do usuário

class UISystem {
    constructor(scene) {
        this.scene = scene;
        
        this.uiElements = {};
        this.healthBar = null;
        this.ultimateBar = null;
        this.comboDisplay = null;
        this.miniMap = null;
        this.inventoryUI = null;
        this.skillsUI = null;
        this.notifications = [];
        
        this.initUISystem();
    }
    
    initUISystem() {
        // Criar elementos principais da UI
        this.createHealthBar();
        this.createUltimateBar();
        this.createComboDisplay();
        this.createMiniMap();
        this.createControlsInfo();
        this.createXPBar();
        this.createScoreDisplay();
        
        // Configurar eventos
        this.scene.events.on('update', this.update, this);
    }
    
    // Criar barra de vida
    createHealthBar() {
        const config = this.scene.gameConfig.ui;
        
        // Container da barra de vida
        const healthContainer = this.scene.add.container(20, 20);
        
        // Background
        const healthBg = this.scene.add.rectangle(
            0, 
            0, 
            config.healthBarWidth, 
            config.healthBarHeight, 
            0x333333
        );
        healthBg.setStrokeStyle(2, 0xffffff);
        
        // Barra de vida
        this.healthBar = this.scene.add.rectangle(
            -config.healthBarWidth / 2 + 2, 
            0, 
            config.healthBarWidth - 4, 
            config.healthBarHeight - 4, 
            0xe94560
        );
        this.healthBar.setOrigin(0, 0.5);
        
        // Texto de vida
        const healthText = this.scene.add.text(
            config.healthBarWidth / 2 + 10,
            0,
            '100/100',
            {
                fontSize: '16px',
                color: '#ffffff',
                fontStyle: 'bold'
            }
        );
        
        healthContainer.add([healthBg, this.healthBar, healthText]);
        healthContainer.setScrollFactor(0);
        
        this.uiElements.healthContainer = healthContainer;
        this.uiElements.healthText = healthText;
    }
    
    // Criar barra de Ultimate
    createUltimateBar() {
        const config = this.scene.gameConfig.ui;
        
        // Container da barra de ultimate
        const ultimateContainer = this.scene.add.container(20, 60);
        
        // Background
        const ultimateBg = this.scene.add.rectangle(
            0,
            0,
            config.ultimateBarWidth,
            config.ultimateBarHeight,
            0x333333
        );
        ultimateBg.setStrokeStyle(2, 0xffd700);
        
        // Barra de ultimate
        this.ultimateBar = this.scene.add.rectangle(
            -config.ultimateBarWidth / 2 + 2,
            0,
            config.ultimateBarWidth - 4,
            config.ultimateBarHeight - 4,
            0xffd700
        );
        this.ultimateBar.setOrigin(0, 0.5);
        
        // Texto de ultimate
        const ultimateText = this.scene.add.text(
            config.ultimateBarWidth / 2 + 10,
            0,
            'ULTIMATE',
            {
                fontSize: '14px',
                color: '#ffd700',
                fontStyle: 'bold'
            }
        );
        
        ultimateContainer.add([ultimateBg, this.ultimateBar, ultimateText]);
        ultimateContainer.setScrollFactor(0);
        
        this.uiElements.ultimateContainer = ultimateContainer;
        this.uiElements.ultimateText = ultimateText;
    }
    
    // Criar display de combo
    createComboDisplay() {
        this.comboDisplay = this.scene.add.text(
            this.scene.scale.width / 2,
            100,
            '',
            {
                fontSize: '36px',
                color: '#ffff00',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        
        this.comboDisplay.setOrigin(0.5);
        this.comboDisplay.setScrollFactor(0);
        this.comboDisplay.setVisible(false);
        
        this.uiElements.comboDisplay = this.comboDisplay;
    }
    
    // Criar minimapa
    createMiniMap() {
        const mapSize = 150;
        const mapX = this.scene.scale.width - mapSize - 20;
        const mapY = 20;
        
        // Container do minimapa
        const miniMapContainer = this.scene.add.container(mapX, mapY);
        
        // Background
        const mapBg = this.scene.add.rectangle(
            0,
            0,
            mapSize,
            mapSize,
            0x1a1a2e
        );
        mapBg.setStrokeStyle(2, 0x4a4a6a);
        
        // Jogador no minimapa
        const playerDot = this.scene.add.circle(0, 0, 4, 0x00ff00);
        
        miniMapContainer.add([mapBg, playerDot]);
        miniMapContainer.setScrollFactor(0);
        
        this.uiElements.miniMapContainer = miniMapContainer;
        this.uiElements.playerDot = playerDot;
        this.uiElements.mapSize = mapSize;
    }
    
    // Criar informações de controles
    createControlsInfo() {
        const controlsInfo = this.scene.add.text(
            20,
            this.scene.scale.height - 120,
            this.getControlsText(),
            {
                fontSize: '12px',
                color: '#ffffff',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                padding: { x: 10, y: 10 }
            }
        );
        
        controlsInfo.setScrollFactor(0);
        
        this.uiElements.controlsInfo = controlsInfo;
    }
    
    // Obter texto de controles
    getControlsText() {
        return `CONTROLES:
WASD/Setas: Mover
Shift: Correr
J: Ataque Leve
K: Ataque Forte
L: Bloquear
I: Esquivar
O: Agarrar
U: Ultimate
E: Interagir
ESC: Menu`;
    }
    
    // Criar barra de XP
    createXPBar() {
        const xpBarWidth = 300;
        const xpBarHeight = 15;
        const xpBarX = this.scene.scale.width / 2;
        const xpBarY = this.scene.scale.height - 30;
        
        // Container da barra de XP
        const xpContainer = this.scene.add.container(xpBarX, xpBarY);
        
        // Background
        const xpBg = this.scene.add.rectangle(
            0,
            0,
            xpBarWidth,
            xpBarHeight,
            0x333333
        );
        xpBg.setStrokeStyle(1, 0x00ff00);
        
        // Barra de XP
        this.xpBar = this.scene.add.rectangle(
            -xpBarWidth / 2 + 1,
            0,
            xpBarWidth - 2,
            xpBarHeight - 2,
            0x00ff00
        );
        this.xpBar.setOrigin(0, 0.5);
        
        // Texto de XP
        const xpText = this.scene.add.text(
            0,
            -xpBarHeight - 15,
            'Nível 1 - 0/100 XP',
            {
                fontSize: '14px',
                color: '#00ff00',
                fontStyle: 'bold'
            }
        );
        xpText.setOrigin(0.5);
        
        xpContainer.add([xpBg, this.xpBar, xpText]);
        xpContainer.setScrollFactor(0);
        
        this.uiElements.xpContainer = xpContainer;
        this.uiElements.xpText = xpText;
    }
    
    // Criar display de score
    createScoreDisplay() {
        const scoreText = this.scene.add.text(
            this.scene.scale.width - 20,
            20,
            'Score: 0',
            {
                fontSize: '18px',
                color: '#ffffff',
                fontStyle: 'bold'
            }
        );
        
        scoreText.setOrigin(1, 0);
        scoreText.setScrollFactor(0);
        
        this.uiElements.scoreText = scoreText;
    }
    
    // Atualizar barra de vida
    updateHealthBar(currentHealth, maxHealth) {
        if (this.healthBar) {
            const percentage = Math.max(0, currentHealth / maxHealth);
            const config = this.scene.gameConfig.ui;
            
            this.healthBar.width = (config.healthBarWidth - 4) * percentage;
            
            // Mudar cor baseado na vida
            if (percentage > 0.6) {
                this.healthBar.fillColor = 0xe94560;
            } else if (percentage > 0.3) {
                this.healthBar.fillColor = 0xffa500;
            } else {
                this.healthBar.fillColor = 0xff0000;
            }
        }
        
        if (this.uiElements.healthText) {
            this.uiElements.healthText.setText(`${Math.max(0, currentHealth)}/${maxHealth}`);
        }
    }
    
    // Atualizar barra de Ultimate
    updateUltimateBar(cooldown, maxCooldown) {
        if (this.ultimateBar) {
            const percentage = 1 - (cooldown / maxCooldown);
            const config = this.scene.gameConfig.ui;
            
            this.ultimateBar.width = (config.ultimateBarWidth - 4) * percentage;
            
            // Indicar quando está pronta
            if (percentage >= 1) {
                this.ultimateBar.fillColor = 0xffd700;
                this.uiElements.ultimateText.setColor('#ffd700');
                this.uiElements.ultimateText.setText('ULTIMATE PRONTA!');
            } else {
                this.ultimateBar.fillColor = 0x666600;
                this.uiElements.ultimateText.setColor('#666600');
                this.uiElements.ultimateText.setText('ULTIMATE');
            }
        }
    }
    
    // Atualizar display de combo
    updateComboDisplay(comboCount) {
        if (comboCount > 1) {
            this.comboDisplay.setText(`${comboCount} HIT COMBO!`);
            this.comboDisplay.setVisible(true);
            
            // Animação de escala
            this.scene.tweens.add({
                targets: this.comboDisplay,
                scaleX: 1.2,
                scaleY: 1.2,
                duration: 100,
                yoyo: true,
                repeat: 0
            });
        } else {
            this.comboDisplay.setVisible(false);
        }
    }
    
    // Atualizar minimapa
    updateMiniMap(playerX, playerY, mapWidth, mapHeight) {
        if (this.uiElements.playerDot && this.uiElements.mapSize) {
            const mapSize = this.uiElements.mapSize;
            
            // Calcular posição do jogador no minimapa
            const mapX = (playerX / mapWidth) * mapSize - mapSize / 2;
            const mapY = (playerY / mapHeight) * mapSize - mapSize / 2;
            
            this.uiElements.playerDot.setPosition(mapX, mapY);
        }
    }
    
    // Atualizar barra de XP
    updateXPBar(currentXP, xpToNextLevel, level) {
        if (this.xpBar) {
            const percentage = currentXP / xpToNextLevel;
            const xpBarWidth = 300;
            
            this.xpBar.width = (xpBarWidth - 2) * percentage;
        }
        
        if (this.uiElements.xpText) {
            this.uiElements.xpText.setText(`Nível ${level} - ${currentXP}/${xpToNextLevel} XP`);
        }
    }
    
    // Atualizar score
    updateScore(score) {
        if (this.uiElements.scoreText) {
            this.uiElements.scoreText.setText(`Score: ${score}`);
        }
    }
    
    // Mostrar notificação
    showNotification(message, duration = 3000, color = '#ffffff') {
        const notification = this.scene.add.text(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2 - 200,
            message,
            {
                fontSize: '24px',
                color: color,
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4,
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                padding: { x: 20, y: 10 }
            }
        );
        
        notification.setOrigin(0.5);
        notification.setScrollFactor(0);
        
        this.scene.tweens.add({
            targets: notification,
            y: this.scene.scale.height / 2 - 150,
            alpha: 0,
            duration: duration,
            onComplete: () => notification.destroy()
        });
    }
    
    // Mostrar menu de pausa
    showPauseMenu() {
        const menuOverlay = this.scene.add.rectangle(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            this.scene.scale.width,
            this.scene.scale.height,
            0x000000,
            0.8
        );
        
        const menuTitle = this.scene.add.text(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2 - 100,
            'PAUSA',
            {
                fontSize: '48px',
                color: '#ffffff',
                fontStyle: 'bold'
            }
        );
        menuTitle.setOrigin(0.5);
        
        const resumeText = this.scene.add.text(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            'Pressione ESC para continuar',
            {
                fontSize: '24px',
                color: '#ffffff'
            }
        );
        resumeText.setOrigin(0.5);
        
        this.uiElements.pauseMenu = {
            overlay: menuOverlay,
            title: menuTitle,
            resumeText: resumeText
        };
        
        this.scene.physics.pause();
        this.scene.isPaused = true;
    }
    
    // Esconder menu de pausa
    hidePauseMenu() {
        if (this.uiElements.pauseMenu) {
            this.uiElements.pauseMenu.overlay.destroy();
            this.uiElements.pauseMenu.title.destroy();
            this.uiElements.pauseMenu.resumeText.destroy();
            this.uiElements.pauseMenu = null;
            
            this.scene.physics.resume();
            this.scene.isPaused = false;
        }
    }
    
    // Mostrar menu de personagem
    showCharacterMenu() {
        // Implementar menu de seleção de personagem
        const menuOverlay = this.scene.add.rectangle(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            this.scene.scale.width,
            this.scene.scale.height,
            0x000000,
            0.9
        );
        
        const menuTitle = this.scene.add.text(
            this.scene.scale.width / 2,
            100,
            'SELECIONE SEU PERSONAGEM',
            {
                fontSize: '36px',
                color: '#ffd700',
                fontStyle: 'bold'
            }
        );
        menuTitle.setOrigin(0.5);
        
        // Adicionar cards de personagens
        const characters = this.scene.charactersData.getAllCharacters();
        const startY = 200;
        
        characters.forEach((char, index) => {
            const y = startY + index * 120;
            
            const cardBg = this.scene.add.rectangle(
                this.scene.scale.width / 2,
                y,
                600,
                100,
                0x1a1a2e
            );
            cardBg.setStrokeStyle(2, char.colors.primary);
            
            const charName = this.scene.add.text(
                this.scene.scale.width / 2 - 250,
                y - 20,
                char.name,
                {
                    fontSize: '24px',
                    color: '#' + char.colors.primary.toString(16).padStart(6, '0'),
                    fontStyle: 'bold'
                }
            );
            
            const charTitle = this.scene.add.text(
                this.scene.scale.width / 2 - 250,
                y + 10,
                char.title,
                {
                    fontSize: '16px',
                    color: '#ffffff'
                }
            );
            
            const charDesc = this.scene.add.text(
                this.scene.scale.width / 2 - 250,
                y + 35,
                char.description,
                {
                    fontSize: '14px',
                    color: '#aaaaaa',
                    wordWrap: { width: 400 }
                }
            );
            
            this.uiElements.characterMenu = {
                overlay: menuOverlay,
                title: menuTitle,
                cards: this.uiElements.characterMenu?.cards || []
            };
            
            this.uiElements.characterMenu.cards.push({
                bg: cardBg,
                name: charName,
                title: charTitle,
                desc: charDesc,
                character: char
            });
        });
        
        this.scene.isPaused = true;
    }
    
    // Esconder menu de personagem
    hideCharacterMenu() {
        if (this.uiElements.characterMenu) {
            this.uiElements.characterMenu.overlay.destroy();
            this.uiElements.characterMenu.title.destroy();
            
            this.uiElements.characterMenu.cards.forEach(card => {
                card.bg.destroy();
                card.name.destroy();
                card.title.destroy();
                card.desc.destroy();
            });
            
            this.uiElements.characterMenu = null;
            this.scene.isPaused = false;
        }
    }
    
    // Mostrar menu de habilidades
    showSkillsMenu() {
        // Implementar menu de habilidades
        const menuOverlay = this.scene.add.rectangle(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            this.scene.scale.width,
            this.scene.scale.height,
            0x000000,
            0.9
        );
        
        const menuTitle = this.scene.add.text(
            this.scene.scale.width / 2,
            100,
            'HABILIDADES',
            {
                fontSize: '36px',
                color: '#00ff00',
                fontStyle: 'bold'
            }
        );
        menuTitle.setOrigin(0.5);
        
        const pointsText = this.scene.add.text(
            this.scene.scale.width / 2,
            150,
            `Pontos de Habilidade: ${this.scene.progression.playerData.skillPoints}`,
            {
                fontSize: '20px',
                color: '#ffffff'
            }
        );
        pointsText.setOrigin(0.5);
        
        this.uiElements.skillsMenu = {
            overlay: menuOverlay,
            title: menuTitle,
            pointsText: pointsText
        };
        
        this.scene.isPaused = true;
    }
    
    // Esconder menu de habilidades
    hideSkillsMenu() {
        if (this.uiElements.skillsMenu) {
            this.uiElements.skillsMenu.overlay.destroy();
            this.uiElements.skillsMenu.title.destroy();
            this.uiElements.skillsMenu.pointsText.destroy();
            this.uiElements.skillsMenu = null;
            this.scene.isPaused = false;
        }
    }
    
    // Update do sistema
    update(time, delta) {
        // Atualizar minimapa
        if (this.scene.player && this.scene.worldSystem?.currentBiome) {
            const biome = this.scene.worldSystem.currentBiome;
            this.updateMiniMap(
                this.scene.player.x,
                this.scene.player.y,
                biome.size.width,
                biome.size.height
            );
        }
    }
    
    // Limpar recursos
    destroy() {
        // Destruir todos os elementos da UI
        Object.values(this.uiElements).forEach(element => {
            if (Array.isArray(element)) {
                element.forEach(item => {
                    if (item && item.destroy) item.destroy();
                });
            } else if (element && element.destroy) {
                element.destroy();
            }
        });
        
        this.uiElements = {};
        
        this.scene.events.off('update', this.update, this);
    }
}

module.exports = UISystem;
