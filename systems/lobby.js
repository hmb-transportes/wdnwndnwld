// Sistema de Lobby do Eclipse Arena
// Tela de início com seleção de personagem e equipamentos

class LobbySystem {
    constructor(scene) {
        this.scene = scene;
        this.selectedCharacter = null;
        this.lobbyElements = {};
        this.inventory = [];
        this.equippedItems = {
            weapon: null,
            armor: null,
            accessory: null
        };
        
        this.initLobby();
    }
    
    initLobby() {
        // Criar tela de lobby
        this.createLobbyBackground();
        this.createTitle();
        this.createCharacterSelection();
        this.createStatsDisplay();
        this.createInventoryDisplay();
        this.createNavigationButtons();
        this.createControlsInfo();
    }
    
    createLobbyBackground() {
        // Fundo escuro com efeito de gradiente
        const background = this.scene.add.rectangle(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            this.scene.scale.width,
            this.scene.scale.height,
            0x1a1a2e
        );
        
        // Efeito de partículas no fundo
        const particles = this.scene.add.particles(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            'lobbyParticle',
            {
                x: { min: 0, max: this.scene.scale.width },
                y: { min: 0, max: this.scene.scale.height },
                speedX: { min: -20, max: 20 },
                speedY: { min: -20, max: 20 },
                scale: { min: 0.5, max: 1.5 },
                alpha: { min: 0.1, max: 0.3 },
                frequency: 100,
                lifespan: 5000,
                blendMode: 'ADD'
            }
        );
        
        this.lobbyElements.background = background;
        this.lobbyElements.particles = particles;
    }
    
    createTitle() {
        const title = this.scene.add.text(
            this.scene.scale.width / 2,
            80,
            'ECLIPSE ARENA',
            {
                fontSize: '64px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 8
            }
        );
        
        title.setOrigin(0.5);
        
        const subtitle = this.scene.add.text(
            this.scene.scale.width / 2,
            140,
            'Selecione seu personagem e prepare-se para a batalha',
            {
                fontSize: '20px',
                color: '#ffffff',
                fontStyle: 'italic'
            }
        );
        
        subtitle.setOrigin(0.5);
        
        this.lobbyElements.title = title;
        this.lobbyElements.subtitle = subtitle;
    }
    
    createCharacterSelection() {
        const characters = this.scene.charactersData.getAllCharacters();
        const startX = 150;
        const startY = 250;
        const cardWidth = 200;
        const cardHeight = 280;
        const spacing = 220;
        
        characters.forEach((charId, index) => {
            const char = this.scene.charactersData.getCharacter(charId);
            const x = startX + index * spacing;
            const y = startY;
            
            // Card do personagem
            const cardBg = this.scene.add.rectangle(
                x,
                y,
                cardWidth,
                cardHeight,
                0x2c3e50
            );
            cardBg.setStrokeStyle(3, char.colors.primary);
            cardBg.setInteractive({ useHandCursor: true });
            
            // Nome do personagem
            const charName = this.scene.add.text(
                x,
                y - cardHeight / 2 + 30,
                char.name,
                {
                    fontSize: '24px',
                    color: '#' + char.colors.primary.toString(16).padStart(6, '0'),
                    fontStyle: 'bold'
                }
            );
            charName.setOrigin(0.5);
            
            // Título do personagem
            const charTitle = this.scene.add.text(
                x,
                y - cardHeight / 2 + 60,
                char.title,
                {
                    fontSize: '14px',
                    color: '#ffffff'
                }
            );
            charTitle.setOrigin(0.5);
            
            // Descrição
            const charDesc = this.scene.add.text(
                x,
                y - cardHeight / 2 + 90,
                char.description,
                {
                    fontSize: '12px',
                    color: '#aaaaaa',
                    wordWrap: { width: 180 }
                }
            );
            charDesc.setOrigin(0.5);
            
            // Stats
            const statsText = this.scene.add.text(
                x,
                y + 20,
                `❤️ ${char.stats.health}\n⚔️ ${char.stats.attack}\n🛡️ ${char.stats.defense}\n⚡ ${char.stats.speed}`,
                {
                    fontSize: '14px',
                    color: '#ffffff'
                }
            );
            statsText.setOrigin(0.5);
            
            // Ritual favorito
            const ritualText = this.scene.add.text(
                x,
                y + cardHeight / 2 - 40,
                `Ritual: ${char.favoriteRitual || 'Nenhum'}`,
                {
                    fontSize: '12px',
                    color: '#ffd700'
                }
            );
            ritualText.setOrigin(0.5);
            
            // Evento de seleção
            cardBg.on('pointerdown', () => {
                this.selectCharacter(char);
            });
            
            cardBg.on('pointerover', () => {
                cardBg.setFillStyle(0x34495e);
            });
            
            cardBg.on('pointerout', () => {
                cardBg.setFillStyle(0x2c3e50);
            });
            
            this.lobbyElements.characterCards = this.lobbyElements.characterCards || [];
            this.lobbyElements.characterCards.push({
                bg: cardBg,
                name: charName,
                title: charTitle,
                desc: charDesc,
                stats: statsText,
                ritual: ritualText,
                character: char
            });
        });
    }
    
