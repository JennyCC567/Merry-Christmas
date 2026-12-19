// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying float facing;uniform vec3 tint;uniform float gain;
      void main(){
        float halo=smoothstep(.04,.87,facing);
        gl_FragColor=vec4(tint*(.36+1.12*halo*halo),gain*halo);
      }`;
