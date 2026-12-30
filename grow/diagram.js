// Orthographic drawings in metres. The three views share the same ground plane.
const project=([x,z,y=0])=>[452+(x-.63*z)*31,311+(x*.29+z*.56-y)*31].map(Math.round)
const path=(points,attrs='')=>'<path d="M'+points.map(project).join('L')+'" '+attrs+'/>'
const face=(points,color)=>path([...points,points[0]],'fill="'+color+'"')
const plot=(x,z,w,d)=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d],[x,z]]
const accent='#ff9266'
function measure(a,b,label){
 const [x,y]=project(a),[X,Y]=project(b),r=Math.atan2(Y-y,X-x)*180/Math.PI
 return '<g stroke="'+accent+'" class="measure">'+path([a,b])+[a,b].map(p=>'<path transform="translate('+project(p)+')" d="M-5 5L5 -5"/>').join('')+
 '<text transform="translate('+[(x+X)/2,(y+Y)/2]+')rotate('+r+')" y="-12" text-anchor="middle" stroke="none" fill="'+accent+'">'+label+'</text></g>'
}
function module(x,ghost){
 const left=x-3,right=x+3,side=[[left,3],[right,3],[right,3,3],[left,3,3]]
 const end=[[right,3],[right,-3],[right,-3,3],[right,0,4.46],[right,3,3]]
 const roof=[[left,3,3],[right,3,3],[right,0,4.46],[left,0,4.46]]
 if(ghost)return '<g class="ghost">'+[side,end,roof].map(p=>face(p,'none')).join('')+path([[left,0,4.46],[left,-3,3],[right,-3,3]])+'</g>'
 let s=face(side,'#354e40')+face(end,'#263f35')+face(roof,'#55705b')
 for(let j=1;j<12;j++)s+=path([[left+j*.5,3,3],[left+j*.5,0,4.46]],'opacity=".55"')
 const front=(p,w,h)=>face([[p,3,h],[p+w,3,h],[p+w,3,2.3],[p,3,2.3]],'#172e27')
 if(x===0)s+=front(-2.65,1,0)+front(1.23,.6,1.05)
 if(x<0)s+=front(left+.78,1.75,.88)
 return s
}
function tree(x,z,h){
 let s=path([[x,z],[x,z,h]])
 for(let j=0;j<4;j++){
  const [a,b]=project([x,z,h*(.18+j*.18)])
  const w=h*(7-j)
  s+='<path d="M'+a+' '+(b-h*12)+'l'+w+' '+h*12+'q-'+w+' '+h*4+' -'+2*w+' 0Z" fill="#1b3029"/>'
 }
 return '<g stroke="#829c81">'+s+'</g>'
}
const grid=Array.from({length:25},(_,j)=>path([[j-12,-8],[j-12,7]])+(j<16?path([[-12,j-8],[12,j-8]]):'')).join('')
const land='<g opacity=".18">'+grid+'</g>'+path(plot(-12,-8,24,15),'stroke="#9eb99d"')+tree(-10.4,-5,4.2)+tree(-8,-6.4,3)+tree(6.6,-7.2,3.8)+tree(8,-7,2.4)
const street=tree(-10,4,3.5)+tree(-8,5.3,2.4)
export function diagram(step){
 let s=land
 if(step===0){
  s+=module(-6,true)+module(0,false)+module(6,true)
  s+=measure([-9,5.4],[9,5.4],'18 м')+measure([10.3,3],[10.3,-3],'6 м')
 }else if(step===1){
  for(const x of [-9,-3,3])s+=face(plot(x,-3,6,6),x===-3?'#46604e':'#334c40')
  s+=face([[-9,-3],[-9,-3,2],[9,-3,2],[9,-3]],'#445c4f')
  for(const x of [-9,-3,3,9]){
   for(const [a,b] of x===-9||x===9?[[-3,3]]:[[-3,-.08],[.98,3]]){
    s+=face([[x,a],[x,a,2],[x,b,2],[x,b]],'#253e34')
   }
   if(Math.abs(x)===3)s+=path([[x,-.08],[x,-.08,2],[x,.98,2],[x,.98]],'stroke="'+accent+'" stroke-width="4"')
  }
  for(const sign of [-1,1])s+='<g stroke="'+accent+'" stroke-width="4">'+path([[.5*sign,.44,.3],[5.3*sign,.44,.3]])+path([[4.8*sign,-.04,.3],[5.3*sign,.44,.3],[4.8*sign,.96,.3]])+'</g>'
  s+=measure([-3,4.6],[3,4.6],'6 м')
 }else{
  s+=face(plot(-2.65,-6,11.2,3),'#985537')
  for(let n=0;n<11;n++)s+=path([[-2.65,-6+n*.27],[8.55,-6+n*.27]],'stroke="'+accent+'"')
  s+=measure([-2.65,-6.9],[8.55,-6.9],'11,2 м')
  s+=measure([10,-3],[10,-6],'3 м')
  for(const x of [-6,0,6])s+=face(plot(x-3,-3,6,6),'#385246')+face([[x-3,-3],[x-3,-3,1],[x+3,-3,1],[x+3,-3]],'#476656')
  for(const x of [-1.99,6.67])s+=path([[x,-2],[x,-4.7],[x-.4,-4.2],[x,-4.7],[x+.4,-4.2]],'stroke="'+accent+'" stroke-width="4"')
 }
 return '<svg viewBox="-76 0 1056 620" fill="none" stroke="#d3ddc5" stroke-width="1.6" stroke-linejoin="round"><g>'+s+street+'</g></svg>'
}
