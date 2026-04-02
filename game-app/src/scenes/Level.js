import Phaser from 'phaser';

export default class Level extends Phaser.Scene {
    constructor() {
        super('Level');
    }

    create() {
        this.cameras.main.setBackgroundColor('#2f3640');
        
        const map = this.make.tilemap({ key: 'map1' });
        
        const tileset = map.addTilesetImage('Tileset', 'Tileset');
        const guiTileset = map.addTilesetImage('GUI', 'GUI');
        const bgTileset = map.addTilesetImage('4', '4');

        const backLayer = map.createLayer('Back', [bgTileset], 0, 0);
        const tilesLayer = map.createLayer('Tiles', [tileset, guiTileset], 0, 0);
        const edgeLayer = map.createLayer('Edge', [tileset, guiTileset], 0, 0);

        tilesLayer.setCollisionByExclusion([-1]);
        edgeLayer.setCollisionByExclusion([-1]);
        
        this.player = this.physics.add.sprite(50, 100, 'p1_idle');
        this.player.setCollideWorldBounds(true);
        
        // Physics Collider
        this.physics.add.collider(this.player, tilesLayer);
        this.physics.add.collider(this.player, edgeLayer);

        // Score UI
        this.score = 0;
        this.scoreText = this.add.text(10, 10, 'SCORE: 0', {
            fontFamily: 'Inter', fontSize: '12px', fill: '#fff', fontStyle: 'bold'
        }).setScrollFactor(0);

        // Add some Coins explicitly
        this.coins = this.physics.add.staticGroup();
        // Since coin spritesheet is individual files, let's just use part of GUI for now, or just a yellow circle graphic
        // Actually, we can generate a graphics coin
        this.createCoinGraphics();
        
        // Spawn coins at specific coordinates (using tile grid * 16)
        [
            {x: 6, y: 7}, {x: 8, y: 7}, {x: 10, y: 7}, {x: 12, y: 7},
            {x: 20, y: 13}, {x: 22, y: 13}, {x: 24, y: 13}
        ].forEach(pos => {
            this.coins.create(pos.x * 16 + 8, pos.y * 16 + 8, 'coinGraphics');
        });

        // Add an Enemy placeholder
        this.createEnemyGraphics();
        this.enemy = this.physics.add.sprite(20 * 16, 5 * 16, 'enemyGraphics');
        this.physics.add.collider(this.enemy, tilesLayer);
        this.enemy.setVelocityX(50);
        this.enemy.setBounceX(1);

        // Interactions
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        this.physics.add.collider(this.player, this.enemy, this.hitEnemy, null, this);

        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
        this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
        this.cameras.main.startFollow(this.player, true, 0.05, 0.05);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });
    }

    createCoinGraphics() {
        const g = this.add.graphics();
        g.fillStyle(0xffd700, 1);
        g.fillCircle(6, 6, 6);
        g.lineStyle(2, 0xc5a000, 1);
        g.strokeCircle(6, 6, 6);
        g.generateTexture('coinGraphics', 12, 12);
        g.destroy();
    }

    createEnemyGraphics() {
        const g = this.add.graphics();
        g.fillStyle(0xff0000, 1);
        g.fillRect(0, 0, 16, 16);
        g.fillStyle(0x000000, 1);
        g.fillRect(4, 4, 4, 4);
        g.fillRect(10, 4, 4, 4);
        g.generateTexture('enemyGraphics', 16, 16);
        g.destroy();
    }

    collectCoin(player, coin) {
        coin.disableBody(true, true);
        this.score += 10;
        this.scoreText.setText('SCORE: ' + this.score);
        
        // Wow effect!
        this.cameras.main.flash(50, 255, 255, 255, 0.5);
    }

    hitEnemy(player, enemy) {
        // Simple bounce interaction
        if(player.body.velocity.y > 0 && player.y < enemy.y - 8) {
            enemy.disableBody(true, true);
            player.setVelocityY(-250);
            this.score += 50;
            this.scoreText.setText('SCORE: ' + this.score);
        } else {
            this.scene.restart();
        }
    }

    update() {
        if (!this.player) return;

        const speed = 160;
        const jumpVelocity = -350;

        this.player.setVelocityX(0);

        if (this.cursors.left.isDown || this.keys.left.isDown) {
            this.player.setVelocityX(-speed);
            this.player.setFlipX(true);
            if (this.player.body.onFloor()) this.player.anims.play('run', true);
        } else if (this.cursors.right.isDown || this.keys.right.isDown) {
            this.player.setVelocityX(speed);
            this.player.setFlipX(false);
            if (this.player.body.onFloor()) this.player.anims.play('run', true);
        } else {
            if (this.player.body.onFloor()) this.player.anims.play('idle', true);
        }

        if ((this.cursors.up.isDown || this.keys.up.isDown || this.cursors.space.isDown) && this.player.body.onFloor()) {
            this.player.setVelocityY(jumpVelocity);
            this.player.anims.play('jump', true);
        }

        if (!this.player.body.onFloor()) {
            if (this.player.body.velocity.y > 0) this.player.anims.play('fall', true);
            else this.player.anims.play('jump', true);
        }
    }
}
