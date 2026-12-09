// 通用 WebGL2 / SDF 工具 ( 取自 bindo.la 的擲筊展示, 與場景無關, 其他頁面可直接 import ). 整體用法見 ./stage.js 檔頭
/* 共用 GLSL. 場景提供兩段:
 - map: 定義 `vec2 map(vec3 p)` ( 距離, 材質 id ), 以及它用到的形狀函數
 - render: 定義 `vec3 render(vec3 ro, vec3 rd)`
 組合順序: HEAD -> 場景 map -> MARCH -> 場景 render -> MAIN */

var HEAD = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uCamTarget;
uniform int uMode;
uniform vec3 uBodyPos[8];   // 形狀原點 ( 世界座標 )
uniform mat3 uBodyRot[8];   // world -> 形狀座標
uniform vec4 uBodyInfo[8];  // 各場景自訂 ( 例如硬幣種類 )
uniform int uCount;         // 目前有效的物體數
out vec4 outColor;

int gSteps = 0;
float gPix = 0.001;         // 一個像素對應的視角 ( 弧度 ), 給描邊用
// 變形過的 SDF ( 例如彎曲 ) 距離不精確, 前進時要打折; AO / 陰影則用原值, 否則會偏暗
float gWarpK = .8;
int gShadowSteps = 72;      // 場景可調低以換取效能

/* ===== SDF 基本形 ===== */
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.);
}
float sdRoundBox(vec3 p, vec3 b, float r) { return sdBox(p, b - r) - r; }
float sdEllipsoid(vec3 p, vec3 r) {
  float k0 = length(p / r), k1 = length(p / (r * r));
  return k0 * (k0 - 1.) / k1;
}
// 直立圓柱, 半徑 r, 半高 h
float sdCyl(vec3 p, float r, float h) {
  vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h);
  return min(max(d.x, d.y), 0.) + length(max(d, 0.));
}
float sdTorus(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.);
  return length(pa - ba * h) - r;
}
// 平滑聯集 / 交集: 讓形狀之間自然融合
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k * .25;
}
float smax(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return max(a, b) + h * h * k * .25;
}
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec2 opU(vec2 a, vec2 b) { return a.x < b.x ? a : b; }

/* ===== 雜訊 ===== */
float hash1(float n) { return fract(sin(n) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}
float noise3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3. - 2. * f);
  float n = i.x + i.y * 157. + 113. * i.z;
  return mix(mix(mix(hash1(n), hash1(n + 1.), f.x), mix(hash1(n + 157.), hash1(n + 158.), f.x), f.y),
             mix(mix(hash1(n + 113.), hash1(n + 114.), f.x), mix(hash1(n + 270.), hash1(n + 271.), f.x), f.y), f.z);
}
float fbm2(vec2 p) {
  float v = 0., a = .5;
  for(int i = 0; i < 4; i++) { v += a * noise2(p); p *= 2.03; a *= .5; }
  return v;
}
`;

var MARCH = `
/* ===== Ray marching =====
 回傳 vec4(t, 材質 id, 描邊強度, -)
 描邊: 記錄光線途中最貼近 "其他物體" 的程度 ( 以像素計 ), 擦邊而過 = 輪廓 */
vec4 march(vec3 ro, vec3 rd, float tmax, bool edge) {
  float t = 0.01, minE = 1e9, minId = -1.;
  for(int i = 0; i < 220; i++) {
    gSteps++;
    vec2 h = map(ro + rd * t);
    if(h.x < 0.0004 * t + 0.0002) {
      float e = minId != h.y ? 1. - smoothstep(1., 2.2, minE) : 0.;
      return vec4(t, h.y, edge ? e : 0., 0.);
    }
    float stp = h.x;
    if(edge) {
      float e = h.x / (t * gPix);
      if(e < minE) { minE = e; minId = h.y; }
      // 貼近輪廓時放慢腳步, 否則最小值取樣太稀, 線會變成虛線
      if(e < 4.) stp *= .4;
    }
    t += stp;
    if(t > tmax) break;
  }
  return vec4(-1., 0., edge ? 1. - smoothstep(1., 2.2, minE) : 0., 0.);
}

vec3 calcNormal(vec3 p) {
  const vec2 e = vec2(1., -1.) * 0.0006;
  return normalize(
    e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x +
    e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}

// 軟陰影: 沿光線前進, 記錄 "差點撞到" 的程度 k * h / t
// ( 不用 iq 的 improved 版: 它依賴相鄰兩步推估最近點, 對變形過的 SDF 會出現網狀雜紋 )
float softShadow(vec3 ro, vec3 rd, float k, float tmax) {
  float res = 1., t = 0.02;
  gWarpK = .9;
  for(int i = 0; i < gShadowSteps; i++) {
    float h = map(ro + rd * t).x;
    res = min(res, k * h / t);
    t += clamp(h, 0.012, 0.3);
    if(res < 0.001 || t > tmax) break;
  }
  gWarpK = .8;
  res = clamp(res, 0., 1.);
  return res * res * (3. - 2. * res);
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0., sca = 1.;
  gWarpK = 1.;
  for(int i = 0; i < 5; i++) {
    float h = 0.01 + 0.14 * float(i) / 4.;
    occ += (h - map(p + n * h).x) * sca;
    sca *= 0.9;
  }
  gWarpK = .8;
  return clamp(1. - 2.5 * occ, 0., 1.);
}
`;

var MAIN = `
void main() {
  vec2 uv = (2. * gl_FragCoord.xy - uRes) / uRes.y;
  const float FOCAL = 2.2;
  gPix = 2. / (uRes.y * FOCAL);
  vec3 ww = normalize(uCamTarget - uCamPos);
  vec3 uu = normalize(cross(ww, vec3(0, 1, 0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + FOCAL * ww);
  vec3 ro = uCamPos;
  vec3 col;
  if(uMode == 0) {
    col = render(ro, rd);
  } else {
    vec4 h = march(ro, rd, 60., false);
    if(uMode == 1) {
      float s = float(gSteps) / 140.;
      col = clamp(vec3(s * 2., s * 2. - .5, 1. - s * 3.), 0., 1.);
    } else {
      col = h.x < 0. ? vec3(0.) : calcNormal(ro + rd * h.x) * .5 + .5;
    }
  }
  outColor = vec4(col, 1.);
}
`;

export function buildShader(scene) {
  return HEAD + scene.map + MARCH + scene.render + MAIN;
}

export var VS = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0., 1.); }
`;
