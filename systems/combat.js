// Sistema de Combate Avançado do Eclipse Arena
// Implementa socos, chutes, defesa, esquiva, parry, combos, etc.

class CombatSystem {
    constructor(scene) {
        this.scene = scene;
        this.combatState = {
            isAttacking: false,
            isBlocking: false,
            isDodging: false,
            isParrying: false,
            isGrabbing: false,
            currentCombo: 0,
            comboTimer: null,
            lastAttackTime: 0,
            attackCooldown: 0,
            blockCooldown: 0,
            dodgeCooldown: 0,
            grabCooldown: 0,
            ultimateCooldown: 0,
            ultimateReady: true
        };
        
        this.comboChain = [];
        this.damageNumbers = [];
        this.hitEffects = [];
        
        this.initCombatSystem();
    }
    
    initCombatSystem() {
        // Configurar eventos de combate
        this.scene.events.on('update', this.update, this);
    }
    
    // Ataque Leve
    lightAttack() {
        if (this.canAttack('light')) {
            this.performAttack('light', this.scene.combatConfig.lightAttackDamage);
            this.combatState.attackCooldown = this.scene.combatConfig.lightAttackCooldown;
            this.addToCombo('light');
        }
    }
    
    // Ataque Forte
    heavyAttack() {
        if (this.canAttack('heavy')) {
            this.performAttack('heavy', this.scene.combatConfig.heavyAttackDamage);
            this.combatState.attackCooldown = this.scene.combatConfig.heavyAttackCooldown;
            this.addToCombo('heavy');
        }
    }
    
    // Bloqueio
    block() {
        if (this.canBlock()) {
            this.combatState.isBlocking = true;
            this.combatState.blockCooldown = this.scene.combatConfig.blockDuration;
            
            // Ativar visual de bloqueio
            this.activateBlockVisual();
            
            // Desativar bloqueio após duração
            this.scene.time.delayedCall(this.scene.combatConfig.blockDuration, () => {
                this.combatState.isBlocking = false;
                this.deactivateBlockVisual();
            });
        }
    }
    
    // Esquiva
    dodge() {
        if (this.canDodge()) {
            this.combatState.isDodging = true;
            this.combatState.dodgeCooldown = this.scene.combatConfig.dodgeCooldown;
            
            // Ativar invencibilidade
            this.scene.player.invincible = true;
            
            // Movimento rápido na direção atual
            const dodgeSpeed = 400;
            const dodgeDuration = 200;
            
            if (this.scene.cursors.left.isDown || this.scene.wasd.left.isDown) {
                this.scene.player.setVelocityX(-dodgeSpeed);
            } else if (this.scene.cursors.right.isDown || this.scene.wasd.right.isDown) {
                this.scene.player.setVelocityX(dodgeSpeed);
            } else if (this.scene.cursors.up.isDown || this.scene.wasd.up.isDown) {
                this.scene.player.setVelocityY(-dodgeSpeed);
            } else if (this.scene.cursors.down.isDown || this.scene.wasd.down.isDown) {
                this.scene.player.setVelocityY(dodgeSpeed);
            }
            
            // Desativar esquiva
            this.scene.time.delayedCall(dodgeDuration, () => {
                this.combatState.isDodging = false;
                this.scene.player.invincible = false;
            });
        }
    }
    
    // Parry (Defesa Perfeita)
    parry() {
        if (this.canParry()) {
            this.combatState.isParrying = true;
            
            // Janela de parry muito curta
            this.scene.time.delayedCall(this.scene.combatConfig.parryWindow, () => {
                this.combatState.isParrying = false;
            });
        }
    }
    
    // Agarrão
    grab() {
        if (this.canGrab()) {
            this.combatState.isGrabbing = true;
            this.combatState.grabCooldown = this.scene.combatConfig.grabCooldown;
            
            // Verificar se há inimigo próximo
            const nearbyEnemy = this.findNearbyEnemy(50);
            if (nearbyEnemy) {
                this.performGrab(nearbyEnemy);
            }
            
            this.scene.time.delayedCall(500, () => {
                this.combatState.isGrabbing = false;
            });
        }
    }
    
    // Ultimate
    ultimate() {
        if (this.canUltimate()) {
            this.combatState.ultimateReady = false;
            this.combatState.ultimateCooldown = this.scene.combatConfig.ultimateCooldown;
            
            // Executar ultimate do personagem
            this.performUltimate();
            
            // Cooldown da ultimate
            this.scene.time.delayedCall(this.scene.combatConfig.ultimateCooldown, () => {
                this.combatState.ultimateReady = true;
            });
        }
    }
    
    // Verificar se pode atacar
    canAttack(type) {
        const now = this.scene.time.now;
        return !this.combatState.isAttacking && 
               !this.combatState.isBlocking && 
               !this.combatState.isDodging &&
               now - this.combatState.lastAttackTime >= this.combatState.attackCooldown;
    }
    
