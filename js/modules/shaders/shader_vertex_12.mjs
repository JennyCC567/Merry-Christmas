// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute float phase; varying float mist;
      uniform float size;
      void main(){vec4 p=modelViewMatrix*vec4(position,1.);
      mist=.102*sin(3.14159*phase); gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(size*(.22+.72*phase)/max(1.,-p.z),1.,size*.069);}`;
