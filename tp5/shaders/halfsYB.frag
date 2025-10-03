#ifdef GL_ES
precision mediump float;
#endif

varying vec4 vTransformedPosition;  // Receives interpolated position from vertex shader

void main(void) {
    // Check if y-coordinate (in NDC) is in top half of screen
    if (vTransformedPosition.y / vTransformedPosition.w > 0.0) {  // Normalized y > 0
        gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0);  // Yellow (RGB: 1,1,0)
    } else {
        gl_FragColor = vec4(0.6, 0.6, 0.9, 1.0);  // Blue (RGB: 0,0,1)
    }
}