    // Verificar se pode bloquear
    canBlock() {
        const now = this.scene.time.now;
        return !this.combatState.isAttacking && 
               !this.combatState.isBlocking && 
               now - this.combatState.blockCooldown >= this.scene.combatConfig.blockDuration;
    }
    
    // Verificar se pode esquivar
    canDodge() {
        const now = this.scene.time.now;
        return !this.combatState.isAttacking && 
               !this.combatState.isDodging && 
               now - this.combatState.dodgeCooldown >= this.scene.combatConfig.dodgeCooldown;
    }
    
    // Verificar se pode fazer parry
    canParry() {
        return !this.combatState.isParrying && 
               !this.combatState.isDodging;
    }
    
    // Verificar se pode agarrar
    canGrab() {
        const now = this.scene.time.now;
        return !this.combatState.isAttacking && 
               !this.combatState.isGrabbing && 
               now - this.combatState.grabCooldown >= this.scene.combatConfig.grabCooldown;
    }
    
    // Verificar se pode usar ultimate
    canUltimate() {
        return this.combatState.ultimateReady && 
               !this.combatState.isAttacking;
    }
    
    // Executar ataque
    performAttack(type, baseDamage) {
        this.combatState.isAttacking = true;
        this.combatState.lastAttackTime = this.scene.time.now;
        
        // Calcular dano com combo
        const comboMultiplier = 1 + (this.combatState.currentCombo * 0.1);
        const totalDamage = Math.floor(baseDamage * comboMultiplier);
        
        // Criar hitbox de ataque
        const attackHitbox = this.createAttackHitbox(type);
        
        // Verificar colisões com inimigos
        this.checkAttackCollisions(attackHitbox, totalDamage);
        
        // Efeitos visuais
        this.createAttackEffect(type);
        
        // Finalizar ataque
        const attackDuration = type === 'light' ? 150 : 300;
        this.scene.time.delayedCall(attackDuration, () => {
            this.combatState.isAttacking = false;
            attackHitbox.destroy();
        });
    }
    
    // Criar hitbox de ataque
    createAttackHitbox(type) {
        const range = type === 'light' ? 50 : 70;
        const hitbox = this.scene.add.rectangle(
            this.scene.player.x,
            this.scene.player.y,
            range,
            range,
            0xff0000,
            0.3
        );
        
        // Posicionar hitbox na direção do jogador
        if (this.scene.player.flipX) {
            hitbox.x -= range / 2;
        } else {
            hitbox.x += range / 2;
        }
        
        this.scene.physics.add.existing(hitbox);
        return hitbox;
    }
    
    // Verificar colisões de ataque
    checkAttackCollisions(hitbox, damage) {
        this.scene.enemies.forEach((enemy, index) => {
            if (this.scene.physics.overlap(hitbox, enemy)) {
                this.dealDamage(enemy, damage);
                this.createHitEffect(enemy.x, enemy.y);
                this.showDamageNumber(enemy.x, enemy.y, damage);
            }
        });
    }
    
    // Causar dano
    dealDamage(target, damage) {
        target.health -= damage;
        target.setTint(0xff0000);
        
        this.scene.time.delayedCall(100, () => {
            target.clearTint();
        });
        
        // Verificar se inimigo morreu
        if (target.health <= 0) {
            this.onEnemyKilled(target);
        }
    }
    
    // Inimigo morto
    onEnemyKilled(enemy) {
        const index = this.scene.enemies.indexOf(enemy);
        if (index > -1) {
            this.scene.enemies.splice(index, 1);
            enemy.destroy();
            
            // Adicionar XP e score
            this.scene.addXP(enemy.xpReward || 10);
            this.scene.addScore(enemy.scoreReward || 100);
        }
    }
    
    // Adicionar ao combo
    addToCombo(attackType) {
        this.combatState.currentCombo++;
        this.comboChain.push(attackType);
        
        // Resetar timer de combo
        if (this.combatState.comboTimer) {
            clearTimeout(this.combatState.comboTimer);
        }
        
        this.combatState.comboTimer = setTimeout(() => {
            this.resetCombo();
        }, this.scene.combatConfig.comboWindow);
        
        // Mostrar contador de combo
        this.showComboCounter();
    }
    
    // Resetar combo
    resetCombo() {
        this.combatState.currentCombo = 0;
        this.comboChain = [];
        this.hideComboCounter();
    }
    
    // Encontrar inimigo próximo
    findNearbyEnemy(range) {
        for (const enemy of this.scene.enemies) {
            const distance = Phaser.Math.Distance.Between(
                this.scene.player.x, 
                this.scene.player.y, 
                enemy.x, 
                enemy.y
            );
            
            if (distance <= range) {
                return enemy;
            }
        }
        return null;
    }
    
    // Executar agarrão
    performGrab(enemy) {
        const damage = this.scene.combatConfig.grabDamage;
        this.dealDamage(enemy, damage);
        this.showDamageNumber(enemy.x, enemy.y, damage);
        
        // Efeito visual de agarrão
        this.createGrabEffect(enemy);
    }
    
