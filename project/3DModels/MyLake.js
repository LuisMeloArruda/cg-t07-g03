import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyCircle } from '../PrimitiveModels/MyCircle.js';

export class MyLake extends CGFobject {
    constructor(scene, texture, radius = 15, slices = 40) {
        super(scene);
        this.radius = radius;
        this.circle = new MyCircle(scene, radius, slices);

        this.waterMaterial = new CGFappearance(this.scene);
        this.waterMaterial.setTexture(texture);
        this.waterMaterial.setAmbient(0.2, 0.4, 0.8, 0.8);
        this.waterMaterial.setDiffuse(0.2, 0.5, 1.0, 0.6);
        this.waterMaterial.setSpecular(0.8, 0.8, 0.8, 1);
        this.waterMaterial.setShininess(120);
    }

    display() {
        this.scene.pushMatrix();
        this.waterMaterial.apply();
        this.circle.display();
        this.scene.popMatrix();
    }
}