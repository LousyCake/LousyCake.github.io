(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,53140,a=>{"use strict";let b=`#version 300 es
in vec2 aPos;
out vec2 vUv;
uniform vec4 uRect; // x, y, w, h in clip space
void main() {
  vUv = aPos * 0.5 + 0.5;
  vec2 p = uRect.xy + (aPos * 0.5 + 0.5) * uRect.zw;
  gl_Position = vec4(p, 0.0, 1.0);
}`,c=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uA;
uniform sampler2D uB;
uniform vec2 uAspA;   // image aspect correction (cover) for A and B
uniform vec2 uAspB;
uniform float uMix;   // 0 → A, 1 → B
uniform float uReveal;
uniform vec2 uVel;    // pointer velocity, normalised
uniform float uTime;
out vec4 o;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec2 cover(vec2 uv, vec2 asp) { return (uv - 0.5) * asp + 0.5; }

vec3 sampleImg(sampler2D t, vec2 uv, vec2 asp, vec2 bend) {
  vec2 a = cover(uv, asp);
  float r = texture(t, a + bend * 1.0).r;
  float g = texture(t, a).g;
  float b = texture(t, a - bend * 1.0).b;
  return vec3(r, g, b);
}

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  // velocity bends the plane: the middle lags behind the edges
  float sag = sin(uv.y * 3.14159) ;
  vec2 bendUv = uv - vec2(uVel.x * 0.06 * sag, uVel.y * 0.04 * sin(uv.x * 3.14159));
  vec2 split = uVel * 0.012;

  float n = vnoise(uv * 6.0 + uTime * 0.2) * 0.65 + vnoise(uv * 17.0) * 0.35;
  // switching: a displaced threshold sweeps from one image to the next
  float k = 1.0 - smoothstep(uMix * 1.24 - 0.12, uMix * 1.24, n * 0.6 + (1.0 - uv.y) * 0.4);
  vec2 disp = vec2(0.0, (n - 0.5) * 0.08 * (1.0 - abs(uMix * 2.0 - 1.0)));
  vec3 ca = sampleImg(uA, bendUv + disp, uAspA, split);
  vec3 cb = sampleImg(uB, bendUv - disp, uAspB, split);
  vec3 col = mix(cb, ca, k);

  // reveal from the centre through noise
  float d = length((uv - 0.5) * vec2(1.0, 0.8));
  float edge = uReveal * 1.05 - d - (n - 0.5) * 0.25;
  float a = smoothstep(0.0, 0.04, edge);
  o = vec4(col * a, a);
}`;a.s(["ProjectLens",0,class{canvas;gl;prog;u;tex;asp;raf;alive;x;y;tx;ty;vx;vy;reveal;revealTo;cur;prev;mix;t0;constructor(a,d){this.canvas=a,this.u={},this.tex=[],this.asp=[],this.raf=0,this.alive=!0,this.x=0,this.y=0,this.tx=0,this.ty=0,this.vx=0,this.vy=0,this.reveal=0,this.revealTo=0,this.cur=0,this.prev=0,this.mix=1,this.t0=performance.now(),this.frame=a=>{this.raf=0;let b=this.gl,c=this.canvas.clientWidth,d=this.canvas.clientHeight,e=this.x,f=this.y;this.x+=(this.tx-this.x)*.14,this.y+=(this.ty-this.y)*.14,this.vx+=((this.x-e)/40-this.vx)*.25,this.vy+=((this.y-f)/40-this.vy)*.25,this.reveal+=(this.revealTo-this.reveal)*.09,this.mix=Math.min(1,this.mix+.035),b.viewport(0,0,this.canvas.width,this.canvas.height),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT);let g=this.tex[this.cur];if(g&&this.reveal>.004){let e=this.tex[this.prev]??g,f=Math.max(300,.3*c),h=.75*f,i=(this.x-f/2)/c*2-1,j=1-(this.y+h/2)/d*2;b.useProgram(this.prog),b.uniform4f(this.u.uRect,i,j,f/c*2,h/d*2);let k=a=>{let[b,c]=this.asp[a]??[1,1],d=b/c,e=f/h;return d>e?[e/d,1]:[1,d/e]};b.activeTexture(b.TEXTURE0),b.bindTexture(b.TEXTURE_2D,g),b.uniform1i(this.u.uA,0),b.activeTexture(b.TEXTURE1),b.bindTexture(b.TEXTURE_2D,e),b.uniform1i(this.u.uB,1),b.uniform2fv(this.u.uAspA,k(this.cur)),b.uniform2fv(this.u.uAspB,k(this.prev)),b.uniform1f(this.u.uMix,this.mix),b.uniform1f(this.u.uReveal,this.reveal),b.uniform2f(this.u.uVel,Math.max(-1,Math.min(1,this.vx)),Math.max(-1,Math.min(1,this.vy))),b.uniform1f(this.u.uTime,(a-this.t0)/1e3),b.drawArrays(b.TRIANGLE_STRIP,0,4)}.002>Math.abs(this.revealTo-this.reveal)&&.3>Math.abs(this.tx-this.x)&&.3>Math.abs(this.ty-this.y)&&this.mix>=1&&.002>Math.abs(this.vx)||this.kick()};let e=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0});if(!e)throw Error("webgl2 unavailable");this.gl=e;let f=(a,b)=>{let c=e.createShader(a);if(e.shaderSource(c,b),e.compileShader(c),!e.getShaderParameter(c,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(c)||"shader");return c},g=e.createProgram();if(e.attachShader(g,f(e.VERTEX_SHADER,b)),e.attachShader(g,f(e.FRAGMENT_SHADER,c)),e.bindAttribLocation(g,0,"aPos"),e.linkProgram(g),!e.getProgramParameter(g,e.LINK_STATUS))throw Error(e.getProgramInfoLog(g)||"link");for(let a of(this.prog=g,["uRect","uA","uB","uAspA","uAspB","uMix","uReveal","uVel","uTime"]))this.u[a]=e.getUniformLocation(g,a);let h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),d.forEach((a,b)=>this.load(a.src,b)),this.resize()}load(a,b){let c=this.gl;this.tex[b]=null,this.asp[b]=[1,1];let d=new Image;d.decoding="async",d.onload=()=>{if(!this.alive)return;let a=c.createTexture();c.bindTexture(c.TEXTURE_2D,a),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,d),c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),this.tex[b]=a,this.asp[b]=[d.naturalWidth||1600,d.naturalHeight||1e3]},d.src=a}resize(){let a=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(this.canvas.clientWidth*a),this.canvas.height=Math.round(this.canvas.clientHeight*a)}move(a,b){this.tx=a,this.ty=b,this.reveal<.01&&(this.x=a,this.y=b),this.kick()}show(a){a!==this.cur&&(this.prev=this.cur,this.cur=a,this.mix=this.reveal>.05?0:1),this.revealTo=1,this.kick()}hide(){this.revealTo=0,this.kick()}kick(){!this.raf&&this.alive&&(this.raf=requestAnimationFrame(this.frame))}frame;dispose(){this.alive=!1,cancelAnimationFrame(this.raf)}}])}]);