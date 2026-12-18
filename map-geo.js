// Projection shared by the bundled national overview and photo markers.
export const mapProjection={minLng:73.502355,maxMerc:63.67146216408665,scale:14.932230547338879,offsetX:190.1372101225669,offsetY:50};
export function project(lng,lat){const p=mapProjection;return {x:p.offsetX+(lng-p.minLng)*p.scale,y:p.offsetY+(p.maxMerc-Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))*180/Math.PI)*p.scale}}
export const cityPoints={长沙:project(112.9388,28.2282),常德:project(111.6985,29.0316)};
export function migrateMap(db){if(db.mapVersion===2)return db;for(const p of db.photos){if(p.x==null||p.y==null)continue;const anchor=cityPoints[p.city]||cityPoints.长沙;p.x=anchor.x+(p.x-650)*.04;p.y=anchor.y+(p.y-500)*.04;}db.mapVersion=2;return db;}