    createStatsDisplay() {
        const statsX = this.scene.scale.width - 250;
        const statsY = 250;
        
        // Container de stats
        const statsBg = this.scene.add.rectangle(
            statsX,
            statsY,
            200,
            350,
            0x1a1a2e
        );
        statsBg.setStrokeStyle(2, 0x4a4a6a);
        
        const statsTitle = this.scene.add.text(
            statsX,
            statsY - 150,
            'ESTATÍSTICAS',
            {
                fontSize: '20px',
                color: '#ffd700',
                fontStyle: 'bold'
            }
        );
        statsTitle.setOrigin(0.5);
        
        // Stats do jogador
        this.lobbyElements.statsDisplay = {
            bg: statsBg,
            title: statsTitle,
            health: this.createStatText(statsX, statsY - 100, '❤️ Vida: 0'),
            attack: this.createStatText(statsX, statsY - 60, '⚔️ Ataque: 0'),
            defense: this.createStatText(statsX, statsY - 20, '🛡️ Defesa: 0'),
            speed: this.createStatText(statsX, statsY + 20, '⚡ Velocidade: 0'),
            combo: this.createStatText(statsX, statsY + 60, '💥 Combo: 0'),
            level: this.createStatText(statsX, statsY + 100, '📊 Nível: 1'),
            xp: this.createStatText(statsX, statsY + 140, '✨ XP: 0/100')
        };
    }
    
    createStatText(x, y, text) {
        const statText = this.scene.add.text(
            x,
            y,
            text,
            {
                fontSize: '16px',
                color: '#ffffff'
            }
        );
        statText.setOrigin(0.5);
        return statText;
    }
    
    createInventoryDisplay() {
        const invX = this.scene.scale.width - 250;
        const invY = 620;
        
        // Container de inventário
        const invBg = this.scene.add.rectangle(
            invX,
            invY,
            200,
            150,
            0x1a1a2e
        );
        invBg.setStrokeStyle(2, 0x4a4a6a);
        
        const invTitle = this.scene.add.text(
            invX,
            invY - 55,
            'EQUIPAMENTOS',
            {
                fontSize: '18px',
                color: '#ffd700',
                fontStyle: 'bold'
            }
        );
        invTitle.setOrigin(0.5);
        
        // Slots de equipamento
        this.lobbyElements.inventoryDisplay = {
            bg: invBg,
            title: invTitle,
            weapon: this.createEquipSlot(invX - 50, invY, '🗡️ Arma'),
            armor: this.createEquipSlot(invX, invY, '🛡️ Armadura'),
            accessory: this.createEquipSlot(invX + 50, invY, '💎 Acessório')
        };
    }
    
    createEquipSlot(x, y, label) {
        const slot = this.scene.add.rectangle(
            x,
            y,
            40,
            40,
            0x2c3e50
        );
        slot.setStrokeStyle(1, 0x4a4a6a);
        
        const slotLabel = this.scene.add.text(
            x,
            y + 30,
            label,
            {
                fontSize: '10px',
                color: '#aaaaaa'
            }
        );
        slotLabel.setOrigin(0.5);
        
        return { bg: slot, label: slotLabel, item: null };
    }
    
    createNavigationButtons() {
        const buttonY = this.scene.scale.height - 80;
        const buttonWidth = 150;
        const buttonHeight = 50;
        const spacing = 170;
        const startX = this.scene.scale.width / 2 - spacing;
        
        // Botão Iniciar
        const startButton = this.createButton(
            startX,
            buttonY,
            buttonWidth,
            buttonHeight,
            'INICIAR',
            0x00ff00,
            () => this.startGame()
        );
        
        // Botão Opções
        const optionsButton = this.createButton(
            startX + spacing,
            buttonY,
            buttonWidth,
            buttonHeight,
            'OPÇÕES',
            0x0066ff,
            () => this.showOptions()
        );
        
        // Botão Sair
        const exitButton = this.createButton(
            startX + spacing * 2,
            buttonY,
            buttonWidth,
            buttonHeight,
            'SAIR',
            0xff0000,
            () => this.exitGame()
        );
        
        this.lobbyElements.navigationButtons = {
            start: startButton,
            options: optionsButton,
            exit: exitButton
        };
    }
    
