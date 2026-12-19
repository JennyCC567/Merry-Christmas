// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`;
