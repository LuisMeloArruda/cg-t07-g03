import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyCircle } from '../PrimitiveModels/MyCircle.js';
import { MyCone } from '../PrimitiveModels/MyCone.js';

export class MyTree extends CGFobject {
    /**
     * 
     * @param {CGFscene} scene 
     * @param {boolean} hasfire - If tree has fire then we dont drawn shadow
     * @param {number} angleX - Angle of inclination in degrees axis X
     * @param {number} angleZ - Angle of inclination in degrees axis Z
     * @param {number} trunkRadius - Radius of the base of the trunk
     * @param {number} height - height of the tree
     * @param {[number, number, number]} foliageColor - RGB color of the foliage
     * @param {number} numberFoliage - Number of foliage
     */
    constructor(scene, textures = [], hasfire = false, angleX = 0, angleZ = 0, trunkRadius = 2, totalHeight = 32, foliageColor = [0.1, 0.6, 0.2], numberFoliage = 4) {
        super(scene);
        this.textures = textures;
        this.angleX = angleX;
        this.angleZ = angleZ;
        this.trunkRadius = trunkRadius;
        this.totalHeight = totalHeight;
        this.foliageColor = foliageColor;
        this.numberFoliage = numberFoliage;
        this.randomNumber = Math.random();
        this.angle = 36;
        this.hasfire = hasfire;

        this.trunkHeight = 0.8 * totalHeight;
        this.foliageHeight = totalHeight / numberFoliage;

        this.trunk = new MyCone(scene, true, trunkRadius, this.trunkHeight, 16);
        this.foliage = new MyCone(scene, true, trunkRadius * 2, this.foliageHeight, 6);
        this.shadow = new MyCircle(scene, trunkRadius + 1.5);

        this.truckMaterial = new CGFappearance(this.scene);
        if (this.textures.length > 0) this.truckMaterial.setTexture(this.textures[0]);
        this.truckMaterial.setAmbient(0.7, 0.7, 0.7, 1);
        this.truckMaterial.setDiffuse(0.55, 0.27, 0.07, 1);
        this.truckMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.truckMaterial.setShininess(30);

        this.foliageMaterial = new CGFappearance(this.scene);
        if (this.textures.length > 1) this.foliageMaterial.setTexture(this.textures[1]);
        this.foliageMaterial.setAmbient(0.7, 0.7, 0.7, 1);
        this.foliageMaterial.setDiffuse(foliageColor[0], foliageColor[1], foliageColor[2], 1);
        this.foliageMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.foliageMaterial.setShininess(30);

        this.shadowColor = new CGFappearance(this.scene);
        if (this.textures.length > 2) this.shadowColor.setTexture(this.textures[2]);
        this.shadowColor.setAmbient(0, 0, 0, 1);
        this.shadowColor.setDiffuse(0, 0, 0, 1);
        this.shadowColor.setSpecular(0, 0, 0, 1);
        this.shadowColor.setShininess(1);
    }

    display() {
        // Draw trunk
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0);
        this.scene.rotate(this.angleX * Math.PI / 180, 1, 0, 0);
        this.scene.rotate(this.angleZ * Math.PI / 180, 0, 0, 1);
        this.scene.rotate(-Math.PI / this.angle, 1, 0, 0);
        this.truckMaterial.apply();
        this.trunk.display();
        this.scene.popMatrix();

        // Draw shadow
        if (!this.hasfire) {
            this.scene.pushMatrix();
            this.shadowColor.apply();
            this.scene.gl.enable(this.scene.gl.BLEND);
            this.scene.gl.blendFuncSeparate(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA, this.scene.gl.ONE, this.scene.gl.ONE);
            this.shadow.display();
            this.scene.gl.disable(this.scene.gl.BLEND);
            this.scene.popMatrix();
        }

        // Draw foliage
        this.scene.pushMatrix();
        this.scene.rotate(this.angleX * Math.PI / 180, 1, 0, 0);
        this.scene.rotate(this.angleZ * Math.PI / 180, 0, 0, 1);
        this.foliageMaterial.apply();
        for (let i = 0; i < this.numberFoliage; i++) {
            if (i === 0) {
                this.scene.translate(0, 0.2 * this.totalHeight, 0);
                this.scene.scale(1, 1, 1);
            }
            else if ( i === this.numberFoliage - 1) {
                this.scene.translate(0, 0.12 * this.totalHeight, 0);
                this.scene.rotate(-Math.PI / this.angle, 1, 0, 0);
                this.scene.scale(0.9, 1.5, 0.9);
            }
            else {
                this.scene.translate(0, 0.12 * this.totalHeight, 0);
                this.scene.rotate(-Math.PI / this.angle, 1, 0, 0);
                this.scene.scale(0.9, 1, 0.9);
            }
            this.foliage.display();
        }
        this.scene.popMatrix();


    }
}
