// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying float vLampPower;
    void main(){
      float r=length(gl_PointCoord-.5)*2.;
      float l=exp(-5.41*r)*.46+pow(max(0.,1.-r),26.)*.77;
      gl_FragColor=vec4(vec3(1.,.37,.09)*l,vLampPower*(1.-smoothstep(.83,1.,r)));
    }`;
