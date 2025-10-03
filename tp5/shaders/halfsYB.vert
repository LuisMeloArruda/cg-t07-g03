attribute vec3 aVertexPosition;  // Original vertex position

uniform mat4 uMVMatrix;         // Model-View matrix
uniform mat4 uPMatrix;          // Projection matrix
uniform float timeFactor;
uniform float normScale;

varying vec4 vTransformedPosition;  // Will pass transformed position to fragment shader

void main(void) {
    float sineWave = sin(timeFactor);
    float xOffset = sineWave * 0.5 * normScale;

    vec3 newPosition = aVertexPosition + vec3(xOffset, 0.0, 0.0);

    // Calculate transformed position
    vec4 transformedPosition = uPMatrix * uMVMatrix * vec4(newPosition, 1.0);
    
    // Store normalized device coordinates (NDC) for fragment shader
    vTransformedPosition = transformedPosition;
    
    // Set final position
    gl_Position = transformedPosition;
}