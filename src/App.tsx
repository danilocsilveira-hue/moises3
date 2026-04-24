/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import * as Phaser from 'phaser';

const mobileInput = {
    left: false,
    right: false,
    jump: false
};

const playSound = (freq: number, type: OscillatorType = 'sine', duration = 0.1) => {
    try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (e) {}
};

function createTextures(scene: Phaser.Scene) {
    // Moisés
    let canvas = scene.textures.createCanvas('moses', 32, 48);
    if (canvas) {
        let ctx = canvas.getContext();
        ctx.fillStyle = '#d2b48c'; ctx.fillRect(8, 16, 16, 28);
        ctx.fillStyle = '#8b4513'; ctx.fillRect(8, 16, 4, 28); ctx.fillRect(20, 16, 4, 28);
        ctx.fillStyle = '#f5deb3'; ctx.fillRect(10, 4, 12, 12);
        ctx.fillStyle = '#f0f0f0'; ctx.fillRect(10, 12, 12, 8);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(8, 4, 16, 4);
        ctx.fillStyle = '#5d2e0c'; ctx.fillRect(26, 0, 4, 48);
        ctx.fillStyle = '#000'; ctx.fillRect(13, 8, 2, 2); ctx.fillRect(17, 8, 2, 2);
        canvas.refresh();
    }

    // Seguidores (Povo)
    const skinColors = ['#f5deb3', '#d2b48c', '#cd853f', '#f4a460'];
    skinColors.forEach((color, i) => {
        let civCanvas = scene.textures.createCanvas(`civilian_${i}`, 24, 40);
        if (civCanvas) {
            let cctx = civCanvas.getContext();
            cctx.fillStyle = color; cctx.fillRect(4, 12, 16, 28); 
            cctx.fillStyle = '#f5deb3'; cctx.fillRect(6, 2, 12, 12); 
            cctx.fillStyle = '#4a2c00'; cctx.fillRect(6, 10, 12, 6); 
            civCanvas.refresh();
        }
    });

    // Soldado
    canvas = scene.textures.createCanvas('soldier', 32, 48);
    if (canvas) {
        let ctx = canvas.getContext();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(8, 16, 16, 24);
        ctx.fillStyle = '#cd7f32'; ctx.fillRect(8, 16, 16, 12);
        ctx.fillStyle = '#a0522d'; ctx.fillRect(10, 4, 12, 12);
        ctx.fillStyle = '#000080'; ctx.fillRect(6, 0, 20, 10);
        ctx.fillStyle = '#ffd700'; ctx.fillRect(6, 0, 20, 2); ctx.fillRect(8, 4, 16, 2);
        ctx.fillStyle = '#b87333'; ctx.beginPath(); ctx.arc(4, 30, 8, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#4a2c00'; ctx.fillRect(26, 0, 2, 48);
        canvas.refresh();
    }

    // Biga de Guerra (Carruagem) com Moisés em cima
    canvas = scene.textures.createCanvas('chariot', 96, 80);
    if (canvas) {
        let ctx = canvas.getContext();
        const offsetY = 32;
        ctx.fillStyle = '#8b4513'; 
        ctx.fillRect(56, 16 + offsetY, 32, 16); 
        ctx.fillRect(80, 4 + offsetY, 8, 16);   
        ctx.fillRect(60, 32 + offsetY, 4, 12); ctx.fillRect(80, 32 + offsetY, 4, 12); 
        ctx.fillStyle = '#cd7f32'; 
        ctx.fillRect(8, 12 + offsetY, 36, 20); 
        ctx.fillStyle = '#ffd700'; ctx.fillRect(8, 12 + offsetY, 36, 2); 
        ctx.fillStyle = '#d2b48c'; ctx.fillRect(20, -12 + offsetY, 12, 24); 
        ctx.fillStyle = '#f5deb3'; ctx.fillRect(21, -22 + offsetY, 10, 10); 
        ctx.fillStyle = '#f0f0f0'; ctx.fillRect(21, -16 + offsetY, 10, 6);  
        ctx.fillStyle = '#ffffff'; ctx.fillRect(20, -22 + offsetY, 12, 3);  
        ctx.fillStyle = '#5d2e0c'; ctx.fillRect(33, -25 + offsetY, 3, 30);  
        ctx.fillStyle = '#4a2c00';
        ctx.beginPath(); ctx.arc(26, 36 + offsetY, 12, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#4a2c00'; ctx.fillRect(44, 24 + offsetY, 12, 4);
        canvas.refresh();
    }

    // Pergaminho
    canvas = scene.textures.createCanvas('scroll', 24, 24);
    if (canvas) {
        let ctx = canvas.getContext();
        ctx.fillStyle = '#fdf5e6'; ctx.fillRect(4, 4, 16, 16);
        ctx.strokeStyle = '#8b4513'; ctx.lineWidth = 2; ctx.strokeRect(4, 4, 16, 16);
        canvas.refresh();
    }

    // Chão
    canvas = scene.textures.createCanvas('ground', 32, 32);
    if (canvas) {
        let ctx = canvas.getContext();
        ctx.fillStyle = '#edc9af'; ctx.fillRect(0, 0, 32, 32);
        ctx.fillStyle = '#c19a6b'; ctx.fillRect(5, 5, 4, 4);
        canvas.refresh();
    }

    // Rã
    canvas = scene.textures.createCanvas('frog', 24, 16);
    if (canvas) {
        let ctx = canvas.getContext();
        ctx.fillStyle = '#4caf50'; ctx.fillRect(4, 4, 16, 12); 
        ctx.fillStyle = '#2e7d32'; ctx.fillRect(2, 10, 6, 6); ctx.fillRect(16, 10, 6, 6); 
        ctx.fillStyle = '#000'; ctx.fillRect(6, 6, 2, 2); ctx.fillRect(14, 6, 2, 2); 
        canvas.refresh();
    }

    // Pedra (Saída)
    canvas = scene.textures.createCanvas('stone', 64, 64);
    if (canvas) {
        let ctx = canvas.getContext();
        ctx.fillStyle = '#787878'; 
        ctx.beginPath();
        ctx.moveTo(32, 0); ctx.lineTo(64, 32); ctx.lineTo(48, 64); ctx.lineTo(16, 64); ctx.lineTo(0, 32); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#a0a0a0'; ctx.fillRect(10, 10, 8, 8); ctx.fillRect(40, 20, 6, 6); 
        canvas.refresh();
    }
}

class GameScene extends Phaser.Scene {
    score = 0;
    lives = 3;
    isInvincible = false;
    isMounted = false;
    seaParted = false;
    jumpCount = 0;
    history: {x: number, y: number}[] = [];
    player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
    platforms!: Phaser.Physics.Arcade.StaticGroup;
    seaGroup!: Phaser.GameObjects.Container;
    followers!: Phaser.Physics.Arcade.Group;
    chariot!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
    enemies!: Phaser.Physics.Arcade.Group;
    exitStone!: Phaser.Physics.Arcade.Sprite;
    cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    spaceKey!: Phaser.Input.Keyboard.Key;
    scrolls!: Phaser.Physics.Arcade.Group;
    mobileJumpPrev = false;

    constructor() { super('GameScene'); }
    
    init() {
        this.score = 0;
        this.lives = 3;
        this.isInvincible = false;
        this.isMounted = false;
        this.seaParted = false;
        this.jumpCount = 0;
        this.history = [];
        
        const livesEl = document.getElementById('lives');
        if (livesEl) livesEl.innerText = 'VIDAS: ❤️❤️❤️';
    }

    preload() { createTextures(this); }

    create() {
        const width = 800; const height = 500; const worldWidth = 6000;
        this.physics.world.setBounds(0, 0, worldWidth, height);
        this.cameras.main.setBounds(0, 0, worldWidth, height);

        const bg = this.add.graphics();
        bg.fillGradientStyle(0xffd700, 0xffd700, 0xffa500, 0xffa500, 1);
        bg.fillRect(0, 0, worldWidth, height);
        for (let i = 0; i < 15; i++) {
            const px = i * 600 + Phaser.Math.Between(-100, 100);
            const size = Phaser.Math.Between(150, 300);
            const p = this.add.graphics();
            p.fillStyle(0xc19a6b, 0.4);
            p.fillTriangle(px, height-32, px + size/2, height-32-size, px + size, height-32);
        }

        this.platforms = this.physics.add.staticGroup();
        for (let x = 0; x < worldWidth; x += 32) {
            this.platforms.create(x, height - 16, 'ground');
            this.platforms.create(x, height - 48, 'ground');
            this.platforms.create(x, height - 80, 'ground');
        }

        const pConfigs = [ {x:600, y:350, w:8}, {x:1200, y:300, w:6}, {x:2000, y:280, w:10}, {x:3500, y:320, w:12}, {x:4500, y:250, w:6} ];
        pConfigs.forEach(p => { for(let i=0; i<p.w; i++) this.platforms.create(p.x+(i*32), p.y, 'ground'); });

        this.seaGroup = this.add.container(5300, 0);
        const sL = this.add.rectangle(-400, 250, 800, 500, 0x0000ff, 0.7);
        const sR = this.add.rectangle(400, 250, 800, 500, 0x0000ff, 0.7);
        this.seaGroup.add([sL, sR]);

        this.player = this.physics.add.sprite(100, 300, 'moses').setCollideWorldBounds(true);
        this.physics.add.collider(this.player, this.platforms);

        this.followers = this.physics.add.group();
        for (let i = 0; i < 5; i++) {
            const fl = this.followers.create(100 - (i * 20), 300, `civilian_${i % 4}`);
            fl.setCollideWorldBounds(true);
            this.physics.add.collider(fl, this.platforms);
        }

        this.chariot = this.physics.add.sprite(3200, 300, 'chariot');
        this.physics.add.collider(this.chariot, this.platforms);
        this.physics.add.overlap(this.player, this.chariot, () => {
            if(!this.isMounted) {
                this.isMounted = true; this.chariot.destroy();
                this.player.setTexture('chariot').setScale(1).body.setSize(96, 80);
                this.player.y -= 24; 
            }
        });

        this.enemies = this.physics.add.group();
        [1500, 2800, 3800, 4400, 4900].forEach(ex => {
            const e = this.enemies.create(ex, 200, 'soldier');
            e.setCollideWorldBounds(true);
            e.setVelocityX(-100);
            e.body.setSize(40, 48); 
            this.physics.add.collider(e, this.platforms);
        });

        this.physics.add.overlap(this.player, this.enemies, (_p, anyE) => {
            const enemy = anyE as Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
            if (this.player.body.velocity.y > 0 && this.player.y < enemy.y - 20) {
                enemy.destroy();
                this.player.setVelocityY(-400); 
                this.updateScore(50);
                playSound(600, 'square');
            } else {
                this.handleHit();
            }
        }, undefined, this);

        this.scrolls = this.physics.add.group();
        for(let i=0; i<15; i++) {
            const s = this.scrolls.create(Phaser.Math.Between(500, 4800), Phaser.Math.Between(100, 400), 'scroll');
            this.physics.add.collider(s, this.platforms);
        }
        this.physics.add.overlap(this.player, this.scrolls, (_p, s) => { s.destroy(); this.updateScore(100); });

        this.exitStone = this.physics.add.staticSprite(5900, height - 110, 'stone');

        this.physics.add.overlap(this.player, this.exitStone, () => {
            this.scene.start('FrogScene', { score: this.score, lives: this.lives });
        });

        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
            this.spaceKey = this.input.keyboard.addKey('SPACE');
        }
    }

    updateScore(n: number) { 
        this.score += n; 
        const scoreEl = document.getElementById('score');
        if (scoreEl) scoreEl.innerText = `PONTOS: ${String(this.score).padStart(6, '0')}`; 
    }

    handleHit() {
        if (this.isInvincible || !this.player || this.lives <= 0) return;
        
        this.isInvincible = true;
        this.lives--;
        
        this.cameras.main.setBackgroundColor(0xff0000);
        this.cameras.main.shake(500, 0.05);
        playSound(50, 'sawtooth', 1.0);
        
        const hearts = '❤️'.repeat(Math.max(0, this.lives)) + '🖤'.repeat(Math.max(0, 3 - this.lives));
        const livesEl = document.getElementById('lives');
        if (livesEl) livesEl.innerText = `VIDAS: ${hearts}`;
        
        if (this.lives <= 0) {
            this.gameOver();
        } else {
            this.player.setTint(0xff0000);
            this.player.setAlpha(0.5);
            this.player.setVelocity(-500, -300);
            
            this.time.delayedCall(1000, () => {
                this.cameras.main.setBackgroundColor(0x000000); 
                this.isInvincible = false;
                if (this.player) {
                    this.player.clearTint();
                    this.player.setAlpha(1);
                }
            });
        }
    }

    gameOver() { 
        this.physics.pause(); 
        this.cameras.main.setBackgroundColor(0x000000); 
        if ((window as any).onGameOver) (window as any).onGameOver();
    }

    update() {
        const moveLeft = this.cursors.left.isDown || mobileInput.left;
        const moveRight = this.cursors.right.isDown || mobileInput.right;
        const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) || (mobileInput.jump && !this.mobileJumpPrev);
        this.mobileJumpPrev = mobileInput.jump;

        if (moveLeft) { this.player.setVelocityX(this.isMounted?-400:-200).setFlipX(true); }
        else if (moveRight) { this.player.setVelocityX(this.isMounted?400:200).setFlipX(false); }
        else { this.player.setVelocityX(0); }

        if (this.player.body.touching.down) this.jumpCount = 0;
        if (jumpPressed && (this.player.body.touching.down || this.jumpCount < 2)) {
            this.player.setVelocityY(this.isMounted?-500:-450); this.jumpCount++; playSound(440+(this.jumpCount*50));
        }

        this.history.unshift({x: this.player.x, y: this.player.y});
        if (this.history.length > 100) this.history.pop();

        this.followers.getChildren().forEach((anyFl, idx) => {
            const fl = anyFl as Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
            const delay = (idx + 1) * 12;
            const pos = this.history[Math.min(delay, this.history.length - 1)];
            if (pos) {
                const dx = pos.x - fl.x;
                if (Math.abs(dx) > 10) {
                    fl.setVelocityX(dx > 0 ? 160 : -160);
                    fl.setFlipX(dx < 0);
                } else {
                    fl.setVelocityX(0);
                }
                if (this.player.body.velocity.y < -100 && fl.body.touching.down && Math.abs(this.player.x - fl.x) < 200) {
                    fl.setVelocityY(-350);
                }
                if (fl.body.blocked.left || fl.body.blocked.right) fl.setVelocityY(-300);
            }
        });

        this.enemies.getChildren().forEach(anyE => {
            const e = anyE as Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
            if (Math.abs(e.body.velocity.x) < 10) {
                e.setVelocityX(e.flipX ? 100 : -100);
            }
            if (e.body.blocked.left) { e.setVelocityX(100); e.setFlipX(true); }
            else if (e.body.blocked.right) { e.setVelocityX(-100); e.setFlipX(false); }
        });

        if (this.player.x > 5000 && !this.seaParted) {
            this.seaParted = true; playSound(100, 'sawtooth', 2);
            this.cameras.main.zoomTo(0.65, 2500, 'Cubic.easeInOut', true);
            this.cameras.main.pan(5400, 250, 2500, 'Cubic.easeInOut', true);
            this.tweens.add({ targets: this.seaGroup.getAt(0), x: -800, duration: 2500 });
            this.tweens.add({ targets: this.seaGroup.getAt(1), x: 800, duration: 2500 });
        }

        if (this.player.y > 550) { this.handleHit(); this.player.setPosition(this.player.x-200, 300); }
    }
}

