// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute vec3 source;uniform float h;
      varying float energy,core;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        float metres=max(.1,-v.z);
        float size=source.x*h*projectionMatrix[1][1]/metres;
        gl_PointSize=clamp(size*5.,5.,250.);
        energy=source.y*smoothstep(1.,3.,metres)*min(1.,.31+size*.47);
        core=source.z;
      }`;
