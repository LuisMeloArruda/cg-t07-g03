import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCone
 * @constructor
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {boolean} [invertFaces=false] - Whether to show the outside (true = outside)
 * @param {number} radius - Radius of the base of the cone
 * @param {number} height - Height of the cone
 * @param {number} slices - Number of divisions around the base
 */
export class MyCone extends CGFobject {
    constructor(scene, invertFaces = false, radius = 1, height = 2, slices = 32) {
        super(scene);
        this.scene = scene;
        this.radius = radius;
        this.height = height;
        this.slices = slices;
        this.invertFaces = invertFaces;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
        this.indices = [];

        const angleIncrement = (2 * Math.PI) / this.slices;

        this.vertices.push(0, this.height, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0);
        const apexIndex = 0;

        const baseCenterIndex = 1;
        this.vertices.push(0, 0, 0);
        this.normals.push(0, -1, 0);
        this.texCoords.push(0.5, 0.5);

        const lateralStartIndex = 2;
        const baseStartIndex = lateralStartIndex + this.slices;

        for (let i = 0; i < this.slices; i++) {
            const angle = i * angleIncrement;
            const x = this.radius * Math.cos(angle);
            const z = this.radius * Math.sin(angle);

            this.vertices.push(x, 0, z);

            const normalY = this.radius / this.height;
            const len = Math.sqrt(x * x + normalY * normalY + z * z);
            const factor = this.invertFaces ? 1 : -1;

            this.normals.push(factor * x / len, factor * normalY / len, factor * z / len);
            this.texCoords.push(i / this.slices, 1);
        }

        for (let i = 0; i < this.slices; i++) {
            const angle = i * angleIncrement;
            const x = this.radius * Math.cos(angle);
            const z = this.radius * Math.sin(angle);

            this.vertices.push(x, 0, z);
            this.normals.push(0, this.invertFaces ? 1 : -1, 0);
            this.texCoords.push(
                0.5 + 0.5 * Math.cos(angle),
                0.5 + 0.5 * Math.sin(angle)
            );
        }

        for (let i = 0; i < this.slices; i++) {
            const curr = lateralStartIndex + i;
            const next = lateralStartIndex + (i + 1) % this.slices;

            if (this.invertFaces) {
                this.indices.push(apexIndex, next, curr);
            } else {
                this.indices.push(apexIndex, curr, next);
            }
        }

        for (let i = 0; i < this.slices; i++) {
            const curr = baseStartIndex + i;
            const next = baseStartIndex + (i + 1) % this.slices;

            if (this.invertFaces) {
                this.indices.push(baseCenterIndex, curr, next);
            } else {
                this.indices.push(baseCenterIndex, next, curr);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
