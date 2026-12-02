/**
 * VISTA: fondo animado con WebGL.
 * Dibuja un tablero ondulante con un fragment shader (GLSL) sobre un canvas
 * que ocupa toda la pantalla. Si el navegador no soporta WebGL, se queda el
 * fondo CSS de respaldo y el juego sigue funcionando igual.
 */
class WebGLBackground {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = null;
    this.running = false;
  }

  static get VERTEX() {
    return 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }';
  }

  static get FRAGMENT() {
    return `precision mediump float;
uniform vec2 uRes; uniform float uTime;
void main(){
  vec2 p = gl_FragCoord.xy / 44.0;
  p += vec2(sin(gl_FragCoord.y / 110.0 + uTime) * 0.35, cos(gl_FragCoord.x / 140.0 + uTime * 0.8) * 0.35);
  p += uTime * 0.25;
  float c = mod(floor(p.x) + floor(p.y), 2.0);
  vec3 a = vec3(0.435, 0.525, 0.659);
  vec3 b = vec3(0.388, 0.475, 0.627);
  vec3 col = mix(a, b, c);
  float v = distance(gl_FragCoord.xy / uRes, vec2(0.5));
  col *= 1.12 - v * 0.55;
  gl_FragColor = vec4(col, 1.0);
}`;
  }

  /** Inicia el fondo. Devuelve true si WebGL está disponible. */
  start() {
    let gl = null;
    try { gl = this.canvas.getContext('webgl') || this.canvas.getContext('experimental-webgl'); } catch (e) { gl = null; }
    if (!gl) return false;
    const program = this._program(gl);
    if (!program) return false;
    this.gl = gl;
    this.program = program;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.uRes = gl.getUniformLocation(program, 'uRes');
    this.uTime = gl.getUniformLocation(program, 'uTime');
    this.t0 = performance.now();
    this.still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.body.classList.add('gl');
    addEventListener('resize', () => this._resize());
    this._resize();
    this.running = true;
    this._frame();
    return true;
  }

  _shader(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  _program(gl) {
    const vs = this._shader(gl, gl.VERTEX_SHADER, WebGLBackground.VERTEX);
    const fs = this._shader(gl, gl.FRAGMENT_SHADER, WebGLBackground.FRAGMENT);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }

  _resize() {
    this.canvas.width = innerWidth;
    this.canvas.height = innerHeight;
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    this.gl.uniform2f(this.uRes, this.canvas.width, this.canvas.height);
    this._draw();
  }

  _draw() {
    const t = this.still ? 0 : (performance.now() - this.t0) / 1000;
    this.gl.uniform1f(this.uTime, t);
    this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4);
  }

  _frame() {
    if (!this.running) return;
    this._draw();
    if (!this.still) requestAnimationFrame(() => this._frame());
  }
}
