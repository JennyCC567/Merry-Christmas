// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying vec2 vPaper;varying float falloff,fold;varying vec3 dye;
      void main(){
        vec2 g=vPaper;
        float r=g.x+g.y;
        float px=max(.001,fwidth(r));
        float s=min(min(g.x,g.y*.65),1.-r);
        float border=(1.-smoothstep(.005,.016+px,s))*(1.-smoothstep(.03,.12,px));
        float holes=length(vec2(fract((r+fold*.3)*5.6)-.5,g.y*3.5-.37));
        float stars=(1.-smoothstep(.068,.126+px*4.,holes))*(1.-smoothstep(.014,.078,px));
        float yarn=sin(g.y*148.)*sin(171.*r)*.05*(1.-smoothstep(.001,.015,px));
        float glow=(.44+.56*pow(1.01-r,.58))*(.83+.15*fold+yarn)*(1.-border*.72);
        vec3 radiance=glow*dye+vec3(1.,.62,.14)*(3.5*stars+exp(-r*4.9)*3.9);
        gl_FragColor=vec4(radiance,falloff);
      }`;
