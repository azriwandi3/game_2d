import Phaser from 'phaser';

export default class Menu extends Phaser.Scene {
    constructor() {
        super('Menu');
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        // Background
        this.add.rectangle(0, 0, width, height, 0x1a1a2e).setOrigin(0);

        // Title text
        this.add.text(width / 2, height / 2 - 30, 'PIXEL PLATFORMER', {
            fontFamily: 'Inter',
            fontSize: '32px',
            color: '#ffffff',
            fontStyle: '900'
        }).setOrigin(0.5);

        // Start text
        const startText = this.add.text(width / 2, height / 2 + 30, 'CLICK TO START', {
            fontFamily: 'Inter',
            fontSize: '16px',
            color: '#00ffaa'
        }).setOrigin(0.5);

        // Pulse animation
        this.tweens.add({
            targets: startText,
            alpha: 0.2,
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        // Input
        this.input.on('pointerdown', () => {
            this.scene.start('Level');
        });
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('Level');
        });
    }
}
