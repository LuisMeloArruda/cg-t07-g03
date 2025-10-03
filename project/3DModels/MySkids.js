import { MyCylinder } from '../PrimitiveModels/MyCylinder.js';
import { CGFobject} from '../../lib/CGF.js';

/**
 * MyHeli
 * @extends CGFobject
 * @constructor
 */
export class MySkids extends CGFobject {
    constructor(scene) {
        super(scene);
    
        this.MyCylinder = new MyCylinder(this.scene, 0.5, 5, 32, true);
    }
    
    display() {
        this.scene.pushMatrix();

        this.MyCylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 0, -10);
        this.MyCylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 0, -13.75);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.scale(1, 3.5, 1);
        this.MyCylinder.display();
        this.scene.popMatrix();
    

        
    }
}