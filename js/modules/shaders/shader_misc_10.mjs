// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `
      varying vec3 vEdge,vAmber;
      uniform float lampPower;
      float splinter(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      `;
