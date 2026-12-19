// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `
      float ridge=texture2D(map,vMapUv*vec2(.116,.038)).r;
      float grain=texture2D(map,vMapUv*vec2(.58,.25)).r;
      float striation=texture2D(map,vMapUv*vec2(.36,.117)+ridge*.018).r;
      float crack=smoothstep(.23,.47,striation+.19*grain);
      diffuseColor.rgb*=(.3+1.16*ridge+.34*grain)*(.36+.91*crack);
      diffuseColor.rgb+=vec3(.13,.16,.18)*smoothstep(.74,.95,ridge)*grain;
    `;
