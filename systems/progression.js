// Sistema de Progressão do Eclipse Arena
// Gerencia níveis, XP, habilidades, e recompensas

class ProgressionSystem {
    constructor(scene) {
        this.scene = scene;
        
        this.playerData = {
            level: 1,
            currentXP: 0,
            xpToNextLevel: 100,
            skillPoints: 0,
            attributePoints: 0,
            totalXP: 0,
            playTime: 0
        };
        
        this.attributes = {
            strength: 10,
            agility: 10,
            intelligence: 10,
            vitality: 10,
            luck: 10
        };
        
        this.skills = {
            lightAttackMastery: 0,
            heavyAttackMastery: 0,
            blockMastery: 0,
            dodgeMastery: 0,
            parryMastery: 0,
            comboMastery: 0,
            criticalHit: 0,
            lifeSteal: 0,
            damageReduction: 0,
            movementSpeed: 0,
            attackSpeed: 0
        };
        
        this.achievements = [];
        this.dailyQuests = [];
        this.loginRewards = [];
        
        this.initProgressionSystem();
    }
    
    initProgressionSystem() {
        // Carregar dados salvos se existirem
        this.loadProgression();
        
        // Configurar eventos
        this.scene.events.on('update', this.update, this);
    }
    
    // Adicionar XP
    addXP(amount) {
        this.playerData.currentXP += amount;
        this.playerData.totalXP += amount;
        
        // Verificar se subiu de nível
        while (this.playerData.currentXP >= this.playerData.xpToNextLevel) {
            this.levelUp();
        }
        
        // Atualizar UI
        this.updateXPUI();
        
        // Mostrar notificação de XP
        this.showXPNotification(amount);
    }
    
    // Subir de nível
    levelUp() {
        this.playerData.currentXP -= this.playerData.xpToNextLevel;
        this.playerData.level++;
        
        // Calcular XP para o próximo nível
        const config = this.scene.gameConfig.progression;
        this.playerData.xpToNextLevel = Math.floor(
            config.baseXP * Math.pow(config.xpMultiplier, this.playerData.level - 1)
        );
        
        // Adicionar pontos de habilidade e atributo
        this.playerData.skillPoints += config.skillPointsPerLevel;
        this.playerData.attributePoints += config.attributePointsPerLevel;
        
        // Mostrar notificação de level up
        this.showLevelUpNotification();
        
        // Salvar progressão
        this.saveProgression();
        
        console.log(`Level Up! Now level ${this.playerData.level}`);
    }
    
    // Adicionar pontos de atributo
    addAttribute(attribute, amount) {
        if (this.playerData.attributePoints >= amount && this.attributes[attribute] !== undefined) {
            this.attributes[attribute] += amount;
            this.playerData.attributePoints -= amount;
            
            // Aplicar efeitos do atributo
            this.applyAttributeEffects(attribute);
            
            // Atualizar UI
            this.updateAttributesUI();
            
            // Salvar
            this.saveProgression();
        }
    }
    
    // Aplicar efeitos do atributo
    applyAttributeEffects(attribute) {
        switch (attribute) {
            case 'strength':
                // Aumenta dano de ataque
                this.scene.combatConfig.lightAttackDamage += 1;
                this.scene.combatConfig.heavyAttackDamage += 2;
                break;
            case 'agility':
                // Aumenta velocidade de movimento
                this.scene.gameConfig.player.baseSpeed += 5;
                break;
            case 'intelligence':
                // Aumenta dano de habilidades especiais
                // Implementar quando habilidades especiais estiverem prontas
                break;
            case 'vitality':
                // Aumenta vida máxima
                this.scene.gameConfig.player.maxHealth += 10;
                break;
            case 'luck':
                // Aumenta chance de crítico e drops raros
                this.skills.criticalHit += 1;
                break;
        }
    }
    
    // Adicionar pontos de habilidade
    addSkill(skill, amount) {
        if (this.playerData.skillPoints >= amount && this.skills[skill] !== undefined) {
            this.skills[skill] += amount;
            this.playerData.skillPoints -= amount;
            
            // Aplicar efeitos da habilidade
            this.applySkillEffects(skill);
            
            // Atualizar UI
            this.updateSkillsUI();
            
            // Salvar
            this.saveProgression();
        }
    }
    
