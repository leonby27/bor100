// Coordinates stay tied to the original centre module across construction stages.
const requested=typeof location!=='undefined'?new URLSearchParams(location.search).get('stage'):
 typeof process!=='undefined'?process.argv.find(arg=>arg.startsWith('--stage='))?.slice(8)??(process.argv.includes('--starter')?'36':null):null
export const stage=['36','left','right'].includes(requested)?requested:'108'
export const starter=stage==='36',hasLeft=stage==='left'||stage==='108',hasRight=stage==='right'||stage==='108'
export const left=hasLeft?0:600,right=hasRight?1800:1200,span=right-left,mid=(left+right)/2
export const area=span*.06,deckWidth=hasRight?1120:565
export const activeRoom=i=>[5,6,10,12,13,14].includes(i)||(hasLeft&&i>=0&&i<5)||(hasRight&&[7,8,9,11,15].includes(i))
