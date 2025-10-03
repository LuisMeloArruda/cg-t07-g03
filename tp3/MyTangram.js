import {CGFobject, CGFappearance} from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyParallelogram } from "./MyParallelogram.js";

/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.diamond = new MyDiamond(this.scene);
        this.parallelogram = new MyParallelogram(this.scene);
        this.triangle = new MyTriangle(this.scene);
        this.triangleSmall = new MyTriangleSmall(this.scene);
        this.triangleBig = new MyTriangleBig(this.scene);

        this.initMaterials();
    }

    initMaterials() {
        this.orangeMaterial = new CGFappearance(this.scene);
        this.orangeMaterial.setAmbient(0.9, 0.5, 0.0, 1.0);
        this.orangeMaterial.setDiffuse(0.9, 0.5, 0.0, 1.0);
        this.orangeMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.orangeMaterial.setShininess(100);
    
        this.blueMaterial = new CGFappearance(this.scene);
        this.blueMaterial.setAmbient(0.2, 0.7, 1.0, 1.0);  
        this.blueMaterial.setDiffuse(0.2, 0.7, 1.0, 1.0);
        this.blueMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.blueMaterial.setShininess(100);
    
        this.yellowMaterial = new CGFappearance(this.scene);
        this.yellowMaterial.setAmbient(1.0, 1.0, 0.0, 1.0);
        this.yellowMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0);
        this.yellowMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.yellowMaterial.setShininess(100);
    
        this.pinkMaterial = new CGFappearance(this.scene);
        this.pinkMaterial.setAmbient(1.0, 0.6, 0.8, 1.0);
        this.pinkMaterial.setDiffuse(1.0, 0.6, 0.8, 1.0);
        this.pinkMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.pinkMaterial.setShininess(100);
    
        this.redMaterial = new CGFappearance(this.scene);
        this.redMaterial.setAmbient(0.8, 0.0, 0.0, 1.0);
        this.redMaterial.setDiffuse(0.8, 0.0, 0.0, 1.0);
        this.redMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.redMaterial.setShininess(100);
    
        this.purpleMaterial = new CGFappearance(this.scene);
        this.purpleMaterial.setAmbient(0.5, 0.2, 0.8, 1.0);
        this.purpleMaterial.setDiffuse(0.5, 0.2, 0.8, 1.0);
        this.purpleMaterial.setSpecular(1.0, 1.0, 1.0, 1.0);
        this.purpleMaterial.setShininess(100);
        
    }

    enableNormalViz() {
        this.diamond.enableNormalViz();
        this.parallelogram.enableNormalViz();
        this.triangle.enableNormalViz();
        this.triangleSmall.enableNormalViz();
        this.triangleBig.enableNormalViz();
    }
    
    disableNormalViz() {
        this.diamond.disableNormalViz();
        this.parallelogram.disableNormalViz();
        this.triangle.disableNormalViz();
        this.triangleSmall.disableNormalViz();
        this.triangleBig.disableNormalViz();
    }
    

    display() {
        
        let translate = 
        [   1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            1.3, 4.9, 0, 1
        ]

        let rotate = 
        [   Math.cos(45 * Math.PI / 180), Math.sin(45 * Math.PI / 180), 0, 0,
            -Math.sin(45 * Math.PI / 180), Math.cos(45 * Math.PI / 180), 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        ]

        // Green Diamond
        this.scene.pushMatrix()
        this.scene.multMatrix(translate)
        this.scene.multMatrix(rotate)
        this.diamond.display()
        this.scene.popMatrix()

        // Orange Big Triangle
        this.scene.pushMatrix()
        this.orangeMaterial.apply()
        this.scene.rotate(90 * Math.PI / 180, 0, 0, 1)
        this.triangleBig.display()
        this.scene.popMatrix()

        // Blue Big triangle
        this.scene.pushMatrix()
        this.blueMaterial.apply()
        this.scene.rotate(-90 * Math.PI / 180, 0, 0, 1)
        this.triangleBig.display()
        this.scene.popMatrix()

        // Yellow Parallelogram
        this.scene.pushMatrix()
        this.yellowMaterial.apply()
        this.scene.translate(2, 0, 0, 0)
        this.scene.scale(-1, 1, 1);
        this.scene.rotate(45 * Math.PI / 180, 0, 0, 1)
        this.parallelogram.display()
        this.scene.popMatrix()

        // Pink Triangle
        this.scene.pushMatrix()
        this.pinkMaterial.apply()
        this.scene.translate(2, 2.80, 0, 0)
        this.scene.rotate(-45 * Math.PI / 180, 0, 0, 1)
        this.triangle.display()
        this.scene.popMatrix()

        // Red Small Triangle
        this.scene.pushMatrix()
        this.redMaterial.apply();
        this.scene.translate(1.3, 3.5, 0, 0)
        this.scene.rotate(45 * Math.PI / 180, 0, 0, 1)
        this.triangleSmall.display()
        this.scene.popMatrix()

        // Purple Small triangle
        this.scene.pushMatrix()
        this.purpleMaterial.apply();
        this.scene.translate(2.7, 4.9, 0, 0)
        this.scene.rotate(135 * Math.PI / 180, 0, 0, 1)
        this.triangleSmall.display()
        this.scene.popMatrix()

    }
}

