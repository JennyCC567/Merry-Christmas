// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: sky
export default `varying vec3 ray;
    uniform sampler2D skyAtlas;
    uniform float time,lit,dusk,sundown,useAtlas,aurora,rose;
    float rnd(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
    }
    void main(){
      vec3 d=normalize(ray),sun=normalize(vec3(-.39,.216,-1.));
      float h=asin(clamp(d.y,-1.,1.)),theta=atan(d.x,-d.z);
      float m=length(d-sun);
      // An original alpenglow plate spanning 102 degrees, with a second
      // mountain range across the valley and a continuous, deep upper sky.
      vec2 uv=vec2((theta+.372)/1.78+.196,(h-.063)/.704);
      float room=smoothstep(0.,.075,uv.x)*(1.-smoothstep(.94,1.,uv.x));
      float other=acos(clamp(cos(theta-1.1),-1.,1.))/3.141593;
      vec3 side=texture2D(skyAtlas,vec2(.575+.39*other,clamp(uv.y+.015,0.,1.))).rgb;
      vec3 scene=mix(side,texture2D(skyAtlas,clamp(uv,0.,1.)).rgb,room);
      vec3 high=vec3(.051,.162,.311);
      vec3 sky=mix(scene,high,smoothstep(.73,1.03,uv.y));
      sky=mix(mix(vec3(.64,.47,.39),high,smoothstep(.12,.69,h)),sky,useAtlas);
      sky=mix(vec3(.334,.275,.286),sky,smoothstep(-.05,.11,h));
      // Recover scene radiance around the photographed white point.
      float warm=smoothstep(.42,.95,sky.r);
      sky*=.88+.46*warm;
      sky+=vec3(.61,.275,.072)*exp(-m*8.);
      sky=mix(sky,sky*vec3(.51,.89,.92)+vec3(.036,.062,.06),aurora*.66);
      sky*=mix(vec3(1.),vec3(1.15,.73,1.02),rose);
      float blueHour=clamp(.16+.54*dusk+.24*aurora+.07*lit,0.,1.);
      float sunK=1.-smoothstep(.24,.78,blueHour);
      float zenith=smoothstep(.16,.78,h);
      sky*=mix(vec3(1.),mix(vec3(.61,.58,.89),vec3(.19,.34,.67),zenith),blueHour);
      float afterglow=1.-smoothstep(.09,.81,m);
      sky*=mix(vec3(1.),mix(vec3(.333,.62,.768),vec3(.68,.61,.586),afterglow),sundown*.89);
      sky+=vec3(.056,.016,.007)*sundown*afterglow;
      vec3 twilight=mix(vec3(.215,.257,.39),vec3(.043,.132,.197),smoothstep(.086,.46,h));
      sky=mix(sky,twilight,sundown*(.21+.13*smoothstep(.31,.6,h))*(1.-.87*afterglow));
      // Cold, slowly moving high veils remain clear of the sunset.
      vec2 v=d.xz/max(.13,h+.04);
      float w=sin(v.x*6.31+.018*time+1.38*cos(v.y*5.43-.023*time));
      float strands=sin(17.*v.y+5.*v.x+.043*time+w*2.7);
      sky+=vec3(.037,.023,.013)*max(.0,strands)*max(.0,w)*smoothstep(.28,.82,h);
      vec2 st=vec2(theta,h)*149.;
      float seed=rnd(floor(st)),dust=exp(-length(fract(st)-.5)*14.);
      sky+=vec3(.92,.89,1.)*step(.931,seed)*dust*(.84+.15*sin(2.7*time+seed*36.))*
        smoothstep(.18,.48,h)*(.29+.92*blueHour);
      float ribbon=h-.451-.093*sin(theta*3.8+.051*time+1.3*w);
      float line=.65+.23*cos(84.*theta+.04*time)+.12*sin(240.*theta+.19*time);
      sky+=aurora*line*exp(-abs(ribbon)*(ribbon>0.?7.:29.))*mix(vec3(.05,.38,.228),vec3(.107,.037,.225),smoothstep(0.,.26,ribbon));
      sky+=vec3(1.,.51,.16)*sunK*(2.4*exp(-m*32.)+11.*(1.-smoothstep(.011,.014,m)));
      gl_FragColor=vec4(max(sky,vec3(.0)),1.);
    }`;
