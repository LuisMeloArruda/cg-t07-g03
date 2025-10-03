attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;

uniform float timeFactor;

varying vec2 vTextureCoord;

void main() {
    float verticalDisplacement = sin(timeFactor * 3.0 + aVertexPosition.x * 10.0) * 0.1;
    float upwardMotion = timeFactor * 0.0002;

    vec3 displacedPosition = aVertexPosition;
    displacedPosition.y += verticalDisplacement + upwardMotion;

    vTextureCoord = aTextureCoord + vec2(0.0, timeFactor * 0.5);

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);
}
