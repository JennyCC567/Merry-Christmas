// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `
    uniform float atmosphere,extent,heightPx,tint;
    float veer(float u){return sin(19.*u-1.1*atmosphere)*.079+sin(28.*u+.74*atmosphere)*.046;}
    float wave(float u){return sin(15.*u-.476*atmosphere)*.29+sin(9.*u+.38*atmosphere)*.24;}
    float stroke(float u){
      float d=extent-.922*u;
      return smoothstep(-.12,.08,d)*smoothstep(.0,.08,u)*(1.-smoothstep(.741,.984,u));
    }`;
