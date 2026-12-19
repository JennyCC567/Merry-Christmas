// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying float opacity,stretch;varying vec3 color;
    void main(){vec2 d=gl_PointCoord-.5;d.x+=d.y*.22;d.x/=stretch;
      gl_FragColor=vec4(color,opacity*(1.-smoothstep(.04,.48,length(d))));}`;
