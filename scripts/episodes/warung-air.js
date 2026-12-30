// Episode 02: a tabletop fan accidentally turns a diner into an airline.
export function create(stage){
 const {T,sc,room,camera,canvas,drawStage,screen:c,output,actors,cube,cyl,ball,plane,mesh,group,tube,shade,canvasTexture,use,at,grad,text,path,stroke,oval,box,drawCap,human,blink,go,span,arch,hit,key,mix,clamp,ink,cream,red,gold,teal,trim,pine,plank,awning,poster,light,sun}=stage;
 const {PI,sin,cos,max,min}=Math,tau=2*PI;
 const ring=(x,y,z,r,w,color,parent)=>mesh(new T.TorusGeometry(r,w,8,68),color,x,y,z,parent);
 const fan=group(-.285,1,.136),cage=group(0,.863,0,fan),rotor=group(0,0,0,cage);
 const fx=group();
 shade(-.285,.14,1.17,.72);
 cube(0,.046,.032,.798,.092,.548,ink,fan);cube(0,.089,.032,.77,.078,.53,teal,fan);
 cube(0,.148,.032,.706,.052,.469,'#8edccc',fan);
 cyl(0,.484,-.139,.049,.073,.704,'#275e6e',fan);cyl(0,.263,-.139,.091,.108,.2,teal,fan);
 ball(0,0,-.139,.214,.215,.136,teal,cage);
 ring(0,0,-.048,.506,.034,ink,cage);ring(0,0,.043,.507,.025,teal,cage);ring(0,0,.081,.501,.014,'#b2eacf',cage);
 const blades=canvasTexture(768,768,()=>{at(384,384,0,()=>{for(let j=0;j<4;j++)at(0,0,j*PI/2,()=>{
  path('M-14 -11Q-185 -199 -63 -314Q-4 -373 126 -295Q171 -265 134 -214Q35 -159 32 -22Z',grad(-70,-330,90,-50,'#ffda57','#ff8645','#db3530'),ink,8);
  stroke('M-69 -261 Q-24 -350 93 -287',9,'#fff0ae');stroke('M-25 -91 Q-93 -183 -58 -221',5,'#e76a31');
 })})});plane(0,0,0,1,1,blades,rotor,true);
 for(let j=0;j<12;j++){
  const spoke=group(0,0,0,cage);spoke.rotation.z=j*PI/6;tube([[0,.09,.155],[.029,.3,.139],[0,.5,.084]],.0058,'#1c4353',spoke);
 }
 ring(0,0,.13,.363,.006,'#29606a',cage);ring(0,0,.163,.118,.015,ink,cage);
 ball(0,0,.145,.113,.113,.046,'#337d80',cage);
 const badge=canvasTexture(180,180,()=>{oval(90,90,87,87,'#0c665e',ink,5);text('BAYU',90,95,51,cream,'Impact',138)});
 plane(0,0,.194,.19,.19,badge,cage,true);
 const buttons=[1,2,3].map((n,i)=>{
  const b=group(.202*(n-2),.191,.146,fan);cube(0,0,0,.154,.084,.164,ink,b);
  cube(0,.012,0,.147,.078,.163,[teal,'#eea617',red][i],b);
  let label=canvasTexture(112,100,()=>{text(n,56,51,90,cream,'Impact')});plane(0,0,.084,.119,.076,label,b,true);plane(0,.053,0,.139,.125,label,b,true).rotation.x=-PI/2;return b;
 });
 const ticket=canvasTexture(256,150,()=>{box(4,4,248,142,'#ffe194',4,ink,7);text('BEKAS',128,39,43,ink,'Impact');text('Rp 15.000',128,100,56,red,'Impact',220)});
 const tag=group(.4,-.249,.147,cage);tube([[.404,-.245,.08],[.42,-.267,.15],[.4,-.25,.147]],.006,ink,cage);plane(0,-.089,0,.278,.16,ticket,tag,true);
 const hat=plane(0,0,.005,.856,.436,canvasTexture(480,240,()=>at(240,304,0,()=>drawCap())),sc,true);
 const mic=group(1.52,1.236,.076);cyl(0,-.011,0,.037,.032,.326,ink,mic);cyl(0,.116,0,.049,.05,.039,gold,mic);ball(0,.196,0,.084,.094,.084,ink,mic);ring(0,.194,0,.086,.008,'#8d91ab',mic).rotation.x=PI/2;
 for(let j=0;j<5;j++)ring(0,.143+.022*j,0,.071+.012*sin(j*.785),.003,'#a8abbf',mic).rotation.x=PI/2;
 cyl(1.52,1.036,.076,.118,.14,.071,teal);shade(1.52,.076,.37,.29);
 const rice=group(.677,1,.586);shade(.677,.586,.826,.62);cyl(0,.036,0,.338,.249,.066,cream,rice);ring(0,.073,0,.322,.01,teal,rice).rotation.x=PI/2;
 ball(0,.07,0,.237,.139,.19,'#c4692b',rice);
 for(let j=0;j<47;j++){let a=j*2.4,r=.214*Math.sqrt(j/47);ball(r*cos(a),.079+.126*Math.sqrt(1-(r/.24)**2),r*.81*sin(a),.032,.021,.019,['#fda34e','#dc7336','#ffcc7b','#43984d'][j%4],rice).rotation.y=a}
 ball(.041,.201,0,.16,.029,.132,cream,rice);ball(.043,.229,0,.08,.054,.073,gold,rice);
 const slips=Array.from({length:8},(_,i)=>{
  let m=plane(0,0,0,.163,.224,canvasTexture(96,146,()=>{box(0,0,96,146,cream,0,ink,5);text('UDIN',48,26,23,red);for(let y=50;y<125;y+=15)stroke(`M11 ${y}h71`,4,'#806051')}),sc,true);m.material.side=T.DoubleSide;return m
 });
 const hand=ball(0,0,0,.046,.046,.046,ink),armPath=[];
 for(let j=0;j<16;j++){const m=cyl(0,0,0,.017,.017,1,ink,sc,8);m.clear();armPath.push(m)}
 function reach(shoulder,target){
  const elbow=new T.Vector3(-1.08,1.38,.668),curve=new T.CubicBezierCurve3(new T.Vector3(...shoulder),elbow,new T.Vector3(target.x-.14,target.y+.073,.664),target);
  const up=new T.Vector3(0,1,0);hand.position.copy(target);
  armPath.forEach((m,i)=>{let a=curve.getPoint(i/16),b=curve.getPoint((i+1)/16),v=b.clone().sub(a);m.position.copy(a).lerp(b,.5);m.scale.y=v.length()+.004;m.quaternion.setFromUnitVectors(up,v.normalize())})
 }
 // Flight exterior is a second set, not an overlay printed on the interior.
 const sky=new T.Scene();sky.add(light.clone(),sun.clone());sky.fog=new T.FogExp2('#a3d9ff',.018);sky.background=new T.Color('#75c9ff');
 const cloudMap=canvasTexture(512,512,()=>box(0,0,512,512,grad(0,0,0,512,'#2066de','#76ceff','#fff1cd'),0,null));
 plane(0,0,-24,110,70,cloudMap,sky,true);
 const house=group(0,0,0,sky);
 cube(0,-.43,0,3.62,1.12,2.23,plank,house);cube(0,-1.01,0,3.87,.157,2.46,trim,house);
 cube(0,.58,-1.07,3.59,1.23,.11,'#fbb86d',house);
 for(let sign of [-1,1]){
  cube(sign*1.726,.596,0,.138,1.96,2.11,'#148787',house);
  cube(sign*1.71,.69,1.114,.113,1.81,.131,trim,house);
  const wing=cube(sign*2.4,-.56,0,1.73,.114,1.056,'#ffb824',house);wing.rotation.z=sign*.184;
  cube(sign*3.226,-.336,0,.138,.272,1.1,red,house);
  const roof=cube(0,1.59,sign*.637,4,.134,1.58,red,house);roof.rotation.x=.438*sign;
  for(let j=0;j<16;j++){const beam=cube(-1.94+j*.255,1.662,.637*sign,.046,.052,1.571,'#fc7046',house,false);beam.rotation.x=.438*sign}
 }
 cube(0,.091,1.17,3.826,.142,.418,pine,house);plane(0,-.441,1.138,2.267,.951,poster,house,true);plane(0,1.106,1.431,4.013,.761,awning,house,true);
 const sign=canvasTexture(900,220,()=>{box(3,3,894,214,'#11696b',27,ink,10);box(17,17,866,186,null,17,'#ffce6c',6);text('WARUNG AIR',450,118,153,cream,'Impact',809)});
 plane(0,2.113,.3,3.034,.764,sign,house,true);for(let x of [-.972,.972])cube(x,1.9,.245,.083,.662,.086,trim,house);
 const aerialCast=actors.map((a,i)=>plane(i?.765:-.765,.297,.573,2.24,1.98,a.material.map,house,true));
 const propellers=[-1,1].map(s=>{const p=group(s*2.407,-.65,.58,house);ball(0,0,0,.218,.218,.358,teal,p);plane(0,0,.372,1.187,1.187,blades,p,true);ball(0,0,.41,.121,.121,.121,gold,p);return p});
 const clouds=Array.from({length:29},(_,i)=>{let p=group(0,0,0,sky);for(let j=-2;j<=2;j++)ball(j*.824,1.11-.21*j*j,0,1.24,1.15-.12*j*j,1.13,j%2?'#ebfbff':'#fffbf0',p);p.scale.setScalar(.47+(i%5)*.27);return p});
 const parcel=group(0,0,0,sky);
 const fabric=canvasTexture(960,600,()=>{
  for(let i=0;i<5;i++){let x=18+i*184;path(`M${x} 485Q${x} ${195-68*(2-Math.abs(i-2))} 480 33Q${x+184} ${120+22*Math.abs(i-2)} ${x+184} 485Q${x+92} 406 ${x} 485Z`,i%2?cream:red,ink,10)}
  path('M18 485C-2 -92 945 -130 938 485Q843 397 754 485Q674 399 570 485Q480 397 386 485Q300 409 202 485Q110 404 18 485Z','#fc4834',ink,12);
  for(let j of [202,570])path(`M${j} 485 Q${j} 83 480 45 Q${j+184} 117 ${j+184} 485Q${j+92} 400 ${j} 485Z`,cream,ink,7);
  stroke('M110 262Q185 121 345 88',12,'#ffae80');
 });
 const canopy=group(0,1.24,0,parcel);plane(0,0,0,2.532,1.58,fabric,canopy,true);
 for(let x of [-1.205,-.723,.723,1.205])tube([[x,-.468,0],[x*.68,-.87,0],[x*.252,-1.245,0]],.012,ink,canopy);
 cube(0,-.193,0,.946,.513,.73,'#f2c380',parcel);cube(0,.093,0,1.044,.092,.791,cream,parcel);cube(0,-.151,0,.084,.588,.81,'#b93528',parcel);
 plane(0,-.179,.419,.821,.296,canvasTexture(512,184,()=>{box(0,0,512,184,cream,8,ink,10);text('NASI GORENG',256,92,89,red,'Impact',478)}),parcel,true);
 const price=plane(0,-.777,.48,1.856,.536,canvasTexture(640,184,()=>{box(4,4,632,176,'#ffdc43',39,ink,10);text('+ Rp 5.000',320,92,118,ink,'Impact')}),parcel,true);
 const view=plane(-1.53,2.88,-3.49,3.332,2.967,cloudMap,room,true);view.material.transparent=true;
 const passing=Array.from({length:6},(_,j)=>ball(-1,2,-3.465,.312+.06*j,.129,.009,cream,room));
 const shots=[
  [0,-.285,1.78,0,2.14,-27,4,39],[1.68,-.633,1.812,0,3.99,9,10,42],[2.64,-.39,1.42,.143,2.53,16,24,39],[3.84,-.29,1.216,.268,1.624,-11,18,35],
  [4.47,-.32,1.27,.232,1.72,-14,14,36],[5.25,-.18,1.79,0,4.83,-7,10,46],[6.28,-.08,1.738,0,4.777,10,9,47],[6.96,.938,2.42,-.512,2.818,12,2,38],[7.66,1.09,2.936,-.49,3.276,-10,2,43],[8.49,.99,2.303,-.52,2.205,-17,1,37],
  [9.43,-1.164,2.242,-.44,2.42,13,5,41],[10.51,-.231,1.36,.15,2.217,8,27,36],[11.19,-.167,1.267,.19,1.422,-6,19,39],[11.95,-.356,1.852,0,2.04,-16,6,39],[12.78,-.12,1.896,0,4.92,4,8,49],[13.87,-.12,1.89,0,4.77,6,7,48],[14.54,-.13,1.845,0,5.364,1,4,49],
  [17.04,-1.038,2.212,-.44,2.8,9,4,39],[17.77,-1.19,2.29,-.424,2.373,-9,1,39],[18.86,1.139,1.82,-.31,3.491,17,9,43],[19.55,1.291,1.867,-.324,2.976,8,5,42],[20.25,.978,2.294,-.5,2.798,-13,2,39],[21.64,.964,2.181,-.54,2.43,9,1,40],[22.95,.716,1.294,.56,1.78,22,26,38],[23.61,.72,1.315,.511,1.716,-15,19,39],[24.52,.78,1.903,-.192,3.272,-12,7,41],[25.98,.944,2.302,-.47,2.313,7,7,39],[26.63,.925,2.267,-.51,2.39,1,3,39],[27.81,.956,2.285,-.565,2.31,-7,4,39],[28.41,.83,1.885,0,3.6,-4,12,44]
 ];
 function lens(x,y,z,r,az,el,fov,roll=0){let a=az*PI/180,b=el*PI/180;camera.position.set(x+r*sin(a)*cos(b),y+r*sin(b),z+r*cos(a)*cos(b));camera.lookAt(x,y,z);camera.rotateZ(roll);camera.fov=fov;camera.updateProjectionMatrix()}
 function interior(t){
  const index=shots.findIndex(s=>s[0]>t),i=index<0?shots.length-1:index,a=shots[i-1],b=shots[i];
  const k=go(a[0],b[0]);let [,x,y,z,r,az,el,fov]=a.map((v,j)=>mix(v,b[j],k));
  r+=2.31*arch(8.49,9.43)+2.28*arch(17.77,18.86)+.88*span(.52,1.17,2.64,3.4);
  x-=.193*span(.55,1.41,2.08,2.91);
  const rumble=span(13.76,14.16,14.51,14.74),bank=go(17,17.42)*.056*sin((t-17)*1.42);
  lens(x,y+.018*rumble*sin(63*t),z,r,az,el,fov,.016*rumble*sin(36*t)+bank);
  view.material.opacity=go(14,14.63);passing.forEach((p,j)=>{p.visible=t>=17;p.position.x=-3.64+((t*1.364+j*1.39)%4.07);p.position.y=1.81+(j%4)*.38});
  drawStage();
 }
 function exterior(t,ending){
  const u=go(14.43,17.03),v=go(28.23,31.06);
  house.position.set(ending?-.54-3.8*v:0,ending?1.8+4.4*v:-1.94+2.34*go(14.43,15.73),ending?-5-4*v:0);
  house.rotation.set(-.077,ending?.32:-.614+1.11*u,.11*sin(3*t));
  propellers.forEach(p=>p.rotation.z=-t*34);
  clouds.forEach((p,j)=>{p.position.set(((j*8.73-4.4*t+160)%32)-16,((j*6.72-1.87*t+120)%26)-13,-3-(j*7%17))});
  parcel.visible=ending;
  if(ending){
   const q=go(28.24,29.59);parcel.position.set(.45*(1-q)+.092*sin(5*t),1.27-1.27*q,-4+4*q);parcel.rotation.z=.127*sin(5*t)*q;
   canopy.scale.setScalar(.056+.944*go(28.8,29.23));canopy.position.y=.12+1.12*go(28.8,29.23);price.scale.setScalar(go(29.7,29.97)*(1+.1*arch(29.93,30.16)));
   lens(0,.56,0,8.4-3.21*v,8-12*v,3,44);
  }else lens(0,.19,0,12.7+2.2*arch(14.43,17.04),-7+15*u,-7+10*u,47,-.04);
  drawStage(sky,null);
 }
 const clicks=[4.31,6.25,10.97];
 function action(t,amp){
  const speed=go(4.31,4.86)+go(6.25,6.59)-2*go(11.2,11.67),sway=span(6.44,6.92,11,11.7),takeoff=arch(13.74,14.8);
  const rotation=(a,d)=>{const u=max(0,t-a);return u>d?u-d/2:u*u/(2*d)};
  rotor.rotation.z=-(rotation(4.31,.55)*12+rotation(6.25,.34)*17+rotation(10.97,.14)*28-rotation(11.2,.47)*57);
  cage.rotation.y=.16+.41*go(4.28,5.4)-.21*go(11.18,11.75);tag.rotation.z=-.25+speed*(.52+.128*sin(25*t));
  buttons.forEach((b,i)=>{b.position.y=.2-.034*span(clicks[i]-.07,clicks[i],clicks[i]+.06,clicks[i]+.17)});
  slips.forEach((m,i)=>{const u=clamp((t-6.4-i*.136)/1.6);m.position.set(.46+u*3.4,1.02+i*.002+u*1.14+1.22*sin(u*PI),-.148+.7*u);m.rotation.set(-PI/2+u*11,u*8,i*.04+u*7);m.visible=u<1});
  const hatOff=go(6.66,6.78),lift=go(18.57,19.65);
  hat.visible=t>=6.66&&t<8.31;hat.position.set(1.051+.55*arch(6.66,7.42)-2.77*go(7.12,8.31),2.636+.793*arch(6.66,8.31)+.53*go(7.5,8.31),-.53+.57*go(6.69,7.66));hat.rotation.z=go(6.66,8.31)*7.6;
  mic.position.set(1.52-.76*lift,1.236+.71*lift,-.03-.339*lift);mic.rotation.z=-.368*lift;
  const dadSpeaking=(t>=20.23&&t<26.03)||t>27.4;
  const yank=span(6.62,6.98,8.49,8.86),shock=span(13.66,14.27,18.31,19.06),grab=go(18.11,18.57);
  const press=max(...clicks.map(a=>span(a-.43,a-.1,a+.09,a+.5)));
  const index=t<5.6?0:t<8.86?1:2;
  const target=buttons[index].localToWorld(new T.Vector3(0,.09,0));
  const rest=new T.Vector3(-.931+.15*shock,1.385+.812*shock,-.244);target.lerp(rest,1-press);target.y+=.207*sin(press*PI);target.z+=.535*sin(press*PI);
  human(false,-1.19,{lay:0},{walk:0,lean:.14*press-.116*shock,lift:0,eyeDir:1-.85*shock,blink:blink(.61,2.67,4.37,5.4,6.62,8.72,9.71,11.29,12.06,13.29,14.18,17.49,19.88,23.4,26.9),surprised:max(yank,shock,.5*sway),nod:-.21*arch(4.4,5.63)+.26*press-.18*shock,talk:t<20.26?amp:0,
   arms(arm,shoulder){arm(-1,-177-31*shock,21-469*shock-319*span(8.71,9.25,10.12,10.48));reach(shoulder(1),target)}});
  const dadX=1.02,dadY=1.48,lean=.212*sway+.11*grab-.131*lift;
  human(true,dadX,{lay:0},{walk:0,lean,lift:0,eyeDir:-.91+.78*lift,blink:blink(.5,1.23,3.77,5.14,6.64,7.62,8.31,10.44,11.66,12.71,14.26,17.48,18.39,19.57,21.28,23.78,25.12,26.5,27.54),surprised:max(yank,.34*takeoff),nod:.225*yank-.116*arch(20.29,22.26)+.18*arch(26.11,27.48),talk:dadSpeaking?amp:0,
   hat(){if(!hatOff)drawCap()},arms(arm){
    arm(-1,-159-100*span(22.41,23.14,24.62,25.89),42-462*yank-161*span(22.41,23.14,24.62,25.89),84);
    arm(1,mix(162-46*yank,(mic.position.x-dadX)*420,grab),mix(58-531*yank,(dadY-mic.position.y)*420,grab),104);
   }});
 }
 function accents(t){canvas(()=>{
  const wind=span(4.32,4.77,11.15,11.56),strong=go(6.24,6.58);
  if(wind)for(let k=0;k<8;k++){
   let u=(t*(1.147+strong*.71)+k*.273)%1;
   const pos=new T.Vector3(-.054+u*2.26,1.79+.106*k+.083*sin(u*7+k),.051+.11*sin(k)).project(camera);
   c.globalAlpha=.79*wind*sin(u*PI);at(270+270*pos.x,480-480*pos.y,-.13,()=>stroke('M0 0q71 -39 97 -12t-20 3',3,cream));
  }
  c.globalAlpha=1;
  for(const a of clicks){let u=(t-a)/.23;if(u>=0&&u<1){const pt=buttons[clicks.indexOf(a)].getWorldPosition(new T.Vector3()).project(camera);at(270+270*pt.x,480-480*pt.y,0,()=>{for(let j=0;j<8;j++)at(0,0,j*PI/4,()=>stroke(`M0 ${24+u*54}v${(1-u)*23}`,6,gold))})}}
  if(t>26.12&&t<27.34)at(265,645,-.076,()=>{path('M-182 -48H182V46H-99L-172 92L-138 46H-182Z',cream,ink,6);text('BUNGKUS, PAK!',0,2,43,ink,'Impact')});
  for(const q of [14.46,17.035,28.25]){const f=hit(q,.158);if(f>0){c.globalAlpha=f;c.fillStyle='#fff9d9';c.fillRect(0,0,540,960)}}
 })}
 return {frame(t,amp){action(t,amp);if((t>=14.46&&t<17.035)||t>=28.25)exterior(t,t>=28.25);else interior(t);accents(t);return output.toDataURL('image/jpeg',.96).split(',')[1]}};
}
