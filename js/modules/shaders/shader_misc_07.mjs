// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: misc
export default `
        #include <color_fragment>
        vec2 ledge=vec2(vein.x-vein.z*.56,vein.y+.28*vein.x+.36*vein.z);
        float split=texture2D(rockSalt,ledge*vec2(.028,.11)).r;
        float crack=texture2D(rockSalt,ledge*.49).r;
        float mineral=.78+.28*split+.23*crack;
        diffuseColor.rgb*=mineral;`;
