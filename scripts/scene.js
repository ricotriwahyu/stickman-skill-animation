import * as T from './node_modules/three/build/three.module.js';
import {GLTFExporter} from './node_modules/three/examples/jsm/exporters/GLTFExporter.js';
const {sin,cos,PI,exp,abs,max,min,pow}=Math,TAU=PI*2,clamp=x=>min(1,max(0,x)),mix=(a,b,k)=>a+(b-a)*k,smooth=x=>(x=clamp(x),x*x*(3-2*x));
let t,env,width,amp,seed=81;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
const go=(a,b)=>smooth((t-a)/(b-a)),span=(a,b,c,d)=>go(a,b)-go(c,d),arch=(a,b)=>sin(PI*clamp((t-a)/(b-a))),hit=(a,d=.13)=>arch(a-d,a+d),after=(a,d=.3)=>t<a?0:exp((a-t)*5/d),key=(...a)=>{let x=a[1];for(let i=2;i<a.length;i+=2)x=mix(x,a[i+1],go(a[i-2],a[i]));return x};
const ink='#25182c',cream='#fff6dc',red='#e63528',gold='#ffb517',teal='#0b827e';
let c;const layer=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el};
function paint(fill,stroke=ink,l=4){if(fill){c.fillStyle=fill;c.fill()}if(stroke&&l){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}}
function oval(x,y,a,b,col,ed=ink,l=4,r=0){c.beginPath();c.ellipse(x,y,max(.01,a),max(.01,b),r,0,TAU);paint(col,ed,l)}
function box(x,y,w,h,f,r=5,ed=ink,l=4){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,ed,l)}
function path(s,f,ed=ink,l=4){const p=new Path2D(s);if(f){c.fillStyle=f;c.fill(p)}if(ed){c.strokeStyle=ed;c.lineWidth=l;c.stroke(p)}}
function stroke(s,w=4,ed=ink){path(s,null,ed,w)}
function at(x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
function grad(x,y,x2,y2,...colors){const g=c.createLinearGradient(x,y,x2,y2);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g}
function text(str,x,y,n,col=ink,face='Arial Black',limit=1000){c.font=`900 ${n}px ${face}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y,limit)}
function use(el,fn){let hold=c;c=el.getContext('2d');c.save();c.clearRect(0,0,el.width,el.height);c.lineCap='round';c.lineJoin='round';fn();c.restore();c=hold}
function canvasTexture(w,h,fn){let el=layer(w,h);if(fn)use(el,fn);let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex}
const sc=new T.Scene(),camera=new T.PerspectiveCamera(43,9/16,.025,60),renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setClearColor(0x92cced);sc.fog=new T.FogExp2('#d0c2fc',.024);
const light=new T.HemisphereLight('#ffeecb','#9689dd',1.85),sun=new T.DirectionalLight('#ffe4b0',1.68);sun.position.set(-3,6,4);sc.add(sun,light);
const group=(x=0,y=0,z=0,parent=sc)=>{let o=new T.Group();o.position.set(x,y,z);parent.add(o);return o};
const strokeMat=new T.LineBasicMaterial({color:0x291d36});
function mesh(g,col,x,y,z,p=sc,edge=false,unlit=false){let opts=typeof col==='string'?{color:col}:{map:col,transparent:true,alphaTest:.025};let o=new T.Mesh(g,unlit?new T.MeshBasicMaterial(opts):new T.MeshLambertMaterial(opts));o.position.set(x,y,z);p.add(o);if(edge)o.add(new T.LineSegments(new T.EdgesGeometry(g,28),strokeMat));return o}
function cube(x,y,z,a,b,d,col,p=sc,ed=true){return mesh(new T.BoxGeometry(a,b,d),col,x,y,z,p,ed)}
function plane(x,y,z,a,b,col,p=sc,unlit=false){return mesh(new T.PlaneGeometry(a,b),col,x,y,z,p,false,unlit)}
function cyl(x,y,z,a,b,h,col,p=sc,n=36){return mesh(new T.CylinderGeometry(a,b,h,n),col,x,y,z,p,true)}
function ball(x,y,z,w,h,d,col,p=sc){let o=mesh(new T.SphereGeometry(1,24,16),col,x,y,z,p);o.scale.set(w,h,d);return o}
function tube(points,r,col,p=sc){let curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));return mesh(new T.TubeGeometry(curve,24,r,8,false),col,0,0,0,p)}
const contact=canvasTexture(128,128,()=>{let g=c.createRadialGradient(64,64,7,64,64,64);g.addColorStop(0,'#28163f9f');g.addColorStop(.58,'#24163453');g.addColorStop(1,'#30214b00');c.fillStyle=g;c.fillRect(0,0,128,128)});
function shade(x,z,w,d,y=1.013,p=sc){const o=plane(x,y,z,w,d,contact,p,true);o.rotation.x=-PI/2;o.material.depthWrite=false;return o}
function wood(base){return canvasTexture(1024,256,()=>{box(0,0,1024,256,base,0,null);for(let i=0;i<190;i++){let x=rnd()*1024,y=rnd()*255;stroke(`M${x} ${y} q${rnd()*87} ${rnd()*12-6} ${rnd()*291} 0`,rnd()*3+.5,i%2?'#5b271e23':'#ffebae3b')}for(let i=0;i<5;i++){let x=rnd()*990,y=rnd()*230;oval(x,y,19,4,'#8e402321','#76311a25',1);oval(x,y,9,1.6,'#71372128',null)}})}
const plank=wood('#e99a4e'),trim=wood('#a7502a'),pine=wood('#ffce78');
// Three-dimensional warung: tiled wall, street-facing window, food shelves and worktop.
const tile=canvasTexture(1024,512,()=>{for(let i=0;i<10;i++)for(let j=0;j<5;j++){let x=i*102.4,y=j*102.4;box(x,y,103,103,grad(x,y,x+102,y+103,'#91e8cc',rnd()>.4?'#5cbaaf':'#65c1bb'),5,'#366570',2);stroke(`M${x+8} ${y+86}v-78h79`,3,'#d3fff98c');if((i+j)%5===0)at(x+51,y+51,PI/4,()=>box(-19,-19,38,38,'#55a7a1',3,'#398080',2))}});
cube(0,2,-3.69,15,8,.15,'#ffd06f');for(let i=-1;i<=1;i++)plane(i*4.8,1.83,-3.6,4.8,2.4,tile);
for(let i=-4;i<=4;i++){cube(i*1.13,.65,-3,1.11,1.3,1.05,'#236372');cube(i*1.13,.69,-2.45,.97,1.05,.06,teal);cube(i*1.13,1.05,-2.38,.39,.056,.07,'#ffd471')}
cube(0,1.32,-3.05,11,.11,1.34,pine);
const outside=canvasTexture(768,768,()=>{box(0,0,768,768,grad(0,0,0,700,'#288ef6','#a6f1fc','#ffddb3'),0,null);for(let i=0;i<12;i++)oval(rnd()*768,150+rnd()*300,70,19,'#fffce2ba',null);for(let j=0;j<3;j++)for(let i=0;i<22;i++)oval(i*43,539+rnd()*86+j*70,72,58,['#67afab','#399583','#206459'][j],null);for(let i=0;i<3;i++){let x=i*320;box(x,570,220,260,'#ffbe67',0,ink,3);path(`M${x-24} 575l132 -96 136 96Z`,'#db5232');box(x+50,602,70,106,teal)}});
plane(-1.53,2.88,-3.52,3.33,2.97,outside,sc,true);
for(let i=0;i<3;i++){cube(-3.2+1.67*i,2.9,-3.43,.105,3,.15,trim);cube(-1.53,1.44+i*1.46,-3.42,3.46,.093,.16,trim)}
for(let j=0;j<2;j++){
 let y=1.91+1.08*j;cube(2.34,y,-3.28,3.82,.085,.57,trim);
 for(let i=0;i<7;i++){let x=.79+i*.51,h=.35+rnd()*.34;const lab=canvasTexture(192,128,()=>{box(0,0,192,128,cream,0,null);text(['KOPI','GULA','TEH','GARAM','SUSU','CABAI','KACANG'][i],96,65,39,ink,'Arial Black',175)});cyl(x,y+h/2+.05,-3.24,.175,.168,h,[red,teal,'#ff9e23','#5b4150'][i%4]);cyl(x,y+h+.075,-3.24,.18,.18,.06,'#ffd783');plane(x,y+h/2+.06,-3.058,.29,.19,lab)}
}
const poster=canvasTexture(600,330,()=>{box(1,1,598,328,'#921f2d',12,ink,10);box(14,14,572,302,null,8,'#ffc34f',6);text('WARUNG',300,93,68,'#ffe497');text('PAK UDIN',300,203,109,'#fff6df','Impact',540);text('BUKA SEJAK 2004',300,279,26,'#ffca63')});plane(.68,3.95,-3.34,2.03,1.13,poster);
// Decorative details painted into the background pass, with the same physical camera.
const awning=canvasTexture(1024,310,()=>{
 for(let j=0;j<10;j++){
  let x=102.4*j;path(`M${x} 0h103v202q-52 80 -103 0Z`,grad(x,10,x+40,265,...(j%2?['#d2874a','#fff1b2','#ffd995']:['#7c1431','#ed3b30','#bf2437'])),'#58273a',3);
  stroke(`M${x+8} 39v152q43 64 86 0`,3,'#fff6c396');
 }});plane(-1.54,4.04,-3.19,3.59,1.16,awning,sc,true);
const mural=canvasTexture(560,300,()=>{box(0,0,560,300,'#163f48',9,'#66311b',18);box(16,16,528,268,null,7,'#ffa957',3);text('MENU HARI INI',277,58,45,'#ffe2a0');for(let [i,s] of ['NASI GORENG     15K','MIE TEK-TEK      12K','ES TEH MANIS      4K'].entries())text(s,280,122+55*i,32,'#f5f3dd','Courier New')});plane(-3.86,2.66,-3.29,1.38,.97,mural);
const steam=canvasTexture(650,680,()=>{for(let j=0;j<9;j++){let x=45+j*68;stroke(`M${x} 640q-50 -110 8 -247t-6 -210`,7,'#ffefd254')}});
const stove=group(-1.88,1.41,-2.54);cyl(0,.15,0,.395,.33,.35,'#465272',stove);cyl(0,.345,0,.41,.38,.038,'#ffc96b',stove);cyl(0,.407,0,.185,.391,.09,'#95b9ba',stove);ball(0,.49,0,.091,.06,.09,ink,stove);for(let s of [-1,1])cube(.442*s,.266,0,.19,.068,.11,ink,stove);plane(0,.84,0,.72,1.02,steam,stove,true);
for(let i=0;i<5;i++){let x=-.66+i*.137;let stick=cube(x,1.762,-2.84,.026,.712,.034,trim);stick.rotation.z=.17*(2-i)}cyl(-.373,1.566,-2.84,.207,.159,.391,'#af3634');
const room=new T.Scene();room.fog=sc.fog;room.add(light.clone(),sun.clone());for(let o of [...sc.children])if(!o.isLight)room.add(o);
for(let i=-6;i<=6;i++)cube(i*.57,0,0,.566,.06,12,i%2?'#c17345':'#ba714c');
for(let x of [-1.86,1.86])for(let z of [-.194,.77])cube(x,.48,z,.17,.93,.17,trim);
const wear=canvasTexture(1024,128,()=>{box(0,0,1024,128,'#c5c5c5',0,null);for(let i=0;i<310;i++){let x=rnd()*1024,y=rnd()*128;stroke(`M${x} ${y}l${rnd()*94} ${rnd()*6-3}`,1+rnd()*2,'#515151') }});wear.colorSpace=T.NoColorSpace;
for(let i=0;i<6;i++){
 const grain=wood(['#d58643','#df954c','#dd934a'][i%3]);
 let board=cube(0,.944,-.231+i*.259,4.56,.112,.258,grain);board.material=new T.MeshStandardMaterial({map:grain,roughness:.89,roughnessMap:wear,bumpMap:wear,bumpScale:.00072});
}
cube(0,.83,1.115,4.5,.155,.066,trim);
for(let x of [-1.65,1.94]){let p=group(x,3.48,-.93);cyl(0,.85,0,.015,.015,1.62,ink,p);cyl(0,0,0,.121,.38,.27,'#244c55',p);ball(0,-.122,0,.25,.077,.25,'#ffec97',p)}
function pot(x,z){let p=group(x,1,z);cyl(0,.165,0,.23,.172,.33,'#b63920',p);cyl(0,.33,0,.261,.261,.067,'#fb6842',p);for(let i=0;i<13;i++){let a=rnd()*6.28;let l=ball(.155*cos(a),.46+rnd()*.22,.148*sin(a),.061,.24,.081,i%2?'#39883b':'#82bf33',p);l.rotation.z=cos(a)*-.96}shade(x,z,.71,.58)}
pot(2.01,-.086);pot(-2.008,-.086);
for(let x of [-1.86,1.79]){const p=group(x,1,.49);cyl(0,.19,0,.131,.15,.38,x<0?'#c92424':'#e99716',p);cyl(0,.416,0,.073,.131,.081,cream,p);cyl(0,.533,0,.017,.052,.16,red,p);shade(x,.49,.51,.43)}
const beam=canvasTexture(1536,768,()=>{box(0,0,1536,768,'#33204465',0,null);c.globalCompositeOperation='destination-out';c.filter='blur(6px)';for(let x of [-330,213,756])for(let y of [-52,362]){let xx=x+y*.64;path(`M${xx} ${y}h496l238 370h-496Z`,'#fff',null)}c.globalCompositeOperation='source-over';c.filter='none';for(let x of [-330,213,756])for(let y of [-52,362]){let xx=x+y*.64;path(`M${xx} ${y}h496l238 370h-496Z`,'#ffeb8854',null)}
 for(let j=0;j<21;j++){let x=rnd()*1536,y=rnd()*768;stroke(`M${x} ${y}l${rnd()*94} -5`,1.4,'#fff2d271');stroke(`M${x} ${y+2}l${rnd()*67} -3`,1.3,'#64362676')}
 for(let x of [266,1312])oval(x,481,56,77,null,'#6b27215c',4);
 });const pool=plane(0,1.002,.416,4.554,1.55,beam,sc,true);pool.rotation.x=-PI/2;pool.material.depthWrite=false;pool.renderOrder=-5;
const mug=group(-1.452,1,.64);cyl(0,.129,0,.123,.102,.258,'#278688',mug);cyl(0,.256,0,.126,.126,.021,cream,mug);cyl(0,.268,0,.109,.108,.008,'#451927',mug);tube([[-.11,.194,0],[-.18,.18,0],[-.194,.092,0],[-.102,.067,0]],.016,'#1b7075',mug);shade(-1.45,.64,.44,.33);
const permanent=new Set(sc.children);
const spills=Array.from({length:7},(_,i)=>{let o=ball(0,0,0,.012,.015,.013,'#57211e');return o});
const footprints=Array.from({length:5},(_,i)=>{const o=plane(.65-i*.107,1.004,.028+(i%2)*.047,.129,.089,canvasTexture(128,98,()=>{stroke('M98 56L21 53M86 54L38 19M86 54L31 85',11,'#75342862')}),sc,true);o.rotation.x=-PI/2;o.material.depthWrite=false;return o});
const apron=canvasTexture(512,160,()=>{box(0,0,512,160,'#ba2f24',3,ink,9);text('NASI  GORENG',256,82,68,cream,'Impact')});plane(0,.673,1.17,2.01,.59,apron);
// Jointed vector cast. The actors share their contact points with the 3D props.
let viewAngle=0;
const puppets=[];
function puppet(w,h,scale,z){
 const tex=canvasTexture(w,h),o=plane(0,0,z,w/scale,h/scale,tex,sc,true);
 puppets.push(o);o.material.depthWrite=true;o.renderOrder=z===0?4:2;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
 return (x,y,fn)=>{
  o.position.x=x;o.position.y=y;
  // Turn the drawing about the chicken's feet, keeping the feet on the tabletop.
  o.rotation.y=z===0?.88*viewAngle:castYaw(z);
  use(tex.image,fn);tex.needsUpdate=true
 }
}
const birdPlane=puppet(1024,1024,490,0),sonPlane=puppet(1440,1270,420,-.44),dadPlane=puppet(1440,1270,420,-.59);
function castYaw(z){if(episode)return 0;return z===-.44?.38*span(9.68,11.85,14.23,15.55):0}
function blink(...times){return max(0,...times.map(a=>span(a-.076,a-.02,a+.017,a+.075)))}
function wing(x,y,angle,flip){at(x,y,angle,()=>{c.scale(flip,1);path('M-8 -9Q13 -42 60 -14Q104 1 136 -5Q161 -7 146 15Q125 42 98 41Q106 61 73 62Q43 71 15 48Q-18 25 -8 -9Z',grad(0,-12,0,64,'#fff9de','#ffe3a4','#d39566'),ink,6);stroke('M98 41Q72 41 59 27M132 27Q104 30 90 19',4,'#b56c48')})}
const shadowBird=shade(0,0,1,.58),eggtimes=[17.24,19.45,19.78,20.11];
function chicken(){
 const peck=hit(5.93,.161)+hit(6.25,.15)+hit(6.58,.167),gulp=arch(6.72,7.28),operator=span(9.73,10.54,14.65,15.32),alarm=go(25.62,26.75),turn=go(20.61,21.25)-go(24.58,25.12),strut=go(3.92,5.63),stride=strut*5;
 const jump=max(...eggtimes.map(a=>arch(a-.56,a-.016))),tuck=max(...eggtimes.map(a=>hit(a-.58,.116)+.6*hit(a,.124))),pounce=arch(23.15,23.76),vib=span(.56,.84,2.54,2.84)+span(7.96,8.14,9.54,9.78),buzz=vib*sin(85*t);
 const x=.27+.37*span(3.16,3.93,3.94,5.63)-.09*go(4.34,5.61)+.09*go(7.28,7.86)-.245*go(23.16,23.75),y=1.017+.462*jump+.258*pounce;
 footprints.forEach((o,i)=>{o.visible=stride>=i+.58&&t<7.585});
 shadowBird.position.x=x;shadowBird.scale.x=1-.36*jump;shadowBird.material.opacity=1-.6*jump;
 const flap=jump*1.62+pounce*1.7+.68*vib+.25*buzz+1.34*alarm+operator*.44+hit(13.99,.43)*1.14;
 const headTilt=key(0,.02,.65,-.14,1.4,.07,1.89,-.24,2.7,.2,3.53,-.12,4.21,.17,5.65,-.24,6.69,-.2,6.98,.55,7.36,.05,9.71,-.12,10.48,.19,11.39,.29,11.72,.49,12.38,-.1,13.29,.06,14.04,-.17,14.42,.17,15.1,-.08,16.48,-.45,16.94,.41,17.45,-.21,19.03,-.22,19.51,.38,20.32,-.36,21.21,.15,22.62,-.13,23.28,.32,24.14,-.24,25.54,-.12,26.69,.16,27.39,-.31);
 birdPlane(x,y+.774,()=>{
  c.translate(512,891);c.scale(1,.999);const dx=buzz*7+peck*-51,dy=31*tuck-13*abs(sin(stride*PI))+peck*33+buzz*4;
  for(let k of [-1,1]){let u=(stride+(k>0?1:0))%2,swing=Math.sin(PI*min(1,u));let foot=k*46+22*(1-Math.abs(u-1)*2)*sin(strut*PI)+jump*k*29;let fy=-swing*38-jump*46-pounce*32;
   const leg=`M${dx+k*43} ${-113+dy} Q${foot-28} ${fy-49} ${foot} ${fy}l-35 1 m35 -1l-25 -12 m25 12l14 -4`;stroke(leg,16);stroke(leg,9,'#ffa227')}
  c.translate(dx,dy);at(77,-180,-.28+.5*peck-.34*jump,()=>{for(let i=0;i<3;i++)oval(62,-21+i*26,85,23,['#2e4352','#0f8d87','#00b9a8'][i],ink,6,-.76+i*.29)});
  wing(-58,-181,PI+.1+flap+.21*sin(28*t)*jump,1);
  path('M-140 -224C-196 -178 -134 -69 -33 -66Q113 -43 141 -177Q125 -261 -13 -276Z',grad(-78,-248,30,-54,'#fffefa','#ffedce','#d09069'),ink,7);
  const hx=-47+peck*33+turn*78-18*gulp,hy=-322+peck*166-44*gulp+12*tuck+17*jump;
  path(`M-129 -170Q-132 -242 ${hx-87} ${hy}L${hx+83} ${hy+7}Q26 -212 53 -160`,cream,ink,5);
  wing(16,-181,.295-flap-.24*sin(31*t)*(jump+pounce)-.73*peck,1);
  at(hx,hy,headTilt-.74*peck+.036*buzz,()=>{
   at(-22,-81,-.112*jump+.19*peck+.08*buzz,()=>path('M-45 5C-86 -42 -52 -88 -25 -49C-11 -106 29 -91 24 -51C72 -87 89 -39 53 -6L29 15Z',grad(0,-87,0,5,'#ff6444','#dc1a28'),ink,6));
   oval(0,5,117,110,ink,null);oval(0,0,113,107,grad(-80,-67,78,117,'#fffef5','#fff5db','#ddae9f'),ink,4);
   stroke('M-99 -39 Q-78 -91 -32 -98',5,'#fffef9');stroke('M62 40l10 7m4 -16l8 6m-20 -19l5 4',4,'#bb645477');
    const dir=-1+2*turn,look=mix(dir*(1-.88*operator),.09,alarm)-.34*operator*sin(viewAngle),eyeX=28*look,blinkNow=blink(.65,1.49,2.78,3.86,4.74,5.95,6.25,6.56,7.13,8.55,9.77,10.95,12.28,13.77,14.69,15.71,16.59,17.27,18.81,20.42,21.13,22.17,23.61,24.73,25.59,26.19,27.06);
   const panic=clamp(alarm+vib*.86+jump+pounce+gulp);let open=clamp(operator*amp*1.4+peck*.87+jump*.94+panic*.51+hit(11.83,.51));
   for(let k of [-1,1]){
    let xx=eyeX*1.74+k*41,yy=-17+7*peck-k*3;
    at(xx,yy,0,()=>{if(blinkNow>.86)stroke('M-18 1Q0 6 18 0',6);else{let h=(1-blinkNow);oval(0,0,24+6*panic,(30+8*panic)*h,'#fffdfa',ink,4);oval(look*8,7*peck+3.2*alarm,11-5*panic,17*h-6*panic*h,ink,null)}
     at(0,-41-19*panic,k*(.23*panic-.12)+.13*headTilt,()=>stroke('M-16 0Q-2 -6 16 -1',7))})}
   at(eyeX*2.4,24,.12*look,()=>{oval(7,44,20,31,red,ink,4);path(`M-51 1Q-9 ${25+open*80} 44 1Z`,'#440f2c');path(`M-49 ${4+open*24}Q-7 ${57+open*43} 42 ${3+open*23}Z`,'#ff8b10');path(`M-52 4Q${eyeX*.44} -55 46 3Q-4 17 -52 4Z`,gold,ink,5);stroke('M-24 -7l7 -4',4,'#fff88f')});
    if(operator){c.save();c.globalAlpha=clamp(operator*3);c.translate(0,-131*(1-operator));stroke('M-113 13Q-137 -126 -13 -126Q124 -134 116 7',14);stroke('M-108 -43Q-78 -132 58 -93',3,'#856879');for(let k of [-1,1]){oval(110*k,5,19,38,ink);oval(118*k,2,13,29,teal,ink,4);stroke(`M${k*122} -16v23`,3,'#8bf3d9')}stroke('M116 27Q113 83 45 64',7);oval(49,64,16,11,ink);c.restore()}
    if(panic>.46)at(81,8+32*panic+30*go(27.35,27.99),0,()=>path('M0 -18Q-24 13 0 17Q18 12 0 -18','#6dddfc',ink,3));
    if(t>27.64)for(let s of [-1,1])at(eyeX*1.74+s*41,-17-s*3,0,()=>{c.globalAlpha=go(27.64,27.85);oval(0,0,27,28,ink,null);text('1978',0,2,20,'#ffe466','Impact',47)});
  });
 });
 return x
}
const screen=canvasTexture(420,820),phone=group(),caseBody=cube(0,0,0,.427,.806,.061,'#30243f',phone);
plane(0,0,.032,.402,.786,screen,phone,true);cube(-.221,.135,0,.012,.135,.027,gold,phone);
const glass=plane(0,0,.033,.402,.786,canvasTexture(300,600,()=>{path('M0 0H197L0 349Z','#c5feff14',null);path('M300 377L300 600H190Z','#fff9dc12',null)}),phone,true);
const dock=group(-.614,1,.105);cube(0,.029,0,.49,.058,.366,'#263349',dock);cube(0,.245,-.045,.1,.391,.073,'#215b64',dock);cube(0,.092,.03,.447,.064,.196,'#19676a',dock);cube(0,.124,.139,.45,.042,.031,'#ffb941',dock);shade(-.612,.1,.81,.55);
const grip=group(0,0,0,phone);for(let j=0;j<3;j++)ball(.217,-.19+j*.058,.021,.041,.034,.043,ink,grip);
const touchRing=mesh(new T.RingGeometry(.058,.064,32),gold,0,0,.041,phone,false,true);touchRing.material.transparent=true;
const hands=[];
function joint(index,shoulder,tip,side){
 if(!hands[index]){
  const pieces=Array.from({length:17},()=>{let m=cyl(0,0,0,.019,.019,1,ink,sc,9);m.clear();return m});
  hands[index]={pieces,palm:ball(0,0,0,.045,.046,.041,ink),cuff:ball(0,0,0,.064,.072,.049,index===0?'#d13324':'#186d68')};
 }
 const {pieces,palm,cuff}=hands[index],up=new T.Vector3(0,1,0),a=new T.Vector3(...shoulder),b=tip.clone();
 const mid=a.clone().lerp(b,.54);mid.x+=side*.19;mid.y=max(1.19,mid.y-.36);mid.z=max(a.z,b.z)+.065;
 const reach=index===0?span(0,.05,.24,.74)+span(7.6,7.86,8.1,8.45)+span(15.33,15.59,15.8,16.15)+span(18.22,18.46,18.69,19.04):index===2?span(24.91,25.19,26.79,27.13):0;
 const control=mid.clone();control.x=mix(mid.x,phone.position.x-.51,reach);control.z+=.21*reach;
 const approach=mid.clone();approach.x=mix(mid.x,b.x-.16,reach);approach.z+=.25*reach;approach.y=mix(mid.y,b.y+.05,reach);
 if(index===1&&t>=23.75){control.x+=.22;approach.x=b.x+.21;approach.y=b.y-.03;approach.z=b.z+.115}
 const curve=new T.CubicBezierCurve3(a,control,approach,b);let prev=a;
 for(let j=0;j<pieces.length;j++){let next=curve.getPoint((j+1)/pieces.length),v=next.clone().sub(prev),m=pieces[j];m.position.copy(prev).lerp(next,.5);m.scale.y=v.length()+.004;m.quaternion.setFromUnitVectors(up,v.normalize());prev=next}
 palm.position.copy(b);cuff.position.copy(a);return palm
}
const keypad=[[8.03,0],[15.74,1],[18.63,3],[25.45,1],[25.81,9],[26.23,7],[26.74,8]];
function handset(){
 const take=go(24.13,25.24),raise=go(23.99,24.43),surprise=go(26.99,27.58),lay=1-take;
 const x=-.614+1.319*take+.47*surprise,y=1.53+.716*raise-.5*go(24.76,25.24)-.29*surprise,z=.148+.471*go(24.06,24.46);
 phone.position.set(x,y,z);phone.rotation.set(-.071-.086*take,.06-.255*take,.062*take-.28*surprise);phone.updateMatrixWorld(true);grip.visible=t>24.82;
 const digitMode=t>=14.7,last=keypad.filter(([a])=>a<=t).at(-1),dt=t-(last?.[0]??-10),active=dt<.159?last[1]:-1;
 const numbers=t<18.18?(t>=15.74?'1':''):t<24?(t>=18.63?'3':''):'1978'.slice(0,keypad.slice(3).filter(([a])=>a<=t).length);
 use(screen.image,()=>{
  box(0,0,420,820,grad(0,0,460,880,'#253870','#0d1a3c','#341839'),0,null);box(150,12,118,24,'#0a1122',14,null);
  text('08:14',67,39,23,cream);for(let i=0;i<4;i++)box(330+14*i,46-6*i,9,8+6*i,'#70fcac',2,null);
  if(digitMode){text('SI PETOK',210,113,33,'#6cfad2');text(numbers||'–',210,211,103,'#ffdf61');for(let j=1;j<=9;j++){let xx=210+127*((j-1)%3-1),yy=358+135*Math.floor((j-1)/3);oval(xx,yy,54,54,j===active?'#ffcf34':'#ffffff26',null);text(j,xx,yy,55,j===active?ink:cream,'Arial')}
  }else{
   text('Si Petok',210,143,58,cream);text(t>9.83?'00:0'+Math.floor(t-9.8):'Memanggil'+'.'.repeat(1+Math.floor(t*3)%3),210,212,26,'#aff8df');
   for(let j=0;j<3;j++){let phase=(t*1.25+j/3)%1;c.globalAlpha=1-phase;oval(210,424,110+phase*80,110+phase*80,null,'#64efc3',5)}c.globalAlpha=1;
   oval(210,424,105,105,'#00ac98',null);oval(209,427,70,64,cream);oval(207,365,13,26,red);oval(177,417,9,14,ink);oval(240,417,9,14,ink);path('M169 446Q205 417 246 446L206 468Z',gold)
  }
  oval(210,738,51,51,(t>=7.12&&t<8.035)?'#1ed78c':red,null);stroke('M182 746Q206 718 239 746',13,cream);box(136,798,148,6,'#fff6da',4,null);
 });screen.needsUpdate=true;
 let tx=210,ty=738,show=0;
 for(const [a,n] of keypad){let q=go(a-.25,a-.058);tx=mix(tx,n?210+127*((n-1)%3-1):210,q);ty=mix(ty,n?358+135*Math.floor((n-1)/3):738,q);show=max(show,span(a-.39,a-.136,a+.06,a+.33))}
 if(t>25.2&&t<26.77)show=1;
 const press=max(...keypad.map(([a])=>hit(a,.093))),ux=(tx-210)*.000957,uy=(410-ty)*.000959;
 touchRing.visible=dt<.27;touchRing.position.set(ux,uy,.041);touchRing.material.opacity=1-clamp(dt/.27);touchRing.scale.setScalar(1+clamp(dt/.27));
 const tap=phone.localToWorld(new T.Vector3(ux,uy,.076+.087*(1-press)));
 const hold=phone.localToWorld(new T.Vector3(.242,-.14,0));
 return {x,y,z,take,lay,tap,hold,show}
}
function human(isDad,X,ph,pose){
 const lean=pose?pose.lean:isDad?span(21.04,21.52,22.45,22.85)*-.17+.3*span(22.62,23.04,23.22,23.56)-.21*span(23.72,24.4,24.71,25.05):-.082*span(3.24,3.72,6.8,7.33)+.158*span(1.22,1.75,2.84,3.33)-.25*span(16.5,16.86,17.36,17.81)+.25*go(25.71,26.21);
 const walk=pose?pose.walk:isDad?go(20,21.45):0,step=walk*4,bob=27*abs(sin(step*PI));
 const eyeDir=pose?pose.eyeDir:isDad?key(0,-1,21.63,-1,21.81,-.22,22.42,-.22,22.64,1,23.08,.67,23.36,-1,25.26,-1,25.52,-.72,27.18,-.42):key(0,.8,.96,1,2.82,.9,3.51,.03,4.13,.82,7.44,.96,8.12,.31,8.61,1,15,.73,16.91,.95,21.53,.88,27,1);
 const surprised=pose?pose.surprised:isDad?span(21.31,21.56,22.33,22.71):max(span(1.32,1.68,2.78,3.35),span(9.46,9.89,10.8,11.38),span(16.5,16.84,17.86,18.14),span(19.33,19.67,20.56,21.45),go(25.63,25.96));
 const blinkH=pose?pose.blink:isDad?blink(20.91,21.73,22.57,23.36,24.31,25.3,26.62):blink(.39,1.38,2.36,3.38,4.21,5.63,6.81,7.71,9.57,10.47,11.14,12.69,14.07,15.42,16.59,18.32,19.47,20.46,21.67,22.94,24.16,25.75,26.41,27.08);
 const P=isDad?dadPlane:sonPlane,hips=pose?1.48+pose.lift:1.48+bob/420-(isDad?.22*span(22.58,23.03,23.1,23.49):0),shirt=isDad?'#157d7a':'#e33920';
 P(X,1.462,()=>{
  c.translate(720,635+(1.462-hips)*420);
  for(let side of [-1,1]){let foot=side*75+42*sin(step*PI)*side;stroke(`M${side*50} 97Q${side*80} 214 ${foot} 375l-51 10`,16)}
  const sx=lean*323,sy=-179;
  at(0,0,lean,()=>{
   path('M-120 110 Q-143 -119 -85 -201Q0 -272 83 -205Q142 -135 115 110Q12 153 -120 110Z',grad(-113,0,131,0,isDad?'#48c9ad':'#ff9335',shirt,isDad?'#114364':'#8c1b36'),ink,8);
   if(isDad){for(let j=0;j<4;j++)oval(0,-110+58*j,7,7,'#f5c446');path('M-76 -194L-13 -124L0 -167L18 -121L70 -197','#7aebbd');box(32,-73,63,57,'#18837e',8,ink,3);stroke('M75 -79v-32',8,gold)}else{box(-64,-91,130,66,'#f8efbc',12,ink,5);text('D E D E',0,-56,29,ink,'Arial Black',103);stroke('M-91 46Q-34 25 64 46',4,'#fc8055')}
  });
  function arm(side,x,y,bend=80){let ax=sx*.57+side*89,ay=sy+18;let elbowX=(ax+x)*.5+side*bend,elbowY=(ay+y)*.5+109;stroke(`M${ax} ${ay} Q${elbowX} ${elbowY} ${x} ${y}`,17);oval(x,y,22,22,ink,null)}
  const shoulder=side=>{const z=isDad?-.59:-.44,yaw=castYaw(z),dx=(sx*.57+side*87)/420;return [X+dx*cos(yaw),hips+.383,z+.023-dx*sin(yaw)]};
  if(pose){pose.arms(arm,shoulder)}else if(!isDad){let scratch=span(2.14,2.8,3.73,4.34),panic=go(25.68,26.01),point=span(16.21,16.84,17.61,18.03)+span(19.16,19.53,20.55,21.09);
   const wait=new T.Vector3(X+.235+point*.35,1.33+point*.59+panic*.93,-.226+point*.18);
   const q=t<23?max(ph.show,span(.01,.12,.26,.69)):0;
   if(t<1)ph.tap=phone.localToWorld(new T.Vector3(0,-.315,.08));
   const touch=wait.clone().lerp(ph.tap,q);touch.z+=.22*sin(q*PI);touch.x-=.28*sin(q*PI);
   touch.lerp(phone.localToWorld(new T.Vector3(-.247,-.05,0)),span(23.63,23.98,24.83,25.17));
   joint(0,shoulder(1),touch,-1);arm(-1,-158+scratch*69+panic*36,42-457*scratch-548*panic,139)
  }else{
   const grab=go(24.29,24.815),reach=span(22.56,23.024,23.62,23.97);
   const handle=pail.localToWorld(new T.Vector3(.315,.268,.003));
   const right=new T.Vector3(X+.35,1.32,-.319).lerp(handle,reach);right.lerp(ph.hold,grab);right.y+=.16*sin(grab*PI);right.z+=.22*sin(grab*PI);
   joint(1,shoulder(1),right,1);
   let q=t>=25?ph.show:0;const left=new T.Vector3(X-.292,1.5,-.26).lerp(ph.tap,q);left.z+=.44*sin(q*PI);left.x-=.28*sin(q*PI);
   joint(2,shoulder(-1),left,-1);
  }
  const nod=pose?pose.nod:isDad?-.18*span(21.02,21.49,22.49,22.81)+.22*span(22.6,22.98,23.23,23.68)+.12*arch(24.18,25.44):.28*span(2.51,2.98,3.65,4.12)-.19*surprised+.23*span(7.47,7.95,8.28,8.72);
  at(sx,-345,lean*.58+nod,()=>{
   path('M-172 -23Q-157 -166 -7 -173Q148 -175 172 -36Q197 111 43 166Q-68 189 -143 91Q-180 43 -172 -23Z',ink,ink,7);
   path('M-169 -28Q-151 -164 -5 -170Q137 -175 169 -39Q186 109 41 155Q-65 178 -139 82Q-173 45 -169 -28Z',grad(-98,-130,89,166,'#fff9d9','#fff6e4','#dfaf8e'),ink,3);
   if(isDad){path('M-163 -49Q-150 -142 -73 -157L-48 -124Q86 -100 132 -121Q183 -81 165 19L127 -44Q-52 -80 -163 -49',grad(0,-160,0,20,'#5d4050','#271b32'));if(pose?.hat)pose.hat();else drawCap()}
   else{path('M-169 10Q-220 -79 -128 -135Q-172 -154 -185 -199Q-104 -177 -60 -197Q23 -238 110 -164L175 -181L152 -125Q196 -105 164 -51Q27 -52 -68 -106Q-108 -46 -137 -59L-148 20Z',grad(-82,-195,56,0,'#743325','#411f2a','#241932'),ink,7);stroke('M-143 -139Q-81 -123 -23 -174M-7 -164Q42 -144 108 -122',6,'#ae6041')}
   stroke('M-147 -56Q-176 25 -118 94',6,'#ffffedcf');
   at(eyeDir*51,6+surprised*-7,0,()=>{
    for(let k of [-1,1]){let a=k*60;
     if(blinkH>.84)stroke(`M${a-20} 7q19 4 40 0`,7);else{if(surprised>.22)oval(a,2,32*surprised,35*surprised*(1-blinkH),'#fffef7',ink,4);oval(a+eyeDir*8,3+6*ph.lay,13-5*surprised,(21-6*surprised)*(1-blinkH),ink,null)}
     at(a,-36-19*surprised,k*(surprised*.33-.076)-(k===1?nod:0),()=>stroke('M-24 0Q-4 -6 24 -2',10))}
    let talk=pose?pose.talk:isDad?0:amp*(t>10.97&&t<15?0:1);if(isDad){path('M-6 44Q-35 15 -74 59Q-88 69 -97 61Q-65 97 0 61Q64 97 87 56Q73 68 57 47Q31 25 -6 44Z','#472337',ink,5);if(talk>.08){oval(0,91,32,8+talk*22,'#54152a');oval(0,92+talk*12,21,talk*8,'#ed6163',null)}else stroke(t>22.6?'M-20 86Q8 103 27 81':'M-20 86L18 86',6)}
    else if(talk>.11||surprised>.35){let h=11+talk*29+surprised*12,w=27+talk*23;oval(0,73,w,h,'#3c142a',ink,6);oval(0,75+h*.5,w*.68,h*.34,'#ed6163',null);if(talk>.4)box(-w*.62,73-h*.8,w*1.24,h*.39,cream,5,null)}else stroke('M-28 66Q1 88 33 63',7);
   });
  });
 });
}
// Moving props have geometry on every side, including the falling SIM contacts.
const card=group();cube(0,0,0,.19,.248,.012,red,card);const chip=canvasTexture(200,264,()=>{box(0,0,200,264,'#ff3926',8,ink,7);text('SIM',100,52,68,cream,'Impact');for(let i=0;i<6;i++)box(18+i%3*55,99+Math.floor(i/3)*73,52,68,'#ffcf42',9,ink,4)});plane(0,0,.008,.191,.249,chip,card,true);
const scattered=[];
for(let n=0;n<400&&scattered.length<24;n++){
 const x=rnd()*.759-.338,z=.083+rnd()*.542;
 if(Math.hypot(x-.028,z-.28)<.191||scattered.some(([u,v])=>Math.hypot(x-u,z-v)<.083))continue;
 scattered.push([x,z]);
}
const corn=scattered.map(([x,z],i)=>{const p=group(x,1.027,z);let kernel=ball(0,0,0,.031,.024,.022,i%3?'#ffad16':'#ffdc55',p);kernel.rotation.y=rnd()*6;shade(0,0,.102,.079,-.018,p);return p});
const eggs=eggtimes.map((a,i)=>{let p=group();const shell=ball(0,0,0,.12,.16,.12,'#fff2cf',p);const pos=shell.geometry.attributes.position;for(let i=0;i<pos.count;i++){let r=1-.154*pos.getY(i);pos.setX(i,pos.getX(i)*r);pos.setZ(i,pos.getZ(i)*r)}shell.geometry.computeVertexNormals();let line=new T.Mesh(shell.geometry,new T.MeshBasicMaterial({color:ink,side:T.BackSide}));line.scale.set(.125,.165,.125);p.add(line);return [p,shade(0,0,.47,.25)]});
const pail=group(),bucketShadow=shade(.08,.3,.92,.68);cyl(0,.16,0,.307,.231,.32,'#2487cb',pail);cyl(0,.321,0,.328,.328,.036,'#6acdf5',pail);cyl(0,.341,0,.294,.294,.008,'#152c4a',pail);tube([[-.3,.26,0],[-.21,.038,.22],[0,.018,.29],[.21,.038,.22],[.3,.26,0]],.012,ink,pail);const emblem=canvasTexture(300,150,()=>{box(0,0,300,150,'#ffcf2e',16,ink,9);text('ISI 6',150,81,101,ink,'Impact')});plane(0,.176,.292,.28,.139,emblem,pail,true);
function props(bx){
 const fall=go(4.15,5.39),eat=go(6.43,6.6);card.visible=t>3.17&&t<6.63;
 card.position.set(.028+.125*arch(3.87,5.37)-.024*eat,2.49-1.478*fall+.17*eat,.23+.05*fall-.21*eat);card.rotation.set(-1.571*fall+1.42*eat,.57*arch(4.06,5.32),.19+TAU*fall-.53*eat);card.scale.setScalar(1-.91*eat);
 corn.forEach((p,i)=>{let a=[5.94,6.25,6.58][i%3];p.visible=t>3.2&&t<7.6;const slide=go(a,a+.27),u=clamp((t-a)/.27),[x,z]=scattered[i];p.position.set(x+x*.082*slide,1.025+4*u*(1-u)*(.03+.023*(i%4)),z+(z-.28)*.08*slide);p.children[1].position.y=1.007-p.position.y});
 spills.forEach((o,i)=>{let u=clamp((t-17.24-.008*i)/(.29+i*.027));o.visible=u>0;const z=.64+.27*sin(2*i)*u; o.position.set(-1.45+(.18+.042*i)*u,1.01+.259*(1-u)+.182*4*u*(1-u),z);o.scale.set(.012+.019*go(17.52+i*.035,17.61+i*.035),u>=1?.005:.015,.012+.008*u)});
 eggs.forEach(([p,s],i)=>{let a=eggtimes[i],d=t-a,q=clamp((d+.32)/.32),roll=go(a,a+.73);s.visible=p.visible=d>=-.32;
  let h=.52*(1-q*q)+.094*abs(sin(18*max(d,0)))*exp(-max(d,0)*5);
  const sign=i<2?-1:1,final=[-.65,-.22,.52,.944][i],land=[-.22,.012,.466,.846][i];
  const xx=mix(.27,land,q)+(final-land)*roll,zz=.18+.53*q+.211*roll;
  p.rotation.set(0,0,sign*(q*1.55+roll*3.16));p.updateMatrix();const pos=p.children[1].geometry.attributes.position;let bottom=0;
  for(let n=0;n<pos.count;n++)bottom=max(bottom,-pos.getX(n)*.125*sin(p.rotation.z)-pos.getY(n)*.165*cos(p.rotation.z));
  p.position.set(xx,1.001+bottom+h,zz);s.position.x=xx;s.position.z=zz;s.material.opacity=1-.65*h});
 const v=go(23.06,23.59),lift=arch(23.04,23.59);pail.visible=bucketShadow.visible=true;pail.position.set(1.29-1.202*v,1.006+.475*lift,.14+.23*go(23.04,23.22));pail.rotation.set(.09*lift,-.38+.36*v,.21*lift);bucketShadow.position.set(pail.position.x,1.009,pail.position.z);bucketShadow.material.opacity=1-.69*lift;
}
// Side walls, wood framing and a service counter: continuous set around the lens.
const plaster=canvasTexture(1536,768,()=>{
 box(0,0,1536,768,grad(0,0,0,768,'#ce8449','#ffcc7f','#f2b16b'),0,null);
 for(let j=0;j<9000;j++)oval(rnd()*1536,rnd()*768,1+rnd()*3,rnd()*2,j%2?'#a33a2110':'#fff7cb1e',null);
});
const panel=wood('#6e3726'),rafters=wood('#77422a');
const clockFace=canvasTexture(384,384,()=>{
 oval(192,192,183,183,cream,ink,11);oval(192,192,165,165,null,'#dc9439',6);
 for(let k=1;k<=12;k++)text(k,192+134*sin(k*PI/6),192-134*cos(k*PI/6),33);
 stroke('M125 223L192 192L292 182',12);oval(192,192,13,13,red);
});
const ad=canvasTexture(560,820,()=>{
 box(0,0,560,820,'#a92c26',0,null);box(19,17,522,788,null,15,'#ffcf71',10);
 text('ES JERUK',280,124,118,'#ffeca0','Impact',450);text('PERAS',280,224,84,cream,'Impact');
 for(let j=0;j<2;j++)at(230+125*j,466+j*52,j*.3,()=>{oval(0,0,127,127,'#ffad23','#ffec9b',12);for(let k=0;k<8;k++)at(0,0,k*PI/4,()=>stroke('M0 0L0 116',7,'#fff3ae'))});
 text('Rp 6.000',280,709,80,cream,'Arial Black',425);
});
for(const side of [-1,1]){
 const wall=group(side*4.6,0,.97,room);wall.rotation.y=-side*PI/2;
 cube(0,2.56,0,9.25,5.16,.13,plaster,wall);
 for(let i=-6;i<=6;i++)cube(i*.712,.656,.105,.702,1.312,.071,panel,wall);
 cube(0,1.338,.159,9.26,.084,.18,pine,wall);
 for(let j=-2;j<=2;j++)cube(j*2.2,2.54,.164,.144,5.06,.17,rafters,wall);
 const center=-side*2.1;
 if(side===1){
  cube(center,2.48,.21,1.63,2.1,.094,trim,wall);plane(center,2.48,.264,1.49,1.94,ad,wall,true);
  plane(-.53,2.98,.26,1.16,1.16,clockFace,wall,true);
 }else{
  plane(center,2.76,.247,3.16,2.5,outside,wall,true);
  for(let i=-1;i<=1;i++){cube(center+i*1.58,2.76,.306,.09,2.62,.12,trim,wall);cube(center,2.76+i*1.25,.316,3.27,.082,.128,trim,wall)}
  cube(center,1.467,.39,3.53,.094,.49,pine,wall);
  for(let j=-1;j<=1;j++){let x=center+j*1.18;cyl(x,1.675,.47,.164,.11,.32,'#be482a',wall);for(let k=0;k<6;k++){let a=k*1.05;ball(x+.126*cos(a),1.944+.075*rnd(),.46+.107*sin(a),.083,.238,.084,k%2?'#1d7455':'#79a23f',wall).rotation.z=-.87*cos(a)}}
 }
 const cart=group(center,.02,.87,wall);cube(0,.57,0,2.74,1.1,.88,'#296364',cart);cube(0,1.17,0,2.85,.115,.96,pine,cart);
 for(let j=-1;j<=1;j++){cube(j*.882,.604,.46,.814,.88,.046,'#207e76',cart);cube(j*.882,.87,.516,.257,.056,.04,gold,cart)}
 for(let j=0;j<6;j++)cyl(-.74,1.27+j*.049,0,.302,.232,.058,j%2?'#d8eacf':'#fff3c7',cart);
 for(let k=0;k<3;k++){let x=.18+k*.325;cyl(x,1.442,0,.101,.113,.424,k%2?red:'#e4ac33',cart);cyl(x,1.7,0,.037,.07,.101,cream,cart)}
}
cube(0,5.16,1,9.26,.14,9.3,pine,room);for(let j=-1;j<=2;j++)cube(0,4.88,j*2,9.3,.33,.23,rafters,room);
const floorMap=canvasTexture(1024,1024,()=>{for(let i=0;i<10;i++)for(let j=0;j<10;j++)box(i*102.4,j*102.4,102,102,(i+j)%2?'#ac6750':'#c5855f',2,'#723d36',2)});
plane(0,.032,1,9.3,9.34,floorMap,room).rotation.x=-PI/2;
// Dolly coordinates: time, camera XYZ, focus XYZ, vertical angle, roll.
const track=[
 [0,-.39,2.23,3.75,-.964,1.831,-.1,40,-1],[.55,-.43,2.23,3.62,-.945,1.84,-.1,40,-1],
 [1.54,-.51,2.19,4.42,-.43,1.81,-.08,50,0],[2.39,.34,1.91,2.39,.21,1.65,0,39,3],[2.84,.3,1.92,2.29,.2,1.64,0,39,3],
 [3.65,-1.57,2.53,2.74,-1.32,2.21,-.26,38,-3],[4.53,-.31,2.39,1.64,.14,2.18,.18,32,2],[5.41,-.19,2.89,1.08,.07,1.19,.26,32,3],
 [6.17,-.29,1.67,1.95,.075,1.41,.12,39,-5],[6.64,-.26,1.32,1.48,.039,1.31,.1,39,-6],[7.29,.15,1.94,1.82,.089,1.756,.08,36,0],
 [8.02,-.42,2.211,3.33,-.91,1.762,.025,42,0],[8.43,-.37,2.21,3.22,-.916,1.76,.02,42,0],
 [9.34,-.68,2.47,4.35,-.34,1.87,-.14,48,0],[10.33,.54,1.88,2.23,.382,1.696,.01,38,4],[11.21,.64,1.9,2.03,.39,1.756,0,37,1],
 [11.83,.27,1.49,1.42,.316,1.836,0,38,-5],[12.59,.56,1.88,1.96,.37,1.697,0,38,0],[13.7,.47,1.89,1.81,.32,1.75,0,39,0],
 [14.42,.28,1.97,2.36,.208,1.706,0,39,-2],[15.45,-.19,2.13,3.05,-.89,1.72,.01,41,-2],[15.98,-.24,2.15,2.93,-.85,1.72,.01,41,-2],
 [16.79,.98,1.81,2.74,.344,1.82,0,45,4],[17.4,.49,1.65,2.35,.055,1.38,.36,42,0],[17.76,.18,1.61,2.24,-.52,1.36,.52,41,0],
 [18.5,-.4,2.2,3.58,-.415,1.71,.1,48,-1],[18.82,-.39,2.22,3.5,-.41,1.7,.1,48,-1],
 [19.48,1.04,1.98,3.25,.293,1.707,.22,44,4],[20.23,.68,2.06,3.5,.26,1.64,.26,45,2],[21.21,.52,2.24,3.86,.391,1.86,-.13,47,0],
 [21.92,1.15,2.26,1.93,.98,2.235,-.54,37,-2],[22.47,1.1,2.26,1.74,1.02,2.21,-.57,36,-2],
 [23.01,1.11,2.12,3.31,1.18,1.63,-.12,41,1],[23.61,.31,1.92,3.97,.43,1.763,.01,45,0],[24.1,.13,2.14,5.22,-.114,1.823,0,54,0],
 [24.68,.1,2.25,5.1,-.12,1.896,.09,54,0],[25.5,.43,2.07,3.75,.907,1.934,.03,39,1],[26.39,.445,2.05,3.37,.882,1.916,.04,38,1],[26.95,.48,2.04,3.18,.87,1.926,.04,38,0],
 [27.48,-.61,1.945,2.75,.039,1.604,0,43,3],[28.12,-.1,1.81,1.32,-.067,1.666,0,34,0]
];
function framing(){
 let i=track.findIndex(row=>row[0]>t);if(i<0)i=track.length-1;
 let a=track[i-1],b=track[i],u=go(a[0],b[0]);let [,x,y,z,tx,ty,tz,fov,roll]=a.map((n,j)=>mix(n,b[j],u));
 viewAngle=0;
 function orbit(blend,cx,cy,cz,theta,radius,pitch,lens,tilt,face=false){
  if(!blend)return;
  const az=theta*PI/180,el=pitch*PI/180,flat=radius*cos(el);
  x=mix(x,cx+flat*sin(az),blend);y=mix(y,cy+radius*sin(el),blend);z=mix(z,cz+flat*cos(az),blend);
  tx=mix(tx,cx,blend);ty=mix(ty,cy,blend);tz=mix(tz,cz,blend);roll=mix(roll,tilt,blend);fov=mix(fov,lens,blend);
  if(face)viewAngle=az*blend;
 }
 // Always stay on the customer side of the counter. Rotate around the prop, not the screen.
 const start=go(0,2.73);
 orbit(span(-1,0,2.31,3.36),mix(-.91,.18,start),1.77,0,-31+59*start,3.64+.55*arch(0,2.73)-1.12*start,11-7*start,44+8*arch(0,2.5),-1+3*start,true);
 const dive=go(4.1,6.68);
 orbit(span(3.97,4.68,6.09,6.96),.04,2.4-1.227*go(4.12,5.43)+.17*go(5.5,6.24),.226,36-68*dive,1.63+.21*arch(4.8,6.32),5+56*arch(4.46,6.23),37,1);
 const arc=go(9.96,14.64),call=arch(10.28,14.27);
 orbit(span(9.18,10.19,14.42,15.46),.217-.035*call,1.675+.06*call,0,-56+104*arc,2.42-.68*call,10-17*call+3*arc,40,2-4*arc,true);
 const chase=go(16.21,17.94);
 orbit(span(16.02,16.76,17.59,18.44),.263-.51*go(17.04,17.93),1.857-.38*go(16.85,17.53),.04+.51*go(16.91,17.74),-24+42*chase,2.6-.57*chase,11-8*chase,44,-2+4*chase,true);
 orbit(span(18.84,19.58,20.55,21.42),.273,1.677,.27,30-34*go(19.15,21.08),3.45,13+11*arch(19.05,21),44,0,true);
 orbit(span(21.28,21.97,22.52,23.28),1.026,2.21,-.55,-23+43*go(21.48,22.99),2.53,1,37,-1);
 let kick=0;for(let a of [...eggtimes,23.59,26.75])if(t>a&&t<a+.132)kick+=sin(95*(t-a))*exp(-19*(t-a));camera.position.set(x,y,z);camera.lookAt(tx+kick*.011,ty+kick*.007,tz);camera.rotateZ(roll*PI/180);camera.fov=fov;camera.updateProjectionMatrix()
}
const out=document.querySelector('#c'),oc=out.getContext('2d',{alpha:false});let vignette;
window.init=({env:e,w})=>{width=w;env=e;renderer.setSize(w,w*16/9);out.width=w;out.height=w*16/9;oc.scale(w/540,w/540);vignette=oc.createRadialGradient(270,427,175,270,453,579);vignette.addColorStop(0,'#33144d00');vignette.addColorStop(.68,'#2b134515');vignette.addColorStop(1,'#1c0b394d');console.log(renderer.getContext().getParameter(0x1f02))};
function overlay(){c=oc;c.fillStyle=vignette;c.fillRect(0,0,540,960);const flash=hit(3.23,.134)+hit(7.58,.144);if(flash){c.globalAlpha=flash*.98;c.fillStyle='#fff0bf';c.fillRect(0,0,540,960);c.globalAlpha=1}
 const sunlit=c.createLinearGradient(0,0,540,870);sunlit.addColorStop(0,'#ffcc6138');sunlit.addColorStop(.47,'#ffe69a06');sunlit.addColorStop(1,'#30146d24');c.fillStyle=sunlit;c.fillRect(0,0,540,960);
 for(let i=0;i<22;i++){let x=(i*83+9*t)%560,y=(183*i-21*t+1000)%990;oval(x,y,1+i%3,1+i%3,'#fff5c051',null)}
 for(let a of [.83,1.32,1.91,2.36,8.41,8.93,9.35]){let u=(t-a)/.4;if(u<0||u>=1)continue;const q=new T.Vector3(.37,1.72,0).project(camera);at(270+270*q.x,480-480*q.y,0,()=>{c.globalAlpha=(1-u)*.97;for(let j of [-1,1]){let r=111+83*u;c.beginPath();c.arc(0,0,r,j<0?2.74:-.4,j<0?3.54:.4);paint(null,cream,6)}})}
 for(let t0 of [...eggtimes,23.59,26.74]){let u=(t-t0)/.24;if(u<0||u>1)continue;let pos=t0===23.59?pail.position:t0===26.74?phone.position:eggs[eggtimes.indexOf(t0)][0].position;let pt=pos.clone().project(camera);at(270+270*pt.x,480-480*pt.y,0,()=>{for(let i=0;i<10;i++)at(0,0,i*TAU/10,()=>{let y=46+107*u;path(`M0 ${y}l${8*(1-u)} 7L0 ${y+48*(1-u)}Z`,i%2?cream:gold,null)})})}
 if(t>6.76&&t<7.53){for(let k=0;k<4;k++){let u=go(6.8+.094*k,6.92+.094*k);if(u)box(356+18*k,298-(18+12*k)*u,14,(18+12*k)*u,'#9eee4b',3,ink,2)}}
}
let episode;
window.loadEpisode=async (id,options)=>{
 if(id==='petok')return;
 const {create}=await import(`./episodes/${id}.js`);
 for(const obj of sc.children)if(!permanent.has(obj)&&!puppets.slice(1).includes(obj)&&obj!==apron)obj.visible=false;
 const canvas=fn=>{c=oc;c.save();c.lineCap='round';c.lineJoin='round';fn();c.restore()};
 const drawStage=(stage=sc,back=room)=>{
  if(back){renderer.setClearAlpha(1);renderer.render(back,camera);oc.filter=`blur(${width/540*2.7}px)`;oc.drawImage(renderer.domElement,-5,-6,550,972);oc.filter='none'}
  renderer.setClearAlpha(back?0:1);renderer.render(stage,camera);oc.drawImage(renderer.domElement,0,0,540,960);
  oc.fillStyle=vignette;oc.fillRect(0,0,540,960);
 };
 episode=create({T,sc,room,camera,renderer,canvas,drawStage,screen:oc,output:out,actors:puppets.slice(1),
  cube,cyl,ball,plane,mesh,group,tube,shade,canvasTexture,use,at,grad,text,path,stroke,oval,box,drawCap,
  human,blink,go,span,arch,hit,key,mix,clamp,smooth,ink,cream,red,gold,teal,trim,pine,plank,awning,poster,light,sun,GLTFExporter},options);
};
window.exportCity=()=>episode.exportCity();
window.movie=i=>{t=i/60;amp=(env[i]||0)*.5+(env[i+1]||0)*.36+(env[i+2]||0)*.14;if(episode)return episode.frame(t,amp);framing();const ph=handset();let bx=chicken();props(bx);human(false,-1.31+span(23.69,24.64,24.85,25.54)*.456,ph);human(true,2.98-1.89*go(20,21.45)-.35*span(24.12,24.78,24.96,25.4),ph);
 renderer.setClearAlpha(1);renderer.render(room,camera);oc.filter=`blur(${width/540*(1.2+clamp((3-camera.position.z)/2)*2.3)}px)`;oc.drawImage(renderer.domElement,-5,-6,550,972);oc.filter='none';renderer.setClearAlpha(0);renderer.render(sc,camera);oc.drawImage(renderer.domElement,0,0,540,960);overlay();return out.toDataURL('image/jpeg',.96).split(',')[1]};
window.exportAssets=async()=>{
 const png=(name,el)=>window.saveArt(name+'.png',el.toDataURL('image/png').split(',')[1]);
 const glb=async(name,model)=>{
  const exporter=new GLTFExporter();const result=await exporter.parseAsync(model,{binary:true,trs:true,onlyVisible:true,maxTextureSize:2048});
  const bytes=new Uint8Array(result);let data='';
  for(let i=0;i<bytes.length;i+=24576)data+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)));
  await window.saveArt(name+'.glb',data);
 };
 function pose(seconds){t=seconds;amp=0;framing();const ph=handset();let bx=chicken();props(bx);human(false,-1.31,ph);human(true,1.09,ph)}
 pose(21.8);renderer.render(room,camera);
 for(const [name,tex] of Object.entries({kayu:plank,lis:trim,pinus:pine,ubin:tile,langit:outside,poster,kanopi:awning,menu:mural,plester:plaster,jam:clockFace,iklan:ad,lantai:floorMap,sim:chip,layar:screen,serat:wear}))await png('tekstur-'+name,tex.image);
 const armParts=hands.map(h=>[...h.pieces,h.cuff,h.palm]);
 const actors=new Set([...puppets,...armParts.flat()]);
 const clean=o=>{const copy=o.clone();copy.traverse(n=>{if(n.isLine||n.isLight)n.visible=false});return copy};
 const set=new T.Scene();set.add(clean(room));
 for(const o of sc.children)if(!actors.has(o)&&!o.isLight&&o.visible)set.add(clean(o));
 await glb('warung-3d',set);
 for(const [name,obj] of Object.entries({ember:pail,hp:phone,dudukan:dock,cangkir:mug,telur:eggs[0][0],sim:card})){
  const part=clean(obj);part.visible=true;part.position.set(0,0,0);part.rotation.set(0,0,0);part.scale.setScalar(1);await glb(name,part);
 }
 for(const o of actors)o.visible=false;
 for(const [name,sec] of [['kiri',10.46],['tengah',12.04],['kanan',14.21]]){
  t=sec;framing();renderer.setClearAlpha(1);renderer.render(room,camera);oc.drawImage(renderer.domElement,0,0,540,960);renderer.setClearAlpha(0);renderer.render(sc,camera);oc.drawImage(renderer.domElement,0,0,540,960);await png('set-'+name,out);
 }
 const ortho=new T.OrthographicCamera(-1.47,1.47,1.47,-1.47,.01,15);renderer.setSize(1440,1440);renderer.setClearAlpha(0);
 for(const [name,sec,idx] of [['ayam',0,0],['ayam-kaget',2.31,0],['ayam-operator',12.8,0],['ayam-lompat',16.94,0],['ayam-1978',28,0],['dede',1,1],['dede-kaget',2.35,1],['bokap',21.84,2],['bokap-senyum',23.99,2]]){
  pose(sec);const actor=puppets[idx],keep=new Set([actor,...(idx===0?[]:idx===1?armParts[0]:[...armParts[1],...armParts[2]])]);
  for(const o of sc.children)o.visible=o.isLight||keep.has(o);
  actor.rotation.y=0;ortho.position.set(actor.position.x,idx===0?actor.position.y-.22:1.64,6);const s=idx===0?.8:1.46;ortho.left=-s;ortho.right=s;ortho.bottom=-s;ortho.top=s;ortho.updateProjectionMatrix();
  renderer.render(sc,ortho);await png(name,renderer.domElement);
 }
};

function drawCap(){path('M-156 -85L-148 -178Q-44 -227 142 -182L159 -88Q-19 -119 -156 -85','#2e273a',ink,7);stroke('M-149 -107Q4 -130 151 -107',6,'#684559')}
