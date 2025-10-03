import { CGFobject } from '../../lib/CGF.js';


/**
 * MyInclinedParallelepiped
 * @param {number} [width] - Width along the base X axis
 * @param {number} [height] - Height along the Y axis
 * @param {number} [depth] - Depth along the base Z axis
 * @param {number} [inclination] - Offset along X for the top face relative to the base
 * @param {boolean} [invertFaces] - Whether to invert the faces (visible from inside) */
export class MyInclinedParallelepiped extends CGFobject {
    constructor(scene, width = 1, height = 1, depth = 1, inclinationX = 0.4, inclinationZ = 0, invertFaces = true) { 
        super(scene);
        this.width = width;
        this.height = height;
        this.depth = depth;
        this.offsetX = inclinationX;
        this.offsetZ = inclinationZ;
        this.invertFaces = invertFaces;

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const offX = this.offsetX;
        const offZ = this.offsetZ;

        const p0 = [0,    0, 0];    const p1 = [this.width,    0, 0];
        const p2 = [this.width,    0, this.depth];    const p3 = [0,    0, this.depth];
        const p4 = [offX, this.height, offZ]; const p5 = [this.width+offX, this.height, offZ];
        const p6 = [this.width+offX, this.height, this.depth+offZ]; const p7 = [offX, this.height, this.depth+offZ];

        let nBase = [0, -1, 0];
        let nTop = [0, 1, 0];
        let nBack = this.calculateCrossProduct([p5[0]-p1[0], p5[1]-p1[1], p5[2]-p1[2]], [p0[0]-p1[0], p0[1]-p1[1], p0[2]-p1[2]]);
        this.normalizeVector(nBack);
        let nFront = this.calculateCrossProduct([p7[0]-p3[0], p7[1]-p3[1], p7[2]-p3[2]], [p2[0]-p3[0], p2[1]-p3[1], p2[2]-p3[2]]);
        this.normalizeVector(nFront);
        let nLeft = this.calculateCrossProduct([p4[0]-p0[0], p4[1]-p0[1], p4[2]-p0[2]], [p3[0]-p0[0], p3[1]-p0[1], p3[2]-p0[2]]);
        this.normalizeVector(nLeft);
        let nRight = this.calculateCrossProduct([p6[0]-p2[0], p6[1]-p2[1], p6[2]-p2[2]], [p1[0]-p2[0], p1[1]-p2[1], p1[2]-p2[2]]);
        this.normalizeVector(nRight);

        let vertexCount = 0;

        const addFace = (v1, v2, v3, v4, normal) => {
            const finalNormal = this.invertFaces ? normal.map(n => -n) : normal;

            this.vertices.push(...v1, ...v2, ...v3, ...v4);
            this.normals.push(...finalNormal, ...finalNormal, ...finalNormal, ...finalNormal);
            this.texCoords.push(0, 0, 1, 0, 1, 1, 0, 1);

            const i = vertexCount;
            if (this.invertFaces) {
                this.indices.push(i, i + 2, i + 1);
                this.indices.push(i, i + 3, i + 2);
            } else {
                this.indices.push(i, i + 1, i + 2);
                this.indices.push(i, i + 2, i + 3);
            }
            vertexCount += 4;
        }

        addFace(p0, p3, p2, p1, nBase);
        addFace(p4, p5, p6, p7, nTop);
        addFace(p1, p5, p4, p0, nBack);
        addFace(p2, p3, p7, p6, nFront);
        addFace(p0, p4, p7, p3, nLeft);
        addFace(p1, p2, p6, p5, nRight);

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }


    /**
     * Calculates the cross product of two 3D vectors.
     * @param {number[]} a - First vector [ax, ay, az]
     * @param {number[]} b - Second vector [bx, by, bz]
     * @returns {number[]} - Cross product [cx, cy, cz]
     */
    calculateCrossProduct(a, b) {
        return [
            a[1] * b[2] - a[2] * b[1],
            a[2] * b[0] - a[0] * b[2],
            a[0] * b[1] - a[1] * b[0]
        ];
    }

    /**
     * Normalizes a 3D vector in place.
     * @param {number[]} vec - Vector [x, y, z] to normalize
     */
    normalizeVector(vec) {
        const len = Math.sqrt(vec[0] * vec[0] + vec[1] * vec[1] + vec[2] * vec[2]);
        if (len > 1e-6) {
            vec[0] /= len;
            vec[1] /= len;
            vec[2] /= len;
        }
    }
}