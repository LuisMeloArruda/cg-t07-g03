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
        this.gui.add(this.scene, 'displayTangram').name('See Tangram');

        this.gui.add(this.scene, 'displayCube').name('See Cube');

        this.gui.add(this.scene, 'displayCubeQuad').name('See CubeQuad');

        //Checkbox element (AXIS) in GUI
        this.gui.add(this.scene, 'displayAxis').name('Display Axis');


        //Slider element in GUI
        this.gui.add(this.scene, 'scaleFactor', 0.1, 5).name('Scale Factor');

        return true;
    }
}