// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `
        attribute vec3 widthT;uniform float layer;
        varying vec2 silk;varying float strength;
        void main(){
          float u=uv.x,v=uv.y*2.-1.,w=widthT.x;
          float a=.6*sin(u*10.74-atmosphere*.53)+layer*.687;
          vec3 P=position;
          vec3 side=normalize(vec3(-widthT.z,0.,widthT.y));
          float lean=wave(u)+layer*.139*sin(18.*u-layer+.31*atmosphere);
          P.y+=w*(lean+v*(1.16+.348*layer)*cos(a));
          P+=w*side*(veer(u)+v*sin(a)+layer*.137*cos(12.*u-atmosphere*.31));
          vec4 eye=modelViewMatrix*vec4(P,1.);
          silk=vec2(u,v);
          strength=stroke(u)*smoothstep(5.,17.,-eye.z)*(1.-.21*layer);
          gl_Position=projectionMatrix*eye;
        }`;