class FrogScene extends Phaser.Scene {
    score = 0;
    lives = 3;
    isInvincible = false;
    jumpCount = 0;
    history: {x: number, y: number}[] = [];
    frogsLeft = 60;
    player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
    platforms!: Phaser.Physics.Arcade.StaticGroup;
    exitStone!: Phaser.Physics.Arcade.Sprite;
    followers!: Phaser.Physics.Arcade.Group;
    frogs!: Phaser.Physics.Arcade.Group;
    cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    missionText!: Phaser.GameObjects.Text;
    mobileJumpPrev = false;

    constructor() { super('FrogScene'); }

    init(data: {score: number, lives: number}) {
        this.score = data.score || 0;
        this.lives = 3;
        this.isInvincible = false;
        this.jumpCount = 0;
        this.history = [];
        this.frogsLeft = 60;

        const livesEl = document.getElementById('lives');
        if (livesEl) livesEl.innerText = 'VIDAS: ❤️❤️❤️';
    }

    preload() { createTextures(this); }

    create() {
        const width = 800; const height = 500; const worldWidth = 2000;
        this.physics.world.setBounds(0, 0, worldWidth, height);
        this.cameras.main.setBounds(0, 0, worldWidth, height);

        // Update UI with restored lives
        const hearts = '❤️'.repeat(3);
        const livesEl = document.getElementById('lives');
        if (livesEl) livesEl.innerText = `VIDAS: ${hearts}`;

        const bg = this.add.graphics();
        bg.fillGradientStyle(0xd1fae5, 0xd1fae5, 0xa7f3d0, 0xa7f3d0, 1);
        bg.fillRect(0, 0, worldWidth, height);

        this.platforms = this.physics.add.staticGroup();
        for (let x = 0; x < worldWidth; x += 32) {
            this.platforms.create(x, height - 16, 'ground');
        }

        this.exitStone = this.physics.add.staticSprite(worldWidth - 100, height - 110, 'stone');
        this.exitStone.setAlpha(0.2); 

        this.player = this.physics.add.sprite(100, 400, 'moses').setCollideWorldBounds(true);
        this.physics.add.collider(this.player, this.platforms);

        this.followers = this.physics.add.group();
        for (let i = 0; i < 5; i++) {
            const fl = this.followers.create(100 - (i * 20), 400, `civilian_${i % 4}`);
            fl.setCollideWorldBounds(true);
            this.physics.add.collider(fl, this.platforms);
        }

        this.frogs = this.physics.add.group();
        for (let i = 0; i < this.frogsLeft; i++) {
            const frog = this.frogs.create(Phaser.Math.Between(400, worldWidth - 300), 400, 'frog') as Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
            frog.setCollideWorldBounds(true).setBounce(0.4).setDragX(50);
            this.physics.add.collider(frog, this.platforms);
            
            this.time.addEvent({
                delay: Phaser.Math.Between(1000, 3000),
                callback: () => {
                    if (frog.active) {
                        frog.setVelocityY(-400);
                        frog.setVelocityX(Phaser.Math.Between(-150, 150));
                    }
                },
                loop: true
            });
        }

        this.physics.add.overlap(this.player, this.frogs, (_p, anyF) => {
            const frog = anyF as Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
            if (this.player.body.velocity.y > 0 && this.player.y < frog.y - 5) {
                frog.destroy();
                this.player.setVelocityY(-350); 
                this.frogsLeft--;
                this.updateScore(20);
                playSound(800, 'sine', 0.05);
                if (this.frogsLeft <= 0) { 
                    this.exitStone.setAlpha(1); 
                    this.missionText.setText('CAMINHO LIBERADO! SAIA DAQUI!');
                    playSound(400, 'square', 0.5);
                }
            } else if (!this.isInvincible) {
                this.handleHit();
            }
        });

        this.physics.add.overlap(this.player, this.exitStone, () => {
            if (this.frogsLeft <= 0) {
                this.victory();
            }
        });

        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        if (this.input.keyboard) {
            this.cursors = this.input.keyboard.createCursorKeys();
        }

        this.missionText = this.add.text(400, 50, 'LIMPE A PRAGA DAS RÃS!', { 
            fontSize: '32px', color: '#4caf50', fontStyle: 'bold' 
        }).setOrigin(0.5).setScrollFactor(0);
    }

