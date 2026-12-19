// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: fragment
export default `varying float mist; uniform sampler2D soft;
      void main(){gl_FragColor=vec4(.86,.68,.76,texture2D(soft,gl_PointCoord).a*mist);
      #include <colorspace_fragment>
      }`;
