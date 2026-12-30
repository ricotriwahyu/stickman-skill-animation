export const episodes = {
  city:{frames:1080,output:'city-tour',voice:'city',samples:Array.from({length:18},(_,i)=>i*60+28)},
  petok: {
    frames: 1687, output: 'short', voice: 'narration',
    samples: [0,65,119,161,205,264,296,324,354,393,481,566,601,624,660,696,734,776,810,856,883,928,963,998,1021,1042,1063,1095,1158,1194,1220,1266,1300,1347,1381]
  },
  'warung-air': {
    frames: 1872, output: 'warung-air', voice: 'warung-air',
    samples: [0,.92,2.3,3.56,4.32,5.13,6.24,6.86,7.25,7.91,8.82,9.93,10.97,11.4,12.3,13.9,14.62,15.2,15.83,16.7,17.25,18.2,19.35,20.1,21.6,22.87,24.4,25.5,26.52,27.39,28.14,29.35,30.19,30.73,31.15].map(t=>Math.round(t*60))
  }
};

export function selectEpisode(args){
  const option=args.indexOf('--episode');
  const id=option<0?'petok':args[option+1];
  if(!Object.hasOwn(episodes,id))throw Error(`Choose --episode ${Object.keys(episodes).join(' or ')}`);
  return {id,...episodes[id]};
}
