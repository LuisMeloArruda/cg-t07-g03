import { CGFobject, CGFappearance} from '../../lib/CGF.js';
import { MyInclinedParallelepiped } from '../PrimitiveModels/MyInclinedParallelepiped.js';
import { MyTruncatedEllipsoid } from '../PrimitiveModels/MyTruncatedEllipsoid.js';
import { MyCross } from '../PrimitiveModels/MyCross.js';
import { MyCircle } from '../PrimitiveModels/MyCircle.js';
import { MyCone } from '../PrimitiveModels/MyCone.js';
import { MyCylinder } from '../PrimitiveModels/MyCylinder.js';
import { MySkids } from './MySkids.js';
import { MyWindow } from './MyWindow.js';

/**
 * MyHeli
 * @extends CGFobject
 * @constructor
 */
export class MyHeli extends CGFobject {
  constructor(scene, position = [0, 0, 0], angleY = 0, angleX = 0, speedfactor = 1.0, velocity = [0, 0, 0], maxvelocity = 10, texture = null, propellersRotation = 1) {
    super(scene);
    this.texture = texture;
    this.position = position;
    this.maxvelocity = maxvelocity;
    this.speedfactor = speedfactor;
    this.angleY = angleY;
    this.angleX = angleX;
    this.velocity = velocity;
    this.hasWater = false;
    this.bucketY = 0;
    this.showBucket = false;
    this.propellersRotation = propellersRotation;

    this.MyInclinedParallelepiped = new MyInclinedParallelepiped(this.scene, 2, 5, 5, 0, -10, true);
    this.MyTruncatedEllipsoid = new MyTruncatedEllipsoid(this.scene, 8, 8, 12);
    this.MyCross = new MyCross(this.scene, 1, 14, 0);
    this.MyCone = new MyCone(this.scene, true, 3, 30, 32);
    this.MySkids = new MySkids(this.scene);
    this.bucketCylinder = new MyCylinder(this.scene, 1, 1, 32, true);
    this.ropeCylinder = new MyCylinder(this.scene, 1, 1, 8, false);

    if (texture[2] != null) this.MyWindow = new MyWindow(this.scene, this.texture[2], 8, 7);

    this.material = new CGFappearance(this.scene);
    this.material.setAmbient(0.5, 0.5, 0.5, 1);
    this.material.setDiffuse(0.7, 0.7, 0.7, 1);
    this.material.setSpecular(0.0, 0.0, 0.0, 1);
    this.material.setShininess(10);
    if (texture[0] != null) this.material.setTexture(this.texture[0]);

    this.glassMaterial = new CGFappearance(this.scene);
    this.glassMaterial.setAmbient(0, 0, 0, 0.3);
    this.glassMaterial.setDiffuse(0.68, 0.85, 0.90, 0.3);
    this.glassMaterial.setSpecular(1.0, 1.0, 1.0, 0.3);
    this.glassMaterial.setShininess(100);

    this.aluminumMaterial = new CGFappearance(this.scene);
    this.aluminumMaterial.setAmbient(0.5, 0.5, 0.5, 0.3);
    this.aluminumMaterial.setDiffuse(0.1, 0.1, 0.1, 0.5);
    this.aluminumMaterial.setSpecular(0.2, 0.2, 0.2, 0);
    this.aluminumMaterial.setShininess(1);
    if (texture[1] != null) this.aluminumMaterial.setTexture(this.texture[1]);

    this.ropeMaterial = new CGFappearance(this.scene);
    this.ropeMaterial.setAmbient(0.4, 0.3, 0.2, 1);
    this.ropeMaterial.setDiffuse(0.5, 0.4, 0.3, 1);
    this.ropeMaterial.setSpecular(0.1, 0.1, 0.1, 1);
    this.ropeMaterial.setShininess(10);

    this.bucketMaterial = new CGFappearance(this.scene);
    this.bucketMaterial.setAmbient(0.2, 0.2, 0.2, 1);
    this.bucketMaterial.setDiffuse(0.5, 0.5, 0.5, 1);
    this.bucketMaterial.setSpecular(0.7, 0.7, 0.7, 1);
    this.bucketMaterial.setShininess(50);

    this.waterMaterial = new CGFappearance(this.scene);
    this.waterMaterial.setAmbient(0.1, 0.3, 0.8, 0.8);
    this.waterMaterial.setDiffuse(0.2, 0.4, 0.9, 0.8);
    this.waterMaterial.setSpecular(0.9, 0.9, 1.0, 0.8);
    this.waterMaterial.setShininess(120);
  }