    // Executar ultimate
    performUltimate() {
        const character = this.scene.currentCharacter;
        const ultimate = character.ultimate;
        
        // Efeitos visuais da ultimate
        this.createUltimateEffect();
        
        // Dano em área
        const ultimateRange = ultimate.range;
        const ultimateDamage = ultimate.damage;
        
        this.scene.enemies.forEach(enemy => {
            const distance = Phaser.Math.Distance.Between(
                this.scene.player.x,
                this.scene.player.y,
                enemy.x,
                enemy.y
            );
            
            if (distance <= ultimateRange) {
                this.dealDamage(enemy, ultimateDamage);
                this.showDamageNumber(enemy.x, enemy.y, ultimateDamage);
            }
        });
        
        // Mostrar nome da ultimate
        this.showUltimateName(ultimate.name);
    }
    
    // Efeitos visuais
    createAttackEffect(type) {
        const color = type === 'light' ? 0xffffff : 0xff6600;
        const effect = this.scene.add.circle(
            this.scene.player.x,
            this.scene.player.y,
            30,
            color,
            0.5
        );
        
        this.scene.tweens.add({
            targets: effect,
            scale: 2,
            alpha: 0,
            duration: 200,
            onComplete: () => effect.destroy()
        });
    }
    
    createHitEffect(x, y) {
        const effect = this.scene.add.circle(x, y, 20, 0xff0000, 0.8);
        
        this.scene.tweens.add({
            targets: effect,
            scale: 1.5,
            alpha: 0,
            duration: 150,
            onComplete: () => effect.destroy()
        });
    }
    
    createGrabEffect(enemy) {
        const effect = this.scene.add.circle(enemy.x, enemy.y, 25, 0x00ff00, 0.6);
        
        this.scene.tweens.add({
            targets: effect,
            scale: 2,
            alpha: 0,
            duration: 300,
            onComplete: () => effect.destroy()
        });
    }
    
    createUltimateEffect() {
        const effect = this.scene.add.circle(
            this.scene.player.x,
            this.scene.player.y,
            100,
            0xffd700,
            0.8
        );
        
        this.scene.tweens.add({
            targets: effect,
            scale: 3,
            alpha: 0,
            duration: 1000,
            onComplete: () => effect.destroy()
        });
        
        // Screen shake
        this.scene.cameras.main.shake(500, 0.01);
    }
    
    activateBlockVisual() {
        this.scene.player.setTint(0x0066ff);
    }
    
    deactivateBlockVisual() {
        this.scene.player.clearTint();
    }
    
    // UI de combate
    showDamageNumber(x, y, damage) {
        const damageText = this.scene.add.text(x, y - 30, damage.toString(), {
            fontSize: '24px',
            color: '#ff0000',
            fontStyle: 'bold'
        });
        
        this.scene.tweens.add({
            targets: damageText,
            y: y - 80,
            alpha: 0,
            duration: 1000,
            onComplete: () => damageText.destroy()
        });
    }
    
    showComboCounter() {
        if (this.comboText) {
            this.comboText.destroy();
        }
        
        this.comboText = this.scene.add.text(
            this.scene.player.x,
            this.scene.player.y - 60,
            `${this.combatState.currentCombo} HIT COMBO!`,
            {
                fontSize: '28px',
                color: '#ffff00',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        );
        
        this.comboText.setOrigin(0.5);
    }
    
    hideComboCounter() {
        if (this.comboText) {
            this.comboText.destroy();
            this.comboText = null;
        }
    }
    
    showUltimateName(name) {
        const ultimateText = this.scene.add.text(
            this.scene.player.x,
            this.scene.player.y - 100,
            name.toUpperCase() + '!',
            {
                fontSize: '36px',
                color: '#ffd700',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 6
            }
        );
        
        ultimateText.setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: ultimateText,
            scale: 1.5,
            alpha: 0,
            duration: 2000,
            onComplete: () => ultimateText.destroy()
        });
    }
    
    // Update do sistema
    update(time, delta) {
        // Atualizar cooldowns
        if (this.combatState.attackCooldown > 0) {
            this.combatState.attackCooldown -= delta;
        }
        if (this.combatState.blockCooldown > 0) {
            this.combatState.blockCooldown -= delta;
        }
        if (this.combatState.dodgeCooldown > 0) {
            this.combatState.dodgeCooldown -= delta;
        }
        if (this.combatState.grabCooldown > 0) {
            this.combatState.grabCooldown -= delta;
        }
        if (this.combatState.ultimateCooldown > 0) {
            this.combatState.ultimateCooldown -= delta;
        }
        
        // Atualizar posição do combo counter
        if (this.comboText) {
            this.comboText.x = this.scene.player.x;
            this.comboText.y = this.scene.player.y - 60;
        }
    }
    
    // Limpar recursos
    destroy() {
        if (this.combatState.comboTimer) {
            clearTimeout(this.combatState.comboTimer);
        }
        if (this.comboText) {
            this.comboText.destroy();
        }
        this.scene.events.off('update', this.update, this);
    }
}

module.exports = CombatSystem;