    // Aplicar efeitos da habilidade
    applySkillEffects(skill) {
        switch (skill) {
            case 'lightAttackMastery':
                this.scene.combatConfig.lightAttackDamage += this.skills.lightAttackMastery * 0.5;
                break;
            case 'heavyAttackMastery':
                this.scene.combatConfig.heavyAttackDamage += this.skills.heavyAttackMastery * 1;
                break;
            case 'blockMastery':
                this.scene.combatConfig.blockDamageReduction += this.skills.blockMastery * 0.02;
                break;
            case 'dodgeMastery':
                this.scene.combatConfig.dodgeInvincibilityFrames += this.skills.dodgeMastery;
                break;
            case 'parryMastery':
                this.scene.combatConfig.parryDamageMultiplier += this.skills.parryMastery * 0.1;
                break;
            case 'comboMastery':
                this.scene.combatConfig.comboDamageMultiplier += this.skills.comboMastery * 0.05;
                break;
            case 'criticalHit':
                // Aumenta chance de golpe crítico
                break;
            case 'lifeSteal':
                // Adiciona vida steal aos ataques
                break;
            case 'damageReduction':
                // Reduz dano recebido
                break;
            case 'movementSpeed':
                this.scene.gameConfig.player.baseSpeed += this.skills.movementSpeed * 2;
                break;
            case 'attackSpeed':
                // Reduz cooldown de ataques
                this.scene.combatConfig.lightAttackCooldown -= this.skills.attackSpeed * 10;
                this.scene.combatConfig.heavyAttackCooldown -= this.skills.attackSpeed * 20;
                break;
        }
    }
    
    // Desbloquear conquista
    unlockAchievement(achievementId) {
        if (!this.achievements.includes(achievementId)) {
            this.achievements.push(achievementId);
            
            // Recompensa por conquista
            const reward = this.getAchievementReward(achievementId);
            if (reward) {
                this.addXP(reward.xp || 0);
                this.playerData.skillPoints += reward.skillPoints || 0;
            }
            
            // Mostrar notificação
            this.showAchievementNotification(achievementId);
            
            // Salvar
            this.saveProgression();
        }
    }
    
    // Obter recompensa de conquista
    getAchievementReward(achievementId) {
        const rewards = {
            firstKill: { xp: 50, skillPoints: 1 },
            comboMaster: { xp: 200, skillPoints: 3 },
            survivor: { xp: 500, skillPoints: 5 },
            eclipseWarrior: { xp: 1000, skillPoints: 10 }
        };
        
        return rewards[achievementId] || null;
    }
    
    // Completar missão diária
    completeDailyQuest(questId) {
        const quest = this.dailyQuests.find(q => q.id === questId);
        if (quest && !quest.completed) {
            quest.completed = true;
            
            // Recompensa
            this.addXP(quest.xpReward);
            this.playerData.skillPoints += quest.skillPointReward || 0;
            
            // Mostrar notificação
            this.showQuestCompleteNotification(quest);
            
            // Salvar
            this.saveProgression();
        }
    }
    
    // Gerar missões diárias
    generateDailyQuests() {
        this.dailyQuests = [
            {
                id: 'killEnemies',
                name: 'Eliminar Inimigos',
                description: 'Elimine 10 inimigos',
                target: 10,
                current: 0,
                xpReward: 100,
                skillPointReward: 1,
                completed: false
            },
            {
                id: 'reachCombo',
                name: 'Mestre do Combo',
                description: 'Alcance um combo de 5 hits',
                target: 5,
                current: 0,
                xpReward: 150,
                skillPointReward: 2,
                completed: false
            },
            {
                id: 'exploreBiome',
                name: 'Explorador',
                description: 'Visite 3 biomas diferentes',
                target: 3,
                current: 0,
                xpReward: 200,
                skillPointReward: 2,
                completed: false
            }
        ];
    }
    
    // Reivindicar recompensa de login
    claimLoginReward(day) {
        if (!this.loginRewards.includes(day)) {
            this.loginRewards.push(day);
            
            const reward = this.getLoginReward(day);
            this.addXP(reward.xp);
            this.playerData.skillPoints += reward.skillPoints;
            
            // Mostrar notificação
            this.showLoginRewardNotification(day, reward);
            
            // Salvar
            this.saveProgression();
        }
    }
    
    // Obter recompensa de login
    getLoginReward(day) {
        const rewards = {
            1: { xp: 50, skillPoints: 0 },
            2: { xp: 100, skillPoints: 1 },
            3: { xp: 150, skillPoints: 1 },
            4: { xp: 200, skillPoints: 2 },
            5: { xp: 300, skillPoints: 2 },
            6: { xp: 400, skillPoints: 3 },
            7: { xp: 500, skillPoints: 5 } // Recompensa semanal
        };
        
        return rewards[day] || { xp: 50, skillPoints: 0 };
    }
    
    // Atualizar UI de XP
    updateXPUI() {
        const xpBar = document.getElementById('xp-bar');
        const xpText = document.getElementById('xp-text');
        const levelText = document.getElementById('level-text');
        
        if (xpBar) {
            const percentage = (this.playerData.currentXP / this.playerData.xpToNextLevel) * 100;
            xpBar.style.width = percentage + '%';
        }
        
        if (xpText) {
            xpText.textContent = `${this.playerData.currentXP} / ${this.playerData.xpToNextLevel} XP`;
        }
        
        if (levelText) {
            levelText.textContent = `Nível ${this.playerData.level}`;
        }
    }
    
