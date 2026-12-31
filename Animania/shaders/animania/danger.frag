#pragma header

uniform float cutoff;
uniform float fadeSize;
uniform vec3 gradientColor;
uniform float gradientAlpha;

void main()
{
    vec2 uv = openfl_TextureCoordv;
    vec4 tex = flixel_texture2D(bitmap, uv);

    if (tex.a <= 0.0 || uv.x < cutoff - 5.0)
        discard;

    float visibility = 1.0 - smoothstep(cutoff, cutoff + fadeSize, uv.x);

    float a = tex.a * visibility * gradientAlpha;

    gl_FragColor = vec4(gradientColor * a, a);
}
