// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `attribute vec3 seed;uniform float time,res,light;varying float opacity,stretch;varying vec3 color;
    void main(){
      vec3 p=position;
      float v=.31+.89*seed.x;
      p.y=mod(position.y-time*v,19.)-.15;
      p.x+=.65*sin(p.z*.19+time*.63)+.32*sin(time*1.2+seed.y*21.)+.33*sin(p.y*1.4+time*.48);
      p.z+=.63*sin(time*.45+.12*p.x+seed.z*26.);
      vec4 eye=modelViewMatrix*vec4(p,1.);float z=max(.07,-eye.z);
      gl_Position=projectionMatrix*eye;
      float coc=1.-smoothstep(.34,2.38,z);
      float r=res*(.008+.018*seed.z*seed.z+.012*pow(seed.y,18.))*projectionMatrix[1][1]*.427/z;
      gl_PointSize=clamp(r*(1.+coc*2.),1.25,res*.066);
      opacity=smoothstep(.12,.65,z)*(1.-smoothstep(13.,35.,z))*(.48+.39*seed.y)*(1.-.75*coc)*min(1.,r);
      float caustic=pow(max(0.,cos(3.61*time+seed.z*41.+seed.x*91.)),24.)*pow(seed.y,3.);
      color=vec3(3.58,2.9,1.87)*caustic + mix(vec3(.963,.969,1.026),vec3(1.49,1.08,.521),light*(1.-smoothstep(0.,8.,distance(p,vec3(.2,3.,-28.)))));
      stretch=mix(.52+seed.y*.32,.96,coc);
    }`;
