// GLSL 着色器（自 app.js 原位提取，内容未改动）— 类型: vertex
export default `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`;
