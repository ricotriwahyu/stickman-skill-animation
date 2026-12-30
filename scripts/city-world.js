import {chooseCity} from './city-catalog.mjs';

// The origin is a flat acting lane. All architecture is behind it, leaving
// x=-2..2, z=-0.7..0.7 free for characters and the camera's sight lines.
export function buildWorld(s,id){
 const {T,group,cube,cyl,ball,plane,mesh,tube,canvasTexture,grad,box,stroke,text,oval,at,ink,red,teal,gold,cream,plank,trim,pine,awning,light,sun}=s;
 const {PI,sin,cos}=Math,roof=id==='rooftop',beach=id==='beachfront',farm=id==='farm-lane';
 const city=new T.Scene();city.name=chooseCity(id).label;city.add(light.clone(),sun.clone());
 const haze=roof?'#ffad9c':'#c2edff';city.background=new T.Color(haze);city.fog=new T.Fog(haze,12,34);
 const block=(...args)=>cube(...args,city), pole=(...args)=>cyl(...args,city),dot=(...args)=>ball(...args,city);
 let seed=219;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const sky=canvasTexture(768,1024,()=>{
  box(0,0,768,1024,grad(0,0,0,780,...(roof?['#523c92','#f27f97','#ffc782']:['#278bdf','#63cefa','#fff2c7'])),0,null);
  oval(488,475,66,66,roof?'#fff5af':'#fffdd8',null);
  for(let i=0;i<23;i++){let x=rand()*740,y=rand()*487+103;for(let k=-2;k<3;k++)oval(x+k*26,y+k*k*3,41,25-k*k*3,roof?'#ffd2c8a1':'#fff9e1db',null)}
 });
 const backdrop=plane(0,3,-18,52,25,sky,city,true);backdrop.material.fog=false;
 const surface=canvasTexture(1024,1024,()=>{
  const cols=beach?['#f3bc71','#f7cb82']:farm?['#d99350','#ecaf62']:roof?['#9a7690','#99768c']:id==='city-park'?['#d4a37a','#eeb987']:['#bd9683','#deb7a1'];
  box(0,0,1024,1024,cols[0],0,null);
  if(!farm&&!beach)for(let i=0;i<16;i++)for(let j=-1;j<16;j++)box(j*64+i%2*32,i*64,64,64,rand()>.76?cols[0]:cols[1],2,'#6342528c',1.3);
  for(let i=0;i<2500;i++)oval(rand()*1024,rand()*1024,rand()*2.6,.76,i%2?'#58383543':'#fff5ce71',null);
 });
 function flat(x,y,z,w,d,texture){let m=plane(x,y,z,w,d,texture,city);m.rotation.x=-PI/2;return m}
 flat(0,0,0,16,13,surface);
 const contact=canvasTexture(128,128,()=>{for(let i=0;i<14;i++)oval(64,64,63-i*2,63-i*2,'#3313450d',null)});
 const shadow=(x,z,w,h)=>{let q=flat(x,.009,z,w,h,contact);q.material.depthWrite=false;return q};
 function sign(label,x,y,z,w,h,bg=teal){const tex=canvasTexture(768,192,()=>{
  box(0,0,768,192,bg,12,ink,10);box(11,12,746,168,null,7,'#fff0ac',5);text(label,384,99,119,cream,'Impact',708)});plane(x,y,z,w,h,tex,city,true)}
 function tree(x,z,size=1){
  const g=group(x,0,z,city);g.name='Shade tree';g.scale.setScalar(size);shadow(x,z,size*1.8,size*.7);
  cyl(0,1,0,.084,.182,2,trim,g);for(let k of [-1,1])tube([[0,.85,0],[k*.39,1.47,.02],[k*.55,1.98,0]],.072,'#7b4934',g);
  for(let j=0;j<11;j++){let a=j*2.4;ball(.62*cos(a),2.14+rand()*.675,.46*sin(a),.601,.57,.52,['#2d8355','#71b53c','#289372','#a4cd44'][j%4],g)}
  ball(0,2.89,0,.67,.67,.62,'#81c645',g);
 }
 function building(x,z,w,h,col,lamp=false){
  const g=group(x,0,z,city);g.name='Facade';cube(0,h/2,0,w,h,2.12,col,g);cube(0,h,0,w+.23,.16,2.31,cream,g);
  for(let j=0;j<Math.floor(h-1);j++){
   let y=h-.62-j;for(let k of [-1,0,1]){
    const X=k*w*.296;cube(X,y,1.072,w*.226,.68,.058,ink,g,false);
    cube(X,y,1.112,w*.226-.069,.568,.036,lamp&&rand()>.47?'#ffcc63':'#427a93',g,false);
    cube(X,y+.13,1.139,w*.16,.039,.014,lamp?'#e6956c':'#93def0',g,false);
   }
  }
  cube(0,h+.294,-.28,w*.51,.55,.9,'#607589',g);
 }
 function shop(x,label,col){
  block(x,1.99,-5.65,3.58,3.98,2.3,col);block(x,4.014,-5.65,3.75,.156,2.54,trim);
  for(let j of [-1,0,1]){block(x+j*1.08,1.25,-4.473,1,2.47,.053,'#1f415c');block(x+j*1.08,1.39,-4.421,.86,1.96,.029,'#4ba5ae');block(x+j*1.08,1.69,-4.39,.85,.06,.04,cream)}
  sign(label,x,3.42,-4.42,3.21,.74,col===teal?'#9b2438':teal);
  block(x,2.89,-4.16,3.631,.1,.868,cream);plane(x,2.599,-3.715,3.64,.713,awning,city,true);
 }
 function skyline(){for(let i=-5;i<=5;i++)building(i*3.05,-10.5-rand()*2.8,2.88,3.8+rand()*7,roof?['#51446d','#6c5685','#866294'][i%3+1]||'#513e64':['#7da9b1','#aebebb','#558ea4'][Math.abs(i)%3],roof)}
 function rail(z){for(let i=-6;i<=6;i++)block(i,.54,z,.093,1.08,.095,trim);for(let h of [.34,.851])block(0,h,z,12.31,.104,.129,pine)}
 function bench(x,z){for(let k of [-1,1])block(x+k*.73,.26,z,.12,.52,.4,ink);block(x,.53,z,2,.113,.52,plank);for(let j=0;j<2;j++)block(x,.79+.217*j,z-.266,2,.195,.1,plank);shadow(x,z,2.55,.79)}
 function streetlight(x,z){pole(x,1.54,z,.055,3.08,ink);pole(x,.295,z,.127,.59,teal);pole(x,3.195,z,.227,.28,'#ffdc7f');pole(x,3.39,z,.267,.1,ink);dot(x,3.485,z,.125,.099,.125,teal);shadow(x,z,.57,.33)}
 function grass(x,z){for(let i=0;i<7;i++){let o=dot(x+rand()*.49,.17,z+rand()*.24,.058,.215,.038,i%2?'#86bf43':'#2c8d58');o.rotation.z=rand()-.5}}
 if(id==='city-center'){
  skyline();for(let j=-2;j<=2;j++)shop(j*3.6,['KORAN','TOKO ROTI','KOPI SORE','APOTEK','BENGKEL'][j+2],[red,teal,'#f4a62b',teal,'#b64a40'][j+2]);
  block(0,-.029,-2.409,16,.09,2.31,'#434764');for(let j=-6;j<=6;j++)block(j,.022,-2.42,.5,.008,.051,'#ffe699');
  for(let j=-2;j<=2;j++)block(1.711+j*.34,.036,-2.41,.189,.019,2.14,cream);
  for(let k of [-1,1]){streetlight(k*1.89,-1.02);tree(k*3.26,-1.14,1.11)}
  block(-1.966,2.69,-1.01,1.5,.409,.102,ink);sign('JL. MELATI',-1.966,2.69,-.947,1.49,.39,teal);
  const car=group(-1.67,.01,-2.65,city);car.name='Angkot';cube(0,.468,0,1.93,.557,.91,'#13a891',car);cube(.078,.908,0,1.62,.53,.885,'#f7bf42',car);
  for(let j=-1;j<2;j++)cube(.076+j*.511,.904,.446,.441,.41,.035,'#244464',car);
  for(let k of [-1,1])for(let j of [-1,1]){ball(.611*k,.231,.409*j,.22,.22,.103,ink,car);ball(.611*k,.231,.501*j,.114,.114,.034,cream,car)}
 }else if(id==='market-street'){
  for(let j=-2;j<=2;j++)shop(j*3.6,['IKAN','SAYUR','PASAR PAGI','BUAH','JAJAN'][j+2],j%2?teal:'#f3a451');
  for(let k of [-1,1]){let x=1.94*k,z=-1.92;
   block(x,.55,z,2,1.1,1,plank);block(x,1.09,z,2.11,.103,1.1,pine);shadow(x,z,2.6,1.74);
   for(let a of [-1,1])pole(x+.9*a,1.441,z,.052,2.882,trim);
   for(let j=0;j<9;j++){let slat=block(x+(j-4)*.267,2.88,z,.267,.094,1.69,j%2?cream:k===1?teal:red);slat.rotation.x=.22;block(x+(j-4)*.267,2.556,z+.808,.267,.29,.058,j%2?cream:k===1?teal:red)}
   for(let i=-4;i<=4;i++)for(let j=0;j<3;j++)dot(x+i*.211,1.242+.049*j,z+.27-.26*j,.119,.122,.115,k<0?(i<0?'#ef4433':'#fa9421'):(i<0?'#99bd29':'#f6c443'));
   sign(k<0?'JERUK':'MANGGA',x,.697,z+.512,1.47,.429,k<0?red:teal);
  }
  for(let j=-6;j<=6;j++)block(j*.57,3.48+.026*j*j,-2.09,.114,.72,.17,[red,teal,gold][Math.abs(j)%3]).rotation.z=.67;
  tube([[-4,4.75,-2.1],[0,3.81,-2.1],[4,4.75,-2.1]],.026,ink,city)
 }else if(id==='city-park'){
  skyline();block(0,-.022,-3.93,16,.067,5.71,'#89bc49');
  for(let k of [-1,1]){tree(k*2.12,-2.212,1.39);tree(k*4,-3.19,1.76);bench(k*1.827,-1.49);streetlight(k*3.2,-1.4)}
  for(let j=0;j<2;j++){pole(0,.226+j*.933,-3.1,1.12-j*.56,.325,'#c8dcbb');pole(0,.413+j*.915,-3.1,1.078-j*.56,.056,'#4dcced')}
  pole(0,.97,-3.1,.142,1.212,'#87ac91');for(let j of [-1,1])tube([[0,1.52,-3.1],[j*.399,1.892,-3.1],[j*.861,.432,-3.12]],.041,'#90f6ff',city);
  for(let j=0;j<43;j++){const x=rand()*7-3.5,z=-1.28-rand()*.29;grass(x,z);dot(x,.365,z,.071,.08,.075,[red,cream,gold][j%3])}
 }else if(farm){
  block(0,-.02,-3.82,16,.065,5.22,'#8db849');rail(-1.49);
  for(let i=-5;i<=5;i++)dot(i*2.3,.37,-9-rand()*2.5,3.21,1.7+rand()*2,2.4,i%2?'#649358':'#439269');
  block(.83,1.244,-4.771,3.25,2.48,2.183,'#c5412b');
  for(let j=-8;j<=8;j++)block(.83+j*.19,1.24,-3.658,.021,2.44,.04,'#932d2c');
  for(let k of [-1,1]){const panel=block(.83+k*.89,2.99,-4.771,2.171,.137,2.64,ink);panel.rotation.z=-k*.581;
   block(.83+k*.806,1.31,-3.608,.092,2.41,.083,cream);block(.83+k*.378,1.21,-3.59,.76,2.31,.08,'#a22722');block(.83,1.298,-3.522,.104,2.79,.058,cream).rotation.z=k*.572}
  sign('KEBUN UDIN',.83,2.424,-3.39,2.537,.502,teal);
  pole(-2.016,1.39,-4.25,.599,2.78,'#efcf9b');dot(-2.016,2.79,-4.25,.64,.43,.64,teal);
  for(let j=-6;j<=6;j++)grass(j*.475,-1.34);for(let k of [-1,1])tree(k*3.47,-2.27,1.49);
 }else if(beach){
  block(0,-.166,-9.27,36,.41,14,'#18bcca');for(let j=0;j<33;j++)block(16*rand()-8,.048,-2.46-rand()*9,rand()*2+.3,.012,.073,cream);
  for(let k of [-1,1]){const x=k*2.22;let tree=group(x,0,-1.77,city);tree.rotation.z=k*.133;cyl(0,1.91,0,.121,.169,3.82,'#985c39',tree);
   for(let j=0;j<9;j++){let leaf=group(0,3.75,0,tree);leaf.rotation.y=j*.698;ball(.941,0,0,1.137,.107,.343,j%2?'#4eae64':'#278664',leaf).rotation.z=-.29}
   for(let j=-1;j<=1;j++)ball(j*.19,3.487,.12,.154,.181,.146,'#875234',tree);
   pole(k*1.54,.968,-1.5,.038,1.934,cream);mesh(new T.ConeGeometry(1.078,.469,12),k===1?red:gold,k*1.54,1.96,-1.5,city,true);shadow(k*1.54,-1.5,2.24,.78)
  }
  block(.13,.223,-5.1,1.462,.269,.528,red);pole(.12,1.026,-5.09,.033,1.42,ink);mesh(new T.ConeGeometry(.459,1.29,3),cream,.117,1.069,-5.1,city);
 }else if(roof){
  skyline();rail(-1.57);for(let k of [-1,1]){pole(k*2.841,2,-1.592,.056,4,ink);tree(k*3.19,-1.78,.61)}
  tube([[-2.84,4,-1.6],[0,3.24,-1.62],[2.84,4,-1.6]],.026,ink,city);
  for(let i=-6;i<=6;i++){let x=i*.439,y=3.23+.094*x*x;pole(x,y-.099,-1.592,.042,.181,ink);dot(x,y-.222,-1.592,.092,.132,.092,'#ffe28b')}
  for(let i=-2;i<=2;i++)block(i*.97,.028,1.811,.412,.012,.126,cream)
 }
 return {city,shadow};
}
