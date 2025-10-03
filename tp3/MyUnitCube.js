import {CGFobject} from '../lib/CGF.js';

export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        // Definir os 8 vértices do cubo
        this.vertices = [
            // Face frente
            -0.5, -0.5,  0.5,  // 0
             0.5, -0.5,  0.5,  // 1
            -0.5,  0.5,  0.5,  // 2
             0.5,  0.5,  0.5,  // 3
        
            // Face atrás
            -0.5, -0.5, -0.5,  // 4
             0.5, -0.5, -0.5,  // 5
            -0.5,  0.5, -0.5,  // 6
             0.5,  0.5, -0.5,  // 7
        
            // Face direita
             0.5, -0.5,  0.5,  // 8
             0.5, -0.5, -0.5,  // 9
             0.5,  0.5,  0.5,  // 10
             0.5,  0.5, -0.5,  // 11
        
            // Face esquerda
            -0.5, -0.5,  0.5,  // 12
            -0.5, -0.5, -0.5,  // 13
            -0.5,  0.5,  0.5,  // 14
            -0.5,  0.5, -0.5,  // 15
        
            // Face superior 
            -0.5,  0.5,  0.5,  // 16
             0.5,  0.5,  0.5,  // 17
            -0.5,  0.5, -0.5,  // 18
             0.5,  0.5, -0.5,  // 19
        
            // Face inferior 
            -0.5, -0.5,  0.5,  // 20
             0.5, -0.5,  0.5,  // 21
            -0.5, -0.5, -0.5,  // 22
             0.5, -0.5, -0.5   // 23
        ];
        

        this.indices = [
            // Face frontal
            0, 1, 2,
            1, 3, 2,
            // Face direita
            8, 9, 10, 
            9, 11, 10, 
            // Face traseira
            5, 4, 7, 
            4, 6, 7,
            // Face esquerda
            13, 12, 15, 
            12, 14, 15,
            // Face superior
            16, 17, 18, 
            17, 19, 18,
            // Face inferior
            22, 23, 20, 
            23, 21, 20 
        ];

        this.normals = [
            // Face frontal
            0,0,1,
            0,0,1,
            0,0,1,
            0,0,1,
            
            // Face traseira
            0,0,-1,
            0,0,-1,
            0,0,-1,
            0,0,-1,
            
            // Face direita
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            
            // Face esquerda
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,

            // Face cima
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,

            // Face baixo
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,
            0, -1, 0
        ]
        
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}