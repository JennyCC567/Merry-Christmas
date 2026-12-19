// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `
      varying vec3 rgb;
      void main(){
        vec2 q=gl_PointCoord*2.-1.;
        float r=length(q);
        gl_FragColor=vec4(rgb*(2.67*exp(-48.*r*r)+.27*exp(-4.39*r)),1.);
      }`;
