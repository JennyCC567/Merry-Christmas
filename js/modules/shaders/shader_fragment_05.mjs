// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `
        varying vec2 silk;varying float strength;uniform float atmosphere,layer,tint;
        float hash(vec2 p){
          vec3 s=fract(p.xyx*vec3(.1031,.103,.097));
          s+=dot(s,s.yzx+33.33);return fract((s.x+s.y)*s.z);
        }
        float noise(vec2 p){
          vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),
            mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
        }
        void main(){
          float u=silk.x,v=silk.y;
          float offset=atmosphere*.091;
          float g=noise(vec2(u*13.-offset,5.*v+layer));
          float t=u*34.-offset*2.61;
          float k=noise(vec2(t,v*12.+g*2.));
          float w=v+.106*(g-.55)+.027*(k-.5)+.061*cos(45.*u-3.*offset+layer);
          float thread=noise(vec2(t,(w+g*.083)*95.));
          float ripple=.42+.53*g+.24*cos(35.*u-layer-offset*4.)+.31*k;
          float glow=exp(-abs(w)*4.35)*(.063+.127*thread);
          float edge=exp(-abs(w)*20.)*(.128+.28*thread);
          float grain=pow(max(0.,thread-.34)*1.54,3.);
          vec3 fog=mix(vec3(.124,.48,.47),vec3(.39,.218,.391),.33+.28*sin(17.*u));
          vec3 gold=mix(vec3(1.,.523,.145),vec3(1.,.785,.456),g);
          vec3 strand=gold*(glow+edge)*ripple;
          strand+=vec3(1.,.694,.34)*exp(-abs(w)*6.)*grain*.28;
          strand+=fog*exp(-abs(w-.2)*3.6)*(.22+.46*k)*(.44+.34*layer+tint*.5);
          strand*=1.-smoothstep(.69,1.,abs(v));
          gl_FragColor=vec4(strand,strength*(.67-.096*layer));
        }`;
