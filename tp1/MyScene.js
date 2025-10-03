import { CGFscene, CGFcamera, CGFaxis } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyParallelogram } from "./MyParallelogram.js";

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
    
    this.initCameras();
    this.initLights();

    //Background color
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.diamond = new MyDiamond(this);
    this.triangle = new MyTriangle(this);
    this.smalltriangle = new MyTriangleSmall(this);
    this.bigtriangle = new MyTriangleBig(this);
    this.parallelogram = new MyParallelogram(this);

    //Objects connected to MyInterface
    this.displayTriangle = false;
    this.displayDiamond = false;
    this.displayAxis = true;
    this.displayMyTriangleSmall = false;
    this.displayMyTriangleBig = false;
    this.displayParallelogram = false;
    this.scaleFactor = 1;
  }
  initLights() {
    this.lights[0].setPosition(15, 2, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      0.4,
      0.1, // min distancia renderizar objetos
      500, // max distancia renderizar objetos
      vec3.fromValues(15, 15, 15), // onde está a camera
      vec3.fromValues(0, 0, 0) // para onde está a olhar
    );
  }
  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.2, 0.4, 0.8, 1.0);
    this.setSpecular(0.2, 0.4, 0.8, 1.0);
    this.setShininess(10.0);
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

    // Draw axis
    if (this.displayAxis) this.axis.display();
    if (this.displayParallelogram) this.parallelogram.display();
    this.setDefaultAppearance();

    var sca = [
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      this.scaleFactor,
      0.0,
      0.0,
      0.0,
      0.0,
      1.0,
    ];

    this.multMatrix(sca);

    // ---- BEGIN Primitive drawing section

    if (this.displayTriangle) {
      this.setDiffuse(1,0,1,1)
      this.setAmbient(1,0,1,1)
      this.triangle.display();
    } 

    if (this.displayDiamond) {
      this.setDiffuse(0,1,0,1)
      this.setAmbient(0,1,0,1)
      this.diamond.display();
    } 

    if (this.displayMyTriangleSmall) {
      this.setDiffuse(1,0,0,1)
      this.setAmbient(1,0,0,1)
      this.smalltriangle.display();
    } 

    if (this.displayMyTriangleBig) {
      this.setDiffuse(0,1,0,1)
      this.setAmbient(0,1,0,1)
      this.bigtriangle.display();
    }

    // ---- END Primitive drawing section
  }
}
