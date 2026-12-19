// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `
    attribute vec3 velocity,state;
    uniform float now,scalePx;
    varying float ink,soft;varying vec3 diffuseIce;
    void main(){
      float age=now-state.x;
      float live=step(.0,age)*(1.-step(state.z,age));
      float t=clamp(age,0.,1.);
      soft=step(state.y,.0);
      float lift=1.-exp(-t*3.3);
      vec3 grain=velocity*(lift*.303)+vec3(.148*t,t*(velocity.y*.141-3.58*t),0.);
      vec3 cloud=velocity*(1.-exp(-t*2.15)) + vec3(t*.113,.067*t*t,0.);
      vec3 p=position+mix(grain,cloud,soft);
      vec4 v=modelViewMatrix*vec4(p,1.);
      float z=max(.1,-v.z);
      gl_Position=projectionMatrix*v;
      float s=t/state.z;
      float width=abs(state.y)*mix(1.-.35*s,.41+s*1.28,soft);
      gl_PointSize=clamp(scalePx*.5*projectionMatrix[1][1]*width/z,1.53,235.);
      float halo=smoothstep(.0,.18,s)*(1.-smoothstep(.23,1.,s));
      diffuseIce=mix(vec3(1.32,1.11,.904),vec3(.92,.807,.73),soft);
      ink=live*smoothstep(.33,.66,z)*mix(.756*(1.-smoothstep(.47,1.,s)),.082*halo,soft);
      if(live==0.)gl_Position=vec4(3.,3.,0.,1.);
    }`;
