import { CGFobject, CGFappearance, CGFtexture} from '../../lib/CGF.js';
import { MyQuad } from '../PrimitiveModels/MyQuad.js';

/**
 * MyWindow
 * @constructor
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {CGFtexture} texture - The texture to apply to the window.
 * @param {number} width - The width of the window.
 * @param {number} height - The height of the window.
 * @param {number} depth - The depth of the window.
 */
export class MyWindow extends CGFobject {
  constructor(scene, texture, width, height) {
    super(scene);
    this.texture = texture;
    this.quad = new MyQuad(scene);
    this.width = width;
    this.height = height;

    this.material = new CGFappearance(this.scene);
    this.material.setAmbient(0.5, 0.5, 0.5, 1);
    this.material.setDiffuse(0.7, 0.7, 0.7, 1);
    this.material.setSpecular(0.0, 0.0, 0.0, 1);
    this.material.setShininess(10);
    this.material.setTexture(this.texture);
  }

  display() {
    this.scene.pushMatrix();
    this.material.setTexture(this.texture)
    this.material.apply();
    this.scene.scale(this.width, this.height, 1);
    this.quad.display();
    this.scene.popMatrix();
  }
}
