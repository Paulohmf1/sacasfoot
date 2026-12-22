// Real WebGL geometry, self-contained and deliberately stylized. No 3D likeness claim.
function makePress3D52(canvas,fail){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:false});
 if(!gl){fail('WebGL indisponível neste dispositivo. A cena 2D continua disponível.');return null}
 const vs='attribute vec3 p;attribute vec3 n;attribute vec2 uv;uniform mat4 mvp;uniform mat4 model;varying vec3 normal;varying vec2 tex;void main(){gl_Position=mvp*vec4(p,1.);normal=normalize(mat3(model)*n);tex=uv;}';
 const fs='precision mediump float;varying vec3 normal;varying vec2 tex;uniform vec3 color;uniform bool photo;uniform sampler2D img;void main(){float l=.45+.55*max(0.,dot(normalize(normal),normalize(vec3(-.4,.9,.7))));vec4 c=photo?texture2D(img,tex):vec4(color,1.);gl_FragColor=vec4(c.rgb*l,1.);}';
 function shader(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
 const loc={};for(const name of ['p','n','uv'])loc[name]=gl.getAttribLocation(prog,name);for(const name of ['mvp','model','color','photo','img'])loc[name]=gl.getUniformLocation(prog,name);
 // six independently normaled, textured faces; all positions are world-space geometry.
 const faces=[
 [[0,0,1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[0,0,-1],[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],
 [[1,0,0],[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[-1,0,0],[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],
 [[0,1,0],[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[[0,-1,0],[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]
 ];
 const verts=[];for(const [n,...q] of faces)for(const i of [0,1,2,0,2,3])verts.push(...q[i].map(v=>v*.5),...n,...[[0,0],[1,0],[1,1],[0,1]][i]);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
 for(const [a,size,off] of [['p',3,0],['n',3,12],['uv',2,24]]){gl.enableVertexAttribArray(loc[a]);gl.vertexAttribPointer(loc[a],size,gl.FLOAT,false,32,off)}
 const identity=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 const mult=(a,b)=>{const c=Array(16).fill(0);for(let j=0;j<4;j++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)c[j*4+i]+=a[k*4+i]*b[j*4+k];return c};
 const trans=(x,y,z)=>{const a=identity();a[12]=x;a[13]=y;a[14]=z;return a};
 const scale=(x,y,z)=>{const a=identity();a[0]=x;a[5]=y;a[10]=z;return a};
 const ry=a=>[Math.cos(a),0,-Math.sin(a),0,0,1,0,0,Math.sin(a),0,Math.cos(a),0,0,0,0,1];
 const rz=a=>[Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1,0,0,0,0,1];
 const norm=v=>{const n=Math.hypot(...v)||1;return v.map(x=>x/n)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function look(eye,target){const z=norm(eye.map((x,i)=>x-target[i])),x=norm(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]}
 function perspective(aspect){const f=1/Math.tan(.64/2),near=.1,far=50;return [f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]}
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([60,60,60,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 let vp,ready=false,photoSequence=0;
 function setPhoto(src){const seq=++photoSequence;ready=false;if(!src)return;const photo=new Image;photo.onload=()=>{if(seq!==photoSequence)return;gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);ready=true};photo.src=src}
 const box=(color,x,y,z,sx,sy,sz,rot=0,angle=0,photo=false,parent=identity())=>{let m=mult(parent,mult(trans(x,y,z),mult(ry(rot),mult(rz(angle),scale(sx,sy,sz)))));gl.uniformMatrix4fv(loc.mvp,false,new Float32Array(mult(vp,m)));gl.uniformMatrix4fv(loc.model,false,new Float32Array(m));gl.uniform3fv(loc.color,color);gl.uniform1i(loc.photo,photo&&ready?1:0);gl.drawArrays(gl.TRIANGLES,0,36)};
 const dark=[.06,.075,.09],silver=[.25,.28,.3],gold=[1,.76,.07],shirt=[.92,.92,.9],body=[.34,.37,.4];
 function draw(t,number=4){
  const ratio=Math.min(2,devicePixelRatio||1),w=Math.max(1,Math.round(canvas.clientWidth*ratio)),h=Math.max(1,Math.round(canvas.clientHeight*ratio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.enable(gl.DEPTH_TEST);gl.clearColor(.055,.06,.075,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const e=Math.min(1,t/1800),raise=Math.min(1,Math.max(0,(t-2200)/1200)),cam=.4-.77*e;
  vp=mult(perspective(w/h),look([2.5*Math.sin(cam),2.0,6.0-.35*e],[0,1.35,0]));
  // Stage, press wall and plinth.
  box(dark,0,-.08,0,9,.15,8);box(silver,0,.06,0,4.8,.15,2.3);box(dark,0,1.8,-1.7,8,3.6,.15);
  for(let i=-4;i<=4;i++)box(gold,i*.84,1.8,-1.59,.04,3.6,.06);
  box(gold,-1.72,2.73,-1.46,1.55,.07,.13);box(silver,-1.72,1.86,-1.44,1.7,1.8,.12);
  box(dark,-1.72,1.86,-1.35,1.53,1.62,.05,0,0,true);
  for(let i of [-1,1]){box(dark,i*2.6,1.6,-.3,.16,3.2,.16);box(gold,i*2.6,3.1,-.2,.55,.17,.45)}
  const move=-.9*(1-e),parent=mult(trans(.42+move,.16,0),ry(.38*(1-e)-.12));
  box(dark,-.19,.38,0,.29,.71,.35,0,0,false,parent);box(dark,.19,.38,0,.29,.71,.35,0,0,false,parent);
  box(dark,-.19,.07,.09,.33,.15,.54,0,0,false,parent);box(dark,.19,.07,.09,.33,.15,.54,0,0,false,parent);
  box(shirt,0,1.23,0,.79,.92,.43,0,0,false,parent);box(gold,0,1.65,.01,.78,.08,.44,0,0,false,parent);box(body,0,1.8,0,.23,.20,.23,0,0,false,parent);
  box(body,0,2.06,0,.46,.47,.44,0,0,false,parent);box(dark,0,2.3,-.02,.48,.12,.43,0,0,false,parent);
  for(const sign of [-1,1]){box(shirt,sign*.5,1.44,0,.26,.42,.34,0,sign*(.1+.6*raise),false,parent);box(body,sign*(.57+.17*raise),1.06+.22*raise,.13+.29*raise,.22,.53,.24,0,sign*(.06+.5*raise),false,parent)}
  // Physical jersey reveal, foreground press desk and microphones.
  const py=.9+.43*raise,pz=.37+.37*raise;
  box(shirt,.42,py,pz,.69,.64,.06);box(gold,.42,py+.29,pz,.69,.065,.075);
  box(dark,.42-.38,py+.17,pz,.21,.30,.06,0,-.38);box(dark,.42+.38,py+.17,pz,.21,.30,.06,0,.38);
  if(raise>.2){const digits=String(number);const segs={0:[0,1,2,3,4,5],1:[1,2],2:[0,1,6,4,3],3:[0,1,2,3,6],4:[5,6,1,2],5:[0,5,6,2,3],6:[0,5,6,4,2,3],7:[0,1,2],8:[0,1,2,3,4,5,6],9:[0,1,2,3,5,6]};
   [...digits].forEach((d,i)=>{const x=.42+(i-(digits.length-1)/2)*.19;for(const k of segs[d]||[]){const horizontal=[0,3,6].includes(k),dx=k===1||k===2?.065:k===4||k===5?-.065:0,dy=k===0?.15:k===3?-.15:k===6?0:k===1||k===5?.075:-.075;box(dark,x+dx,py+dy,pz+.04,horizontal?.12:.028,horizontal?.028:.13,.018)}})}
  box(dark,.42,.43,1.33,2.4,.55,.48);box(gold,.42,.71,1.32,2.4,.04,.48);
  for(let i of [-1,1]){box(silver,.42+i*.65,.87,1.25,.05,.29,.05,0,i*.19);box(dark,.42+i*.64,1.02,1.23,.13,.15,.13)}
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('Contexto WebGL perdido; recarregue para tentar novamente.')});
 return {draw,setPhoto};
}