    updateScore(n: number) {
        this.score += n;
        const scoreEl = document.getElementById('score');
        if (scoreEl) scoreEl.innerText = `PONTOS: ${String(this.score).padStart(6, '0')}`;
    }

    handleHit() {
        if (this.isInvincible) return;
        this.isInvincible = true;
        this.lives--;
        this.cameras.main.shake(200, 0.02);
        const hearts = '❤️'.repeat(Math.max(0, this.lives)) + '🖤'.repeat(Math.max(0, 3 - this.lives));
        const livesEl = document.getElementById('lives');
        if (livesEl) livesEl.innerText = `VIDAS: ${hearts}`;
        if (this.lives <= 0) { this.gameOver(); }
        else {
            this.player.setAlpha(0.5);
            this.time.delayedCall(1500, () => {
                this.isInvincible = false;
                if (this.player) this.player.setAlpha(1);
            });
        }
    }

    victory() {
        this.physics.pause();
        if ((window as any).onVictory) (window as any).onVictory();
    }

    gameOver() { 
        this.physics.pause(); 
        if ((window as any).onGameOver) (window as any).onGameOver();
    }

    update() {
        const moveLeft = this.cursors.left.isDown || mobileInput.left;
        const moveRight = this.cursors.right.isDown || mobileInput.right;
        const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) || (mobileInput.jump && !this.mobileJumpPrev);
        this.mobileJumpPrev = mobileInput.jump;

