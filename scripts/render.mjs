import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {narration} from './narration.mjs';
process.chdir(import.meta.dirname);
const preview=process.argv.includes('--preview');
const generate=process.argv.includes('--voice')&&!preview&&!process.argv.includes('--assets');
const audio=await narration({generate});
delete process.env.ELEVENLABS_API_KEY;
console.log(audio?'Using local soundtrack.':'Silent demo. Set SHORT_AUDIO or run npm run voice to add narration.');
const pcm=audio?execFileSync('ffmpeg',['-v','error','-i',audio,'-ar','24000','-ac','1','-f','s16le','-'],{maxBuffer:5000000}):Buffer.alloc(0);
const envelope=Array.from({length:1687},(_,i)=>{let e=0;for(let j=i*800;j<Math.min(pcm.length-1,i*800+1000);j+=2)e+=(pcm.readInt16LE(j)/32768)**2;return Math.min(1,Math.sqrt(e/500)*8)});
if(!audio)for(let i=0;i<envelope.length;i++)envelope[i]=.46+.34*Math.sin(i*.46);
const browser=await puppeteer.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{channel:'chrome'}),args:['--allow-file-access-from-files','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-background-timer-throttling']});
try{
 const p=await browser.newPage();p.on('pageerror',e=>console.error(e));p.on('console',m=>console.log(m.text().slice(0,450)));
 await p.goto(pathToFileURL(path.resolve('scene.html')).href);await p.waitForFunction('window.movie!==undefined',{timeout:7000});
 await p.evaluate(options=>window.init(options),{env:envelope,w:preview?540:1080});
 const frame=async i=>Buffer.from(await p.evaluate(i=>window.movie(i),i),'base64');
 if(process.argv.includes('--assets')){
  const target=path.resolve('../aset-editor');fs.mkdirSync(target,{recursive:true});
  await p.exposeFunction('saveArt',(name,data)=>{if(!/^[\w-]+\.(png|glb)$/.test(name))throw Error(name);fs.writeFileSync(path.join(target,name),Buffer.from(data,'base64'))});
  await p.evaluate(()=>window.exportAssets());
 }else if(preview){
  fs.mkdirSync('orbit',{recursive:true});
  for(const f of [0,65,119,161,205,264,296,324,354,393,481,566,601,624,660,696,734,776,810,856,883,928,963,998,1021,1042,1063,1095,1158,1194,1220,1266,1300,1347,1381]) fs.writeFileSync(`orbit/${String(f).padStart(4,'0')}.jpg`,await frame(f));
  execFileSync('python',['-c',`from PIL import Image;from pathlib import Path;s=Image.new('RGB',(1000,7*356));[s.paste(Image.open(f).resize((200,356)),(i%5*200,i//5*356)) for i,f in enumerate(sorted(Path('orbit').glob('*.jpg')))];s.save('orbit.jpg',quality=92)`]);
 }else{
  const soundtrack=audio?['-i',audio,'-filter:a','loudnorm=I=-14:TP=-1.5:LRA=4,apad,atrim=duration=28.112','-ar','48000','-c:a','aac','-b:a','192k']:['-an'];
  fs.mkdirSync('../output',{recursive:true});
  const proc=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate','60','-i','-',...soundtrack,'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','../output/short.mp4'],{stdio:['pipe','ignore','inherit']});
  const done=once(proc,'close');for(let i=0;i<1687;i++){const data=await frame(i);if(!proc.stdin.write(data))await once(proc.stdin,'drain')}
  proc.stdin.end();if((await done)[0])throw Error('encoder');
 }
}finally{await browser.close()}
