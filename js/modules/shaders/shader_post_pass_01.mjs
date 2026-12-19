// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: post-pass
export default `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`;