        if (moveLeft) { this.player.setVelocityX(-200).setFlipX(true); }
        else if (moveRight) { this.player.setVelocityX(200).setFlipX(false); }
        else { this.player.setVelocityX(0); }

        if (this.player.body.touching.down) this.jumpCount = 0;
        if (jumpPressed && (this.player.body.touching.down || this.jumpCount < 2)) {
            this.player.setVelocityY(-450); this.jumpCount++; playSound(440+(this.jumpCount*50));
        }

        this.history.unshift({x: this.player.x, y: this.player.y});
        if (this.history.length > 100) this.history.pop();
        this.followers.getChildren().forEach((anyFl, idx) => {
            const fl = anyFl as Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
            const delay = (idx + 1) * 12;
            const pos = this.history[Math.min(delay, this.history.length - 1)];
            if (pos) {
                const dx = pos.x - fl.x;
                if (Math.abs(dx) > 10) { fl.setVelocityX(dx > 0 ? 160 : -160); fl.setFlipX(dx < 0); }
                else { fl.setVelocityX(0); }
                if (this.player.body.velocity.y < -100 && fl.body.touching.down) { fl.setVelocityY(-350); }
            }
        });

        this.missionText.setText(`RÃS RESTANTES: ${this.frogsLeft}`);
    }
}