  display() {
    if (this.texture[2] != null) {
      this.scene.pushMatrix();
      this.scene.translate(6.5, 0, 0);
      this.scene.rotate(Math.PI / 2, 0, 1, 0);
      this.MyWindow.display();
      this.scene.popMatrix();
    }

    this.scene.pushMatrix();
    this.scene.translate(7.5, -8, 5);
    this.scene.rotate(Math.PI / 8, 0, 0, 1);
    this.aluminumMaterial.apply();
    this.MySkids.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(-7.5, -8, 5);
    this.scene.rotate(-Math.PI / 8, 0, 0, 1);
    this.aluminumMaterial.apply();
    this.MySkids.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(0, 8, 0);
    this.scene.scale(1, 0.3, 1);
    this.scene.rotate(this.propellersRotation, 0, 1, 0);
    this.aluminumMaterial.apply();
    this.MyCross.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(1, 4, -32);
    this.scene.rotate(Math.PI / 2, 0, 0, 1); 
    this.scene.scale(0.3, 0.5, 0.3);
    this.scene.rotate(this.propellersRotation, 0, 1, 0);
    this.MyCross.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(0, 0.6, 3);
    this.scene.scale(0.9, 0.8, 0.8);
    this.glassMaterial.apply();
    this.MyTruncatedEllipsoid.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(-1, 0, -28);
    this.scene.scale(1, 1, 1);
    this.material.apply();
    this.MyInclinedParallelepiped.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(0, -1, -9)
    this.scene.rotate(-Math.PI / 2, 1, 0, 0);
    this.MyCone.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(0, 2, 0)
    this.scene.scale(1, 0.2, 1);
    this.MyCone.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(0, 0, 0);
    this.scene.scale(1, 1, 1);
    this.MyTruncatedEllipsoid.display();
    if (this.showBucket) {
      this.displayBucket(true);
    } else {

    }
    this.scene.popMatrix();
  }

  displayBucket(show) {
    if (!show) return;

    this.scene.pushMatrix();
    this.scene.translate(0, -8 - this.bucketY, 0);

    const bucketRadius = 5;
    const bucketHeight = 3.2;
    const wallThickness = 0.3;

    this.bucketMaterial.setAmbient(0.2, 0.2, 0.2, 0.5);
    this.bucketMaterial.setDiffuse(0.5, 0.5, 0.5, 0.5);
    this.bucketMaterial.setSpecular(0.7, 0.7, 0.7, 0.5);
    this.bucketMaterial.apply();

    this.scene.pushMatrix();
    this.scene.scale(bucketRadius, bucketHeight, bucketRadius);
    this.bucketCylinder.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.scale(bucketRadius - wallThickness, bucketHeight * 0.98, bucketRadius - wallThickness);
    this.scene.rotate(Math.PI, 1, 0, 0);
    this.bucketCylinder.display();
    this.scene.popMatrix();

    if (this.hasWater) {
        if (!this.bucketWaterCircle)
            this.bucketWaterCircle = new MyCircle(this.scene, bucketRadius - wallThickness - 0.05, 32);

        if (!this.bucketWaterMaterial) {
            this.bucketWaterMaterial = new CGFappearance(this.scene);
            this.bucketWaterMaterial.setAmbient(0.1, 0.3, 0.8, 0.7);
            this.bucketWaterMaterial.setDiffuse(0.2, 0.4, 0.9, 0.7);
            this.bucketWaterMaterial.setSpecular(0.9, 0.9, 1.0, 0.7);
            this.bucketWaterMaterial.setShininess(120);
        }

        this.scene.pushMatrix();
        this.scene.translate(0, bucketHeight+0.01, 0);
        this.scene.rotate(-Math.PI/2, 0, 1, 0);
        this.bucketWaterMaterial.apply();
        this.bucketWaterCircle.display();
        this.scene.popMatrix();
    }

    const ropeLength = 8;
    const ropeRadius = 0.1;
    const anchorY = bucketHeight;

    const anchors = [
        [ bucketRadius, anchorY, 0],
        [-(bucketRadius - wallThickness) * Math.cos(Math.PI/6), anchorY, (bucketRadius - wallThickness) * Math.sin(Math.PI/6)],
        [-(bucketRadius - wallThickness) * Math.cos(Math.PI/6), anchorY, -(bucketRadius - wallThickness) * Math.sin(Math.PI/6)]
    ];

    const ropeTargets = [
        [ 0, ropeLength, 0],
        [ 0, ropeLength, 0],
        [ 0, ropeLength, 0]
    ];

    this.ropeMaterial.apply();
    for (let i = 0; i < anchors.length; i++) {
        this.scene.pushMatrix();
        this.scene.translate(anchors[i][0], anchors[i][1], anchors[i][2]);
        const dx = ropeTargets[i][0] - anchors[i][0];
        const dy = ropeTargets[i][1] - anchors[i][1];
        const dz = ropeTargets[i][2] - anchors[i][2];
        const length = Math.sqrt(dx*dx + dy*dy + dz*dz);

        const angle = Math.acos(dy / length);
        const axis = [dz, 0, -dx];
        if (length > 0.001) {
            this.scene.rotate(angle, ...axis);
        }
        this.scene.scale(ropeRadius, length, ropeRadius);
        this.ropeCylinder.display();
        this.scene.popMatrix();
    }

    this.scene.popMatrix();
}
}
