// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying float energy,core;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float aura=.38*exp(-d*5.85)+core*exp(-d*d*111.);
        gl_FragColor=vec4(vec3(1.,.431,.074)*aura,energy);
      }`;