export default function App() {
    const gameRef = useRef<Phaser.Game | null>(null);
    const [gameStarted, setGameStarted] = useState(false);
    const [gameKey, setGameKey] = useState(0);
    const [showOverlay, setShowOverlay] = useState(true);
    const [overlayContent, setOverlayContent] = useState({
        title: 'A Fuga de Moisés',
        message: 'Lidere seu povo rumo à liberdade, atravesse o Mar Vermelho e enfrente as pragas!',
        button: 'INICIAR JOGO'
    });

    useEffect(() => {
        const config: Phaser.Types.Core.GameConfig = {
            type: Phaser.AUTO,
            width: 800,
            height: 500,
            parent: 'game-container',
            backgroundColor: '#1c1917',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { x: 0, y: 1000 }
                }
            },
            scene: [GameScene, FrogScene],
            callbacks: {
                postBoot: (game) => {
                    // Podemos expor funções do jogo para o React se necessário
                }
            }
        };

        if (gameStarted) {
            if (gameRef.current) {
                gameRef.current.destroy(true);
            }
            gameRef.current = new Phaser.Game(config);
        }

        return () => {
            if (gameRef.current) {
                gameRef.current.destroy(true);
                gameRef.current = null;
            }
        };
    }, [gameStarted, gameKey]);

    // Função para ser chamada de dentro do Phaser quando o jogo termina ou muda de estado
    useEffect(() => {
        const handleGameOver = () => {
            setShowOverlay(true);
            setOverlayContent({
                title: 'FIM DE JOGO',
                message: 'Você não conseguiu levar o povo à liberdade.',
                button: 'TENTAR NOVAMENTE'
            });
        };

        const handleVictory = () => {
             setShowOverlay(true);
             setOverlayContent({
                 title: 'MISSÃO CUMPRIDA!',
                 message: 'Você e seu povo derrotaram a praga das rãs!',
                 button: 'JOGAR NOVAMENTE'
             });
        };

        // Adicionamos listeners globais simples para que o Phaser possa se comunicar com o React
        (window as any).onGameOver = handleGameOver;
        (window as any).onVictory = handleVictory;

        return () => {
            delete (window as any).onGameOver;
            delete (window as any).onVictory;
        };
    }, []);

    const handleStart = () => {
        setShowOverlay(false);
        setGameStarted(true);
        setGameKey(prev => prev + 1);
    };

    const handleMobileInput = (key: keyof typeof mobileInput, value: boolean) => {
        mobileInput[key] = value;
    };

    return (
        <div className="relative w-full h-screen flex flex-col items-center justify-center bg-[#1c1917]">
            <style>
                {`
                    canvas {
                        box-shadow: 0 0 50px rgba(0,0,0,0.5);
                        border: 4px solid #444;
                        border-radius: 8px;
                    }
                    body {
                        margin: 0;
                        overflow: hidden;
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    }
                `}
            </style>
            
            {/* Camada de UI (Vidas e Pontos) */}
            {gameStarted && !showOverlay && (
                <div id="ui-layer" className="absolute top-5 left-5 right-5 flex justify-between pointer-events-none z-10">
                    <div id="lives" className="bg-black/60 px-5 py-2.5 rounded-lg border border-white/20 text-xl font-bold text-[#fbbf24]">VIDAS: ❤️❤️❤️</div>
                    <div id="score" className="bg-black/60 px-5 py-2.5 rounded-lg border border-white/20 text-xl font-bold text-[#fbbf24]">PONTOS: 000000</div>
                </div>
            )}

            {/* Controles Mobile */}
            {gameStarted && !showOverlay && (
                <div id="mobile-controls" className="absolute bottom-7.5 left-5 right-5 flex justify-between items-end pointer-events-none z-15 select-none">
                    <div className="flex gap-4 pointer-events-auto">
                        <div 
                            className="w-[85px] h-[85px] bg-blue-500/30 border-2 border-blue-500/50 rounded-full flex justify-center items-center text-white text-sm font-bold cursor-pointer active:bg-[#fbbf24]/60 active:border-[#fbbf24] touch-none" 
                            onMouseDown={() => handleMobileInput('jump', true)}
                            onMouseUp={() => handleMobileInput('jump', false)}
                            onMouseLeave={() => handleMobileInput('jump', false)}
                            onTouchStart={(e) => { e.preventDefault(); handleMobileInput('jump', true); e.stopPropagation(); }}
                            onTouchEnd={(e) => { e.preventDefault(); handleMobileInput('jump', false); e.stopPropagation(); }}
                        >
                            PULO
                        </div>
                    </div>
                    <div className="flex gap-4 pointer-events-auto">
                        <div 
                            className="w-[70px] h-[70px] bg-white/20 border-2 border-white/40 rounded-full flex justify-center items-center text-white text-2xl font-bold cursor-pointer active:bg-[#fbbf24]/60 active:border-[#fbbf24] touch-none"
                            onMouseDown={() => handleMobileInput('left', true)}
                            onMouseUp={() => handleMobileInput('left', false)}
                            onMouseLeave={() => handleMobileInput('left', false)}
                            onTouchStart={(e) => { e.preventDefault(); handleMobileInput('left', true); e.stopPropagation(); }}
                            onTouchEnd={(e) => { e.preventDefault(); handleMobileInput('left', false); e.stopPropagation(); }}
                        >
                            ←
                        </div>
                        <div 
                            className="w-[70px] h-[70px] bg-white/20 border-2 border-white/40 rounded-full flex justify-center items-center text-white text-2xl font-bold cursor-pointer active:bg-[#fbbf24]/60 active:border-[#fbbf24] touch-none"
                            onMouseDown={() => handleMobileInput('right', true)}
                            onMouseUp={() => handleMobileInput('right', false)}
                            onMouseLeave={() => handleMobileInput('right', false)}
                            onTouchStart={(e) => { e.preventDefault(); handleMobileInput('right', true); e.stopPropagation(); }}
                            onTouchEnd={(e) => { e.preventDefault(); handleMobileInput('right', false); e.stopPropagation(); }}
                        >
                            →
                        </div>
                    </div>
                </div>
            )}

            {/* Tela de Overlay (Início / Fim) */}
            {showOverlay && (
                <div id="overlay" className="absolute inset-0 bg-black/85 flex flex-col justify-center items-center z-20 text-center">
                    <h1 className="text-6xl text-[#fbbf24] mb-5 uppercase tracking-tighter font-bold">{overlayContent.title}</h1>
                    <p className="text-xl max-w-[500px] mb-10 text-[#f5f5f4]/80">
                        {overlayContent.message}
                    </p>
                    <button 
                        className="px-10 py-4 text-2xl font-bold bg-[#fbbf24] text-[#1c1917] rounded-full cursor-pointer transition-transform hover:scale-110 hover:bg-[#fcd34d]"
                        onClick={handleStart}
                    >
                        {overlayContent.button}
                    </button>
                    <div className="mt-10 opacity-60 text-sm">SETAS: MOVER | ESPAÇO/CIMA: PULO (DUPLO)</div>
                </div>
            )}

            <div id="game-container" className="rounded-lg overflow-hidden shadow-2xl"></div>
        </div>
    );
}
