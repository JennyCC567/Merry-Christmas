// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `varying float facing;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        facing=dot(normalize(normalMatrix*normal),normalize(-p.xyz));
        gl_Position=projectionMatrix*p;
      }`;
