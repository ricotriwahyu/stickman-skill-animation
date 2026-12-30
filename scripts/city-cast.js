import {people,animals} from './city-catalog.mjs';

// All portraits use the same foot origin. Layer order keeps ears behind the face
// and lets an actor blink, talk or change gestures without swapping the artwork.
export function castPainter(s){
 const {oval:e,path:p,stroke:l,box:b,at,grad,text,use,ink:K,cream:W,gold:Y,red:R,teal:B}=s;
 const {sin,cos,PI}=Math;
 const clothes=['#faf7e2','#e07828','#36549a','#f4fff8','#ffb935','#8766bc','#1aa475','#fff9e4','#315380','#4a9564','#d84a42','#1b92b6'];
 const furs=['#ffad4b','#c5854e','#fff8e9','#fff6df','#a87355','#98b5cf','#fff2da','#7ac659','#ffdf36','#fff6e4','#fff9f0','#ea6226'];
 const specs=(x,y)=>{for(const k of [-1,1])e(x+k*39,y,29,25,'#b3ecff33',K,5);l(`M${x-10} ${y}h20`,5)};
 function cap(col,sign){p('M-102 -17Q-108 -118 -7 -122Q91 -127 102 -35L111 -13Q2 -40 -102 -17Z',col,K,6);p('M-79 -29Q32 -59 122 -23Q140 -7 127 -6Q8 -25 -79 -12Z',K);e(7,-79,25,23,Y);text(sign,7,-79,24,K)}
 function person(id,t,pose,voice){
  const color=clothes[people.indexOf(id)],kid=id==='child',blink=pose==='blink'||Math.abs((t+people.indexOf(id)*.21)%2.13-1.22)<.052;
  const wow=pose==='shock',walk=pose==='walk',wave=pose==='wave',speaking=pose==='talk';
  const step=walk?sin(8*t):0,lean=wow?-.14:wave?.055:0;
  const y=kid?167:214,dy=walk?13*Math.abs(step):wow?12:0;
  at(256,727,0,()=>{
   for(const k of [-1,1]){let x=k*42+k*step*46,h=Math.max(0,k*step)*39;
    l(`M${k*39} ${-y+42-dy} Q${k*43+step*21} ${-y*.45-h} ${x} ${-h}h${k*23}`,14)}
   at(0,-y-dy,lean,()=>{
    p('M-77 47Q-104 -126 -39 -152Q-1 -171 44 -147Q100 -109 78 47Q6 62 -77 47Z',grad(-86,-120,94,45,'#fff5c9',color,color,'#634065'),K,7);
    p('M-71 19Q-2 32 76 15L78 48Q0 62 -75 47Z',id==='student'?R:id==='child'?B:'#3524453d',null);
    if(['doctor','police','student','teacher'].includes(id)){
     p('M-56 -124L-16 -74L0 -110L21 -74L51 -133',W,K,4);b(19,-70,43,28,W,4,K,3);l('M26 -61h29',4,B);
     if(id==='student')p('M-9 -100H7L15 -27L0 -13L-13 -27Z',R);
    }
    if(id==='doctor'){l('M-50 -121Q-91 -6 -29 -39Q8 -63 -8 -111',6);e(-32,-37,11,11,B);l('M38 -32v27m-13 -13h26',8,R)}
    if(id==='mechanic'||id==='farmer'){p('M-66 -123L-48 -33H46L61 -125L72 -109L63 42H-68L-77 -102Z','#234566');for(const k of [-1,1])e(47*k,-35,7,7,Y);b(-29,-17,58,36,'#4c7390',7)}
    if(id==='vendor'||id==='chef'){p('M-53 -121L-36 -50H36L53 -123L67 -107L73 50H-72L-65 -109Z',id==='chef'?B:R);text(id==='chef'?'KOKI':'LAKU',0,-7,23,W,'Impact')}
    if(id==='tourist')for(let j=0;j<4;j++){at((j%2)*75-38,Math.floor(j/2)*60-70,0,()=>{for(let a=0;a<5;a++)e(13*cos(a*1.257),13*sin(a*1.257),9,8,W,null);e(0,0,6,6,Y,null)})}
    if(id==='courier'){l('M-49 -119L42 34',14,K);b(-59,-68,118,50,'#fff2bc',13);text('KILAT',0,-41,32,K,'Impact')}
    if(id==='grandma'){p('M-69 -93Q0 -25 67 -92L65 -63Q0 -6 -71 -67Z','#fbe1a1',K,4);e(0,-36,14,17,B);for(let j=-2;j<=2;j++)e(j*29,8,6,9,'#f1bfa7',null)}
    if(id==='doctor'){b(14,-62,49,37,W,4);l('M38 -57v25m-12 -12h25',7,R)}
    for(const k of [-1,1]){
     const raised=wow||(k===1&&wave),wx=raised?(145+sin(t*12)*16):105,wy=raised?(-192+cos(10*t)*12):17+step*k*41;
     l(`M${k*69} -99Q${k*(raised?160:104)} ${raised?-94:-79} ${k*wx} ${wy}`,13);e(k*wx,wy,16,16,K,null);
     if(id==='mechanic'&&k<0)at(-wx,wy,-.29,()=>{l('M0 0V-64',18,K);l('M0 0V-64',10,'#aebdc5');p('M-8 -60Q-30 -68 -14 -96L-4 -79H5L14 -96Q30 -68 8 -60Z','#c1cfd6')})
    }
    at(0,-223+(kid?21:0),wow?.16:wave?-.09:0,()=>{
     if(id==='grandma')e(-68,-86,53,51,'#bfc7cb',K,7);
     if(id==='teacher'){e(-86,6,47,102,'#612d31');e(79,6,47,102,'#612d31')}
     e(0,5,112,103,K);e(0,0,111,101,grad(-70,-91,63,101,'#fffdf4','#fff1d8','#edc5ac'),K,5);
     const hair=id==='grandma'?'#d7d2cd':id==='teacher'?'#793932':'#512a28';
     p('M-110 4 Q-135 -73 -56 -99 Q-7 -136 34 -99 Q125 -96 107 -5Q88 -39 31 -65Q-26 -30 -75 -45L-96 0Z',hair,K,6);
     l('M-83 -62Q-64 -80 -17 -86',5,'#fff6de51');
     if(id==='police')cap('#2a4472','★');if(id==='student')cap(R,'S');if(id==='mechanic')cap('#367890','+');
     if(id==='child'){p('M-103 -30Q-92 -124 13 -107Q101 -99 106 -31Z','#e95236');l('M-3 -106V-139',6);at(-3,-136,t*6,()=>{e(-22,0,23,8,B);e(22,0,23,8,Y)})}
     if(id==='chef')p('M-89 -50L-91 -96C-155 -127 -101 -192 -58 -169C-55 -224 40 -221 51 -169C131 -196 146 -99 92 -92L83 -50Z',W,K,6);
     if(id==='courier'){p('M-109 23Q-154 -95 -50 -123Q97 -154 115 -41L127 -28L-69 -38L-82 47Z','#12a67e',K,7);l('M-85 -78Q-23 -123 56 -87',11,W);e(-99,9,23,26,B)}
     if(id==='farmer'||id==='vendor'||id==='tourist'){
      if(id==='farmer'){p('M-151 -48L-10 -146L154 -48Q-22 -17 -151 -48Z','#f9bc4f',K,6);for(let j=-3;j<=3;j++)l(`M-8 -137L${j*39} -48`,3,'#b46c3a')}
      else{b(-87,-119,172,84,id==='tourist'?'#ffcc65':'#f67d3e',41);l('M-84 -68H84',18,id==='tourist'?R:W);e(0,-46,136,18,'#ffbd56')}
     }
     for(let k of [-1,1]){const x=k*39;if(blink)l(`M${x-10} 9h20`,6);else{if(wow)e(x,6,23,26,'white');e(x+3,7,wow?6:9,wow?9:14,K,null)}at(x,-19-(wow?10:0),k*(wow?.3:-.1),()=>l('M-14 0q14 -5 28 0',6))}
     if(['teacher','grandma','doctor'].includes(id))specs(0,7);
     if(id==='tourist'){for(const k of [-1,1]){b(42*k-36,-15,72,47,K,18);l(`M${42*k-23} -4l12 15`,6,'#8788a2')}l('M-12 -2h24',7)}
     if(id==='police'||id==='farmer')p('M-1 35Q-29 18 -53 47Q-24 64 -1 46Q19 61 53 47Q27 18 -1 35',hair);
     if(speaking||wow)e(0,60,16,8+voice*14,'#8e3044');else l('M-17 56Q3 72 19 54',6);
    });
   });
  });
 }
 function animal(id,t,pose,voice){
  const fur=furs[animals.indexOf(id)],bird=['duck','chicken','pigeon'].includes(id),shock=pose==='shock',wave=pose==='wave',talk=pose==='talk';
  const walk=pose==='walk'?sin(t*9):0,blink=pose==='blink'||Math.abs(t%2.41-1.76)<.06;
  at(256,727,0,()=>{
   for(let k of [-1,1]){
    const x=k*(61+walk*24),y=-Math.max(0,walk*k)*36;
    l(`M${k*57} -95L${x} ${y}h${k*22}`,bird?14:33,K);l(`M${k*57} -95L${x} ${y}h${k*22}`,bird?6:21,bird?Y:fur)
   }
   at(0,-149-13*Math.abs(walk)-(shock?16:0),0,()=>{
    if(id==='rabbit'||id==='panda')e(127,22,34,34,W,K,6);
    if(id==='monkey')at(89,23,.17*sin(5*t),()=>{for(const [w,f] of [[35,K],[23,fur]])l('M0 0C108 43 155 -92 96 -106C40 -126 35 -45 85 -58Q111 -69 92 -83',w,f)});
    if(id==='cow'||id==='goat')at(101,-19,.35*sin(t*5),()=>{l('M0 0Q66 -17 59 68',9);e(57,75,13,23,K)});
    if(['cat','dog','fox'].includes(id))at(83,32,.27*sin(t*4),()=>{
     const tail=id==='fox'||id==='cat'?44:21;l('M0 0C98 37 142 -83 76 -93',tail+12);l('M0 0C98 37 142 -83 76 -93',tail,fur);if(id==='fox')l('M99 -80Q95 -92 76 -93',tail-3,W)
    });
    if(bird)for(let j=-1;j<2;j++)e(108,j*17-22,72,22,id==='chicken'?B:fur,K,5,-.53+j*.31);
    e(0,4,130,104,fur,K,7);e(0,30,83,67,id==='panda'?K:'#fff0d3',null);
    if(id==='dog'||id==='cat'){l('M-65 -17Q0 17 72 -24',18,id==='cat'?R:B);e(0,15,16,16,Y);l('M0 17v10',4)}
    if(id==='pigeon'){for(let k of [-1,0,1])l(`M${k*31-11} 30l11 10 11 -10`,5,'#5e7e99')}
    if(id==='cow'){e(-89,8,34,43,K,null);e(74,53,26,23,K,null)}
    for(const k of [-1,1])at(k*102,-19,(wave||shock)&&k>0?-1.23+.22*sin(t*12):.64*k,()=>e(39*k,0,63,31,id==='panda'?K:fur,K,6));
    at(-9,-133,shock?-.18:.046*sin(t*3),()=>{
     for(let k of [-1,1])at(96*k,-69,.25*k,()=>{
      if(id==='cat'||id==='fox'){p('M-47 17L-6 -97L39 9Z',fur,K,7);p('M-23 -4L-6 -63L14 -7Z','#ec8977',null)}
      if(id==='dog')e(k*27,47,43,99,'#794124',K,6,-.51*k);
      if(id==='rabbit'){e(-32,-61,39,115,fur,K,7);e(-32,-65,20,93,'#f49e9d',null)}
      if(id==='monkey'||id==='panda'){e(9*k,-7,51,51,id==='panda'?K:fur,K,6);e(9*k,-7,34,34,id==='panda'?'#57405d':'#e9a268',null)}
      if(id==='cow'||id==='goat'){p('M-24 19Q-36 -17 4 -71Q5 -19 29 7Z','#ffc057',K,6);e(38*k,35,49,25,fur,K,6,-k*.49)}
     });
     if(id==='chicken')for(let k=-1;k<=1;k++)e(k*33,-103+Math.abs(k)*13,24,51,R,K,6,k*.42);
     e(0,0,133,114,grad(0,-89,42,124,fur,fur,'#bb805f'),K,7);
     if(id==='goat')p('M-22 99L-5 149L16 92','#efdcbb');
     if(id==='monkey'||id==='fox')p('M0 -12C-132 -130 -154 77 0 98C154 80 132 -130 0 -12',W,null);
     if(id==='pigeon'){p('M-68 92Q0 143 78 89L61 114Q0 151 -68 113Z',B);l('M-90 -31Q-61 -52 -46 -35',6,W)}
     for(let k of [-1,1]){const x=k*51,y=id==='frog'?-79:-13;
      if(id==='panda'||(id==='cow'&&k===1))e(x,y,41,51,K,null,0,k*.44);
      if(id==='frog')e(x,y,53,50,fur,K,6);
      e(x,y,30,blink?2:shock?39:33,'#fffdf2',K,5);if(!blink)e(x-4,y,shock?6:12,shock?9:17,K,null);
      if(id==='cat')for(let j=-1;j<=1;j++)l(`M${k*84} ${29+j*10}l${75*k} ${j*18}`,4);
     }
     if(id==='cat')for(let k of [-1,0,1])p(`M${k*28-9} -96l9 ${k===0?39:24} 10 -24Z`,'#be5128',null);
     if(id==='chicken'){e(-10,81,17,29,R);e(11,82,14,24,R)}
     if(id==='rabbit')b(-14,53,28,24,'#fff',3,K,3);
     if(id==='frog'){if(talk||shock)e(0,36,74,21+voice*24,'#9d334b');else l('M-80 19Q-5 73 80 18',8);for(let k of [-1,1])e(k*21,0,5,7,K,null)}
     else if(bird){e(0,58,44,15+(talk?voice*24:0),'#92253a');p('M-59 39Q-5 -7 59 39Q0 74 -59 39Z',Y,K,6);if(id==='duck')e(0,41,77,27,'#ff9e2d',K,5)}
     else if(id==='cow'){e(0,52,79,44,'#fc9697',K,6);for(let k of [-1,1])e(k*30,44,9,13,'#7d3440',null);if(talk)e(0,73,18,3+13*voice,K)}
     else{e(0,31,22,14,id==='rabbit'?'#eb7677':K);if(shock||talk)e(0,70,21,11+voice*14,'#bc3749');else l('M-37 54Q-25 79 0 54Q25 79 37 54M0 54V41',6);if(id==='dog')e(0,82,17,22,'#ef737c')}
    });
   });
  });
 }
 return (el,id,t,pose,voice=.5)=>use(el,()=>{if(people.includes(id))person(id,t,pose,voice);else if(animals.includes(id))animal(id,t,pose,voice);else throw Error('Unknown actor: '+id)});
}
