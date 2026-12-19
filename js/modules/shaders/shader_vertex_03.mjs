// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute float radius;uniform float time,resolution,power; varying float strength;
    void main(){ vec4 pos=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*pos;
      float d=max(.1,-pos.z);
      gl_PointSize=clamp(radius*resolution/d,2.,260.);
      strength=power*(.91+.09*sin(1.5*time+position.x*43.+position.z*8.))*smoothstep(.34,1.3,d);
    }`;
