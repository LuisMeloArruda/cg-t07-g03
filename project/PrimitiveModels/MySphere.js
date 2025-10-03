import {CGFobject} from '../../lib/CGF.js';

/**
 * MySphere
 * @constructor
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {boolean} [invertFaces=false] - Whether to invert the faces (visible from inside)
 * @param {number} radius - Sphere radius
 * @param {number} slices - Number of divisions around the Z axis
 * @param {number} stacks - Number of divisions along the Z axis
 */
export class MySphere extends CGFobject {
    constructor(scene, invertFaces = false, radius = 1, slices = 64, stacks = 32) {
        super(scene);
        this.scene = scene;
        this.radius = radius;
        this.slices = slices;
        this.stacks = stacks;
        this.invertFaces = invertFaces;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
        this.indices = [];

        const deltaTheta = (2 * Math.PI) / this.slices;
        const deltaPhi = Math.PI / this.stacks;

        // Generate vertices, normals, and texture coordinates
        for (let stack = 0; stack <= this.stacks; stack++) {
            const phi = stack * deltaPhi;
            const cosPhi = Math.cos(phi);
            const sinPhi = Math.sin(phi);

            for (let slice = 0; slice <= this.slices; slice++) {
                const theta = slice * deltaTheta;
                const cosTheta = Math.cos(theta);
                const sinTheta = Math.sin(theta);

                // Vertices
                const x = this.radius * sinPhi * cosTheta;
                const y = this.radius * cosPhi;
                const z = this.radius * sinPhi * sinTheta;

                this.vertices.push(x, y, z);

                // Normals
                let nx = x;
                let ny = y;
                let nz = z;
                const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
                if (length > 0) {
                    nx /= length;
                    ny /= length;
                    nz /= length;
                } else {
                     nx = 0;
                     ny = (stack === 0) ? 1 : -1;
                     nz = 0;
                 }

                // Invert normal if needed
                if (this.invertFaces) {
                    this.normals.push(-nx, -ny, -nz);
                } else {
                    this.normals.push(nx, ny, nz);
                }

                // Texture Coordinates
                const s = 1.0 - (slice / this.slices);
                const t = stack / this.stacks;
                this.texCoords.push(s, t);
            }
        }

        // Generate indices
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const first = (stack * (this.slices + 1)) + slice;
                const second = first + this.slices + 1;

                const v1 = first;
                const v2 = first + 1;
                const v3 = second;
                const v4 = second + 1;

                // Add indices based on the invertFaces flag
                if (this.invertFaces) {
  
                    this.indices.push(v1, v3, v2);
                    this.indices.push(v3, v4, v2); 
                } else {
                    this.indices.push(v1, v2, v3);
                    this.indices.push(v3, v2, v4);
                }
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}