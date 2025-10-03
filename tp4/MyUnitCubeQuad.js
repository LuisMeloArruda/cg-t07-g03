import {CGFobject, CGFtexture, CGFappearance} from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, topoTexture, frenteTexture, direitaTexture, atrasTexture, esquerdaTexture, fundoTexture) {
        super(scene);
        this.quad = new MyQuad(this.scene);

        this.topoMaterial = new CGFappearance(this.scene);
        this.topoMaterial.setAmbient(1, 1, 1, 1);
        this.topoMaterial.setDiffuse(1, 1, 1, 1);
        this.topoMaterial.setSpecular(1, 1, 1, 1);
        this.topoMaterial.setShininess(100);
        this.topoMaterial.setTexture(topoTexture);

        this.fundoMaterial = new CGFappearance(this.scene);
        this.fundoMaterial.setAmbient(1, 1, 1, 1);
        this.fundoMaterial.setDiffuse(1, 1, 1, 1);
        this.fundoMaterial.setSpecular(1, 1, 1, 1);
        this.fundoMaterial.setShininess(100);
        this.fundoMaterial.setTexture(fundoTexture);

        this.frenteMaterial = new CGFappearance(this.scene);
        this.frenteMaterial.setAmbient(1, 1, 1, 1);
        this.frenteMaterial.setDiffuse(1, 1, 1, 1);
        this.frenteMaterial.setSpecular(1, 1, 1, 1);
        this.frenteMaterial.setShininess(100);
        this.frenteMaterial.setTexture(frenteTexture);

        this.direitaMaterial = new CGFappearance(this.scene);
        this.direitaMaterial.setAmbient(1, 1, 1, 1);
        this.direitaMaterial.setDiffuse(1, 1, 1, 1);
        this.direitaMaterial.setSpecular(1, 1, 1, 1);
        this.direitaMaterial.setShininess(100);
        this.direitaMaterial.setTexture(direitaTexture);

        this.atrasMaterial = new CGFappearance(this.scene);
        this.atrasMaterial.setAmbient(1, 1, 1, 1);
        this.atrasMaterial.setDiffuse(1, 1, 1, 1);
        this.atrasMaterial.setSpecular(1, 1, 1, 1);
        this.atrasMaterial.setShininess(100);
        this.atrasMaterial.setTexture(atrasTexture);

        this.esquerdaMaterial = new CGFappearance(this.scene);
        this.esquerdaMaterial.setAmbient(1, 1, 1, 1);
        this.esquerdaMaterial.setDiffuse(1, 1, 1, 1);
        this.esquerdaMaterial.setSpecular(1, 1, 1, 1);
        this.esquerdaMaterial.setShininess(100);
        this.esquerdaMaterial.setTexture(esquerdaTexture);
    }
    
    display() {
        // cima
        this.scene.pushMatrix()

        this.scene.translate(0.5,0,0.5,1)
        this.scene.rotate(-90 * Math.PI / 180, 1, 0, 0);
        this.topoMaterial.apply();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad.display();
        this.scene.popMatrix()
        
        // baixo
        this.scene.pushMatrix()

        this.scene.translate(0.5,-1,0.5,1)
        this.scene.rotate(90 * Math.PI / 180, 1, 0, 0);
        this.fundoMaterial.apply();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad.display();
        this.scene.popMatrix()

        // esquerda
        this.scene.pushMatrix()

        this.scene.translate(0,-0.5,0.5,1)
        this.scene.rotate(-90 * Math.PI / 180, 0,1,0)
        this.esquerdaMaterial.apply();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad.display();
        this.scene.popMatrix()

        // direita
        this.scene.pushMatrix()

        this.scene.translate(1,-0.5,0.5,1)
        this.scene.rotate(90 * Math.PI / 180, 0,1,0)
        this.direitaMaterial.apply();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad.display();
        this.scene.popMatrix()

        // frente
        this.scene.pushMatrix()

        this.scene.translate(0.5,-0.5,1,1)
        this.frenteMaterial.apply();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad.display();

        this.scene.popMatrix()

        // atrás
        this.scene.pushMatrix()

        this.scene.translate(0.5,-0.5,0,1)
        this.scene.rotate(180 * Math.PI / 180, 0, 1, 0)
        this.atrasMaterial.apply();
        this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST)
        this.quad.display();
        this.scene.popMatrix()
    }
    
}

