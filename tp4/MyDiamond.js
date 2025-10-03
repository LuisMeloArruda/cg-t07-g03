import {CGFobject} from '../lib/CGF.js';

/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyDiamond extends CGFobject {
	constructor(scene, texCoords) {
		super(scene);
		this.texCoords = texCoords;
		this.initBuffers();
	}
	
	initBuffers() {
		this.vertices = [
			// Face frontal
			-1, 0, 0,	//0
			0, -1, 0,	//1
			0, 1, 0,	//2
			1, 0, 0,	//3

			// Face atrás
			-1, 0, 0,	//4
			0, -1, 0,	//5
			0, 1, 0,	//6
			1, 0, 0	,	//7
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			0, 1, 2,
			1, 3, 2,
			6, 5, 4,
			6, 7, 5
		];

		this.normals = [
			// face frente
			0, 0, 1,
			0, 0, 1,
			0, 0, 1,
			0, 0, 1,

			// face atrás
			0, 0, -1,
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

