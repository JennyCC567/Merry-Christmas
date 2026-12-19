// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `uniform float clock,pixels; varying float warmth,alpha;
      void main() {
        vec3 p=position;
        float seed=fract(sin(dot(p.xz,vec2(12.989,78.233)))*4375.);
        p.y=mod(p.y-clock*(.22+.25*seed),12.);
        p.x+=.38*sin(clock*.44+position.y)+.16*sin(p.y);
        vec3 v=(modelViewMatrix*vec4(p,1.)).xyz;
        warmth=exp(-length(p-vec3(-2.,3.3,-28.))*.16);
        alpha=(.30+.66*seed)*smoothstep(0.,.75,p.y)*smoothstep(0.,3.,-v.z);
        gl_PointSize=clamp(pixels*(.025+.048*seed)/max(1.,-v.z),1.1,6.0);
        gl_Position=projectionMatrix*vec4(v,1.);
      }`;
