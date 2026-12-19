// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `uniform float power; uniform sampler2D flake; varying float warmth,alpha;
      void main() {
        vec3 color=mix(vec3(.80,.82,1.),vec3(1.,.72,.31),warmth);
        gl_FragColor=vec4(color,texture2D(flake,gl_PointCoord).a*alpha*power);
        #include <colorspace_fragment>
      }`;
