// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute float apparentSize;
    uniform float time,resolution;varying float vLampPower;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      float dist=-p.z;
      p.xyz*=1.-min(.6,apparentSize*.156/max(.001,dist));
      gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(apparentSize*resolution*projectionMatrix[1][1]*.56/max(.2,dist),3.,496.);
      vLampPower=smoothstep(.33,1.7,dist)*(.94+.061*sin(time*3.24+position.x*11.31))*(apparentSize>1.?1.16:.97);
    }`;
