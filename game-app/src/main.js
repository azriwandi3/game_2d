import './style.css';
import Phaser from 'phaser';

import Preloader from './scenes/Preloader.js';
import Menu from './scenes/Menu.js';
import Level from './scenes/Level.js';

const config = {
    type: Phaser.AUTO,
    width: 512,
    height: 288,
    parent: 'game-container',
    pixelArt: true, // Keep pixel art sharp
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 600 },
            debug: false // Set to true to view collision boxes
        }
    },
    scene: [Preloader, Menu, Level]
};

const game = new Phaser.Game(config);
