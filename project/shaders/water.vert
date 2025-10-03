attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform sampler2D waterMap;
uniform float timeFactor;

varying vec2 vTextureCoord;

void main() {
    float height = texture2D(waterMap, aTextureCoord + vec2(timeFactor * 0.01, timeFactor * 0.01)).b;
    vec3 displacedPosition = aVertexPosition + aVertexNormal * height * 0.1;

    gl_Position = uPMatrix * uMVMatrix * vec4(displacedPosition, 1.0);

    vTextureCoord = aTextureCoord + vec2(timeFactor * 0.0002, timeFactor * 0.0005);
}
