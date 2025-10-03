import { CGFobject, CGFtexture, CGFappearance} from '../../lib/CGF.js';
import { MyUnitCube } from "../PrimitiveModels/MyUnitCube.js";
import { MySphere } from "../PrimitiveModels/MySphere.js";
import { MyWindow } from './MyWindow.js';
import { MyCylinder } from '../PrimitiveModels/MyCylinder.js';
/**
 * MyBuilding
 * @extends CGFobject
 * @constructor
 * @param {CGFtexture} textures - Array of textures for the building.
 * @param {[number, number, number]} buildingColor - RGB color of the building
 * @param {number} floors - The number of floors in the building.
 * @property {number} floorHeight - The height of each individual floor.
 * @property {number} width - The width of the building (dimension along the X-axis).
 * @property {number} depth - The depth of the building (dimension along the Z-axis).
 * @param {number} windows - The number of windows on each of the larger facades (width).
 */
export class MyBuilding extends CGFobject {
  constructor(scene, textures, buildingColor = [51, 153, 51], floors = 4, floorHeight = 6, width = 20, depth = 12, windows = 3) {
    super(scene);
    this.textures = textures;
    this.floors = floors; 
    this.floorHeight = floorHeight;
    this.width = width;
    this.depth = depth;
    this.windows = windows;
    this.buildingColor = buildingColor;

    this.cube = new MyUnitCube(scene, [textures[0]]);

    this.windowWidth = this.width / windows - 1 - (1/windows);
    this.windowHeight = this.floorHeight / 2.5 + 1 + (1/windows);

    this.helipadTextureDefault = this.textures[2];
    this.helipadTextureUp = this.textures[5];
    this.helipadTextureDown = this.textures[6];
    this.manoeuvreState = "idle";

    this.window = new MyWindow(scene, this.textures[1], this.windowWidth, this.windowHeight);
    this.roof = new MyWindow(scene, this.textures[2], this.width, this.depth * 1.5);
    this.door = new MyWindow(scene, this.textures[3], this.width / 3, this.floorHeight);
    this.placard = new MyWindow(scene, this.textures[4], this.width / 3, this.floorHeight / 5);
    this.lightSphere = new MySphere(this.scene, false, 0.5, 10, 10);
    this.lightPost = new MyCylinder(this.scene, 0.1, 1, 10, true);

    this.lightMaterial = new CGFappearance(this.scene);
    this.lightMaterial.setAmbient(0.0, 0.0, 0.0, 1.0);
    this.lightMaterial.setDiffuse(0.0, 0.0, 0.0, 1.0);
    this.lightMaterial.setSpecular(0.0, 0.0, 0.0, 1.0);
    this.lightMaterial.setShininess(10.0);

    this.postMaterial = new CGFappearance(this.scene);
    this.postMaterial.setAmbient(0.2, 0.2, 0.2, 1.0);   
    this.postMaterial.setDiffuse(0.5, 0.5, 0.5, 1.0);   
    this.postMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);  
    this.postMaterial.setShininess(5.0);              

}

  display() {
    // Central Module
    for (let floor = 0; floor < this.floors + 1; floor++) { 
      this.scene.pushMatrix();
      this.scene.translate(0, floor * this.floorHeight, 0); 
      this.scene.scale(this.width, this.floorHeight, this.depth * 1.5); 
      this.cube.display();
      this.scene.popMatrix();

      if (floor !== 0) {
        for (let number_window = 0; number_window < this.windows; number_window++) {
          this.scene.pushMatrix();
          this.scene.translate(-this.width / 2 + this.windowWidth / 2 + (this.windowWidth * number_window) + 1 * number_window + 1, floor * this.floorHeight, this.depth / 2 + this.depth / 4 + 0.1);
          this.window.display();
          this.scene.popMatrix();

          this.scene.pushMatrix();
          this.scene.translate(-this.width / 2 + this.windowWidth / 2 + (this.windowWidth * number_window) + 1 * number_window + 1, floor * this.floorHeight, -(this.depth / 2 + this.depth / 4 + 0.1));
          this.scene.rotate(Math.PI, 0, 1, 0);
          this.window.display();
          this.scene.popMatrix();
        }
      }
      else {
        // 2 door
        this.scene.pushMatrix();
        this.scene.translate(0,0, this.depth / 2 + this.depth / 4 + 0.1);
        this.door.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 0, -(this.depth / 2 + this.depth / 4 + 0.1));
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.door.display();
        this.scene.popMatrix();

        // 2 placard
        this.scene.pushMatrix();
        this.scene.translate(0, this.floorHeight / 2, this.depth / 2 + this.depth / 4 + 0.2);
        this.placard.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, this.floorHeight / 2, -(this.depth / 2 + this.depth / 4 + 0.2));
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.placard.display();
        this.scene.popMatrix();

        // Helipad
        this.scene.setActiveShader(this.scene.testShaders[2]);

        if (this.manoeuvreState === "taking_off")
          this.helipadTextureUp.bind(5);
        else if (this.manoeuvreState === "landing")
          this.helipadTextureDown.bind(5);

        if (this.manoeuvreState === "taking_off" || this.manoeuvreState === "landing") {
          if (this.transitionGoingUp) {
            this.transitionFactor += 0.05;
            if (this.transitionFactor >= 1.0) {
              this.transitionFactor = 1.0;
              this.transitionGoingUp = false;
            }
          } else {
            this.transitionFactor -= 0.05;
            if (this.transitionFactor <= 0.0) {
              this.transitionFactor = 0.0;
              this.transitionGoingUp = true;
            }
          }
        } else {
          this.transitionFactor = 0.0;
          this.transitionGoingUp = true;
        }

        this.scene.testShaders[2].setUniformsValues({ transitionFactor: this.transitionFactor });

        this.scene.pushMatrix();
        this.scene.translate(0, this.floorHeight * (this.floors + 0.5) + 0.2, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.roof.display();
        this.scene.popMatrix();
        
        this.scene.setActiveShader(this.scene.defaultShader);
        
        // Light Spheres
        const pulse = 0.6 + 0.3 * Math.sin(performance.now() / 100);
        const isActive = this.manoeuvreState === "taking_off" || this.manoeuvreState === "landing";
        const emissionColor = isActive ? [pulse, pulse, 0] : [0.0, 0.0, 0.0];

        this.lightMaterial.setEmission(...emissionColor, 1.0);

        const markerY = this.floorHeight * (this.floors + 0.6);
        const offsetX = this.width / 2 - 1;
        const offsetZ = (this.depth * 1.5) / 2 - 1;

        const positions = [
          [ offsetX, markerY,  offsetZ],
          [-offsetX, markerY,  offsetZ],
          [ offsetX, markerY, -offsetZ],
          [-offsetX, markerY, -offsetZ],
        ];

        for (let [x, y, z] of positions) {
          // Estaca (cilindro)
          this.scene.pushMatrix();
          this.scene.translate(x, y - 1, z);
          this.scene.scale(1, 2, 1); // aumenta altura
          this.postMaterial.apply();
          this.lightPost.display();
          this.scene.popMatrix();

          // Esfera
          this.scene.pushMatrix();
          this.scene.translate(x, y + 1, z);
          this.scene.scale(0.5, 0.5, 0.5);
          this.lightMaterial.apply();
          this.lightSphere.display();
          this.scene.popMatrix();
        }

      }
    }

    // Right Module
    for (let floor = 0; floor < this.floors; floor++) { 
    this.scene.pushMatrix();
    this.scene.translate(this.width, floor * this.floorHeight, -this.depth / 4);
    this.scene.scale(this.width, this.floorHeight, this.depth);
    this.cube.display();
    this.scene.popMatrix();

      for (let number_window = 0; number_window < this.windows; number_window++) {
        this.scene.pushMatrix();
        this.scene.translate(this.width + -this.width / 2 + this.windowWidth / 2 + (this.windowWidth * number_window) + 1 * number_window + 1, floor * this.floorHeight, this.depth / 4 + 0.1);
        this.window.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(this.width + -this.width / 2 + this.windowWidth / 2 + (this.windowWidth * number_window) + 1 * number_window + 1, floor * this.floorHeight, -(this.depth / 2 + this.depth / 4 + 0.1));
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.window.display();
        this.scene.popMatrix();
      }
    }

    // Left Module
    for (let floor = 0; floor < this.floors; floor++) { 
    this.scene.pushMatrix();
    this.scene.translate(-this.width, floor * this.floorHeight, -this.depth / 4);
    this.scene.scale(this.width, this.floorHeight, this.depth);
    this.cube.display();
    this.scene.popMatrix();


      for (let number_window = 0; number_window < this.windows; number_window++) {
        this.scene.pushMatrix();
        this.scene.translate(-this.width + -this.width / 2 + this.windowWidth / 2 + (this.windowWidth * number_window) + 1 * number_window + 1, floor * this.floorHeight, this.depth / 4 + 0.1);
        this.window.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-this.width + -this.width / 2 + this.windowWidth / 2 + (this.windowWidth * number_window) + 1 * number_window + 1, floor * this.floorHeight, -(this.depth / 2 + this.depth / 4 + 0.1));
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.window.display();
        this.scene.popMatrix();
      }
    }
  }

  setHelipadTextures(up, down) {
    this.helipadTextureUp = up;
    this.helipadTextureDown = down;
  }

  setManoeuvreState(state) {
    this.manoeuvreState = state;
  }

}
