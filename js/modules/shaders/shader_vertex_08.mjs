// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute float seam;varying vec2 vPaper;varying vec3 dye;
      varying float falloff,fold;
      void main(){
        vPaper=uv;fold=seam;
        vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
        falloff=smoothstep(.57,2.74,-eye.z)*(1.-.51*smoothstep(48.,128.,-eye.z));
        dye=instanceColor;
        gl_Position=projectionMatrix*eye;
      }`;