    createButton(x, y, width, height, text, color, callback) {
        const button = this.scene.add.container(x, y);
        
        const bg = this.scene.add.rectangle(
            0,
            0,
            width,
            height,
            color
        );
        bg.setStrokeStyle(2, 0xffffff);
        bg.setInteractive({ useHandCursor: true });
        
        const buttonText = this.scene.add.text(
            0,
            0,
            text,
            {
                fontSize: '18px',
                color: '#ffffff',
                fontStyle: 'bold'
            }
        );
        buttonText.setOrigin(0.5);
        
        button.add([bg, buttonText]);
        
        bg.on('pointerdown', callback);
        
        bg.on('pointerover', () => {
            bg.setFillStyle(Phaser.Display.Color.ValueToColor(color).color + 0x222222);
        });
        
        bg.on('pointerout', () => {
            bg.setFillStyle(color);
        });
        
        return { container: button, bg: bg, text: buttonText };
    }
    
    createControlsInfo() {
        const controlsText = this.scene.add.text(
            20,
            this.scene.scale.height - 30,
            'Clique em um personagem para selecioná-lo | Pressione ENTER para iniciar',
            {
                fontSize: '14px',
                color: '#aaaaaa'
            }
        );
        
        this.lobbyElements.controlsInfo = controlsText;
    }
    
    selectCharacter(character) {
        this.selectedCharacter = character;
        
        // Atualizar visual dos cards
        this.lobbyElements.characterCards.forEach(card => {
            if (card.character.id === character.id) {
                card.bg.setStrokeStyle(4, 0xffd700);
                card.bg.setFillStyle(0x3d5a80);
            } else {
                card.bg.setStrokeStyle(3, card.character.colors.primary);
                card.bg.setFillStyle(0x2c3e50);
            }
        });
        
        // Atualizar stats display
        this.updateStatsDisplay(character);
        
        // Mostrar notificação
        this.showNotification(`${character.name} selecionado!`);
    }
    
    updateStatsDisplay(character) {
        const stats = this.lobbyElements.statsDisplay;
        
        stats.health.setText(`❤️ Vida: ${character.stats.health}`);
        stats.attack.setText(`⚔️ Ataque: ${character.stats.attack}`);
        stats.defense.setText(`🛡️ Defesa: ${character.stats.defense}`);
        stats.speed.setText(`⚡ Velocidade: ${character.stats.speed}`);
        stats.combo.setText(`💥 Combo: ${character.stats.combo}`);
        
        // Carregar progressão salva se existir
        const savedProgression = localStorage.getItem('eclipseArena_progression');
        if (savedProgression) {
            try {
                const progression = JSON.parse(savedProgression);
                stats.level.setText(`📊 Nível: ${progression.level || 1}`);
                stats.xp.setText(`✨ XP: ${progression.currentXP || 0}/${progression.xpToNextLevel || 100}`);
            } catch (e) {
                console.error('Error loading progression:', e);
            }
        }
    }
    
    showNotification(message) {
        const notification = this.scene.add.text(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2,
            message,
            {
                fontSize: '28px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        
        notification.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: notification,
            y: this.scene.scale.height / 2 - 50,
            alpha: 0,
            duration: 2000,
            onComplete: () => notification.destroy()
        });
    }
    
    startGame() {
        if (!this.selectedCharacter) {
            this.showNotification('Selecione um personagem primeiro!');
            return;
        }
        
        // Salvar personagem selecionado
        localStorage.setItem('eclipseArena_selectedCharacter', this.selectedCharacter.id);
        
        // Destruir lobby
        this.destroy();
        
        // Iniciar jogo
        this.scene.scene.start('GameScene');
    }
    
    showOptions() {
        this.showNotification('Opções em desenvolvimento...');
    }
    
    exitGame() {
        if (confirm('Deseja sair do jogo?')) {
            window.close();
        }
    }
    
    destroy() {
        // Destruir todos os elementos do lobby
        Object.values(this.lobbyElements).forEach(element => {
            if (Array.isArray(element)) {
                element.forEach(item => {
                    if (item && item.destroy) item.destroy();
                });
            } else if (element && element.destroy) {
                element.destroy();
            }
        });
        
        this.lobbyElements = {};
    }
}

module.exports = LobbySystem;
