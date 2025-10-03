import {CGFobject} from '../lib/CGF.js';
import index from '../lib/dat.gui.module.min.js';

/**
 * MyDiamond
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks)
    {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
    
        let increment = (2 * Math.PI) / this.slices;
        let incrementZ = 1 / this.stacks;
    
        let index = 0;
        for (let i = 0; i <= this.slices; i++) {
            let x = Math.cos(i * increment);
            let y = Math.sin(i * increment);
    
            for (let j = 0; j <= this.stacks; j++) {
                let z1 = incrementZ * j;

                // Vértices
                this.vertices.push(
                    x, y, z1,
                );

                // Normais
                this.normals.push(
                    x, y, 0,
                );

                if (j === this.stacks) continue;
                if (i === this.slices) continue;

                let next = index + this.stacks + 1
                // Índices
                this.indices.push(
                    index, next, index + 1,
                    index + 1, next, next + 1
                );  
                index += 1;
            
            }
            index += 1;
        }

        console.log("Vértices:", this.vertices);
        console.log("Índices:", this.indices);
        console.log("Normais:", this.normals);
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}

