// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `void main(){float r=length(gl_PointCoord-.5)*2.;
      gl_FragColor=vec4(vec3(1.,.48,.12)*(.8*exp(-4.*r)+4.*exp(-r*r*27.)),1.);}`;
