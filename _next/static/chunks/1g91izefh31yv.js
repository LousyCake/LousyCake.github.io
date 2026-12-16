(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76515,a=>{let b={disc:0,lobe:1,tail:2,node:3};function c(a){let b=a-.13,c=Math.max(0,a-.75)/.25;return .4-(b+Math.sqrt(b*b+.0016))*.5*.78+.035*Math.sin(Math.PI*Math.min(1,Math.max(0,b/.87)))-.1*c*c}function d(a){let b,c=Math.max(0,a-.7)/.3;return -.3+.14*((b=Math.min(1,Math.max(0,(a-0)/.6)))*b*(3-2*b))-.2*Math.pow(c,1.6)}function e(a,b,c,d){let e=Math.abs(a),f=c-1.9*e-1.6*(.4-b);return d*Math.pow(e,1.6)*(Math.sin(f)+.22*Math.sin(2*f-.6))+.3*d*Math.pow(e,4)*Math.sin(c-2.9*e-1.2)}let f=a=>c(a)-d(a),g=[{u:-1,v:.5,kind:b.disc,life:4.4,strands:5,spread:.2,rate:22,w:1,ribbon:.17},{u:1,v:.5,kind:b.disc,life:4.4,strands:5,spread:.2,rate:22,w:1,ribbon:.17},{u:-.55,v:0,kind:b.disc,life:2.9,strands:3,spread:.12,rate:10,w:.6,ribbon:.09},{u:.55,v:0,kind:b.disc,life:2.9,strands:3,spread:.12,rate:10,w:.6,ribbon:.09},{u:0,v:1,kind:b.tail,life:5,strands:4,spread:.08,rate:14,w:.85,ribbon:.07},{u:-1,v:1,kind:b.lobe,life:1,strands:2,spread:.05,rate:3,w:.35,ribbon:0},{u:1,v:1,kind:b.lobe,life:1,strands:2,spread:.05,rate:3,w:.35,ribbon:0}];a.s(["N",0,function(a,c=7){var d;let e=(d=c,()=>{d|=0;let a=Math.imul((d=d+0x6d2b79f5|0)^d>>>15,1|d);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}),g=[],h=[],i=(a,b,c,d,f)=>{g.push(a,b),h.push(e(),c,d,f)},j=f(0),k=Math.round(.76*a);for(let a=0;a<k;){let c,d,g=2*e()-1;if(e()>f(Math.abs(g))/j)continue;a++;let h=e(),k=.25*(Math.abs(g)>.88);h<.32?(c=1-.045*Math.pow(e(),2),d=.95+k):h<.52?(c=.045*Math.pow(e(),2),d=.7+k):(c=e(),d=.2+.18*e()),i(g,c,b.disc,.9+1.3*e(),d)}let l=Math.round(.07*a);for(let a=0;a<l;a++)i((e()-.5)*.16*(1-.5*e()),.08+.86*e(),b.disc,.9+e(),.5);let m=Math.round(.06*a);for(let a=0;a<m;a++)i(a%2?1:-1,Math.pow(e(),.8),b.lobe,.9+.9*e(),.75);let n=Math.round(.05*a);for(let a=0;a<n;a++){let a=Math.pow(e(),1.4);i(0,a,b.tail,.8+(1-a)*.8,.7*(1-.6*a))}let o=[0,.22,.46,.7,.88,1];for(let a=-6;a<=6;a++){let c=a/6.6;for(let a of o).55>e()&&i(c,a,b.node,2.2+1.4*e(),1)}let p=[],q=[],r=(a,b,c,d,f,g)=>{let h=e();p.push(a,b,c,d),q.push(h,f,0,g,h,f,0,g)};for(let a of o){let c=0===a||1===a;for(let d=0;d<64;d++)r(-1+2*d/64,a,-1+2*(d+1)/64,a,b.disc,c?1===a?1.35:1:.3)}for(let a=-6;a<=6;a++){let c=a/6.6;for(let a=0;a<10;a++)r(c,a/10,c,(a+1)/10,b.disc,.3)}for(let a=0;a<26;a++){let a=(Math.floor(13*e())-6)/6.6,c=o[1+Math.floor(4*e())],d=Math.max(-1,Math.min(1,a+(.5>e()?-1:1)*(1+Math.floor(2*e()))/6.6)),f=o[1+Math.floor(4*e())];if(c!==f)for(let e=0;e<8;e++){let g=e/8,h=(e+1)/8;r(a+(d-a)*g,c+(f-c)*g,a+(d-a)*h,c+(f-c)*h,b.disc,.22)}}for(let a of[-1,1])for(let c=0;c<12;c++)r(a,c/12,a,(c+1)/12,b.lobe,1);for(let a=0;a<30;a++)r(0,a/30,0,(a+1)/30,b.tail,.55*(1-a/40));return{points:new Float32Array(g),pointSeeds:new Float32Array(h),pointCount:g.length/2,lines:new Float32Array(p),lineSeeds:new Float32Array(q),lineCount:p.length/2}},"P",0,b,"k",0,function(a,b){let[c,d,e]=a,f=Math.cos(b.bank),g=Math.sin(b.bank),h=c*f+e*g,i=e*f-c*g,j=Math.cos(b.pitch),k=Math.sin(b.pitch),l=d*j-i*k,m=Math.cos(b.heading),n=Math.sin(b.heading),o=(m*l-n*h)*b.scale,p=(n*l+m*h)*b.scale,q=(i*j+d*k)*b.scale,r=7*b.scale,s=r/(r-(.3709204694129827*p+.9286646355765102*q));return[b.x+o*s,b.y+(.9286646355765102*p-.3709204694129827*q)*s,s]},"m",0,g,"y",0,function(a,f,g,h,i){if(g===b.lobe){let b=Math.sign(a)||1,c=b*(.105+.035*Math.sin(2.6*f))+b*(h-.5)*.02*(1-f),d=-.05*f*f+.02*f*Math.sin(1.3*i.time+1.7*b);return[c,.36+.19*f,d]}if(g===b.tail){let a=.05*f*Math.sin(.5*i.phase-3*f+1)+(h-.5)*.006,b=.05*f*Math.sin(i.phase-2.5*f)+e(.05,-.3,i.phase,i.amp);return[a,-.3-f,b]}let j=Math.abs(a),k=d(j)+(c(j)-d(j))*f,l=e(a,k,i.phase,i.amp);return[a-.5*Math.sign(a)*l*l,k,l]}])},2565,a=>{var b=a.i(76515);let c=`#version 300 es
precision highp float;
in vec2 aUV;
in vec4 aSeed; // rand, kind, size, brightness
uniform vec2 uView;
uniform float uDpr;
uniform vec2 uPos;
uniform float uHeading, uBank, uPitch, uScale;
uniform float uPhase, uAmp, uTime;
uniform float uDissolve, uAlpha, uIsLine;
out float vA;
out vec3 vC;

const float PI = 3.14159265;
const float TILT = 0.38;

float zF(float a) {
  float s = a - 0.13;
  float soft = (s + sqrt(s * s + 0.0016)) * 0.5;
  float hook = max(0.0, a - 0.75) / 0.25;
  return 0.4 - 0.78 * soft + 0.035 * sin(PI * clamp(s / 0.87, 0.0, 1.0)) - 0.1 * hook * hook;
}
float zB(float a) {
  float hook = max(0.0, a - 0.7) / 0.3;
  return -0.3 + 0.14 * smoothstep(0.0, 0.6, a) - 0.2 * pow(hook, 1.6);
}
float flapH(float x, float z) {
  float a = abs(x);
  float P = uPhase - 1.9 * a - 1.6 * (0.4 - z);
  return uAmp * pow(a, 1.6) * (sin(P) + 0.22 * sin(2.0 * P - 0.6)) + uAmp * 0.3 * pow(a, 4.0) * sin(uPhase - 2.9 * a - 1.2);
}

vec3 shape(vec2 uv, float kind, float rnd) {
  float u = uv.x, v = uv.y;
  if (kind > 0.5 && kind < 1.5) {
    float side = u < 0.0 ? -1.0 : 1.0;
    float x = side * (0.105 + 0.035 * sin(v * 2.6)) + side * (rnd - 0.5) * 0.02 * (1.0 - v);
    float z = 0.36 + 0.19 * v;
    float h = -0.05 * v * v + 0.02 * v * sin(uTime * 1.3 + side * 1.7);
    return vec3(x, z, h);
  }
  if (kind > 1.5 && kind < 2.5) {
    float z = -0.3 - 1.0 * v;
    float x = 0.05 * v * sin(uPhase * 0.5 - v * 3.0 + 1.0) + (rnd - 0.5) * 0.006;
    float h = 0.05 * v * sin(uPhase - v * 2.5) + flapH(0.05, -0.3);
    return vec3(x, z, h);
  }
  float a = abs(u);
  float z = zB(a) + (zF(a) - zB(a)) * v;
  float h = flapH(u, z);
  float x = u - sign(u) * 0.5 * h * h;
  return vec3(x, z, h);
}

void main() {
  float rnd = aSeed.x, kind = aSeed.y;
  vec3 L = shape(aUV, kind, rnd);
  // light: the slope of the wing under a light from ahead and above. As the flap wave
  // passes, a band of light travels across the surface.
  float slope = 0.0;
  if (kind < 0.5 || kind > 2.5) slope = (flapH(aUV.x + 0.04 * sign(aUV.x + 1e-4), L.y) - L.z) / 0.04;
  float light = 0.78 + 0.5 * clamp(-slope * 1.4, -0.6, 1.0);

  float cb = cos(uBank), sb = sin(uBank);
  float x1 = L.x * cb + L.z * sb;
  float h1 = L.z * cb - L.x * sb;
  float cp = cos(uPitch), sp = sin(uPitch);
  float z1 = L.y * cp - h1 * sp;
  float h2 = h1 * cp + L.y * sp;
  vec2 f = vec2(cos(uHeading), sin(uHeading));
  float X = (f.x * z1 - f.y * x1) * uScale;
  float Yp = (f.y * z1 + f.x * x1) * uScale;
  float H = h2 * uScale;
  float sy = Yp * cos(TILT) - H * sin(TILT);
  float depth = Yp * sin(TILT) + H * cos(TILT);
  float F = 7.0 * uScale;
  float k = F / (F - depth);
  vec2 sp2 = uPos + vec2(X, sy) * k;

  // dissolving (Contact): each particle lets go at its own moment and is carried back
  // along the path, spreading as it goes
  float d = clamp(uDissolve * 1.6 - rnd * 0.6, 0.0, 1.0);
  d = d * d * (3.0 - 2.0 * d);
  vec2 back = -f;
  vec2 side = vec2(-f.y, f.x);
  sp2 += back * d * d * uScale * (1.6 + 1.8 * rnd)
       + side * d * uScale * 0.55 * sin(rnd * 40.0 + uTime * 0.7 + aUV.x * 3.0);

  // colour: cyan rim at the leading edge, violet at the trailing edge, deep blue between
  vec3 cyan = vec3(0.56, 0.86, 0.96);
  vec3 blue = vec3(0.33, 0.47, 0.92);
  vec3 violet = vec3(0.6, 0.48, 0.96);
  vec3 c = mix(violet, blue, smoothstep(0.0, 0.45, aUV.y));
  c = mix(c, cyan, smoothstep(0.62, 1.0, aUV.y));
  if (kind > 0.5 && kind < 1.5) c = mix(cyan, blue, 0.35);
  if (kind > 1.5 && kind < 2.5) c = mix(blue, violet, aUV.y);
  if (kind > 2.5) c = mix(cyan, vec3(0.86, 0.93, 1.0), 0.45);
  c *= light;
  // a soft shimmer across the surface
  float tw = 0.82 + 0.18 * sin(uTime * (1.2 + rnd * 2.4) + rnd * 60.0);

  // small sizes (phones, small windows): the outline is what makes it a manta, so the
  // rim and the drawn edges get stronger and the particles do not shrink to dust
  float small = clamp((150.0 - uScale) / 60.0, 0.0, 1.0);
  float rim = smoothstep(0.6, 0.9, aSeed.w);
  float a = aSeed.w * uAlpha * tw * (1.0 + 0.55 * small * rim);
  // dissolving: every particle and line fades completely as it lets go, so at the end
  // only the wake is left
  if (uIsLine > 0.5) a *= 0.42 * (1.0 + 0.4 * small) * (1.0 - d) * (1.0 - d);
  else a *= pow(1.0 - d, 1.3);
  vA = a;
  vC = c;
  gl_Position = vec4(sp2 / uView * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
  gl_PointSize = max(aSeed.z * uDpr * k * clamp(uScale / 150.0, 0.85, 1.25), 1.3 * uDpr);
}
`,d=`#version 300 es
precision mediump float;
in float vA;
in vec3 vC;
uniform highp float uIsLine;
out vec4 o;
void main() {
  float a = vA;
  if (uIsLine < 0.5) {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    a *= smoothstep(1.0, 0.15, r);
  }
  o = vec4(vC * a, a * 0.55);
}
`,e=`#version 300 es
precision highp float;
in vec2 aP;
in vec3 aD; // alpha, hue (0 cyan … 1 violet), size (points) or across (-1…1, ribbons)
uniform vec2 uView;
uniform float uDpr;
out float vA;
out vec3 vC;
out float vX;
void main() {
  vX = aD.z;
  vec3 cyan = vec3(0.54, 0.86, 0.96);
  vec3 blue = vec3(0.36, 0.5, 0.93);
  vec3 violet = vec3(0.62, 0.5, 0.96);
  vC = aD.y < 0.5 ? mix(cyan, blue, aD.y * 2.0) : mix(blue, violet, aD.y * 2.0 - 1.0);
  vA = aD.x;
  gl_Position = vec4(aP / uView * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
  gl_PointSize = aD.z * uDpr;
}
`,f=`#version 300 es
precision mediump float;
in float vA;
in vec3 vC;
in float vX;
uniform float uPoints; // 0 lines, 1 points, 2 ribbons
out vec4 o;
void main() {
  float a = vA;
  if (uPoints > 1.5) {
    // a ribbon: soft across its width, brightest along its spine
    float x = 1.0 - vX * vX;
    a *= x * x;
  } else if (uPoints > 0.5) {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    a *= smoothstep(1.0, 0.0, r);
  }
  o = vec4(vC * a, a * 0.55);
}
`;var g=a.i(26401);function h(a,b,c){let d=(b,c)=>{let d=a.createShader(b);if(a.shaderSource(d,c),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(d)||"shader");return d},e=a.createProgram();if(a.attachShader(e,d(a.VERTEX_SHADER,b)),a.attachShader(e,d(a.FRAGMENT_SHADER,c)),a.linkProgram(e),!a.getProgramParameter(e,a.LINK_STATUS))throw Error(a.getProgramInfoLog(e)||"link");let f={},g=a.getProgramParameter(e,a.ACTIVE_UNIFORMS);for(let b=0;b<g;b++){let c=a.getActiveUniform(e,b);f[c.name]=a.getUniformLocation(e,c.name)}return{p:e,u:f}}a.s(["MantaRenderer",0,class{gl;canvas;opts;body;flow;geo;vaoPts;vaoLines;vaoFlowL;vaoFlowP;bufFlowL;bufFlowP;vaoFlowR;bufFlowR;bodyBufs=[];sim;raf=0;last=0;w=1;h=1;dpr=1;dprCap=1.5;show=0;wasShown=!1;visibleReported=!1;dirty=!0;slow=0;level=0;stillDone=!1;disposed=!1;stats={frames:0,ms:0,level:0,particles:0,lines:0,kind:"webgl"};constructor(a,b){var i;let j=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"high-performance"});if(!j)throw Error("no webgl2");this.gl=j,this.canvas=a,this.opts=b,this.body=h(j,c,d),this.flow=h(j,e,f);let k=window.matchMedia("(pointer: coarse)").matches,l=(i=window.innerWidth,k||i<760?{body:1e3,q:{particles:360,strands:.7,history:96},dpr:1.5}:i<1280?{body:1500,q:{particles:560,strands:.8,history:130},dpr:1.5}:{body:2100,q:{particles:820,strands:1,history:160},dpr:1.5});this.dprCap=l.dpr,this.sim=new g.f(l.q),this.setBody(l.body);let m=a=>{let b=j.createVertexArray();j.bindVertexArray(b),j.bindBuffer(j.ARRAY_BUFFER,a);let c=j.getAttribLocation(this.flow.p,"aP"),d=j.getAttribLocation(this.flow.p,"aD");return j.enableVertexAttribArray(c),j.vertexAttribPointer(c,2,j.FLOAT,!1,20,0),j.enableVertexAttribArray(d),j.vertexAttribPointer(d,3,j.FLOAT,!1,20,8),j.bindVertexArray(null),b};this.bufFlowL=j.createBuffer(),j.bindBuffer(j.ARRAY_BUFFER,this.bufFlowL),j.bufferData(j.ARRAY_BUFFER,this.sim.lineBuf.byteLength,j.DYNAMIC_DRAW),this.bufFlowP=j.createBuffer(),j.bindBuffer(j.ARRAY_BUFFER,this.bufFlowP),j.bufferData(j.ARRAY_BUFFER,this.sim.pointBuf.byteLength,j.DYNAMIC_DRAW),this.bufFlowR=j.createBuffer(),j.bindBuffer(j.ARRAY_BUFFER,this.bufFlowR),j.bufferData(j.ARRAY_BUFFER,this.sim.ribbonBuf.byteLength,j.DYNAMIC_DRAW),this.vaoFlowL=m(this.bufFlowL),this.vaoFlowP=m(this.bufFlowP),this.vaoFlowR=m(this.bufFlowR),a.addEventListener("webglcontextlost",this.onLost),this.resize()}onLost=a=>{a.preventDefault(),cancelAnimationFrame(this.raf),this.disposed=!0,this.canvas.dataset.lost=""};setBody(a){let c=this.gl;this.bodyBufs.forEach(a=>c.deleteBuffer(a)),this.bodyBufs=[],this.geo=(0,b.N)(a);let d=(a,b)=>{let d=c.createVertexArray();c.bindVertexArray(d);let e=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,e),c.bufferData(c.ARRAY_BUFFER,a,c.STATIC_DRAW);let f=c.getAttribLocation(this.body.p,"aUV");c.enableVertexAttribArray(f),c.vertexAttribPointer(f,2,c.FLOAT,!1,0,0);let g=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,g),c.bufferData(c.ARRAY_BUFFER,b,c.STATIC_DRAW);let h=c.getAttribLocation(this.body.p,"aSeed");return c.enableVertexAttribArray(h),c.vertexAttribPointer(h,4,c.FLOAT,!1,0,0),c.bindVertexArray(null),this.bodyBufs.push(e,g),d};this.vaoPts=d(this.geo.points,this.geo.pointSeeds),this.vaoLines=d(this.geo.lines,this.geo.lineSeeds)}resize(){this.w=window.innerWidth,this.h=window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,this.dprCap),this.canvas.width=Math.round(this.w*this.dpr),this.canvas.height=Math.round(this.h*this.dpr),this.sim.resize(this.w,this.h),this.dirty=!0,this.stillDone=!1}scrolled(a){Math.abs(a)>this.h||(this.sim.shift(.3*a),this.dirty=!0)}start(){this.raf||this.disposed||(this.last=performance.now(),this.raf=requestAnimationFrame(this.frame))}stop(){cancelAnimationFrame(this.raf),this.raf=0}frame=a=>{if(this.raf=0,this.disposed)return;if((this.level>=2||this.opts.isLowPower?.())&&a-this.last<40){this.raf=requestAnimationFrame(this.frame);return}let b=this.opts.getEnv(),c=Math.min(.25,(a-this.last)/1e3);this.last=a;let d=this.opts.isPaused(),e=b.show;e>.01&&!this.wasShown&&(this.opts.reduced||d?this.prerollStill(b,a):this.sim.enter(b),this.wasShown=!0),e<=.01&&this.show<.01&&this.wasShown&&(this.wasShown=!1,this.clear(),this.opts.onFrame?.(a,0,this.sim,0,!1));let f=!this.opts.reduced&&!d;if(e<=.01&&this.show<.003)this.show=0;else if(f){this.show+=(e-this.show)*(1-Math.exp(-(2.4*c)));let d=performance.now();this.sim.step(Math.min(c,.05),b,a),this.render(a,b),this.govern(performance.now()-d,c),this.opts.onFrame?.(a,Math.min(c,.05),this.sim,this.show,!0)}else{let c=+(e>.01);(c!==this.show||this.dirty)&&(this.show=c,this.opts.reduced&&c&&!this.stillDone&&this.prerollStill(b,a),this.render(a,b),this.opts.onFrame?.(a,0,this.sim,this.show,!1))}!this.visibleReported&&this.show>.5&&(this.visibleReported=!0,this.opts.onVisible?.(!0)),this.raf=requestAnimationFrame(this.frame)};prerollStill(a,b){let c=this.sim,d=c.clearSpot(a),e=c.pose;e.x=d.x,e.y=d.y,e.heading=1.06*Math.PI,c.speed=.5*e.scale,c.reset();let f={...a,avoid:[],focus:null,zone:{x0:0,y0:0,x1:1,y1:1},pointer:{x:-9999,y:-9999,active:!1,lastMove:0}},g=b-3200;for(let a=0;a<192;a++)g+=1e3/60,c.step(1/60,f,g);c.translate(d.x-e.x,d.y-e.y),this.stillDone=!0,this.dirty=!0}govern(a,b){if(this.stats.frames++,this.stats.ms=a,b>.024?this.slow+=b:this.slow=Math.max(0,this.slow-.5*b),this.slow>2&&this.level<2){this.slow=0,this.level++,this.stats.level=this.level;let a=1===this.level?{particles:420,strands:.7,history:70}:{particles:240,strands:.5,history:52};this.sim.setQuality(a),2===this.level&&(this.dprCap=1,this.resize())}}clear(){let a=this.gl;a.viewport(0,0,this.canvas.width,this.canvas.height),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)}render(a,b){let c=this.gl;if(this.dirty=!1,this.clear(),this.show<.003)return;let d=this.sim,e=Math.min(1,2.2*d.overText);d.build(a,this.show*(1-.5*e)),this.stats.particles=d.pointCount,this.stats.lines=d.lineCount/2,c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE);let f=this.flow;c.useProgram(f.p),c.uniform2f(f.u.uView,this.w,this.h),c.uniform1f(f.u.uDpr,this.dpr),d.ribbonCount&&(c.uniform1f(f.u.uPoints,2),c.bindBuffer(c.ARRAY_BUFFER,this.bufFlowR),c.bufferSubData(c.ARRAY_BUFFER,0,d.ribbonBuf,0,5*d.ribbonCount),c.bindVertexArray(this.vaoFlowR),c.drawArrays(c.TRIANGLES,0,d.ribbonCount)),d.lineCount&&(c.uniform1f(f.u.uPoints,0),c.bindBuffer(c.ARRAY_BUFFER,this.bufFlowL),c.bufferSubData(c.ARRAY_BUFFER,0,d.lineBuf,0,5*d.lineCount),c.bindVertexArray(this.vaoFlowL),c.drawArrays(c.LINES,0,d.lineCount)),d.pointCount&&(c.uniform1f(f.u.uPoints,1),c.bindBuffer(c.ARRAY_BUFFER,this.bufFlowP),c.bufferSubData(c.ARRAY_BUFFER,0,d.pointBuf,0,5*d.pointCount),c.bindVertexArray(this.vaoFlowP),c.drawArrays(c.POINTS,0,d.pointCount));let g=this.body,h=d.pose;c.useProgram(g.p),c.uniform2f(g.u.uView,this.w,this.h),c.uniform1f(g.u.uDpr,this.dpr),c.uniform2f(g.u.uPos,h.x,h.y),c.uniform1f(g.u.uHeading,h.heading),c.uniform1f(g.u.uBank,h.bank),c.uniform1f(g.u.uPitch,h.pitch),c.uniform1f(g.u.uScale,h.scale),c.uniform1f(g.u.uPhase,h.phase),c.uniform1f(g.u.uAmp,h.amp),c.uniform1f(g.u.uTime,h.time),c.uniform1f(g.u.uDissolve,d.dissolve),c.uniform1f(g.u.uAlpha,.92*this.show*(1-.62*e)),c.uniform1f(g.u.uIsLine,1),c.bindVertexArray(this.vaoLines),c.drawArrays(c.LINES,0,this.geo.lineCount),c.uniform1f(g.u.uIsLine,0),c.bindVertexArray(this.vaoPts),c.drawArrays(c.POINTS,0,this.geo.pointCount),c.bindVertexArray(null)}dispose(){this.stop(),this.disposed=!0,this.canvas.removeEventListener("webglcontextlost",this.onLost);let a=this.gl;this.bodyBufs.forEach(b=>a.deleteBuffer(b)),a.deleteBuffer(this.bufFlowL),a.deleteBuffer(this.bufFlowP),a.deleteBuffer(this.bufFlowR),a.deleteProgram(this.body.p),a.deleteProgram(this.flow.p)}}],2565)},26401,a=>{var b=a.i(76515);let c={work:{speed:1.18,flapHz:.4,amp:.3,turn:.85,spawn:1,spread:1,helix:0,network:0},about:{speed:.86,flapHz:.28,amp:.24,turn:.55,spawn:.7,spread:.9,helix:0,network:0},experience:{speed:1.36,flapHz:.44,amp:.31,turn:1,spawn:1,spread:.6,helix:1,network:0},capabilities:{speed:1,flapHz:.34,amp:.27,turn:.75,spawn:1.2,spread:1,helix:0,network:1},contact:{speed:.84,flapHz:.3,amp:.25,turn:.6,spawn:1.1,spread:1.3,helix:.15,network:.2}},d=2*Math.PI,e=a=>Math.atan2(Math.sin(a),Math.cos(a)),f=(a,b,c)=>Math.max(b,Math.min(c,a));a.s(["f",0,class{pose={x:0,y:0,heading:Math.PI,bank:0,pitch:0,scale:150,phase:0,amp:.3,time:0};speed=0;turnRate=0;params={...c.work};dissolve=0;overText=0;energy=0;compact=!1;target={x:0,y:0};targetT=0;recent=[];bestDist=1/0;stallT=0;targetAge=0;baseScale=150;depth=1;depthGoal=1;wanderSeed=100*Math.random();lastMode=null;curiosity=1;startle=0;startleAt=-1e9;glide=0;nextGlide=6;desiredS=Math.PI;view={w:1,h:1};rnd=Math.random;hist=b.m.map(()=>[]);emitAcc=b.m.map(()=>0);lastEmit=b.m.map(()=>[0,0]);prevVel={x:0,y:0};accel=0;P;pCount=0;deg=new Uint8Array(0);q;lineBuf;lineCount=0;pointBuf;pointCount=0;ribbonBuf;ribbonCount=0;constructor(a){this.q=a,this.P=new Float32Array(8*a.particles),this.lineBuf=new Float32Array(12e4),this.pointBuf=new Float32Array(5*a.particles),this.ribbonBuf=new Float32Array(3e4)}setQuality(a){this.q=a,this.pCount>a.particles&&(this.pCount=a.particles)}resize(a,b){this.view={w:a,h:b},this.compact=a<600&&b>a,this.baseScale=this.compact?f(.25*a,82,118):f(Math.min(.115*a,.2*b),82,180),this.pose.scale=this.baseScale*this.depth}enter(a){let{w:b,h:c}=this.view,d=this.clearSpot(a);this.pose.x=b+1.6*this.pose.scale,this.pose.y=f(d.y+(this.rnd()-.5)*c*.1,.15*c,.85*c),this.pose.heading=Math.atan2(d.y-this.pose.y,d.x-this.pose.x),this.desiredS=this.pose.heading,this.speed=this.params.speed*this.pose.scale*.8,this.target=d,this.targetT=8,this.recent=[d],this.bestDist=1/0,this.stallT=0,this.reset()}focusRect(a){if(!a.focus)return null;let b=Math.max(300,.3*this.view.w),c=.75*b;return[a.focus.x-b/2,a.focus.y-c/2,a.focus.x+b/2,a.focus.y+c/2]}obstacles(a){let b=this.focusRect(a);return b?a.avoid?.length?[...a.avoid,b]:[b]:a.avoid}overlapAt(a,b,c,d=1){if(!c?.length)return 0;let e=this.pose.scale,f=Math.abs(Math.cos(this.pose.heading)),g=Math.abs(Math.sin(this.pose.heading)),h=e*(.62*f+1.05*g)*d,i=e*(1.05*f+.62*g)*d,j=0;for(let d of c)j+=Math.max(0,Math.min(a+h,d[2])-Math.max(a-h,d[0]))*Math.max(0,Math.min(b+i,d[3])-Math.max(b-i,d[1]));return j/(4*h*i)}freeSpots(a){let{w:b,h:c}=this.view,d=a.zone,e=this.pose.scale,g=f(((a.density??0)-.25)/.2,0,1),h=this.compact?.55*e:e*(.95-.45*g),i=.9*e,j=[],k=this.obstacles(a),l=this.compact?6:14,m=this.compact?14:9;for(let e=0;e<l;e++)for(let f=0;f<m;f++){let g=h+(b-2*h)*(e+.5)/l,n=i+(c-2*i)*(f+.5)/m,o=g/b,p=n/c,q=o>=d.x0&&o<=d.x1&&p>=d.y0&&p<=d.y1,r=this.overlapAt(g,n,k,1.1);j.push({x:g,y:n,score:-(6*r)+(q?.3*(a.zoneWeight??1):0)})}return j}clearSpot(a){return this.freeSpots(a).sort((a,b)=>b.score-a.score)[0]??{x:.6*this.view.w,y:.4*this.view.h}}reset(){this.hist.forEach(a=>a.length=0),this.pCount=0,this.emitAcc=this.emitAcc.map(()=>0),this.lastEmit=b.m.map((a,b)=>{let[c,d]=this.emitterPos(b);return[c,d]}),this.prevVel={x:Math.cos(this.pose.heading)*this.speed,y:Math.sin(this.pose.heading)*this.speed}}translate(a,b){for(let c of(this.pose.x+=a,this.pose.y+=b,this.hist))for(let d of c)d.x+=a,d.y+=b;for(let c=0;c<this.pCount;c++)this.P[8*c]+=a,this.P[8*c+1]+=b;this.lastEmit=this.lastEmit.map(([c,d])=>[c+a,d+b])}testCourse=!1;testLeg=0;pickTarget(a){let{w:b,h:c}=this.view,d=this.pose;if(this.testCourse){let a=d.x<.5*b;this.testLeg++,this.target={x:b*(a?.84:.16),y:c*(this.testLeg%2?.38:.58)},this.targetT=30,this.targetAge=0,this.bestDist=1/0,this.stallT=0,this.depthGoal=1;return}let g=this.baseScale,h=Math.hypot(b,c)*(this.compact?.42:.4)*((a.zoneWeight??1)>1?.55:1),i=1.8*g,j={x:d.x,y:d.y},k=-1/0,l=this.obstacles(a);for(let b of this.freeSpots(a)){let c=Math.hypot(b.x-d.x,b.y-d.y);if(c<2*g)continue;let f=Math.cos(e(Math.atan2(b.y-d.y,b.x-d.x)-d.heading)),m=0;for(let a of this.recent)m+=Math.exp(-((b.x-a.x)**2+(b.y-a.y)**2)/(2*i*i));let n=0;if(l?.length){for(let a=1;a<=7;a++){let c=a/8;n+=this.overlapAt(d.x+(b.x-d.x)*c,d.y+(b.y-d.y)*c,l)}n/=7}let o=(a.zoneWeight??1)>1?.35:.9,p=b.score-6*n-Math.abs(c-h)/h+.2*f-o*m+.6*this.rnd();p>k&&(k=p,j={x:b.x,y:b.y})}this.target=j,this.recent.unshift(j),this.recent.length>5&&(this.recent.length=5),this.targetT=9+5*this.rnd(),this.targetAge=0,this.bestDist=1/0,this.stallT=0;let m=this.rnd();this.depthGoal=this.compact?m<.25?.88:m>.8?1.08:.96+.08*this.rnd():m<.3?.8+.08*this.rnd():m>.78?1.06+.08*this.rnd():.92+.12*this.rnd();let n=f(((a.density??0)-.18)/.25,0,1);this.depthGoal-=n*(this.depthGoal-(this.compact?.86:.8))*.85}step(a,b,g){this.testCourse&&(b={...b,avoid:[],focus:null,pointer:{x:-1e4,y:-1e4,active:!1,lastMove:0}});let h=this.pose;this.depth+=(this.depthGoal-this.depth)*(1-Math.exp(-(.22*a))),h.scale=this.baseScale*this.depth;let i=h.scale,j=c[b.mode],k=1-Math.exp(-(.9*a));for(let a of Object.keys(j))this.params[a]+=(j[a]-this.params[a])*k;this.dissolve+=(b.dissolve-this.dissolve)*(1-Math.exp(-(1.5*a)));let l=this.params,{w:m,h:n}=this.view;this.targetT-=a;let o=this.obstacles(b);b.mode!==this.lastMode?(this.lastMode=b.mode,this.targetT=Math.min(this.targetT,.3)):this.targetT>1&&this.targetAge>1.5&&o?.length&&this.overlapAt(this.target.x,this.target.y,o)>.08&&(this.targetT=.3),this.targetAge+=a;let p=Math.hypot(this.target.x-h.x,this.target.y-h.y);p<this.bestDist-.25*i?(this.bestDist=p,this.stallT=0):this.stallT+=a,(p<1.5*i||this.targetT<0||this.stallT>3)&&this.pickTarget(b);let q=this.target.x,r=Math.atan2(this.target.y-h.y,q-h.x);r+=.28*Math.sin(.23*h.time+this.wanderSeed)*Math.sin(.071*h.time+.3*this.wanderSeed);let s=l.speed*i*(this.compact?.9:1),t=f(Math.abs(b.scrollV??0)/1800,0,1);s*=1+.45*t;let u=b.pointer;if(u.active&&g-u.lastMove<2500){let b=u.x-h.x,c=u.y-h.y,d=Math.hypot(b,c),f=Math.atan2(c,b);if(Math.hypot(u.vx??0,u.vy??0)>900&&d<2.6*i&&g-this.startleAt>3500&&(this.startleAt=g,this.startle=1),d<1.5*i){let b=e(f+Math.PI-h.heading);r=h.heading+.9*b,s*=1.5,this.curiosity=Math.max(0,this.curiosity-.6*a)}else if(d<4.2*i&&this.curiosity>.2){let b=f+(e(h.heading-f)>0?.9:-.9);r=h.heading+e(r-h.heading)*(1-.3*this.curiosity)+.3*e(b-h.heading)*this.curiosity,this.curiosity=Math.max(0,this.curiosity-.12*a)}}else this.curiosity=Math.min(1,this.curiosity+.08*a);if(this.startle>.01){let b=Math.atan2(h.y-u.y,h.x-u.x);r=h.heading+e(r-h.heading)*(1-.7*this.startle)+.7*e(b-h.heading)*this.startle,s*=1+.9*this.startle,this.startle*=Math.exp(-(1.4*a))}let v=0;if(o?.length){v=this.overlapAt(h.x,h.y,o);let a=Math.max(1.4*i,1.1*this.speed),b=this.overlapAt(h.x+Math.cos(h.heading)*a,h.y+Math.sin(h.heading)*a,o);if(v>.02||b>.08){let c=this.overlapAt(h.x+Math.cos(h.heading-.7)*a,h.y+Math.sin(h.heading-.7)*a,o),d=this.overlapAt(h.x+Math.cos(h.heading+.7)*a,h.y+Math.sin(h.heading+.7)*a,o);if(b>Math.min(c,d)){let a=h.heading+(c<d?-.9:.9),g=f(Math.max(2*v,1.4*b),.25,.7);r=h.heading+e(r-h.heading)*(1-g)+e(a-h.heading)*g}}}this.overText+=(Math.min(1,v)-this.overText)*(1-Math.exp(-(3*a)));let w=Math.abs(Math.cos(h.heading)),x=Math.abs(Math.sin(h.heading)),y=f(((b.density??0)-.25)/.2,0,1),z=this.compact?.5*i:i*(.75+.45*x)*(1-.45*y),A=i*(.75+.45*w),B=h.x+Math.cos(h.heading)*this.speed*2.4,C=h.y+Math.sin(h.heading)*this.speed*2.4,D={x:0,y:0};for(let[a,b,c]of[[h.x,h.y,2],[B,C,.8]])a<z&&(D.x+=(z-a)/z*c),a>m-z&&(D.x-=(a-(m-z))/z*c),b<A&&(D.y+=(A-b)/A*c),b>n-A&&(D.y-=(b-(n-A))/A*c);let E=0;if(D.x||D.y){let a=Math.atan2(D.y,D.x);E=f(Math.hypot(D.x,D.y),0,1),r=h.heading+e(r-h.heading)*(1-E)+e(a-h.heading)*E,s*=1-.25*E}this.desiredS+=e(r-this.desiredS)*(1-Math.exp(-a*(2.2+2*E)));let F=e(this.desiredS-h.heading),G=l.turn*(1+.6*E),H=f(1.2*F,-G,G);this.turnRate+=(H-this.turnRate)*(1-Math.exp(-a*(1.4+1.2*E))),h.heading=e(h.heading+this.turnRate*a);let I=f(.4*this.turnRate,-.24,.24);h.bank+=(I-h.bank)*(1-Math.exp(-(1.8*a))),this.nextGlide-=a,this.glide<=0&&this.nextGlide<0&&.25>Math.abs(this.turnRate)&&this.speed>.85*s&&(this.glide=1.6+1.6*this.rnd(),this.nextGlide=7+8*this.rnd());let J=this.glide>0;J&&(this.glide-=a);let K=f((s-this.speed)/(.6*i),-1,1),L=l.amp*(.78+.42*Math.max(0,K))*(1-.3*Math.max(0,-K));J&&(L*=.22),h.amp+=(L-h.amp)*(1-Math.exp(-a*(J?1.2:.9)));let M=l.flapHz*(.85+.35*Math.max(0,K))*(J?.45:1);h.phase=(h.phase+a*M*d)%(1e3*d);let N=Math.max(0,Math.sin(h.phase-.6))*(J?.15:1);this.speed+=(1.6*N*(s-.55*this.speed)-this.speed*(J?.16:.35))*a,this.speed=f(this.speed,.3*i,2.2*i),h.pitch+=(f(-(.05*this.turnRate)+.05*Math.sin(h.phase-1.2)*(J?.2:1),-.12,.12)-h.pitch)*(1-Math.exp(-(2*a)));let O=Math.cos(h.heading)*this.speed,P=Math.sin(h.heading)*this.speed;h.x+=O*a,h.y+=P*a,h.time+=a;let Q=(O-this.prevVel.x)/Math.max(a,.001),R=(P-this.prevVel.y)/Math.max(a,.001);this.accel+=(Math.hypot(Q,R)-this.accel)*(1-Math.exp(-(3*a))),this.prevVel={x:O,y:P};let S=.75*f(this.accel/(.9*i),0,1)+.35*f(Math.abs(this.turnRate)/.7,0,1)+.4*t+.6*this.startle;this.energy+=(f(S,0,1)-this.energy)*(1-Math.exp(-(2.5*a))),this.emit(a,g,O,P,N),this.stepParticles(a,g)}shifted=0;shift(a){let b=1.1*this.pose.scale,c=-a,d=this.pose.y+c;c<0&&d<b||c>0&&d>this.view.h-b||(this.translate(0,c),this.shifted+=c)}emitterPos(a){let c=b.m[a];return(0,b.k)((0,b.y)(c.u,c.v,c.kind,.5,this.pose),this.pose)}emit(a,c,d,e,g){let h=this.pose.scale,i=this.params,j=this.energy,k=(.6+1.1*g)*(1+2.2*j)*(1-.55*this.dissolve);for(let l=0;l<b.m.length;l++){let m=b.m[l],[n,o]=this.emitterPos(l),[p,q]=this.lastEmit[l],r=(n-p)/Math.max(a,.001),s=(o-q)/Math.max(a,.001);this.lastEmit[l]=[n,o];let t=this.hist[l],u=t[0],v=m.life*(.8+.4*i.spread),w=Math.max(2.2,1.35*this.speed*v/this.q.history);for((!u||Math.hypot(n-u.x,o-u.y)>w||c-u.t>Math.max(90,1e3*v/this.q.history))&&(t.unshift({x:n,y:o,vx:.16*d+(r-d)*.12,vy:.16*e+(s-e)*.12,t:c,e:j,s:g,d:this.dissolve}),t.length>this.q.history&&(t.length=this.q.history));t.length&&(c-t[t.length-1].t)/1e3>m.life*(.8+.4*i.spread);)t.pop();for(this.emitAcc[l]+=a*m.rate*i.spawn*k;this.emitAcc[l]>=1;){this.emitAcc[l]-=1;let a=Math.atan2(s,r)+(.5>this.rnd()?-1:1)*(Math.PI/2)*(.6+.4*this.rnd()),c=this.rnd()<.06+.16*j,g=h*(c?.35+.45*this.rnd():.04+.14*this.rnd()),i=.08>this.rnd();this.spawn(n+(this.rnd()-.5)*3,o+(this.rnd()-.5)*3,.14*d+Math.cos(a)*g,.14*e+Math.sin(a)*g,(c?2.8:1.4)+2.4*this.rnd(),i?2.2+1.2*this.rnd():c?1.4+1.2*this.rnd():.8+1.1*this.rnd(),f(.15+.75*this.rnd()+.2*(m.kind===b.P.tail),0,1))}}if(this.dissolve>.02){let c=280*Math.pow(Math.sin(Math.PI*Math.min(1,this.dissolve)),.8)*a;for(;c>0&&(c>=1||this.rnd()<c);){c-=1;let a=2*this.rnd()-1,d=this.rnd(),[e,f]=(0,b.k)((0,b.y)(a,d,b.P.disc,.5,this.pose),this.pose),g=this.pose.heading+Math.PI+(this.rnd()-.5)*1.2,i=h*(.1+.35*this.rnd());this.spawn(e,f,Math.cos(g)*i,Math.sin(g)*i,2.4+3.2*this.rnd(),.8+1.4*this.rnd(),this.rnd())}}}spawn(a,b,c,d,e,f,g){let h=this.q.particles,i=8*(this.pCount<h?this.pCount++:Math.floor(this.rnd()*h)),j=this.P;j[i]=a,j[i+1]=b,j[i+2]=c,j[i+3]=d,j[i+4]=0,j[i+5]=e,j[i+6]=f,j[i+7]=g}stepParticles(a,b){let c=this.P,d=.001*b,e=Math.exp(-(.85*a)),f=this.pose.scale;for(let b=0;b<this.pCount;){let g=8*b;if(c[g+4]+=a,c[g+4]>=c[g+5]){let a=(this.pCount-1)*8;for(let b=0;b<8;b++)c[g+b]=c[a+b];this.pCount--;continue}let h=c[g],i=c[g+1],j=Math.sin(.006*i+.35*d)+Math.sin((h+i)*.0031-.21*d),k=Math.cos(.0055*h-.3*d)-Math.sin((h-i)*.0027+.17*d);c[g+2]=c[g+2]*e+j*f*.09*a,c[g+3]=c[g+3]*e+k*f*.09*a,c[g]+=c[g+2]*a,c[g+1]+=c[g+3]*a,b++}}build(a,c){let d=this.lineBuf,e=0,f=d.length/5,g=this.ribbonBuf,h=0,i=g.length/5,j=this.pose.scale,k=this.params,l=.001*a,m=this.q.strands,n=(a,b,c,g,h,i,j)=>{if(e+2>f)return;let k=5*e;d[k]=a,d[k+1]=b,d[k+2]=h,d[k+3]=j,d[k+4]=1,d[k+=5]=c,d[k+1]=g,d[k+2]=i,d[k+3]=j,d[k+4]=1,e+=2},o=(a,b,c,d,e)=>{let f=5*h;g[f]=a,g[f+1]=b,g[f+2]=c,g[f+3]=d,g[f+4]=e,h++},p=[],q=[],r=[],s=[],t=[];for(let d=0;d<b.m.length;d++){let e=b.m[d],f=this.hist[d];if(f.length<3)continue;let g=e.life*(.8+.4*k.spread)*1e3;p.length=q.length=r.length=s.length=t.length=0;let u=Math.max(8,this.q.history-1);for(let b=0;b<f.length;b++){let c=f[b],d=Math.max((a-c.t)/g,b/u),e=.9*(1-Math.exp(-((a-c.t)/1e3)/.9));p.push(c.x+c.vx*e),q.push(c.y+c.vy*e),r.push(Math.min(1,d))}for(let a=0;a<p.length;a++){let b=Math.max(0,a-1),c=Math.min(p.length-1,a+1),d=p[b]-p[c],e=q[b]-q[c],f=Math.hypot(d,e)||1;s.push(-e/f),t.push(d/f)}if(e.ribbon>0){let a=1.9*d,g=null;for(let d=0;d<p.length&&h+6<=i;d++){let h=r[d],i=f[d],m=Math.sin(5*h+.9*l+a)*j*.035*h,n=p[d]+s[d]*m,u=q[d]+t[d]*m,v=j*e.ribbon*.75*(.3+.95*Math.pow(h,.55))*Math.pow(1-h,.7)*(.7+.3*Math.sin(8*h-.9*l+a))*(.75+.85*i.e)*k.spread,w=c*e.w*.12*Math.pow(1-h,1.35)*Math.min(1,10*h)*(.8+.8*i.e)*(.75+.45*i.s)*(1-.35*i.d),x=Math.min(1,.08+.6*h+.25*(e.kind===b.P.tail)),y=n+s[d]*v,z=u+t[d]*v,A=n-s[d]*v,B=u-t[d]*v;if(g){let[a,b,c,d,e,f]=g;o(a,b,e,f,-1),o(c,d,e,f,1),o(y,z,w,x,-1),o(c,d,e,f,1),o(A,B,w,x,1),o(y,z,w,x,-1)}g=[y,z,A,B,w,x]}}let v=Math.max(1,Math.round(e.strands*m));for(let a=0;a<v;a++){let g=v>1?a/(v-1)*2-1:0,h=1.7*a+2.3*d,i=.65+.55*(.5+.5*Math.sin(3.1*h+.7)),m=Math.min(1,.1+a/Math.max(1,v-1)*.25+.35*(e.kind===b.P.tail)),o=0,u=0,w=0;for(let b=0;b<p.length;b++){let d=r[b],x=f[b],y=g*(e.spread*j*k.spread*Math.pow(d,.8)*(.8+.6*x.e))+Math.sin(7*d+1.1*l+h)*j*.05*d*k.spread;y+=k.helix*j*.16*Math.pow(d,.6)*Math.sin(16*d-2.4*l+a/v*Math.PI*2);let z=p[b]+s[b]*y,A=q[b]+t[b]*y,B=.8+.2*Math.sin(22*d-1.7*l+h),C=c*e.w*i*B*.72*Math.pow(1-d,1.6)*(.3+.7*Math.min(1,14*d))*(.26+.16*(1-Math.abs(g)))*(.75+.6*x.e)*(1-.35*x.d);b>0&&n(o,u,z,A,w,C,Math.min(1,m+.45*d)),o=z,u=A,w=C}}}let u=this.pointBuf,v=0,w=this.P,x=.55*j,y=k.network;for(let a=0;a<this.pCount;a++){let b=8*a,d=w[b+4]/w[b+5],e=w[b+6],f=c*Math.min(1,8*d)*Math.pow(1-d,1.3)*.58*(e>2?.55:1),g=5*v;u[g]=w[b],u[g+1]=w[b+1],u[g+2]=f,u[g+3]=Math.min(1,w[b+7]+.3*d),u[g+4]=e*(1+.35*y),v++}if(y>.02){let a=Math.min(v,420),b=this.deg.length>=a?this.deg:this.deg=new Uint8Array(2*a);b.fill(0,0,a);let c=0;for(let d=0;d<a&&c<700;d++){let e=u[5*d+2];if(e<.04||b[d]>=3||w[8*d+4]<.5)continue;let f=u[5*d],g=u[5*d+1];for(let h=d+1;h<a;h++){let a=u[5*h]-f;if(a>x||a<-x)continue;let i=u[5*h+1]-g;if(i>x||i<-x)continue;let j=Math.hypot(a,i);if(j>x||b[h]>=3||w[8*h+4]<.5)continue;let k=y*(1-j/x)*Math.min(e,u[5*h+2])*.45;if(!(k<.008)&&(n(f,g,u[5*h],u[5*h+1],k,k,.15),b[d]++,b[h]++,c++,b[d]>=3))break}}}this.lineCount=e,this.pointCount=v,this.ribbonCount=h}}])}]);})()