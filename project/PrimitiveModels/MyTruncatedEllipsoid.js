import { CGFobject } from '../../lib/CGF.js';

/**
 * MyTruncatedEllipsoid
 * @constructor
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} radiusX - Radius along the X axis of the base ellipsoid
 * @param {number} radiusY - Radius along the Y axis of the base ellipsoid (defines top/bottom truncation plane)
 * @param {number} radiusZ - Radius along the Z axis of the base ellipsoid
 * @param {number} truncationFactorX - Value between 0 and 1. Plane cuts at +/- radiusX * truncationFactorX. (1 = no cut, 0 = full cut)
 * @param {number} truncationFactorY - Value between 0 and 1. Plane cuts at +/- radiusY * truncationFactorY. (1 = no cut, 0 = full cut)
 * @param {number} slices - Number of divisions around the equator (Z axis rotation)
 * @param {number} stacks - Number of divisions from pole to pole (Y axis rotation)
 * @param {boolean} [invertFaces] - Whether to invert the faces (visible from inside)
 */
export class MyTruncatedEllipsoid extends CGFobject {
    constructor(scene, radiusX = 1, radiusY = 1, radiusZ = 1, truncationFactorX = 0.8, truncationFactorY = 0.8, slices = 32, stacks = 16, invertFaces = true) {
        super(scene);
        this.radiusX = radiusX;
        this.radiusY = radiusY;
        this.radiusZ = radiusZ;

        this.truncationLimitX = Math.max(0.01, Math.min(1.0, truncationFactorX)) * this.radiusX;
        this.truncationLimitY = Math.max(0.01, Math.min(1.0, truncationFactorY)) * this.radiusY;
        this.slices = slices;
        this.stacks = stacks;
        this.invertFaces = invertFaces;

        this.epsilon = 1e-5;

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
        this.indices = [];

        const phiInc = Math.PI / this.stacks;
        const thetaInc = (2 * Math.PI) / this.slices;

        for (let i = 0; i <= this.stacks; i++) {
            const phi = -Math.PI / 2 + i * phiInc;
            const cosPhi = Math.cos(phi);
            const sinPhi = Math.sin(phi);

            // Iterate through slices (longitude)
            for (let j = 0; j <= this.slices; j++) {
                const theta = j * thetaInc;
                const cosTheta = Math.cos(theta);
                const sinTheta = Math.sin(theta);

                // Calculate original ellipsoid coordinates
                let x = this.radiusX * cosPhi * cosTheta;
                let y = this.radiusY * sinPhi;
                let z = this.radiusZ * cosPhi * sinTheta;

                // Truncation
                let clampedX = false;
                let clampedY = false;
                let finalX = x;
                let finalY = y;
                let finalZ = z;

                if (Math.abs(x) > this.truncationLimitX - this.epsilon) {
                    finalX = Math.sign(x) * this.truncationLimitX;
                    clampedX = true;
                }
                 if (Math.abs(y) > this.truncationLimitY - this.epsilon) {
                    finalY = Math.sign(y) * this.truncationLimitY;
                    clampedY = true;
                }

                this.vertices.push(finalX, finalY, finalZ);

                // Calculate Normals
                let nx, ny, nz;

                if (clampedY) { 
                    nx = 0;
                    ny = Math.sign(finalY); 
                    nz = 0;
                } else if (clampedX) {
                    nx = Math.sign(finalX); 
                    ny = 0;
                    nz = 0;
                } else { 
                    nx = x / (this.radiusX * this.radiusX);
                    ny = y / (this.radiusY * this.radiusY);
                    nz = z / (this.radiusZ * this.radiusZ);
                    const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
                    if (len > 0) {
                        nx /= len;
                        ny /= len;
                        nz /= len;
                    } else { 
                         nx = 0; ny = 1; nz = 0;
                    }
                }

                // Invert normal if needed
                if (this.invertFaces) {
                    this.normals.push(nx, ny, nz);
                } else {
                    this.normals.push(-nx, -ny, -nz);
                }

                const u = j / this.slices;         
                const v = i / this.stacks;         
                this.texCoords.push(u, v);
            }
        }

        // Indices
        for (let i = 0; i < this.stacks; i++) {
            for (let j = 0; j < this.slices; j++) {
                const idx1 = i * (this.slices + 1) + j;
                const idx2 = idx1 + 1;
                const idx3 = (i + 1) * (this.slices + 1) + j;
                const idx4 = idx3 + 1;

                if (this.invertFaces) {
                    this.indices.push(idx1, idx3, idx4);
                     this.indices.push(idx1, idx4, idx2);
                } else {
                    this.indices.push(idx1, idx4, idx3);
                    this.indices.push(idx1, idx2, idx4);
                }
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}