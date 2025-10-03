import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyQuad } from "./MyQuad.js";

/**
 * @constructor
 * @param {CGFscene} scene - MyScene object
 * @param {Array<CGFtexture>} texturesOrRGB - Array containing one or six CGFtexture objects.
 *                                     If one texture is provided, it's applied to all faces.
 *                                     If three textures is provided, it's applied RGB colors.
 *                                     If six textures are provided, they are applied in the order:
 *                                     [front (+Z), back (-Z), right (+X), left (-X), top (+Y), bottom (-Y)]
 */
export class MyUnitCube extends CGFobject {
    constructor(scene, texturesOrRGB = null) {
        super(scene);
        this.scene = scene;
        this.quad = new MyQuad(scene);
        this.appearances = [];

        this.isValidTexture = texturesOrRGB && Array.isArray(texturesOrRGB) && (texturesOrRGB.length === 1 || texturesOrRGB.length === 6);

        // Its RGB
        if (texturesOrRGB.length === 3) {
            const appearance = new CGFappearance(this.scene);
            appearance.setAmbient(texturesOrRGB[0]/255, texturesOrRGB[1]/255, texturesOrRGB[2]/255, 1);
            appearance.setDiffuse(texturesOrRGB[0]/255, texturesOrRGB[1]/255, texturesOrRGB[2]/255, 1.0);
            appearance.setSpecular(0.1, 0.1, 0.1, 1.0);
            appearance.setShininess(10.0);
            this.appearances.push(appearance);
        } 
        // Its a Texture
        else {
            for (let i = 0; i < 6; i++) {
                const appearance = new CGFappearance(this.scene);
                appearance.setAmbient(0.8, 0.8, 0.8, 1.0);
                appearance.setDiffuse(0.6, 0.6, 0.6, 1.0);
                appearance.setSpecular(0.1, 0.1, 0.1, 1.0);
                appearance.setShininess(10.0);
    
                if (this.isValidTexture) {
                    const texture = (texturesOrRGB.length === 1) ? texturesOrRGB[0] : texturesOrRGB[i];
                    appearance.setTexture(texture);
                }
    
                this.appearances.push(appearance);
            }
        }
    }
    

    display() {
      // Face da frente (+Z)
      this.scene.pushMatrix();
      this.scene.translate(0, 0, 0.5);
      this.isValidTexture ? this.appearances[0].apply() : this.appearances[0].apply();
      this.quad.display();
      this.scene.popMatrix();

      // Face de trás (-Z)
      this.scene.pushMatrix();
      this.scene.translate(0, 0, -0.5);
      this.scene.rotate(Math.PI, 0, 1, 0);
      this.isValidTexture ? this.appearances[1].apply() : this.appearances[0].apply();
      this.quad.display();
      this.scene.popMatrix();

      // Face da direita (+X)
      this.scene.pushMatrix();
      this.scene.translate(0.5, 0, 0);
      this.scene.rotate(Math.PI / 2, 0, 1, 0);
      this.isValidTexture ? this.appearances[2].apply() : this.appearances[0].apply();
      this.quad.display();
      this.scene.popMatrix();

      // Face da esquerda (-X)
      this.scene.pushMatrix();
      this.scene.translate(-0.5, 0, 0);
      this.scene.rotate(-Math.PI / 2, 0, 1, 0);
      this.isValidTexture ? this.appearances[3].apply() : this.appearances[0].apply();
      this.quad.display();
      this.scene.popMatrix();

      // Face de cima (+Y)
      this.scene.pushMatrix();
      this.scene.translate(0, 0.5, 0);
      this.scene.rotate(-Math.PI / 2, 1, 0, 0);
      this.isValidTexture ? this.appearances[4].apply() : this.appearances[0].apply();
      this.quad.display();
      this.scene.popMatrix();

      // Face de baixo (-Y)
      this.scene.pushMatrix();
      this.scene.translate(0, -0.5, 0);
      this.scene.rotate(Math.PI / 2, 1, 0, 0);
      this.isValidTexture ? this.appearances[5].apply() : this.appearances[0].apply();
      this.quad.display();
      this.scene.popMatrix();
  }
}