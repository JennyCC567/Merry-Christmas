// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `#include <normal_fragment_maps>
        vec2 u=icePoint.xz;
        vec2 crosswind=mat2(.84,.54,-.54,.84)*u;
        float floe=texture2D(iceNoise,crosswind*vec2(.004,.008)).r;
        float ridge=texture2D(iceNoise,u*vec2(.011,.121)+floe*.0021).r;
        float etch=texture2D(iceNoise,crosswind*vec2(.03,.221)+.002*floe).r;
        float dust=smoothstep(.53,.84,.48*floe+.19*ridge+.33*etch+.221*hoar);
        float crust=hoar*smoothstep(.23,.76,.58*floe+.27*ridge+.15*etch);
        float hairline=1.-smoothstep(.001,.041,abs(etch-.58+.12*(floe-.5)));
        float penumbra=1.-.37*exp(-.258*pow(abs(u.y-riverSpan.z+.91),2.));
        roughnessFactor=.55+.074*floe+.141*hoar+.057*dust;
        vec3 nIce=mat3(viewMatrix)*vec3((etch-.5)*.044+(floe-.5)*.036,0.,(ridge-.5)*.062);
        normal=normalize(normal+nIce);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.76,.81,.85),dust*.51)*penumbra;`;
