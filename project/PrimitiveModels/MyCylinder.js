import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCylinder
 * @constructor
 * @param scene - Reference to MyScene object
 * @param radius - Cylinder radius
 * @param height - Cylinder height
 * @param slices - Number of slices (segments) around the cylinder
 * @param closed - Boolean indicating if the cylinder is closed (has top and bottom)
 */
export class MyCylinder extends CGFobject {
    constructor(scene, radius = 1, height = 1, slices = 32, closed = true) {
        super(scene);
        this.radius = radius;
        this.height = height;
        this.slices = slices;
        this.closed = closed;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.normals = [];
        this.indices = [];
        this.texCoords = [];

        const angleStep = (2 * Math.PI) / this.slices;

        for (let i = 0; i <= this.slices; i++) {
            const angle = i * angleStep;
            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);

            const x = cosA * this.radius;
            const z = sinA * this.radius;

            this.vertices.push(x, 0, z);
            this.vertices.push(x, this.height, z);

            this.normals.push(-cosA, 0, -sinA);
            this.normals.push(-cosA, 0, -sinA);
            
            const s = i / this.slices;
            this.texCoords.push(s, 1);
            this.texCoords.push(s, 0);
        }

        for (let i = 0; i < this.slices; i++) {
            const p1 = i * 2;
            const p2 = p1 + 1;
            const p3 = p1 + 2;
            const p4 = p1 + 3;

            this.indices.push(p1, p2, p3);
            this.indices.push(p3, p2, p4);
        }

        if (this.closed) {
            const centerBotIndex = this.vertices.length / 3;
            this.vertices.push(0, 0, 0);
            this.normals.push(0, -1, 0);
            this.texCoords.push(0.5, 0.5);

            for (let i = 0; i < this.slices; i++) {
                const p1 = i * 2;
                const p2 = (i === this.slices - 1) ? 0 : (p1 + 2);
                this.indices.push(centerBotIndex, p1, p2);
            }
        }

        if (this.closed) {
            const centerTopIndex = this.vertices.length / 3;
            this.vertices.push(0, this.height, 0);
            this.normals.push(0, 1, 0);
            this.texCoords.push(0.5, 0.5);

            for (let i = 0; i < this.slices; i++) {
                const p1 = i * 2 + 1;
                const p2 = (i === this.slices - 1) ? 1 : (p1 + 2);
                this.indices.push(centerTopIndex, p2, p1);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
