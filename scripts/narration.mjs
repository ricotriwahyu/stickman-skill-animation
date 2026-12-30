import fs from 'node:fs';
import path from 'node:path';
import {parseEnv} from 'node:util';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {selectEpisode} from './episodes/catalog.mjs';

const project = path.resolve(import.meta.dirname, '..');

export async function narration({generate = false, root = project, voiceScript='narration'} = {}) {
  const file = path.join(root, '.env');
  const local = fs.existsSync(file) ? parseEnv(fs.readFileSync(file, 'utf8')) : {};
  const get = name => (process.env[name] ?? local[name] ?? '').trim();
  const audio = get('SHORT_AUDIO');
  if (audio) {
    const source = path.resolve(root, audio);
    if (!fs.statSync(source, {throwIfNoEntry: false})?.isFile()) throw Error('SHORT_AUDIO is not a local file.');
    return source;
  }

  const dir = path.join(root, 'private');
  const script = path.join(dir, `${voiceScript}.txt`);
  const voice = get('ELEVENLABS_VOICE_ID');
  const model = get('ELEVENLABS_MODEL_ID') || 'eleven_v4';
  const text = fs.existsSync(script) ? fs.readFileSync(script, 'utf8').trim() : '';
  if (!text || !voice) {
    if (generate) throw Error(`Set ELEVENLABS_VOICE_ID and write private/${voiceScript}.txt first.`);
    return null;
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(voice)) throw Error('Invalid ELEVENLABS_VOICE_ID.');
  const body = JSON.stringify({text, model_id: model});
  const id = createHash('sha256').update(voice + ':' + body).digest('hex').slice(0, 20);
  const target = path.join(dir, `voice-${id}.mp3`);
  if (fs.existsSync(target)) return target;
  if (!generate) return null;
  const key = get('ELEVENLABS_API_KEY');
  if (!key) throw Error('Set ELEVENLABS_API_KEY locally or run npm run render without --voice.');

  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`;
  let data;
  try {
    const response = await fetch(endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(90000),
      headers: {'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg'}, body
    });
    if (!response.ok) throw Error(`ElevenLabs HTTP ${response.status}`);
    if (!/^audio\/mpeg\b/i.test(response.headers.get('content-type') || '')) throw Error('Unexpected audio type.');
    data = Buffer.from(await response.arrayBuffer());
  } catch (err) {
    if (/^ElevenLabs HTTP \d+$/.test(err.message)) throw err;
    throw Error('No usable MP3 received from ElevenLabs. Check the connection and account before retrying.');
  }
  try {
    execFileSync('ffmpeg', ['-v','error','-xerror','-f','mp3','-i','pipe:0','-f','null','-'],
      {input: data, stdio:['pipe','ignore','ignore']});
  } catch { throw Error('Cannot decode narration. Check FFmpeg and the MP3 response.'); }
  const temp = `${target}.${process.pid}.tmp`;
  fs.writeFileSync(temp, data, {mode: 0o600, flag: 'wx'});
  fs.renameSync(temp, target);
  return target;
}

if (import.meta.main) {
  try {
    const audio = await narration({generate: true, voiceScript: selectEpisode(process.argv).voice});
    console.log('Narration ready:', path.basename(audio));
  } catch (err) { console.error(err.message); process.exitCode = 1; }
}
