// @ts-nocheck
// "Altenar Glow" shader exported from Figma (ALTENAR.COM · Redesign, marketing/case-card 9059:10843). Kept verbatim.

// Property metadata is only used in Figma Design, so this is a no-op.
function defineProperties(
  _component: unknown,
  _properties: unknown,
): void {}

export default function Effect() { }
export function setup(device, frame) {
    var wgsl = `diagnostic(off,derivative_uniformity);
struct U {
  a: vec4f,
  b: vec4f,
  c: vec4f,
  d: vec4f,
  blue: vec4f,
  cyan: vec4f,
  green: vec4f,
  bg: vec4f,
};
@group(0) @binding(0) var<uniform> u: U;

struct VsIn {
  @location(0) pos: vec2f,
  @location(1) uv: vec2f,
};
struct VsOut {
  @builtin(position) position: vec4f,
  @location(0) scene: vec2f,
};

@vertex fn vs_main(i: VsIn) -> VsOut {
  var o: VsOut;
  o.position = vec4f(i.pos, 0.0, 1.0);
  o.scene = i.pos;
  return o;
}

fn spin(p: vec2f, th: f32) -> vec2f {
  let c = cos(th);
  let s = sin(th);
  return vec2f(p.x * c - p.y * s, p.x * s + p.y * c);
}
fn sstep(a: f32, b: f32, x: f32) -> f32 {
  let t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}
fn gradientAt(cell: vec2f, seed: f32) -> vec2f {
  let ka = vec2f(2127.1, 81.17) + seed * vec2f(13.37, 7.31);
  let kb = vec2f(1269.5, 283.37) + seed * vec2f(11.13, 5.79);
  let h = sin(vec2f(dot(cell, ka), dot(cell, kb))) * (43758.5453 + seed * 1.618);
  return 2.0 * fract(h) - 1.0;
}
fn driftNoise(p: vec2f, seed: f32) -> f32 {
  let cell = floor(p);
  let d = fract(p);
  let e = d * d * (3.0 - 2.0 * d);
  let lo = mix(dot(gradientAt(cell, seed), d), dot(gradientAt(cell + vec2f(1.0, 0.0), seed), d - vec2f(1.0, 0.0)), e.x);
  let hi = mix(dot(gradientAt(cell + vec2f(0.0, 1.0), seed), d - vec2f(0.0, 1.0)), dot(gradientAt(cell + vec2f(1.0, 1.0), seed), d - vec2f(1.0, 1.0)), e.x);
  return 0.5 + 0.5 * mix(lo, hi, e.y);
}
fn feather(dv: f32, radius: f32, width: f32) -> f32 {
  return 1.0 - sstep(radius - width, radius + width, dv);
}
fn bend(p: vec2f, tv: f32, seed: f32, softness: f32, waveRate: f32, lens: f32) -> vec2f {
  let q = spin(p, -radians(-98.0 + sin(seed * 2.73) * 30.0));
  let kx = 0.2 * (1.0 + 0.5 * sin(seed * 3.17 + 0.2));
  let ky = 4.3 * (1.0 + 0.5 * sin(seed * 3.17 + 4.3));
  let advance = tv * waveRate * 0.2;
  let offsetA = fract(sin(seed * 7.19) * 437.58) * 6.2832;
  let offsetB = fract(cos(seed * 3.41) * 291.37) * 6.2832;
  var wave = ky * q.y - sin(q.x * kx + q.y - advance + offsetA);
  wave = wave + 0.5 * sin(seed * 1.23) * sin(q.x * kx * 2.0 + q.y * 0.5 + advance * 0.7 + offsetB);
  let ang = sstep(cos(wave) * softness, sin(wave) * softness + 3.0, cos(wave - ky * q.y) - sin(wave - kx * q.x));
  return spin(p, ang * 3.34 * (1.0 + lens * 0.35));
}
fn illuminate(p: vec2f, first: vec2f, second: vec2f, w: vec2f) -> vec3f {
  let d = length(p - second);
  let masks = pow(vec4f(
    feather(d, w.y, 0.45),
    feather(d, w.y * 0.75, 0.23),
    feather(d, w.y * 0.55, 0.23),
    1.0 - sstep(0.0, w.y * 0.3 + 0.33, d)
  ), vec4f(1.28));
  var light = u.blue.rgb * masks.x;
  light = mix(light, u.cyan.rgb, masks.y);
  light = mix(light, u.green.rgb, masks.z);
  light = mix(light, u.green.rgb, masks.w * 0.85);
  let firstMask = pow(feather(length(p - first), w.x, 0.38), 1.28);
  return mix(light, u.blue.rgb, firstMask);
}

@fragment fn fs_main(@location(0) scene: vec2f) -> @location(0) vec4f {
  let size = u.a.xy;
  let phase = u.a.z;
  let seed = u.a.w;
  let lens = u.b.x;
  let pulse = u.b.y;
  let softness = u.b.z;
  let waveRate = u.b.w;
  let intensity = u.c.x;
  let w = u.c.yz;
  let fadeTop = u.c.w;
  let fadeBottom = u.d.x;
  let tv = phase * 0.4;
  var uv = scene * 0.5;
  uv = uv * (1.0 - 0.15 * sin(pulse * 3.14159));
  uv = uv * (1.0 - lens * 0.35 * dot(uv, uv));
  let aspect = size.x / size.y;
  let shift = 100.0 * vec2f(sin(seed * 4.37), cos(seed * 5.91));
  let angle = (driftNoise(vec2f(tv * waveRate * 0.1, uv.x * uv.y) + shift, seed) - 0.5) * 720.0 + 180.0;
  let rotated = spin(uv / vec2f(1.0, aspect), radians(angle)) * vec2f(1.0, aspect);
  var warped = uv * size * 4.0 / (size.x + size.y);
  warped = spin(warped, fract(sin(seed * 5.63) * 173.29) * 6.2832);
  let field = mix(rotated, bend(warped, tv, seed, softness, waveRate, lens) * 0.5, 0.34);
  let first = spin(vec2f(-0.4, 0.4), sin(seed * 1.83) + tv * 0.2);
  let second = spin(vec2f(0.4, -0.4), cos(seed * 2.47) + tv * 0.16);
  let separation = lens * 0.018;
  var light = vec3f(
    illuminate(field - vec2f(separation, 0.0), first, second, w).r,
    illuminate(field, first, second, w).g,
    illuminate(field + vec2f(separation, 0.0), first, second, w).b
  );
  light = mix(light, light * light + 0.5 * sqrt(light), 0.3 + lens * 0.15);
  let fromTop = (1.0 - scene.y) * 0.5;
  let fromBottom = (scene.y + 1.0) * 0.5;
  var fade = 1.0;
  if (fadeTop > 0.001) { fade = fade * sstep(0.0, fadeTop, fromTop); }
  if (fadeBottom > 0.001) { fade = fade * sstep(0.0, fadeBottom, fromBottom); }
  let glow = light * intensity * fade;
  let cover = clamp(max(glow.r, max(glow.g, glow.b)), 0.0, 1.0);
  let hue = glow / max(cover, 0.0001);
  let outRgb = clamp(mix(u.bg.rgb, hue, cover), vec3f(0.0), vec3f(1.0));
  return vec4f(outRgb, 1.0);
}
`;
    frame.state.module = device.createShaderModule({ code: wgsl });
    frame.state.pipeline = null;
    frame.state.pipelineFormat = null;
    frame.state.quad = device.createBuffer({
        size: 6 * 4 * 4,
        usage: GPUBufferUsage.VERTEX,
        mappedAtCreation: true,
    });
    new Float32Array(frame.state.quad.getMappedRange()).set([
        -1, -1, 0, 1,
        1, -1, 1, 1,
        -1, 1, 0, 0,
        -1, 1, 0, 0,
        1, -1, 1, 1,
        1, 1, 1, 0,
    ]);
    frame.state.quad.unmap();
    frame.state.uniforms = device.createBuffer({
        size: 128,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    });
}
export function render(device, frame) {
    var p = frame.params || {};
    function num(v, fallback) {
        var n = Number(v);
        return Number.isFinite(n) ? n : fallback;
    }
    function col(c, fr, fg, fb) {
        var cc = c || {};
        return [num(cc.r, fr), num(cc.g, fg), num(cc.b, fb), 0];
    }
    var w = frame.output.width;
    var h = frame.output.height;
    var seconds = Number(frame.time) * 0.001;
    var phase = seconds * num(p.speed, 1) + num(p.timeOffset, 0);
    var data = new Float32Array(32);
    data.set([w, h, phase, num(p.seed, 42)], 0);
    data.set([num(p.lens, 0), 1, num(p.softness, 0.74), num(p.waveRate, 4.57)], 4);
    data.set([num(p.intensity, 1), num(p.blueSize, 0.15), num(p.ringSize, 0.34), num(p.fadeTop, 0)], 8);
    data.set([num(p.fadeBottom, 0), 0, 0, 0], 12);
    data.set(col(p.colorBlue, 0.004, 0.553, 1.0), 16);
    data.set(col(p.colorMid, 0.110, 0.365, 0.902), 20);
    data.set(col(p.colorCore, 0.047, 0.847, 1.0), 24);
    data.set(col(p.background, 0.012, 0.031, 0.055), 28);
    device.queue.writeBuffer(frame.state.uniforms, 0, data);
    var outputFormat = frame.output.format;
    if (frame.state.pipeline == null || frame.state.pipelineFormat !== outputFormat) {
        frame.state.pipeline = device.createRenderPipeline({
            layout: 'auto',
            vertex: {
                module: frame.state.module,
                entryPoint: 'vs_main',
                buffers: [{
                        arrayStride: 16,
                        attributes: [
                            { shaderLocation: 0, format: 'float32x2', offset: 0 },
                            { shaderLocation: 1, format: 'float32x2', offset: 8 },
                        ],
                    }],
            },
            fragment: {
                module: frame.state.module,
                entryPoint: 'fs_main',
                targets: [{ format: outputFormat }],
            },
            primitive: { topology: 'triangle-list' },
        });
        frame.state.pipelineFormat = outputFormat;
    }
    var encoder = device.createCommandEncoder();
    var pass = encoder.beginRenderPass({
        colorAttachments: [{
                view: frame.output.createView(),
                loadOp: 'clear',
                clearValue: { r: 0, g: 0, b: 0, a: 0 },
                storeOp: 'store',
            }],
    });
    pass.setPipeline(frame.state.pipeline);
    var bindGroup = device.createBindGroup({
        layout: frame.state.pipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: frame.state.uniforms } }],
    });
    pass.setBindGroup(0, bindGroup);
    pass.setVertexBuffer(0, frame.state.quad);
    pass.draw(6);
    pass.end();
    device.queue.submit([encoder.finish()]);
}
defineProperties(Effect, {
    speed: { type: 'number', label: 'Speed', defaultValue: 1, min: 0, max: 5, step: 0.05, control: 'slider' },
    timeOffset: { type: 'number', label: 'Time offset', defaultValue: 0, min: 0, max: 60, step: 0.1, control: 'slider' },
    intensity: { type: 'number', label: 'Intensity', defaultValue: 1, min: 0, max: 1, step: 0.01, control: 'slider' },
    blueSize: { type: 'number', label: 'Blue light size', defaultValue: 0.15, min: 0, max: 1, step: 0.01, control: 'slider' },
    ringSize: { type: 'number', label: 'Ring light size', defaultValue: 0.34, min: 0, max: 1, step: 0.01, control: 'slider' },
    softness: { type: 'number', label: 'Softness', defaultValue: 0.74, min: 0, max: 1.5, step: 0.01, control: 'slider' },
    waveRate: { type: 'number', label: 'Wave rate', defaultValue: 4.57, min: 0, max: 20, step: 0.01, control: 'slider' },
    lens: { type: 'number', label: 'Lens', defaultValue: 0, min: 0, max: 1, step: 0.01, control: 'slider' },
    seed: { type: 'number', label: 'Variation', defaultValue: 42, min: 0, max: 100, step: 1, control: 'slider' },
    fadeTop: { type: 'number', label: 'Top fade', defaultValue: 0, min: 0, max: 0.6, step: 0.01, control: 'slider' },
    fadeBottom: { type: 'number', label: 'Bottom fade', defaultValue: 0, min: 0, max: 0.6, step: 0.01, control: 'slider' },
    colorBlue: { type: 'color', label: 'Blue', defaultValue: { r: 0.004, g: 0.553, b: 1.0, a: 1 } },
    colorMid: { type: 'color', label: 'Mid', defaultValue: { r: 0.110, g: 0.365, b: 0.902, a: 1 } },
    colorCore: { type: 'color', label: 'Core', defaultValue: { r: 0.047, g: 0.847, b: 1.0, a: 1 } },
    background: { type: 'color', label: 'Background', defaultValue: { r: 0.012, g: 0.031, b: 0.055, a: 1 } },
});

export const manifest = {
  "isAnimated": true,
  "name": "Altenar Glow",
  "renderScaleAware": true,
  "usesMouse": false,
  "version": 3
}
