import {CGFobject} from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene) {
        super(scene);
        this.quad = new MyQuad(this.scene);
    }
    
    display() {
        // cima
        this.scene.pushMatrix()

        this.scene.translate(0.5,0,0.5,1)
        this.scene.rotate(-90 * Math.PI / 180, 1, 0, 0);
        this.quad.display();

        this.scene.popMatrix()
        
        // baixo
        this.scene.pushMatrix()

        this.scene.translate(0.5,-1,0.5,1)
        this.scene.rotate(90 * Math.PI / 180, 1, 0, 0);
        this.quad.display();

        this.scene.popMatrix()
        // esquerda
        this.scene.pushMatrix()

        this.scene.translate(0,-0.5,0.5,1)
        this.scene.rotate(-90 * Math.PI / 180, 0,1,0)

        this.quad.display();

        this.scene.popMatrix()

        // direita
        this.scene.pushMatrix()

        this.scene.translate(1,-0.5,0.5,1)
        this.scene.rotate(90 * Math.PI / 180, 0,1,0)

        this.quad.display();

        this.scene.popMatrix()

        // frente
        this.scene.pushMatrix()

        this.scene.translate(0.5,-0.5,1,1)
        this.quad.display();

        this.scene.popMatrix()

        // atrás
        this.scene.pushMatrix()

        this.scene.translate(0.5,-0.5,0,1)
        this.scene.rotate(180 * Math.PI / 180, 0, 1, 0)

        this.quad.display();

        this.scene.popMatrix()
    }
    
}

