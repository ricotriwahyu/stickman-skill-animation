import {cityLocations,cityPairs,cityCharacters,people} from '../city-catalog.mjs';
import {castPainter} from '../city-cast.js';
import {buildWorld} from '../city-world.js';

export function create(s,options={}){
 const {T,GLTFExporter,canvasTexture,plane,drawStage,camera,output,smooth}=s;
 const paint=castPainter(s),worlds=new Map();
 function world(id){
  if(worlds.has(id))return worlds.get(id);
  const {city,shadow}=buildWorld(s,id);
  const cast=(options.cast||cityPairs[id]).map((name,i)=>{
   const tex=canvasTexture(512,768);tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
   const height=name==='child'?2.45:people.includes(name)?2.83:2.17;
   const actor=plane(0,height*(727/768-.5)+.019,0,height*2/3,height,tex,city,true);
   actor.name=name;actor.material.alphaTest=.17;
   const shade=shadow(0,0,1.02,.445);
   return {name,tex,actor,shade};
  });
  const w={city,cast};worlds.set(id,w);return w;
 }
 function shot(id,t,duration,amp){
  const {city,cast}=world(id),u=smooth(t/duration),az=options.camera==='fixed'?0:(u-.5)*.797;
  const zoom=options.camera==='push'?1.03*u:options.camera==='fixed'?0:.37*Math.sin(u*Math.PI);
  const radius=cast.length===1?4.37:5.64;
  camera.position.set((radius-zoom)*Math.sin(az),options.camera==='fixed'?2:2.13-.37*u,(radius-zoom)*Math.cos(az));camera.lookAt(0,1.29,0);camera.fov=43;camera.updateProjectionMatrix();
  cast.forEach(({actor,shade,tex,name},i)=>{
   const mode=options.action||'intro',first=t<duration*.37;
   const pose=mode==='intro'?(first?'walk':t<duration*.7?(i?'shock':'wave'):(i?'wave':'talk')):mode;
   let side=cast.length===1?0:i?1:-1;
   const progress=mode==='intro'?smooth(t/(duration*.37)):smooth(t/duration);
   actor.position.x=side*(.556+(mode==='intro'?.269*(1-progress):0))+(mode==='walk'?(side?.34:.95)*(progress-.5):0);
   actor.rotation.y=az*.96;shade.position.x=actor.position.x;shade.position.z=.016;
   paint(tex.image,name,t+i*.35,pose,amp);tex.needsUpdate=true;
  });
  drawStage(city,null);
 }
 return {
  frame(t,amp){const all=Object.keys(cityLocations),id=options.location||all[Math.floor(t/3)%all.length];shot(id,options.location?t:t%3,options.location?options.seconds:3,amp);return output.toDataURL('image/jpeg',.955).split(',')[1]},
  async exportCity(){
   const save=(name,el)=>window.saveArt(name+'.png',el.toDataURL('image/png').split(',')[1]);
   const el=document.createElement('canvas');el.width=512;el.height=768;
   for(const name of cityCharacters)for(const pose of ['idle','wave','shock','talk','walk']){
    paint(el,name,.19,pose,.9);await save(`${name}-${pose}`,el);
   }
   for(const id of Object.keys(cityLocations)){
    shot(id,1.55,3,.35);await save(id,output);
    const {city,cast}=world(id),skip=new Set(cast.flatMap(v=>[v.actor,v.shade]));
    const set=new T.Scene();set.name=id;
    for(const child of city.children)if(!skip.has(child)&&!child.isLight){
     const clone=child.clone();clone.traverse(o=>{if(o.isLine)o.visible=false;
      if(o.material?.isMeshLambertMaterial){const m=o.material;o.material=new T.MeshStandardMaterial({color:m.color,map:m.map,roughness:.86,transparent:m.transparent,alphaTest:m.alphaTest})}
     });set.add(clone);
    }
    const data=new Uint8Array(await new GLTFExporter().parseAsync(set,{binary:true,trs:true,onlyVisible:true}));
    let base='';for(let k=0;k<data.length;k+=24576)base+=btoa(String.fromCharCode(...data.subarray(k,k+24576)));
    await window.saveArt(id+'.glb',base);
   }
  }
 };
}
