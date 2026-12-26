import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const VERTEX = `
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`

const FRAGMENT = `
precision highp float;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;
  p -= u_pointer * 0.12;
  float a = atan(p.y, p.x);
  float wave = sin(a * 3.0 + u_time * 0.32) * 0.035
             + sin(a * 5.0 - u_time * 0.22) * 0.018
             + sin(a * 2.0 + u_time * 0.17) * 0.02;
  float radius = 0.70 + wave;
  float r = length(p);
  float mask = 1.0 - smoothstep(radius - 0.012, radius + 0.008, r);
  float z = sqrt(max(0.0, radius * radius - r * r));
  vec3 normal = normalize(vec3(p.x, p.y, z * 1.12));
  vec3 light = normalize(vec3(-0.55 + u_pointer.x * 0.55, 0.62 + u_pointer.y * 0.4, 0.82));
  vec3 view = vec3(0.0, 0.0, 1.0);
  float diffuse = max(dot(normal, light), 0.0);
  float specular = pow(max(dot(reflect(-light, normal), view), 0.0), 42.0);
  float pin = pow(max(dot(reflect(-light, normal), view), 0.0), 150.0);
  float fresnel = pow(1.0 - max(normal.z, 0.0), 2.2);
  float band = 0.5 + 0.5 * sin(a * 2.0 + u_time * 0.12 + normal.y * 2.4);
  vec3 graphite = vec3(0.045, 0.065, 0.082) + diffuse * vec3(0.23, 0.28, 0.30);
  vec3 iridescence = mix(vec3(0.24, 0.92, 0.84), vec3(0.76, 1.0, 0.24), band);
  vec3 color = graphite + iridescence * fresnel * 0.52 + vec3(0.38, 0.45, 0.52) * specular * 0.9;
  color += vec3(0.80, 1.0, 0.50) * pin * 0.82;
  color += vec3(0.20, 0.53, 0.55) * pow(max(dot(normal, normalize(vec3(0.8, -0.5, 0.5))), 0.0), 5.0) * 0.28;
  gl_FragColor = vec4(color, mask);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function LiquidMetalShader({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduceMotion = useReducedMotion() ?? false

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', {
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
    if (!canvas || !gl) return

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    if (!vertex || !fragment) {
      if (vertex) gl.deleteShader(vertex)
      if (fragment) gl.deleteShader(fragment)
      return
    }
    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      return
    }
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      return
    }

    const buffer = gl.createBuffer()
    if (!buffer) {
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
      return
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )
    gl.useProgram(program)
    const position = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const resolution = gl.getUniformLocation(program, 'u_resolution')
    const pointer = gl.getUniformLocation(program, 'u_pointer')
    const time = gl.getUniformLocation(program, 'u_time')
    const cursor = { x: 0, y: 0 }
    let raf = 0
    let visible = true
    const started = performance.now()
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(resolution, canvas.width, canvas.height)
      draw(performance.now())
    }
    const draw = (now: number) => {
      if (!visible) return
      gl.useProgram(program)
      gl.uniform2f(pointer, cursor.x, cursor.y)
      gl.uniform1f(time, reduceMotion ? 0 : (now - started) / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 6)
      if (!reduceMotion) raf = requestAnimationFrame(draw)
    }
    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      cursor.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      cursor.y = ((event.clientY - rect.top) / rect.height - 0.5) * -2
      if (reduceMotion) draw(performance.now())
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
      if (visible && reduceMotion) draw(performance.now())
    })
    visibility.observe(canvas)
    canvas.addEventListener('pointermove', onPointerMove, { passive: true })
    resize()

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      visibility.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
    }
  }, [reduceMotion])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
