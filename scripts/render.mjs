import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {narration} from './narration.mjs';
import {selectEpisode} from './episodes/catalog.mjs';
import {cityCharacters,chooseCity} from './city-catalog.mjs';
process.chdir(import.meta.dirname);
const episode=selectEpisode(process.argv);
const options={};
const exportingCity=process.argv.includes('--export-city');
if(exportingCity&&episode.id!=='city')throw Error('Use --episode city --export-city');
function arg(flag,otherwise){const index=process.argv.indexOf(flag);if(index<0)return otherwise;const value=process.argv[index+1];if(!value||value.startsWith('--'))throw Error('Missing value: '+flag);return value}
if(episode.id==='city'&&!exportingCity){
 const preset=arg('--preset');
 const config=preset?JSON.parse(fs.readFileSync(preset,'utf8').replace(/^\uFEFF/,'')):{};
 const place=arg('--location',config.location);
 if(preset&&!place)throw Error('A preset needs a location ID');
 if(place){
  options.location=chooseCity(place).id;
  options.seconds=Number(arg('--seconds',config.seconds??6));
  if(!Number.isFinite(options.seconds)||options.seconds<1||options.seconds>60)throw Error('Use --seconds 1..60');
  episode.frames=Math.round(options.seconds*60);episode.output=place;
  episode.samples=Array.from({length:10},(_,i)=>Math.floor((i+.5)*episode.frames/10));
 }
 const cast=arg('--cast',config.cast?.join(','));if(cast){options.cast=cast.split(',').map(n=>n.trim());if(options.cast.length>2||!options.cast.every(n=>cityCharacters.includes(n)))throw Error('Choose one or two cast IDs: '+cityCharacters.join(', '))}
 options.action=arg('--action',config.action??'intro');options.camera=arg('--camera',config.camera??'orbit');
 if(!['idle','wave','talk','shock','walk','intro'].includes(options.action))throw Error('Unknown --action');
 if(!['orbit','push','fixed'].includes(options.camera))throw Error('Unknown --camera');
}
const {id,frames,output,voice,samples}=episode;
if(process.argv.includes('--assets')&&id!=='petok')throw Error('The static asset exporter belongs to the petok demo.');
const preview=process.argv.includes('--preview');
const generate=process.argv.includes('--voice')&&!preview&&!process.argv.includes('--assets')&&!exportingCity;
const audio=exportingCity?null:await narration({generate,voiceScript:voice});
delete process.env.ELEVENLABS_API_KEY;
console.log(audio?'Using local soundtrack.':'Silent demo. Set SHORT_AUDIO or run npm run voice to add narration.');
const pcm=audio?execFileSync('ffmpeg',['-v','error','-i',audio,'-ar','24000','-ac','1','-f','s16le','-'],{maxBuffer:5000000}):Buffer.alloc(0);
const envelope=Array.from({length:frames},(_,i)=>{let e=0;for(let j=i*800;j<Math.min(pcm.length-1,i*800+1000);j+=2)e+=(pcm.readInt16LE(j)/32768)**2;return Math.min(1,Math.sqrt(e/500)*8)});
if(!audio)for(let i=0;i<envelope.length;i++)envelope[i]=.46+.34*Math.sin(i*.46);
const browser=await puppeteer.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'}),args:['--allow-file-access-from-files','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-background-timer-throttling']});
try{
 const p=await browser.newPage();p.on('pageerror',e=>console.error(e));p.on('console',m=>console.log(m.text().slice(0,450)));
 await p.goto(pathToFileURL(path.resolve('scene.html')).href);await p.waitForFunction('window.movie!==undefined',{timeout:7000});
 await p.evaluate(options=>window.init(options),{env:envelope,w:preview?540:1080});
 await p.evaluate(({id,options})=>window.loadEpisode(id,options),{id,options});
 const frame=async i=>Buffer.from(await p.evaluate(i=>window.movie(i),i),'base64');
 if(process.argv.includes('--assets')||exportingCity){
  const target=path.resolve(exportingCity?'../assets/city':'../aset-editor');fs.mkdirSync(target,{recursive:true});
  await p.exposeFunction('saveArt',(name,data)=>{if(!/^[\w-]+\.(png|glb)$/.test(name))throw Error(name);const dir=exportingCity?(name.endsWith('.glb')?'sets':/-((idle|wave|shock|walk|talk))\.png$/.test(name)?'cast':'preview'):'';fs.mkdirSync(path.join(target,dir),{recursive:true});fs.writeFileSync(path.join(target,dir,name),Buffer.from(data,'base64'))});
  await p.evaluate(city=>city?window.exportCity():window.exportAssets(),exportingCity);
 }else if(preview){
  const dir=id==='petok'?'orbit':`../output/${id}-preview`;
  fs.mkdirSync(dir,{recursive:true});
  const files=[];
  for(const f of samples){const file=`${dir}/${String(f).padStart(4,'0')}.jpg`;fs.writeFileSync(file,await frame(f));files.push(file)}
  execFileSync('python',['-c',`from PIL import Image;import sys;files=sys.argv[2:];s=Image.new('RGB',(1000,((len(files)+4)//5)*356));[s.paste(Image.open(f).resize((200,356)),(i%5*200,i//5*356)) for i,f in enumerate(files)];s.save(sys.argv[1],quality=92)`,dir+'.jpg',...files]);
 }else{
  const soundtrack=audio?['-i',audio,'-filter:a',`loudnorm=I=-14:TP=-1.5:LRA=4,apad,atrim=duration=${frames/60}`,'-ar','48000','-c:a','aac','-b:a','192k']:['-an'];
  fs.mkdirSync('../output',{recursive:true});
  const proc=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate','60','-i','-',...soundtrack,'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',`../output/${output}.mp4`],{stdio:['pipe','ignore','inherit']});
  const done=once(proc,'close');for(let i=0;i<frames;i++){const data=await frame(i);if(!proc.stdin.write(data))await once(proc.stdin,'drain')}
  proc.stdin.end();if((await done)[0])throw Error('encoder');
 }
}finally{await browser.close()}
