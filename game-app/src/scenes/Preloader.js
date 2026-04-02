import Phaser from 'phaser';

export default class Preloader extends Phaser.Scene {
    constructor() {
        super('Preloader');
    }

    preload() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Progress bar setup
        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRoundedRect(width / 2 - 100, height / 2 - 10, 200, 20, 4);

        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0x00ffaa, 1);
            progressBar.fillRoundedRect(width / 2 - 96, height / 2 - 6, 192 * value, 12, 4);
        });

        // Load Maps
        this.load.tilemapTiledJSON('map1', 'assets/maps/1.json');
        
        // Load Tilesets
        this.load.image('Tileset', 'assets/maps/Tileset.png');
        this.load.image('GUI', 'assets/maps/GUI.png');
        this.load.image('4', 'assets/maps/Backgrounds/4.png');
        
        // Load Player 1 Character (32x32 frames as established)
        this.load.spritesheet('p1_idle', 'assets/characters/1/Idle.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('p1_run', 'assets/characters/1/Run.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('p1_jump', 'assets/characters/1/Jump.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('p1_fall', 'assets/characters/1/Fall.png', { frameWidth: 32, frameHeight: 32 });
        this.load.spritesheet('p1_double_jump', 'assets/characters/1/Double_Jump.png', { frameWidth: 32, frameHeight: 32 });
        
        // Load Enemies (Assuming they are 32x32 too, can adjust later)
        // Taking an example enemy from characters or enemies folder? The pack has "4 Enemies". Let's load Enemy 1.
        // Wait, I didn't check the exact names in `assets/enemies`. Let's just load the player for now.

        // Also we'll load some Objects if needed. But let's build step by step.
    }

    create() {
        // Prepare Animations
        this.anims.create({
            key: 'idle',
            frames: this.anims.generateFrameNumbers('p1_idle'),
            frameRate: 15,
            repeat: -1
        });
        this.anims.create({
            key: 'run',
            frames: this.anims.generateFrameNumbers('p1_run'),
            frameRate: 15,
            repeat: -1
        });
        this.anims.create({
            key: 'jump',
            frames: this.anims.generateFrameNumbers('p1_jump'),
            frameRate: 15,
            repeat: 0
        });
        this.anims.create({
            key: 'fall',
            frames: this.anims.generateFrameNumbers('p1_fall'),
            frameRate: 15,
            repeat: 0
        });

        this.scene.start('Menu');
    }
}
