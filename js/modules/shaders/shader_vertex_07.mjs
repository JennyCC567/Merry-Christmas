// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `
      attribute vec4 grit;attribute vec3 velocity,tone;varying vec3 rgb;
      void main(){
        float u=grit.x,w=grit.y,a=grit.z;
        float t=fract(atmosphere*(.102+.14*grit.w)+a);
        float fade=sin(t*3.14159);
        vec3 side=normalize(vec3(-velocity.z,0.,velocity.x));
        vec3 P=position+w*(side*veer(u)+velocity*(t-.5)*1.37);
        P.y+=w*(wave(u)+.091*sin(a+.731*atmosphere));
        vec4 eye=modelViewMatrix*vec4(P,1.);
        gl_Position=projectionMatrix*eye;
        float flicker=.54+.46*cos(a+atmosphere*(1.63+grit.w*3.));
        float size=.011*heightPx*projectionMatrix[1][1]*w*tone.z/max(.1,-eye.z);
        float energy=stroke(u)*fade*(.13+flicker)*min(1.,size)*smoothstep(3.,11.,-eye.z);
        gl_PointSize=clamp(size*3.47,1.56,146.);
        rgb=vec3(1.,tone.x,tone.y)*energy;
      }`;
