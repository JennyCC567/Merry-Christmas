// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying float strength;
    void main(){
      vec2 q=abs(gl_PointCoord-.5)*2.;float r=length(q);

      float f=exp(-r*6.)*.45+3.8*exp(-r*r*337.);
      gl_FragColor=vec4(vec3(1.,.39,.075)*f+vec3(.0,.19,.18)*max(0.,f-1.),strength);
    }`;
