precision mediump float;

varying vec2 vTextureCoord;

uniform sampler2D texture1;
uniform sampler2D texture2;

uniform float transitionFactor;

void main() {
    vec4 tex1 = texture2D(texture1, vTextureCoord);
    vec4 tex2 = texture2D(texture2, vTextureCoord);
    gl_FragColor = mix(tex1, tex2, transitionFactor);
}
