// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `
      #include <color_fragment>
      vec3 n=normalize(rockNormal);
      float strike=atan(rockPos.x,-rockPos.z)*137.;
      float dip=rockPos.y+.38*strike+.1*rockPos.z;
      vec2 cliff=vec2(strike,dip);
      float warp=texture2D(rockNoise,cliff*.00061).r;
      vec2 fault=vec2(dot(rockPos,vec3(.71,-.06,-.63)),dot(rockPos,vec3(.37,.82,.56)));
      float faultFold=texture2D(rockNoise,fault*.00094).r;
      vec2 bend=vec2(warp-.5,faultFold-.5);
      float strata=texture2D(rockNoise,cliff*vec2(.0027,.0046)+.0063*bend).r;
      float veins=texture2D(rockNoise,fault*vec2(.014,.03)+.018*bend+.004*strata).r;
      float chute=texture2D(rockNoise,vec2(strike-rockPos.y*.25,rockPos.y)*vec2(.008,.0017)+bend*.005).r;
      float shelf=smoothstep(.37,.75,n.y+.27*(warp-.5)+.18*(strata-.5)+.23*(veins-.5)+.17*(chute-.5)
        +.18*smoothstep(11.,55.,rockPos.y));
      vec3 schist=mix(vec3(.082,.067,.076),vec3(.23,.214,.221),veins*.6+.4*strata);
      vec3 ice=mix(vec3(.45,.57,.64),vec3(.99,.927,.84),.47*chute+.53*warp);
      diffuseColor.rgb=mix(schist,ice,shelf)*(.72+.42*warp);
      `;
