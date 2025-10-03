import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyTriangle } from '../PrimitiveModels/MyTriangle.js';

export class MyFire extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.texture = texture;

        this.triangles = new MyTriangle(scene);

        this.colors = [1.0, 0.3, 0.0];

        this.materials = this.createMaterial(this.colors);

        this.time = 0;
        this.isExtinguished = false;
        
        this.width = 7;
        this.height = 10;
    }

    createMaterial(color) {
        const mat = new CGFappearance(this.scene);
        mat.setTexture(this.texture);
        mat.setAmbient(...color, 1);
        mat.setDiffuse(...color, 1);
        mat.setSpecular(1.0, 1.0, 1.0, 1);
        mat.setShininess(100);
        return mat;
    }

    extinguish() {
        this.isExtinguished = true;
    }

    update(t) {
        this.time = t / 1000;
    }

    display() {
        if (this.isExtinguished) return;
        this.scene.pushMatrix();
        this.scene.translate(0, 2, 0);
        this.scene.scale(this.width, this.height, this.width);
        this.materials.apply();
        this.triangles.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 2, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.scale(this.width, this.height, this.width);
        this.materials.apply();
        this.triangles.display();
        this.scene.popMatrix();
    }
    
}
