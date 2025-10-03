import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyCone } from '../PrimitiveModels/MyCone.js';
import { MySphere } from '../PrimitiveModels/MySphere.js';

export class MyWaterShot extends CGFobject {
  constructor(scene, start, end, texture, scale = 2) {
    super(scene);
    this.start = start;
    this.end = end;
    this.startTime = performance.now();
    this.duration = 500;
    this.finished = false;
    this.texture = texture;
    this.scale = scale;

    this.material = new CGFappearance(scene);
    this.material.setTexture(this.texture);
    this.material.setAmbient(0.0, 0.5, 1.0, 1.0);
    this.material.setDiffuse(0.0, 0.5, 1.0, 1.0);
    this.material.setSpecular(0.0, 0.5, 1.0, 1.0);
    this.cone = new MyCone(scene);
    this.sphere = new MySphere(scene);
  }

  update(currentTime) {
    const elapsed = currentTime - this.startTime;
    this.progress = Math.min(elapsed / this.duration, 1);
    if (this.progress >= 1) this.finished = true;
  }

  display() {
    const x = this.start[0] + (this.end[0] - this.start[0]) * this.progress;
    const y = this.start[1] + (this.end[1] - this.start[1]) * this.progress;
    const z = this.start[2] + (this.end[2] - this.start[2]) * this.progress;

    this.scene.pushMatrix();
    this.scene.translate(x, y, z);
    this.scene.scale(this.scale, this.scale, this.scale);
    this.material.apply();
    this.cone.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();
    this.scene.translate(x, y, z);
    this.scene.scale(this.scale, this.scale, this.scale);
    this.material.apply();
    this.sphere.display();
    this.scene.popMatrix();
  }
}
