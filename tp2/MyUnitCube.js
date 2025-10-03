import {CGFobject} from '../lib/CGF.js';

export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        // Definir os 8 vértices do cubo
        this.vertices = [
            // Face frontal
            -0.5, -0.5,  0.5,  // 0
             0.5, -0.5,  0.5,  // 1
            -0.5,  0.5,  0.5,  // 2
             0.5,  0.5,  0.5,  // 3
            // Face traseira
            -0.5, -0.5, -0.5,  // 4
             0.5, -0.5, -0.5,  // 5
            -0.5,  0.5, -0.5,  // 6
             0.5,  0.5, -0.5   // 7
        ];

        this.indices = [
            // Face frontal
            0, 1, 2,
            1, 3, 2,
            // Face direita
            1, 5, 3,
            5, 7, 3,
            // Face traseira
            5, 4, 7,
            4, 6, 7,
            // Face esquerda
            4, 0, 6,
            0, 2, 6,
            // Face superior
            2, 3, 6,
            3, 7, 6,
            // Face inferior
            4, 5, 0,
            5, 1, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}