import {CGFobject} from '../lib/CGF.js';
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
    }

    display() {
        // green diamond
        this.scene.pushMatrix()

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
        this.scene.multMatrix(translate)
        this.scene.multMatrix(rotate)

        this.diamond.display()
        this.scene.popMatrix()

        // orange Big triangle
        this.scene.pushMatrix()
        this.scene.rotate(90 * Math.PI / 180, 0, 0, 1)

        this.triangleBig.display()

        this.scene.popMatrix()

        // blue Big triangle
        this.scene.pushMatrix()
        this.scene.rotate(-90 * Math.PI / 180, 0, 0, 1)

        this.triangleBig.display()

        this.scene.popMatrix()

        // yellow parallelogram
        this.scene.pushMatrix()

        this.scene.translate(2, 0, 0, 0)
        this.scene.scale(-1, 1, 1);
        this.scene.rotate(45 * Math.PI / 180, 0, 0, 1)

        this.parallelogram.display()

        this.scene.popMatrix()

        // pink triangle
        this.scene.pushMatrix()

        this.scene.translate(2, 2.80, 0, 0)
        this.scene.rotate(-45 * Math.PI / 180, 0, 0, 1)

        this.triangle.display()

        this.scene.popMatrix()

        // red small triangle
        this.scene.pushMatrix()

        this.scene.translate(1.3, 3.5, 0, 0)
        this.scene.rotate(45 * Math.PI / 180, 0, 0, 1)

        this.triangleSmall.display()

        this.scene.popMatrix()

        // purple small triangle
        this.scene.pushMatrix()

        this.scene.translate(2.7, 4.9, 0, 0)
        this.scene.rotate(135 * Math.PI / 180, 0, 0, 1)

        this.triangleSmall.display()

        this.scene.popMatrix()
    }
}