    // Atualizar UI de atributos
    updateAttributesUI() {
        // Implementar quando a UI de atributos estiver pronta
    }
    
    // Atualizar UI de habilidades
    updateSkillsUI() {
        // Implementar quando a UI de habilidades estiver pronta
    }
    
    // Mostrar notificações
    showXPNotification(amount) {
        const notification = this.scene.add.text(
            this.scene.player.x,
            this.scene.player.y - 80,
            `+${amount} XP`,
            {
                fontSize: '20px',
                color: '#00ff00',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 3
            }
        );
        
        notification.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: notification,
            y: this.scene.player.y - 120,
            alpha: 0,
            duration: 1500,
            onComplete: () => notification.destroy()
        });
    }
    
    showLevelUpNotification() {
        const notification = this.scene.add.text(
            this.scene.scale.width / 2,
            this.scene.scale.height / 2 - 100,
            `LEVEL UP! Nível ${this.playerData.level}`,
            {
                fontSize: '48px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 6
            }
        );
        
        notification.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: notification,
            scale: 1.5,
            alpha: 0,
            duration: 2000,
            onComplete: () => notification.destroy()
        });
        
        // Screen flash
        this.scene.cameras.main.flash(500, 255, 215, 0);
    }
    
    showAchievementNotification(achievementId) {
        const notification = this.scene.add.text(
            this.scene.scale.width / 2,
            100,
            `Conquista Desbloqueada: ${achievementId}`,
            {
                fontSize: '24px',
                color: '#9370db',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        
        notification.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: notification,
            y: 150,
            alpha: 0,
            duration: 3000,
            onComplete: () => notification.destroy()
        });
    }
    
    showQuestCompleteNotification(quest) {
        const notification = this.scene.add.text(
            this.scene.scale.width / 2,
            100,
            `Missão Completa: ${quest.name}`,
            {
                fontSize: '24px',
                color: '#00ff00',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        
        notification.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: notification,
            y: 150,
            alpha: 0,
            duration: 3000,
            onComplete: () => notification.destroy()
        });
    }
    
    showLoginRewardNotification(day, reward) {
        const notification = this.scene.add.text(
            this.scene.scale.width / 2,
            100,
            `Recompensa de Login Dia ${day}: +${reward.xp} XP`,
            {
                fontSize: '24px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        
        notification.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: notification,
            y: 150,
            alpha: 0,
            duration: 3000,
            onComplete: () => notification.destroy()
        });
    }
    
    // Salvar progressão
    saveProgression() {
        const saveData = {
            playerData: this.playerData,
            attributes: this.attributes,
            skills: this.skills,
            achievements: this.achievements,
            dailyQuests: this.dailyQuests,
            loginRewards: this.loginRewards
        };
        
        localStorage.setItem(
            this.scene.gameConfig.saveSystem.saveKey,
            JSON.stringify(saveData)
        );
    }
    
    // Carregar progressão
    loadProgression() {
        const savedData = localStorage.getItem(
            this.scene.gameConfig.saveSystem.saveKey
        );
        
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                
                this.playerData = { ...this.playerData, ...data.playerData };
                this.attributes = { ...this.attributes, ...data.attributes };
                this.skills = { ...this.skills, ...data.skills };
                this.achievements = data.achievements || [];
                this.dailyQuests = data.dailyQuests || [];
                this.loginRewards = data.loginRewards || [];
                
                console.log('Progression loaded successfully');
            } catch (error) {
                console.error('Error loading progression:', error);
            }
        }
    }
    
    // Resetar progressão
    resetProgression() {
        localStorage.removeItem(this.scene.gameConfig.saveSystem.saveKey);
        
        this.playerData = {
            level: 1,
            currentXP: 0,
            xpToNextLevel: 100,
            skillPoints: 0,
            attributePoints: 0,
            totalXP: 0,
            playTime: 0
        };
        
        this.attributes = {
            strength: 10,
            agility: 10,
            intelligence: 10,
            vitality: 10,
            luck: 10
        };
        
        this.skills = {
            lightAttackMastery: 0,
            heavyAttackMastery: 0,
            blockMastery: 0,
            dodgeMastery: 0,
            parryMastery: 0,
            comboMastery: 0,
            criticalHit: 0,
            lifeSteal: 0,
            damageReduction: 0,
            movementSpeed: 0,
            attackSpeed: 0
        };
        
        this.achievements = [];
        this.dailyQuests = [];
        this.loginRewards = [];
    }
    
    // Update do sistema
    update(time, delta) {
        // Atualizar tempo de jogo
        this.playerData.playTime += delta;
        
        // Auto-save a cada minuto
        if (this.playerData.playTime % this.scene.gameConfig.saveSystem.autoSaveInterval < delta) {
            this.saveProgression();
        }
    }
    
    // Limpar recursos
    destroy() {
        this.saveProgression();
        this.scene.events.off('update', this.update, this);
    }
}

module.exports = ProgressionSystem;
