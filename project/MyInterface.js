import { CGFinterface, dat } from '../lib/CGF.js';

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

        this.gui.add(this.scene, 'scaleFactor', 0.1, 3).name('Speed Factor').onChange(this.scene.onScaleFactorChanged.bind(this.scene));

        // Building parameters
        const f0 = this.gui.addFolder('Building Parameters');
        f0.addColor(this.scene.buildingParams, 'buildingColor')
            .name('Building Color')
            .onChange(this.scene.updateBuilding.bind(this.scene));
    
        f0.add(this.scene.buildingParams, 'floors', 1, 20, 1)
            .name('Floors')
            .onChange(this.scene.updateBuilding.bind(this.scene));
    
        f0.add(this.scene.buildingParams, 'floorHeight', 1, 10, 0.1)
            .name('Floor Height')
            .onChange(this.scene.updateBuilding.bind(this.scene));
    
        f0.add(this.scene.buildingParams, 'width', 5, 50, 1)
            .name('Width')
            .onChange(this.scene.updateBuilding.bind(this.scene));
    
        f0.add(this.scene.buildingParams, 'depth', 5, 50, 1)
            .name('Depth')
            .onChange(this.scene.updateBuilding.bind(this.scene));
    
        f0.add(this.scene.buildingParams, 'windows', 1, 10, 1)
            .name('Windows')
            .onChange(this.scene.updateBuilding.bind(this.scene));
        this.initKeys();

        return true;
    }

    initKeys() {
        // create reference from the scene to the GUI
        this.scene.gui = this;

        // disable the processKeyboard function
        this.processKeyboard = function () { };

        // create a named array to store which keys are being pressed
        this.activeKeys = {};
    }
    processKeyDown(event) {
        // called when a key is pressed down
        // mark it as active in the array
        this.activeKeys[event.code] = true;
    };

    processKeyUp(event) {
        // called when a key is released, mark it as inactive in the array
        this.activeKeys[event.code] = false;
    };

    isKeyPressed(keyCode) {
        // returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }

}