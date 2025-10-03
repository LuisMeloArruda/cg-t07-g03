import {CGFobject} from '../lib/CGF.js';
/**
 * MyTriangle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangle extends CGFobject {
    constructor(scene, texCoords) {
        super(scene);
        this.texCoords = texCoords;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            // Face frente
            -1, -1, 0,	//0
            1, -1, 0,	//1
            -1, 1, 0,   //2

            // Face trás
            -1, -1, 0,	//3
            1, -1, 0,	//4
            -1, 1, 0,   //5
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            0, 1, 2,
            5, 4, 3,
        ];

        this.normals = [
            // Face frente
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,

            // face atrás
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

