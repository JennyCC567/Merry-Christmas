// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: snow-terrain
export default `#include <normal_fragment_maps>
      vec2 uvSnow=snowPos.xz;
      vec2 wind=vec2(uvSnow.x*.83-uvSnow.y*.39,uvSnow.x*.39+uvSnow.y*.83);
      float cloud=texture2D(crystals,wind*.0017).r;
      float a=texture2D(crystals,wind*vec2(.0031,.019)+cloud*.0043).r;
      float b=texture2D(crystals,uvSnow*.094).r;
      float c=texture2D(crystals,uvSnow*.53).r;
      float ripple=texture2D(crystals,wind*vec2(.009,.089)+a*.0031).r;
      float crust=.21*a+.29*b+.29*c+.21*ripple;
      vec2 tracks=(uvSnow+vec2(12.,48.))/vec2(24.,64.);
      vec2 tx=vec2(1./1536.,0.),tz=vec2(0.,1./4096.);
      float pit=texture2D(prints,tracks).r;
      float hx=texture2D(prints,tracks+tx).r-texture2D(prints,tracks-tx).r;
      float hz=texture2D(prints,tracks+tz).r-texture2D(prints,tracks-tz).r;
      float trailEdge=shoulder+.32*(a-.5)+.16*(b-.5);
      float worn=1.-smoothstep(.42,1.03,trailEdge);
      float grit=smoothstep(.54,.83,trailEdge)*(1.-smoothstep(1.06,1.49,trailEdge));
      float fleck=smoothstep(.65,.96,b*.33+c*.43+ripple*.24);
      float gravel=grit*fleck*smoothstep(.21,.63,cloud);
      vec3 grain=vec3(crust-.5,0.,texture2D(crystals,uvSnow*.071).r-.5);
      vec3 relief=grain*(.143+.027*worn+.124*grit)+vec3(hx,0.,hz)*.65;
      normal=normalize(normal+mat3(viewMatrix)*relief);
      diffuseColor.rgb*=.756+.21*crust+.11*cloud+.063*a+.035*ripple;
      diffuseColor.rgb*=1.-pit*.27-.36*grit*max(0.,a-.42);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.156,.093,.049),gravel*.94);
      // Compacted ice catches a wider reflection than open powder.
      roughnessFactor=mix(.89,.84+.097*b,worn+.13*pit);
      // The burner is screened by its opaque oil reservoir. Resolve the
      // penumbra in metres even where it is smaller than a terrain triangle.
      for(int j=0;j<3;j++){
        float radial=length(footings[j].xy-uvSnow)*footings[j].z;
        float d=radial+.013*(b-.5);
        diffuseColor.rgb*=.047+.66*smoothstep(.15,.255,d)+.293*smoothstep(.17,.396,d);
      }
      vec3 viewDirSnow=normalize(vViewPosition);
      float sparkle=pow(max(0.,dot(reflect(-viewDirSnow,normal),normalize(mat3(viewMatrix)*vec3(-.39,.18,-1.)))),59.);
      totalEmissiveRadiance+=vec3(1.,.83,.61)*smoothstep(.868,1.,c)*(.19+sparkle*1.98);
      float fuzz=pow(max(0.,1.-dot(viewDirSnow,normal)),4.);
      totalEmissiveRadiance+=vec3(.093,.061,.031)*fuzz*diffuseColor.rgb;`;
