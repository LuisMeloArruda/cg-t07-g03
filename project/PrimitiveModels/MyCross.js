import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCross
 * @constructor
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} [armWidth] - The width/thickness of the cross arms (in X, Y, Z directions at the intersection).
 * @param {number} [armLength] - The length of the horizontal arms (X and Z) extending FROM the central intersection area.
 * @param {number} [height] - The total height of the vertical arm (Y axis). Must be >= armWidth.
 */
export class MyCross extends CGFobject {
    constructor(scene, armWidth = 1, armLength = 1, height = 0) {
        super(scene);
        this.armWidth = Math.max(0, armWidth);
        this.armLength = Math.max(0, armLength);

        this.height = Math.max(this.armWidth, height);

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const hw = this.armWidth / 2;
        const hl = this.armLength;
        const yArmHeight = (this.height - this.armWidth) / 2;

        let currentVertexCount = 0;

        currentVertexCount = this.addCuboidFaces(0, 0, 0, this.armWidth, this.armWidth, this.armWidth, currentVertexCount);

        // --- Arms ---
        if (hl > 0) {
            currentVertexCount = this.addCuboidFaces(hw + hl / 2, 0, 0, hl, this.armWidth, this.armWidth, currentVertexCount);
            currentVertexCount = this.addCuboidFaces(-hw - hl / 2, 0, 0, hl, this.armWidth, this.armWidth, currentVertexCount);
            currentVertexCount = this.addCuboidFaces(0, 0, hw + hl / 2, this.armWidth, this.armWidth, hl, currentVertexCount);
            currentVertexCount = this.addCuboidFaces(0, 0, -hw - hl / 2, this.armWidth, this.armWidth, hl, currentVertexCount);
        }
        if (yArmHeight > 0) {
            currentVertexCount = this.addCuboidFaces(0, hw + yArmHeight / 2, 0, this.armWidth, yArmHeight, this.armWidth, currentVertexCount);
            currentVertexCount = this.addCuboidFaces(0, -hw - yArmHeight / 2, 0, this.armWidth, yArmHeight, this.armWidth, currentVertexCount);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * @param {number} x - Center X coordinate of the cuboid
     * @param {number} y - Center Y coordinate of the cuboid
     * @param {number} z - Center Z coordinate of the cuboid
     * @param {number} width - Width (X dimension)
     * @param {number} height - Height (Y dimension)
     * @param {number} depth - Depth (Z dimension)
     * @param {number} initialVertexCount - The number of vertices before adding this cuboid.
     * @returns {number} The updated vertex count after adding this cuboid.
     */
    addCuboidFaces(x, y, z, width, height, depth, initialVertexCount) {
        const hw = width / 2;
        const hh = height / 2;
        const hd = depth / 2;

        const v = [
            [x - hw, y - hh, z + hd],
            [x + hw, y - hh, z + hd],
            [x + hw, y - hh, z - hd],
            [x - hw, y - hh, z - hd],
            [x - hw, y + hh, z + hd],
            [x + hw, y + hh, z + hd],
            [x + hw, y + hh, z - hd],
            [x - hw, y + hh, z - hd]
        ];

        const n = [
            [0, 0, 1],
            [0, 0, -1],
            [0, 1, 0],
            [0, -1, 0],
            [1, 0, 0],
            [-1, 0, 0]
        ];

        const tc = [
            [0, 0], [1, 0], [1, 1], [0, 1]
        ];

        const faces = [
            { v: [v[0], v[1], v[5], v[4]], n: 0, tc: [tc[0], tc[1], tc[2], tc[3]] },
            { v: [v[2], v[3], v[7], v[6]], n: 1, tc: [tc[0], tc[1], tc[2], tc[3]] },
            { v: [v[4], v[5], v[6], v[7]], n: 2, tc: [tc[0], tc[1], tc[2], tc[3]] },
            { v: [v[3], v[2], v[1], v[0]], n: 3, tc: [tc[0], tc[1], tc[2], tc[3]] },
            { v: [v[1], v[2], v[6], v[5]], n: 4, tc: [tc[0], tc[1], tc[2], tc[3]] },
            { v: [v[3], v[0], v[4], v[7]], n: 5, tc: [tc[0], tc[1], tc[2], tc[3]] }
        ];

        let currentVertexCount = initialVertexCount;

        for (const face of faces) {
            const normal = n[face.n];
            this.vertices.push(...face.v[0], ...face.v[1], ...face.v[2], ...face.v[3]);
            this.normals.push(...normal, ...normal, ...normal, ...normal);
            this.texCoords.push(...face.tc[0], ...face.tc[1], ...face.tc[2], ...face.tc[3]);

            const i = currentVertexCount;
            this.indices.push(i, i + 1, i + 2);
            this.indices.push(i, i + 2, i + 3);
            currentVertexCount += 4;
        }

        return currentVertexCount;
    }
}