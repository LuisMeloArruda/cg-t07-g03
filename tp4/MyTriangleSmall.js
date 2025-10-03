import {CGFobject} from '../lib/CGF.js';
/**
 * MyTriangleSmall
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangleSmall extends CGFobject {
    constructor(scene, texCoords) {
        super(scene);
        this.texCoords = texCoords;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            // Face frente
            -1, 0, 0,	//0
            0, 1, 0,	//1
            1, 0, 0, 	//2

            // Face atrás
            -1, 0, 0,	//3
            0, 1, 0,	//4
            1, 0, 0 	//5
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            0, 2, 1,
            4, 5, 3,
        ];

        this.normals = [
            // Face frente
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,

            // Face atrás
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
        ];

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
}

