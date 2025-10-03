import { CGFscene, CGFtexture, CGFcamera, CGFaxis, CGFshader } from "../lib/CGF.js";
import { MyPlane } from "./PrimitiveModels/MyPlane.js";
import { MySphere } from './PrimitiveModels/MySphere.js';
import { MyPanorama } from "./3DModels/MyPanorama.js";
import { MyBuilding } from "./3DModels/MyBuilding.js";
import { MyWindow } from "./3DModels/MyWindow.js";
import { MyForest } from "./3DModels/MyForest.js";
import { MyLake } from "./3DModels/MyLake.js";
import { MyTruncatedEllipsoid } from "./PrimitiveModels/MyTruncatedEllipsoid.js";
import { MyInclinedParallelepiped } from "./PrimitiveModels/MyInclinedParallelepiped.js";
import { MyQuad } from "./PrimitiveModels/MyQuad.js";
import { MyCross } from "./PrimitiveModels/MyCross.js";
import { MyCone } from "./PrimitiveModels/MyCone.js";
import { MyHeli } from "./3DModels/MyHeli.js";
import { MyWaterShot } from "./3DModels/MyWaterShot.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }
  init(application) {
    super.init(application);

    this.initLights();
    this.initCameras();

    //Background color
    this.gl.clearColor(0, 0, 0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    this.setUpdatePeriod(50);

    // shaders initialization
    this.testShaders = [
      new CGFshader(this.gl, "shaders/water.vert", "shaders/water.frag"),
      new CGFshader(this.gl, "shaders/fire.vert", "shaders/fire.frag"),
      new CGFshader(this.gl, "shaders/helipad.vert", "shaders/helipad.frag"),
    ];

    this.testShaders[0].setUniformsValues({ waterTex: 1, waterMap: 2});
    this.testShaders[1].setUniformsValues({ fireTex: 3});
    this.testShaders[2].setUniformsValues({ texture1: 4, texture2: 5, transitionFactor: 0.0 });


    // Create textures
    this.panoramaTexture = new CGFtexture(this, "textures/panorama.jpg");
    this.buildingTexture = new CGFtexture(this, "textures/wall_building.webp");
    this.buildingDoorTexture = new CGFtexture(this, "textures/door_building.png");
    this.buildingWindowTexture = new CGFtexture(this, "textures/window_building.avif");
    this.helipad = new CGFtexture(this, "textures/helipad.jpeg");
    this.buildingPlacard = new CGFtexture(this, "textures/placard_building.jpg");
    this.treeTruckTexture = new CGFtexture(this, "textures/wood.webp");
    this.treeFoliageTexture = new CGFtexture(this, "textures/foliage.jpeg");
    this.grassTexture = new CGFtexture(this, "textures/grass.jpg");
    this.heliTexture = new CGFtexture(this, "textures/helicopter_red.jpg");
    this.aluminum = new CGFtexture(this, "textures/aluminum.webp");
    this.heliDoor = new CGFtexture(this, "textures/helicopter_door.jpeg");
    this.shadowTexture = new CGFtexture(this, "textures/shadow.png")
    this.waterTex = new CGFtexture(this, "textures/waterTex.jpg");
		this.waterMap = new CGFtexture(this, "textures/waterMap.jpg");
    this.fireTex = new CGFtexture(this, "textures/fireTex.jpg");
    this.helipadTextureUp = new CGFtexture(this, "textures/heliup.png");
    this.helipadTextureDown = new CGFtexture(this, "textures/helidown.png");

    // Global Variables //

    // Building
    this.scaleBuilding = 1.2;
    this.buildingParams = {
      buildingColor: [115, 0, 0],
      floors: 4,
      floorHeight: 6,
      width: 20,
      depth: 12,
      windows: 3
    };

    // Forest
    this.forestXposition = 0;
    this.forextZposition = 20;

    // Lake
    this.lakeRadius = 48;
    this.lakePosition = [this.forestXposition, -2.85, this.forextZposition];

    // Helicopter
    this.heliStartPosition = [0, ((this.buildingParams.floors+0.5) * this.buildingParams.floorHeight) * this.scaleBuilding + 4, -120];
    this.cruzeiro = this.heliStartPosition[1] + 10;
    this.isFlyingHigh = false;
    this.animationCooldown = false;
    this.isCollectingWater = false;
    this.waterShots = [];

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 1, 0, 4, 0, 4, this.grassTexture);
    this.sphere = new MySphere(this, false, 5);
    this.panorama =  new MyPanorama(this, this.panoramaTexture, 600);
    this.building = new MyBuilding(this, [this.buildingTexture, this.buildingWindowTexture, this.helipad, this.buildingDoorTexture, this.buildingPlacard, this.helipadTextureUp, this.helipadTextureDown], [115, 0, 0]);
    this.window = new MyWindow(this, this.buildingWindowTexture);
    this.forest = new MyForest(this, [this.treeTruckTexture, this.treeFoliageTexture, this.shadowTexture, this.fireTex], 6, 20);
    this.lake = new MyLake(this, this.waterTex,this.lakeRadius, 30);
    this.truncatedEllipsoid = new MyTruncatedEllipsoid(this, 5, 5, 8);
    this.inclinedParallelepiped = new MyInclinedParallelepiped(this, 5, 10, 5, 3, 0, true);
    this.quad = new MyQuad(this);
    this.cross = new MyCross(this, 1, 2, 0);
    this.cone = new MyCone(this, true, 5, 10, 16);
    this.helicopter = new MyHeli(this, [this.heliStartPosition[0], this.heliStartPosition[1], this.heliStartPosition[2]], 0, 0, 1, [0, 0, 0], 5, [this.heliTexture, this.aluminum, this.heliDoor]);

    // Interface
    this.displayNormals = true;
    this.scaleFactor = this.helicopter.speedfactor;
    }

  initLights() {
    this.setGlobalAmbientLight(0.1, 0.1, 0.1, 1.0);

    const brightness = 0.8;
    const height = 50;
  
    const positions = [
      [-150, height, -150, 1.0],
      [150, height, -150, 1.0],
      [-150, height, 150, 1.0],
      [150, height, 150, 1.0]
    ];
  
    for (let i = 0; i < 4; i++) {
      const light = this.lights[i];
      light.setPosition(...positions[i]);
      light.setAmbient(0.2, 0.2, 0.2, 1.0);
      light.setDiffuse(brightness, brightness, brightness, 1.0);
      light.setSpecular(brightness, brightness, brightness, 1.0);
      light.enable();
      light.update();
    }
  }

  initCameras() {
    this.camera = new CGFcamera(
      0.4,
      0.1,
      10000,
      vec3.fromValues(100, 100, 100),
      vec3.fromValues(0, 38, -50)
    );
  }

  updateCamera() {
    if (!this.isFlyingHigh) return;

    let heliX = this.helicopter.position[0];
    let heliY = this.helicopter.position[1];
    let heliZ = this.helicopter.position[2];
    this.camera.setTarget(vec3.fromValues(heliX, heliY, heliZ));
  }

  checkKeys() {
    // Check for key codes e.g. in https://keycode.info/
    if (this.gui.isKeyPressed("KeyW")) {
      this.turnHeliX(0.05);
      this.accelerateHeli();
    } else {
      if (this.helicopter.angleX > 0) this.turnHeliX(-0.02, false);
    }

    if (this.gui.isKeyPressed("KeyS")) {
      this.turnHeliX(-0.05);
      this.decelerateHeli();
    } else {
      if (this.helicopter.angleX < 0) this.turnHeliX(0.02, false);
    }

    if (this.gui.isKeyPressed("KeyA")) {
      this.turnHeliY(this.helicopter.speedfactor * 0.05);
    }

    if (this.gui.isKeyPressed("KeyD")) {
      this.turnHeliY(this.helicopter.speedfactor * -0.05);
    }

    if (this.gui.isKeyPressed("KeyR")) {
      this.reset();
    }

    if (this.gui.isKeyPressed("KeyP")) {
      if (this.isOverLake()) {
        this.startLakeAscent();
      } else {
        this.Panimation();
      }
    }

    if (this.gui.isKeyPressed("KeyL")) {
      if (!this.animationCooldown && this.isOverLake()) {
        this.startLakeDescent();
      } else {
        this.Lanimation();
      }
    }

    if (this.gui.isKeyPressed("KeyO")) {
      this.Oanimation();
    }
    
  }

  turnHeliY(angle, isUserControl = true) {
    if (!this.isFlyingHigh && isUserControl) return;
    if (this.animationCooldown && isUserControl) return;
    this.helicopter.angleY += angle;
  }

  turnHeliX(angle, isUserControl = true) {
    if (!this.isFlyingHigh && isUserControl) return;
    if (this.animationCooldown && isUserControl) return;
    const newAngle = this.helicopter.angleX + angle;
    if (newAngle >= -0.3 && newAngle <= 0.3) {
      this.helicopter.angleX = newAngle;
    }
  }
  
  reset() {
    this.helicopter.position[0] = this.heliStartPosition[0];
    this.helicopter.position[1] = this.heliStartPosition[1];
    this.helicopter.position[2] = this.heliStartPosition[2];
    this.helicopter.angleY = 0;
    this.helicopter.angleX = 0;
    this.helicopter.velocity = [0, 0, 0];
    this.helicopter.speedfactor = this.helicopter.speedfactor;
    this.helicopter.maxvelocity = this.helicopter.maxvelocity;
    this.helicopter.hasWater = false;
    this.helicopter.bucketY = 0;
    this.helicopter.showBucket = false;
    this.isFlyingHigh = false;
    this.animationCooldown = false;
  }

  updateHeliPosition() {
    this.helicopter.position[0] += this.helicopter.velocity[0];
    this.helicopter.position[1] += this.helicopter.velocity[1];
    this.helicopter.position[2] += this.helicopter.velocity[2];
  
    const friction = 0.85;
    this.helicopter.velocity[0] *= friction;
    this.helicopter.velocity[1] *= friction;
    this.helicopter.velocity[2] *= friction;
  
    if (Math.abs(this.helicopter.velocity[0]) < 0.001) this.helicopter.velocity[0] = 0;
    if (Math.abs(this.helicopter.velocity[1]) < 0.001) this.helicopter.velocity[1] = 0;
    if (Math.abs(this.helicopter.velocity[2]) < 0.001) this.helicopter.velocity[2] = 0;
  }

  isOverLake() {
    const heliPos = this.helicopter.position;
    const lakePos = this.lakePosition;
    const dx = heliPos[0] - lakePos[0];
    const dz = heliPos[2] - lakePos[2];
    const distance = Math.hypot(dx, dz);
    return distance <= this.lakeRadius;
  }

  isOverFire() {
    const heliX = this.helicopter.position[0] - this.forestXposition;
    const heliZ = this.helicopter.position[2] - this.forextZposition;
    const tolerance = 10;
  
    for (let k = 0; k < this.forest.trees.length; k++) {
      const tree = this.forest.trees[k];
      for (let i = 0; i < tree.fires.length; i++) {
        const fire = tree.fires[i];
        const fireX = tree.x + fire.dx;
        const fireZ = tree.z + fire.dz;
  
        if (Math.abs(heliX - fireX) < tolerance && Math.abs(heliZ - fireZ) < tolerance) {
          return { tree, fire };
        }
      }
    }

    return null;
  }

  removeAllFiresFromTree(tree) {
    if (tree.fires && tree.fires.length > 0) {
      tree.fires = [];
      tree.object.hasfire = false;
    }
  }

  // Animation for the helicopter to extinguish
  Oanimation() {
    if (this.animationCooldown) return;

    const result = this.isOverFire();
    if (result !== null && this.helicopter.hasWater) {
      this.animationCooldown = true;
      const { tree, fire } = result;
      this.removeAllFiresFromTree(tree);2

      const start = [this.helicopter.position[0], this.helicopter.position[1], this.helicopter.position[2]];
      const end = [this.helicopter.position[0], 0, this.helicopter.position[2]];
      this.waterShots.push(new MyWaterShot(this, start, end, this.waterTex, 3));

      this.helicopter.hasWater = false;
    }

    setTimeout(() => {
      this.animationCooldown = false;
    }, 500);
  }
  
  // Animation for the helicopter to take off
  Panimation() {
    if (this.isFlyingHigh) return;
    if (this.animationCooldown) return;
    this.animationCooldown = true;

    this.helicopter.showBucket = true;

    this.isFlyingHigh = true;
    this.building.setManoeuvreState("taking_off");

    if (this.isFlyingHigh) {

      let heliInterval = setInterval(() => {
        this.helicopter.position[1] += 0.8;
    
        if (this.helicopter.position[1] >= this.cruzeiro) {
          this.helicopter.position[1] = this.cruzeiro;
          clearInterval(heliInterval);
        }
      }, 50);
    
      let bucketLimit = 6;
      let bucketInterval = setInterval(() => {
        if (this.helicopter.bucketY < bucketLimit) {
          this.helicopter.bucketY += 0.4;
        } else {
          this.helicopter.bucketY = bucketLimit;
          clearInterval(bucketInterval);
        }
      }, 50);
    }

    setTimeout(() => {
      this.animationCooldown = false;
      this.building.setManoeuvreState("idle");
    }, 1000);
  }

  // Animation for the helicopter to land
  Lanimation() {
    if (this.animationCooldown || !this.isFlyingHigh) return;

    this.animationCooldown = true;

    const target = this.heliStartPosition;
    const heli = this.helicopter;
  
    if (this.isFlyingHigh) { 
      heli.velocity[0] = 0;
      heli.velocity[2] = 0;

      const dx = target[0] - heli.position[0];
      const dz = target[2] - heli.position[2];
      const angleToTarget = Math.atan2(dx, dz);
      
      const smoothRotateInterval = setInterval(() => {
        let angleDiff = angleToTarget - heli.angleY;
      
        if (Math.abs(angleDiff) < 0.1) {
          heli.angleY = angleToTarget;
          clearInterval(smoothRotateInterval);
      
          this.building.setManoeuvreState("landing");
          const travelInterval = setInterval(() => {
            const dx = target[0] - heli.position[0];
            const dz = target[2] - heli.position[2];
            const distance = Math.hypot(dx, dz);
        
            if (distance < 1) {
              heli.velocity[0] = 0;
              heli.velocity[2] = 0;
              clearInterval(travelInterval);
        
              const rotateInterval = setInterval(() => {
                if (Math.abs(heli.angleY) < 0.1) {
                  heli.angleY = 0;
                  clearInterval(rotateInterval);
        
                  const descentInterval = setInterval(() => {
                    heli.position[1] -= 0.8;
                    if (heli.position[1] <= this.heliStartPosition[1]) {
                      heli.position[1] = this.heliStartPosition[1];
                      clearInterval(descentInterval);
                      this.building.setManoeuvreState("idle");
                    }
                  }, 50);
        
                } else {
                  heli.angleY += 0.1 * -Math.sign(heli.angleY);
                }
              }, 50);
        
            } else if (distance < 50) {
              let speed = heli.maxvelocity * (distance / 50);
              const moveX = Math.sin(heli.angleY) * speed;
              const moveZ = Math.cos(heli.angleY) * speed;
              heli.position[0] += moveX;
              heli.position[2] += moveZ;
            }
        
            if (distance >= 50) {
              this.accelerateHeli(false);
            }
        
          }, 50);
        } else {
          heli.angleY += 0.1 * Math.sign(angleDiff);
        }
      }, 50);
      
      let bucketMinY = -5;
      let bucketDescentInterval = setInterval(() => {
        if (this.helicopter.bucketY > bucketMinY) {
          this.helicopter.bucketY -= 0.2;
        } else {
          this.helicopter.bucketY = bucketMinY;
          clearInterval(bucketDescentInterval);
        }
      }, 50);
    }

    const inverseSpeed = this.helicopter.speedfactor < 1 ? 1 / this.helicopter.speedfactor : this.helicopter.speedfactor;
    const forAnimationCooldown = inverseSpeed * 25 * Math.hypot(target[0] - heli.position[0], target[2] - heli.position[2]);

    const angleToZero = Math.abs(heli.angleY);
    const stepsToRotate = angleToZero / 0.05;
    const rotationTimeMs = stepsToRotate * 100;

    const totalCooldown = forAnimationCooldown + rotationTimeMs;

    setTimeout(() => {
      this.animationCooldown = false;
      this.isFlyingHigh = false;
    }, totalCooldown);
  }


  startLakeDescent() {
    if (this.animationCooldown) return;
    this.animationCooldown = true;
    this.isCollectingWater = true;
  
    const descentTargetY = this.lakePosition[1] + 5;
    const currentY = this.helicopter.position[1];
    const distance = Math.abs(currentY - descentTargetY);
    const cooldown = distance / 0.5 * 30;

    this.helicopter.showBucket = true;
  
    const interval = setInterval(() => {
      this.helicopter.velocity[1] -= 0.2;
      if (this.helicopter.position[1] <= descentTargetY) {
        this.helicopter.velocity[1] = 0;
        this.helicopter.position[1] = descentTargetY;
        clearInterval(interval);
        this.helicopter.hasWater = true;
      }
    }, 50);
  
    setTimeout(() => {
      this.animationCooldown = false;
    }, cooldown);
  }

  startLakeAscent() {
    if (this.animationCooldown) return;
    this.animationCooldown = true;

    const AscentTargetY = this.cruzeiro;
    const currentY = this.helicopter.position[1];
    const distance = Math.abs(AscentTargetY - currentY);
    const cooldown = distance / 0.5 * 30;

    const interval = setInterval(() => {
      this.helicopter.velocity[1] += 0.2;
      if (this.helicopter.position[1] >= AscentTargetY) {
        this.helicopter.velocity[1] = 0;
        this.helicopter.position[1] = AscentTargetY;
        clearInterval(interval);
      }
    }, 50);

    setTimeout(() => {
      this.animationCooldown = false;
      this.isCollectingWater = false;
    }, cooldown);
  }

  decelerateHeli(isUserControl = true) {
    if (!this.isFlyingHigh) return;
    if (this.animationCooldown && isUserControl) return;
    if (this.isCollectingWater) return;
    const speed = this.helicopter.speedfactor;
    const angle = this.helicopter.angleY;
  
    const dx = -Math.sin(angle) * speed;
    const dz = -Math.cos(angle) * speed;
  
    this.helicopter.velocity[0] += dx;
    this.helicopter.velocity[2] += dz;
  
    const max = this.helicopter.maxvelocity;
    const mag = Math.hypot(
      this.helicopter.velocity[0],
      this.helicopter.velocity[2]
    );
  
    if (mag > max) {
      const scale = max / mag;
      this.helicopter.velocity[0] *= scale;
      this.helicopter.velocity[2] *= scale;
    }
  }

  accelerateHeli(isUserControl = true) {
    if (!this.isFlyingHigh) return;
    if (this.animationCooldown && isUserControl) return;
    if (this.isCollectingWater) return;
    const speed = this.helicopter.speedfactor;
    const angle = this.helicopter.angleY;
  
    const dx = Math.sin(angle) * speed;
    const dz = Math.cos(angle) * speed;
  
    this.helicopter.velocity[0] += dx;
    this.helicopter.velocity[2] += dz;
  
    const max = this.helicopter.maxvelocity;
    const mag = Math.hypot(
      this.helicopter.velocity[0],
      this.helicopter.velocity[2]
    );
  
    if (mag > max) {
      const scale = max / mag;
      this.helicopter.velocity[0] *= scale;
      this.helicopter.velocity[2] *= scale;
    }
  }

  update(t) {
    this.checkKeys();
    this.updateCamera();

    this.testShaders[0].setUniformsValues({ timeFactor: t / 100 % 100 });
    this.testShaders[1].setUniformsValues({ timeFactor: t / 100 % 100 });
    this.testShaders[2].setUniformsValues({ timeFactor: t / 100 % 100 });


    const now = performance.now();
    this.waterShots.forEach(shot => shot.update(now));
    this.waterShots = this.waterShots.filter(shot => !shot.finished);

    if (this.helicopter.velocity[0] !== 0 || this.helicopter.velocity[1] !== 0 || this.helicopter.velocity[2] !== 0) {
      this.updateHeliPosition();
    }
    if (this.isFlyingHigh) {
      this.helicopter.propellersRotation = (this.helicopter.propellersRotation + 0.2) % (2 * Math.PI);
    }    
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }

  setPosition(x, y, z, object) {
    this.pushMatrix();
    this.translate(x, y, z);
    object.display();
    this.popMatrix();
  }

  onScaleFactorChanged(value) {
    this.helicopter.speedfactor = value;
  }

  updateBuilding() {
      if (this.isFlyingHigh) return;
      const p = this.buildingParams;
      this.building = new MyBuilding(
          this,
          [this.buildingTexture, this.buildingWindowTexture, this.helipad, this.buildingDoorTexture, this.buildingPlacard],
          p.buildingColor,
          p.floors,
          p.floorHeight,
          p.width,
          p.depth,
          p.windows
      );
      this.building.setHelipadTextures(this.helipadTextureUp, this.helipadTextureDown);
      this.helicopter.position[1] = ((p.floors + 0.5) * p.floorHeight) * this.scaleBuilding + 4;
      this.heliStartPosition[1] = ((p.floors + 0.5) * p.floorHeight) * this.scaleBuilding + 4;
      this.cruzeiro = ((p.floors + 0.5) * p.floorHeight) * this.scaleBuilding + 4 + 10;
  }
  
  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    this.lights[0].update();
    this.lights[1].update();

    // Draw axis
    // this.axis.display();
    // Apply default appearance for the objects
    this.setDefaultAppearance();

    // ---- END Background, camera and axis setup
    
    // Draw the plane
    this.pushMatrix();
    this.translate(0, -3, 0);
    this.scale(350, 1, 350);
    this.rotate(-Math.PI / 2, 1, 0, 0);
    this.plane.display();
    this.popMatrix();

    // Helicopter
    this.pushMatrix();
    this.translate(this.helicopter.position[0], this.helicopter.position[1], this.helicopter.position[2]);
    if (this.helicopter.angleY != 0) this.rotate(this.helicopter.angleY, 0, 1, 0);
    if (this.helicopter.angleX != 0) this.rotate(this.helicopter.angleX, 1, 0, 0);
    this.scale(0.4, 0.4, 0.4);
    this.helicopter.display();
    this.popMatrix();

    // Building
    this.pushMatrix();
    this.translate(0, 0, this.heliStartPosition[2]);
    this.scale(this.scaleBuilding, this.scaleBuilding, this.scaleBuilding);
    this.helipad.bind(4);
    this.helipadTextureUp.bind(5);
    this.helipadTextureDown.bind(6);

    this.building.display();
    this.popMatrix();

    // Draw Forest
    this.pushMatrix();
    this.translate(this.forestXposition, -2.8, this.forextZposition);
    this.forest.display();
    this.popMatrix();

    // Draw the Panorama
    this.pushMatrix();
    this.translate(0, -100, 0);
    this.panorama.display();
    this.popMatrix();

    // activate lake shader
    this.setActiveShader(this.testShaders[0]);

    // Lake
    this.pushMatrix();
    this.translate(...this.lakePosition);
    this.lake.display();
    this.popMatrix();

    // Water shots
    this.waterShots.forEach(shot => shot.display());

    this.setActiveShader(this.defaultShader);

    // Bind shaders
    this.waterTex.bind(1);
		this.waterMap.bind(2);
    this.fireTex.bind(3);
    this.helipad.bind(4);
    }
}
