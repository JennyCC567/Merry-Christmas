// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: snow-terrain
export default `
      #include <normal_fragment_maps>
      vec2 cut=vec2(bedPos.x*.81-bedPos.z*.59,bedPos.y-.23*bedPos.x+.21*bedPos.z);
      float split=texture2D(bedrock,cut*.0041).r;
      float cleft=texture2D(bedrock,cut*vec2(.009,.027)+split*.0037).r;
      float bands=texture2D(bedrock,cut*vec2(.021,.096)+cleft*.006+split*.014).r;
      float shard=texture2D(bedrock,cut*vec2(.056,.039)+bands*.004).r;
      float fleck=texture2D(bedrock,cut*.114).r;
      float deposit=bedNormal.y+.31*(cleft-.5)+.28*(bands-.5)+.21*(shard-.5)+.19*(split-.5);
      float snow=smoothstep(.524,.768,deposit);
      vec3 rock=mix(vec3(.058,.054,.06),vec3(.31,.259,.241),.69*bands+.31*shard);
      rock*=.49+.48*cleft+.6*split+.24*fleck;
      vec3 drifts=diffuseColor.rgb*(.74+.29*split+.16*cleft+.07*shard);
      diffuseColor.rgb=mix(rock,drifts,snow);
      vec3 chipped=vec3(shard-.5,bands-.5,fleck-.5);
      normal=normalize(normal+mat3(viewMatrix)*chipped*mix(.54,.16,snow));
      `;
