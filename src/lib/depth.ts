// Redraws the figure with a small depth-based displacement, so it seems to turn toward the pointer.
// Any failure leaves the plain <img> in place.
const PAD = 0.03; // canvas bleed around the layer, so displaced edges are not clipped

const vertex = `attribute vec2 p; varying vec2 v;
void main() { v = vec2(p.x, -p.y) * ${0.5 + PAD} + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const fragment = `precision mediump float; varying vec2 v;
uniform sampler2D image, depth; uniform vec4 box; uniform vec2 look;
float near(vec2 uv) { return texture2D(depth, box.xy + uv * box.zw).r; }
void main() {
  // Widest nearby depth, so silhouette edges move with the figure instead of tearing.
  vec2 r = vec2(0.012, 0.007);
  float d = (near(v) * 2.0 + max(near(v + vec2(r.x, 0.0)), near(v - vec2(r.x, 0.0)))
    + max(near(v + vec2(0.0, r.y)), near(v - vec2(0.0, r.y)))) / 4.0;
  vec2 uv = v - look * (d - 0.5) * vec2(0.016, 0.008);
  vec2 inside = step(0.0, uv) * step(uv, vec2(1.0));
  gl_FragColor = texture2D(image, uv) * inside.x * inside.y;
}`;

const load = async (src: string) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
};

export async function createDepth(art: HTMLElement, depthSrc: string, box: number[]) {
  const img = art.querySelector<HTMLImageElement>('.figure img')!;
  await img.decode();
  const depth = await load(depthSrc);
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl');
  if (!gl) throw new Error('WebGL not supported');

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'Shader error');
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  [img, depth].forEach((source, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  });
  gl.uniform1i(gl.getUniformLocation(program, 'image'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'depth'), 1);
  gl.uniform4fv(gl.getUniformLocation(program, 'box'), box);
  const look = gl.getUniformLocation(program, 'look');

  let last: [number, number] = [0, 0];
  const draw = (x: number, y: number) => {
    last = [x, y];
    const scale = Math.min(devicePixelRatio, 2) * (1 + 2 * PAD);
    const width = Math.round(img.clientWidth * scale);
    const height = Math.round(img.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(look, x, y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  canvas.style.inset = `${-PAD * 100}%`;
  canvas.style.width = canvas.style.height = `${(1 + 2 * PAD) * 100}%`;
  img.parentElement!.append(canvas);
  draw(0, 0);
  art.classList.add('has-depth');
  new ResizeObserver(() => draw(...last)).observe(img);
  canvas.addEventListener('webglcontextlost', () => {
    art.classList.remove('has-depth');
    canvas.remove();
  });
  return draw;
}
