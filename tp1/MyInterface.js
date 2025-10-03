import {CGFinterface, dat} from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);
        
        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

        //Checkbox elements in GUI
        this.gui.add(this.scene, 'displayTriangle').name('See Triangle');
        this.gui.add(this.scene, 'displayDiamond').name('See Diamond');
        this.gui.add(this.scene, 'displayMyTriangleSmall').name('See SmallTriangle');
        this.gui.add(this.scene, 'displayMyTriangleBig').name('See BigTriangle');
        this.gui.add(this.scene, 'displayParallelogram').name('See Parallelogram');

        //Checkbox element (AXIS) in GUI
        this.gui.add(this.scene, 'displayAxis').name('Display Axis');

        //Slider element in GUI
        this.gui.add(this.scene, 'scaleFactor', 0.1, 5).name('Scale Factor');

        return true;
    }
}