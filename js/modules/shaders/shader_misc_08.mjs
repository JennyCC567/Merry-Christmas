// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `
  #include <shadowmap_pars_fragment>
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    float snowShadow(sampler2D tex,vec2 size,float power,float bias,float radius,vec4 coord){
      vec3 p=coord.xyz/coord.w;
      if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;
      p.z+=bias;
      // Look for the nearest average blocker. The map covers 56 m with
      // 102.5 m between the orthographic near/far planes of the setting sun.
      vec2 arm=vec2(.016,.007)/56.;
      mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
      float count=0.,distanceM=0.;
      for(int j=0;j<5;j++){
        float h=p.z-unpackRGBAToDepth(texture2D(tex,p.xy+arm*float(j)));
        count+=step(.000001,h);
        distanceM+=max(0.,h);
        arm=turn*arm;
      }
      if(count==0.)return 1.;
      float penumbra=clamp(.008+.011*102.5*distanceM/count, .83*56./size.x,.142);
      // The same disk stays registered to the light during a camera move.
      vec2 tap=vec2(.85,-.5268)*(penumbra/56.);
      float visibility=0.;
      for(int j=0;j<12;j++){
        vec2 offset=tap*sqrt((float(j)+.31)/12.);
        visibility+=texture2DCompare(tex,p.xy+offset,p.z);
        tap=turn*tap;
      }
      return mix(1.,visibility/12.,power);
    }
  #endif`;
