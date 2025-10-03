import { CGFobject } from '../../lib/CGF.js';

export class MyCircle extends CGFobject {
    constructor(scene, radius = 15, slices = 40) {
        super(scene);
        this.radius = radius;
        this.slices = slices;

        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        this.initBuffers();
    }

    initBuffers() {
        // Centro do círculo (vértice 0)
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 1, 0); // normal para cima
        this.texCoords.push(0.5, 0.5);

        // Vértices do círculo superior
        for (let i = 0; i <= this.slices; i++) {
            const angle = i * 2 * Math.PI / this.slices;
            const x = this.radius * Math.cos(angle);
            const z = this.radius * Math.sin(angle);
            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0); // normais para cima
            this.texCoords.push(0.5 + 0.5 * Math.cos(angle), 0.5 + 0.5 * Math.sin(angle));
        }

        // Vértices do círculo inferior (mesmas posições, mas com normais invertidas)
        const offset = this.slices + 2; // +1 para o centro, +1 para o vértice extra
        for (let i = 0; i <= this.slices; i++) {
            const angle = i * 2 * Math.PI / this.slices;
            const x = this.radius * Math.cos(angle);
            const z = this.radius * Math.sin(angle);
            this.vertices.push(x, 0, z);
            this.normals.push(0, -1, 0); // normais para baixo
            this.texCoords.push(0.5 + 0.5 * Math.cos(angle), 0.5 + 0.5 * Math.sin(angle));
        }

        // Índices para a face superior
        for (let i = 1; i <= this.slices; i++) {
            this.indices.push(0, i, i + 1);
        }
        this.indices.push(0, this.slices, 1); // fecha o círculo

        // Índices para a face inferior
        const centerBottom = offset - 1;
        for (let i = offset; i < offset + this.slices; i++) {
            this.indices.push(centerBottom, i + 1, i);
        }
        this.indices.push(centerBottom, offset, offset + this.slices); // fecha o círculo

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}