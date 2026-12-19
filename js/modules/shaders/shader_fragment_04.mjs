// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `
    varying float ink,soft;varying vec3 diffuseIce;
    void main(){
      vec2 d=gl_PointCoord-.5;float r=dot(d,d);
      float w=mix(1.-smoothstep(.007,.243,r),exp(-19.*r),soft);
      gl_FragColor=vec4(diffuseIce,ink*w);
    }`;
