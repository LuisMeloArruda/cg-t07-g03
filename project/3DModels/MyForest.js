import { CGFobject } from '../../lib/CGF.js';
import { MyTree } from './MyTree.js';
import { MyFire } from './MyFire.js';

export class MyForest extends CGFobject {
    /**
     * 
     * @param {CGFscene} scene 
     * @param {number} rows - number of rows of trees
     * @param {number} cols - number of columns of trees
     * @param {object} options - randomization options for tree generation
     */
    constructor(scene, textures, rows, cols, options = {}) {
        super(scene);
        this.textures = textures;
        this.rows = rows;
        this.cols = cols;

        this.singleFire = new MyFire(scene, this.textures[3]);
        
        this.trees = [];

        const {
            angleXMin = -5,
            angleXMax = 5,
            angleZMin = -5,
            angleZMax = 5,

            trunkHeightMin = 16,
            trunkHeightMax = 32,
            trunkRadiusMin = 1.5,
            trunkRadiusMax = 2.5,

            redMin = 0.1,
            redMax = 1,
            greenMin = 0.1,
            greenMax = 1,

            numberFoliageMin = 2,
            numberFoliageMax = 6,

            offset = rows * cols,

            hole = 52,
        } = options;

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {

                const angleX = this.randomBetween(angleXMin, angleXMax);
                const angleZ = this.randomBetween(angleZMin, angleZMax);
                const red = this.randomBetween(redMin, redMax);
                const green = this.randomBetween(greenMin, greenMax);
                const trunkHeight = this.randomBetween(trunkHeightMin, trunkHeightMax);
                const trunkRadius = this.randomBetween(trunkRadiusMin, trunkRadiusMax);
                const numberFoliage = Math.floor(this.randomBetween(numberFoliageMin, numberFoliageMax));

                const dx = this.randomBetween(-offset, offset);
                const dz = this.randomBetween(-offset, offset);

                const x = j + dx;
                const z = i + dz;


                if (x * x + z * z < hole * hole) continue;

                let fires = [];
                if (Math.random() < 0.3) {
                    const offsets = [
                        [2, 0], [-2, 0], [0, 2], [0, -2]
                    ];
                
                    for (const [dx, dz] of offsets) {
                        if (Math.random() < 0.5) {
                            fires.push({ dx, dz });
                        }
                    }
                }
                
                const hasFires = fires.length > 0;
                
                const tree = {
                    x,
                    z,
                    object: new MyTree(scene, this.textures, hasFires, angleX, angleZ, trunkRadius, trunkHeight, [red, green, 0.2], numberFoliage),
                    fires
                };

                this.trees.push(tree);
            }
        }
    }

    randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    display() {
        for (let i = 0; i < this.trees.length; i++) {
            const tree = this.trees[i];
            this.scene.pushMatrix();
            this.scene.translate(tree.x, 0, tree.z);
            const pseudoRandomAngle = (Math.sin(i * 1000) * Math.PI * 2);
            this.scene.rotate(pseudoRandomAngle, 0, 1, 0);
            tree.object.display();
            this.scene.popMatrix();
        }

        this.scene.setActiveShader(this.scene.testShaders[1]);
        for (let i = 0; i < this.trees.length; i++) {
            const tree = this.trees[i];
            if (tree.fires.length > 0) {
                for (const fire of tree.fires) {
                    this.scene.pushMatrix();
                    this.scene.translate(tree.x + fire.dx, 0, tree.z + fire.dz);
                    this.singleFire.display();
                    this.scene.popMatrix();
                }
            }
        }
        this.scene.setActiveShader(this.scene.defaultShader);
    }
}
