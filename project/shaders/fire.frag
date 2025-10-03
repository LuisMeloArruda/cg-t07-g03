precision mediump float;

varying vec2 vTextureCoord;

uniform sampler2D fireTex;

void main() {
    vec4 color = texture2D(fireTex, vTextureCoord);

    color.rgb *= 1.5;

    gl_FragColor = color;
}
