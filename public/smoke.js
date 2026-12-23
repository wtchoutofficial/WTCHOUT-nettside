// Now and then the ring lets go of some smoke. When a tongue of light flares out in the film, that very light is caught
// and carried on by a slow, curling wind up into the top corner, where it thins out. Same place, same moment, same colour.
{
const cv=document.getElementById('smoke'),film=document.getElementById('film');
const gl=cv.getContext('webgl2',{alpha:false,antialias:false});
if(gl&&gl.getExtension('EXT_color_buffer_float')){
 const vs=`#version 300 es
 in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`,head=`#version 300 es
 precision highp float;in vec2 v;out vec4 o;uniform sampler2D old,ring;uniform float asp,T,dt,H;uniform vec2 gate;uniform vec3 at;uniform float turn;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
`;
 const prog=f=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,head+f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'old'),0);gl.uniform1i(gl.getUniformLocation(p,'ring'),1);const c={};return{p,u:k=>c[k]??=gl.getUniformLocation(p,k)}};
 // q: heights of the screen, 0,0 in the middle of the ring
 const move=prog(`
 float psi(vec2 p){return n(p*2.1+vec2(0.,-T*.16))*.62+n(p*4.7+vec2(T*.13,9.))*.24+n(p*10.+vec2(3.,-T*.3))*.07;}
 void main(){vec2 q=vec2((v.x-at.x)*asp,v.y-at.y);float R=length(q)/at.z,e=.004;
  vec2 K=vec2(sign(q.x)*asp*.68,.72),w=normalize(K-q)*.135*smoothstep(.2,.42,R);
  vec2 c=vec2(psi(q+vec2(0,e))-psi(q-vec2(0,e)),psi(q-vec2(e,0))-psi(q+vec2(e,0)))/(2.*e);
  w+=c*.05*smoothstep(.3,.6,R);
  vec3 s=texture(old,v-w*dt/vec2(asp,1.)).rgb*exp(-dt*(.1+.1*smoothstep(.5,1.,R)));
  vec2 f=q/at.z;vec3 l=texture(ring,vec2(.5+f.x/1.4,.5-f.y/1.4)).rgb;float m=max(l.r,max(l.g,l.b)),a=atan(q.y,abs(q.x));
  float g=(q.x<0.?gate.x:gate.y)*smoothstep(.33,.39,R)*smoothstep(.5,.42,R)*smoothstep(.02,.3,a)*smoothstep(1.55,1.3,a);
  // the ring glides through its colours; the smoke turns with it
  float C=cos(turn),S=sin(turn);vec3 k=vec3(.57735);s=max(s*C+cross(k,s)*S+k*dot(k,s)*(1.-C),0.);
  s+=l*smoothstep(.03,.2,m)*g*dt;o=vec4(s,1.);}`);
 const show=prog(`void main(){vec3 c=texture(old,v).rgb;c=1.-exp(-c*1.25);
  vec2 q=vec2((v.x-at.x)*asp,v.y-at.y);c*=smoothstep(.34,.46,length(q)/at.z);
  o=vec4(c+(h(gl_FragCoord.xy+fract(T))-.5)/255.,1.);}`);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);for(const [k,x] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x);return t};
 gl.activeTexture(gl.TEXTURE1);const ring=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.activeTexture(gl.TEXTURE0);
 let w,h,buf=[0,1].map(()=>({t:tex(),f:gl.createFramebuffer()}));
 const wipe=()=>{for(const b of buf){gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.clear(gl.COLOR_BUFFER_BIT)}gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clear(gl.COLOR_BUFFER_BIT)};
 const fit=()=>{const k=Math.min(.6,900/Math.max(innerWidth,innerHeight));w=cv.width=Math.max(2,innerWidth*k|0);h=cv.height=Math.max(2,innerHeight*k|0);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,1);
  for(const b of buf){gl.bindTexture(gl.TEXTURE_2D,b.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.t,0)}wipe()};
 addEventListener('resize',fit);fit();

 // the film's own flares, in seconds: [round, side, from, to, strength]. Two rounds of 22 s, then again
 const flares=[[0,0,7.2,11.6,4.2],[0,1,18.6,21.9,7],[1,1,9.7,14.4,8]];
 const hue=f=>.19*Math.sin(6.283185*f/22);
 let round=0,was=0,alive=0;
 const open=(f,a,b)=>{const s=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};return s((f-a)/.9)*s((b-f)/.9)};
 // called by silk.js right after it has drawn the ring
 window.smoke=(source,dt)=>{const f=film.currentTime;if(f<was-5)round^=1;const turn=6.283185*(hue(f)-hue(was));was=f;
  if(document.body.dataset.view!=='home'){if(alive>0){alive=0;wipe()}return}
  const g=[0,0];for(const [r,side,a,b,s] of flares)if(r===round)g[side]+=s*open(f,a,b);
  const on=g[0]+g[1]>0;if(on)alive=11;else if(alive<=0)return;else if((alive-=dt)<=0)return wipe();
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,ring);if(on)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);gl.activeTexture(gl.TEXTURE0);
  const b=film.getBoundingClientRect(),T=performance.now()/1000%2000;
  const set=p=>{gl.useProgram(p.p);gl.uniform1f(p.u('asp'),innerWidth/innerHeight);gl.uniform1f(p.u('T'),T);gl.uniform3f(p.u('at'),(b.left+b.width/2)/innerWidth,1-(b.top+b.height/2)/innerHeight,b.height/innerHeight)};
  const k=Math.max(1,Math.ceil(dt/.034));set(move);gl.uniform1f(move.u('dt'),dt/k);gl.uniform1f(move.u('turn'),turn/k);gl.uniform2f(move.u('gate'),g[0],g[1]);
  for(let i=0;i<k;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,buf[1].f);gl.bindTexture(gl.TEXTURE_2D,buf[0].t);gl.drawArrays(gl.TRIANGLES,0,3);buf.reverse()}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,buf[0].t);set(show);gl.drawArrays(gl.TRIANGLES,0,3)};
}
}
