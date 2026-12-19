// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: letter-wax
export default `
        vec2 p=vLetter.xy;
        float nearWax=length(p+vec2(.002,.006));
        float card=smoothstep(.030,.049,nearWax);
        float crease=abs(p.x)*.694-p.y-.0059;
        float fibre=texture2D(cotton,p*vec2(4.,10.)).r-.79;
        float tooth=texture2D(cotton,p*vec2(.087,.187)).r-.79;
        float groove=smoothstep(.001,.003,crease)*(1.-smoothstep(.003,.008,crease));
        float thumb=mix(pressure.x,pressure.y,step(0.,p.x));
        vec2 pinch=vec2(abs(p.x),p.y+sign(p.x)*.004);
        float tight=length((pinch-vec2(.108,-.079))*vec2(1.,.794));
        float loose=length((pinch-vec2(.145,-.063))*vec2(.927,.887));
        float wool=thumb*min(1.,.86*(1.-smoothstep(.016,.043,tight))
          +.817*(1.-smoothstep(.038,.078,loose)));
        float snout=pressure.z*(1.-smoothstep(.001,.058,length(vec2(p.x,1.69*(p.y-.108)))));
        float depth=(.322+.678*card)*(1.-.32*groove+.426*fibre+.225*tooth);
        outgoingLight+=vec3(.068,.042,.016)*(.672+p.y*4.1);
        outgoingLight*=depth*(1.-.64*snout)*(1.-.75*wool);
        outgoingLight+=vec3(.046,.006,.002)*wool;
        // A fine line of light on the rolled paper edge.
        float creaseLight=(1.-smoothstep(.0006,.0026,abs(crease+.0014)));
        outgoingLight+=vec3(.048,.029,.01)*creaseLight;
        #include <opaque_fragment>`;
