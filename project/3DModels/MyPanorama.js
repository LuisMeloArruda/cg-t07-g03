import { CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MySphere } from '../PrimitiveModels/MySphere.js';

/**
 * MyPanorama
 * @constructor
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {CGFtexture} texture - The texture to apply to the panorama sphere.
 */
export class MyPanorama {
    constructor(scene, texture, radius = 200, slices = 100, stacks = 50) {
        this.scene = scene;
        this.texture = texture;
        this.radius = radius;
        this.slices = slices;
        this.stacks = stacks;

        this.sphere = new MySphere(
            this.scene,
            true,
            this.radius,
            this.slices,
            this.stacks
        );

        this.material = new CGFappearance(this.scene);
        this.material.setAmbient(0.5, 0.5, 0.5, 1);
        this.material.setDiffuse(0.7, 0.7, 0.7, 1);
        this.material.setSpecular(0.0, 0.0, 0.0, 1);
        this.material.setShininess(10);
        this.material.setTexture(this.texture);
    }

    display() {
        this.scene.pushMatrix();

        // Set the camera position to the center of the sphere
        this.scene.translate(this.scene.camera.position[0], this.scene.camera.position[1], this.scene.camera.position[2]);

        this.material.apply();
        this.sphere.display();

        this.scene.popMatrix();
    }
}