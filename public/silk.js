// The ring is a film. Here it is drawn through a soft, invisible cloth that the pointer (or a finger) pulls on:
// the light is dragged along, swirls a little and glides back. Without WebGL2 the plain film simply plays.
{
const film=document.getElementById('film'),cv=document.getElementById('silk');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const file=film.canPlayType('video/mp4; codecs="avc1.64001f"')?'ring.mp4':'ring.webm';
const play=()=>{if(!calm)film.play().catch(()=>{})};
// the browser pauses the film while the page is hidden (another app, a locked phone, a covered window) and leaves it paused:
// start it again as soon as the page is seen, on a touch, and check now and then in case it still stands
const wake=()=>{if(film.src&&film.paused&&!document.hidden)play()};
document.addEventListener('visibilitychange',wake);for(const e of['pageshow','focus','pointerdown'])addEventListener(e,wake);
film.addEventListener('pause',()=>setTimeout(wake,300));setInterval(wake,2000);
// a blob, so the canvas is allowed to read the picture
fetch(file).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{film.src=URL.createObjectURL(b);play();if(!calm)start()}).catch(()=>{film.src=file;play()});

function start(){
 const gl=cv.getContext('webgl2',{alpha:false,antialias:false});if(!gl)return;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,`#version 300 es
 in vec2 a;out vec2 v;void main(){v=vec2(a.x,-a.y)*.7+.5;gl_Position=vec4(a,0,1);}`));
 gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 v;out vec4 o;uniform sampler2D film,cloth;uniform vec3 m;uniform vec3 s;uniform vec3 ca,cb;uniform float ct;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 void main(){
  // s = reach, sway, time: tongues of light stretch outwards, slowly wandering round the ring
  vec2 q=v-.5;float R=length(q),a=atan(q.y,q.x);
  float w=.5+.22*sin(a*2.+s.z*.31)+.17*sin(a*3.-s.z*.43+1.7)+.11*sin(a*5.+s.z*.57+R*9.);
  float out_=smoothstep(.2,.55,R)*(s.x*(.02+.36*w*w*1.3)+s.y*.25);
  float turn=s.x*.22*sin(s.z*.37+R*7.)*smoothstep(.22,.6,R);
  q*=1.-clamp(out_,0.,.5);q=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*q;vec2 u=q+.5;
  vec2 d=texture(cloth,v).xy;vec3 c=vec3(0.);
  for(int i=0;i<5;i++)c+=texture(film,u-d*(.72+.14*float(i))).rgb; // a short smear along the pull keeps it silky
  c/=5.;
  // the faintest light: smooth away what the film's compression leaves behind, and let it sink into black without an edge
  float k0=max(c.r,max(c.g,c.b)),dark=1.-smoothstep(.1,.26,k0);
  if(dark>0.&&R<.62){float j=h(gl_FragCoord.xy+fract(s.z)*61.)*6.2832;vec3 b=vec3(0.);for(int i=0;i<14;i++){float f=float(i),q1=sqrt((f+.5)/14.)*.026;b+=texture(film,u-d+q1*vec2(cos(f*2.4+j),sin(f*2.4+j))).rgb;}c=mix(c,b/14.,dark);}
  float k=max(c.r,max(c.g,c.b));c*=smoothstep(0.,.085,k)*(1.-smoothstep(.36,.5,R)*dark*(1.-min(1.,s.x*1.5)));float r=distance(v,m.xy);c*=1.+m.z*.2*exp(-r*r*38.)+min(length(d),.12);
  // the song's own colours: the brightest threads stay near white, the rest is lit by two colours that wander round the ring
  if(ct>.001){float hi=max(c.r,max(c.g,c.b)),pale=hi>0.?min(c.r,min(c.g,c.b))/hi:0.;float g=smoothstep(.2,.8,.5+.34*sin(a+s.z*.21+R*5.)+.2*sin(a*2.-s.z*.17+1.3));
   vec3 t=mix(ca,cb,g);c=mix(c,hi*mix(t,vec3(1.),smoothstep(.35,1.,pale)*.75),ct);}
  c*=1.-smoothstep(.4,.68,R);o=vec4(c+(h(gl_FragCoord.xy+fract(s.z)*17.)+h(gl_FragCoord.yx+fract(s.z)*29.+3.)-1.)/255.*step(.0015,k),1.);}`));
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 const tex=u=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const [k,x] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x)};
 tex(0);tex(1);gl.uniform1i(gl.getUniformLocation(p,'film'),0);gl.uniform1i(gl.getUniformLocation(p,'cloth'),1);const um=gl.getUniformLocation(p,'m'),us=gl.getUniformLocation(p,'s'),[ua,ub,ut]=['ca','cb','ct'].map(n=>gl.getUniformLocation(p,n));
 let A=[1,1,1],B=[1,1,1],mixed=0;

 // the cloth: N×N points with a pull d and a speed s
 const N=56,n=N*N*2,d=new Float32Array(n);let s=new Float32Array(n),s2=new Float32Array(n);
 let x=.5,y=.5,tx=.5,ty=.5,near=0,want=0,seen=false,last=0,shown=-1;
 const at=e=>{const r=film.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;if(!seen){x=tx;y=ty;seen=true}want=1};
 addEventListener('pointermove',at,{passive:true});addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){seen=false;at(e)}},{passive:true});
 const away=()=>{want=0};document.documentElement.addEventListener('pointerleave',away);addEventListener('pointerup',e=>e.pointerType==='touch'&&away());addEventListener('pointercancel',away);

 function frame(now){requestAnimationFrame(frame);const real=Math.min(.25,(now-last)/1000),dt=Math.min(.04,real);last=now;if(document.hidden||film.readyState<2)return;
  const k=1-Math.exp(-dt*11),ox=x,oy=y;x+=(tx-x)*k;y+=(ty-y)*k;near+=(want-near)*(1-Math.exp(-dt*3));
  let vx=(x-ox)/(dt||.016),vy=(y-oy)/(dt||.016);const sp=Math.hypot(vx,vy),mx=1.6;if(sp>mx){vx*=mx/sp;vy*=mx/sp}
  const slow=Math.exp(-dt*2.4),back=Math.exp(-dt*1.25);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=(j*N+i)*2,gx=(i+.5)/N-x,gy=(j+.5)/N-y,f=Math.exp(-(gx*gx+gy*gy)*46)*dt*3.4;
   const L=i?q-2:q,R=i<N-1?q+2:q,U=j?q-N*2:q,D=j<N-1?q+N*2:q;
   for(let c=0;c<2;c++)s2[q+c]=(s[q+c]*.8+(s[L+c]+s[R+c]+s[U+c]+s[D+c])*.05)*slow;
   s2[q]+=vx*f;s2[q+1]+=vy*f;
   d[q]=(d[q]+s2[q]*dt)*back;d[q+1]=(d[q+1]+s2[q+1]*dt)*back;}
  [s,s2]=[s2,s];
  try{if(film.currentTime!==shown){shown=film.currentTime;gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,film)}}catch(e){cv.remove();return}
  gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,N,N,0,gl.RG,gl.FLOAT,d);
  gl.uniform3f(um,x,y,near);const S=window.ringSound||{reach:0,sway:0};gl.uniform3f(us,S.reach,S.sway,now/1000%3600);
  const T=window.ringTint,e=1-Math.exp(-real*2.6);if(T){if(mixed<.02){A=[...T[0]];B=[...T[1]]}for(let c=0;c<3;c++){A[c]+=(T[0][c]-A[c])*e;B[c]+=(T[1][c]-B[c])*e}}mixed+=((T?1:0)-mixed)*e;gl.uniform3f(ua,...A);gl.uniform3f(ub,...B);gl.uniform1f(ut,mixed);
  gl.drawArrays(gl.TRIANGLES,0,3);if(window.smoke)window.smoke(cv,real);if(!cv.classList.contains('on'))cv.classList.add('on');
  cv.pull=d.reduce((a,b)=>Math.max(a,Math.abs(b)),0);
 }
 requestAnimationFrame(frame);
}
}
