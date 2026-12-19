// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute float radius;uniform float res;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(radius*res/max(1.,-p.z),1.,120.); if(radius<=0.)gl_Position.x=gl_Position.w*2.;}`;
