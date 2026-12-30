export const cityLocations = {
  'city-center': {label:'City Center', use:'traffic, offices, street comedy'},
  'market-street': {label:'Market Street', use:'vendors, food, crowds, chase'},
  'city-park': {label:'City Park', use:'animals, picnic, quiet reaction'},
  beachfront: {label:'Beachfront', use:'wind, water, tourists, flying props'},
  'farm-lane': {label:'Farm Lane', use:'cows, chickens, tractors, rural absurdity'},
  rooftop: {label:'Rooftop', use:'sunset, skyline, reveal, aerial orbit'}
};
export const people=['student','vendor','police','doctor','child','grandma','courier','chef','mechanic','farmer','teacher','tourist'];
export const animals=['cat','dog','cow','chicken','monkey','pigeon','rabbit','frog','duck','goat','panda','fox'];
export const cityCharacters=[...people,...animals];
export const cityPairs={
 'city-center':['police','dog'], 'market-street':['vendor','monkey'],
 'city-park':['grandma','rabbit'], beachfront:['tourist','duck'],
 'farm-lane':['farmer','cow'],rooftop:['courier','pigeon']
};
export function chooseCity(id='city-center'){if(!Object.hasOwn(cityLocations,id))throw Error(`Choose city: ${Object.keys(cityLocations).join(', ')}`);return{id,...cityLocations[id]}}
