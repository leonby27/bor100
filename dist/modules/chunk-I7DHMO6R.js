var uh=typeof location<"u"?new URLSearchParams(location.search).get("stage"):typeof process<"u"?process.argv.find(r=>r.startsWith("--stage="))?.slice(8)??(process.argv.includes("--starter")?"36":null):null,fr=["36","left","right"].includes(uh)?uh:"108",MM=fr==="36",wt=fr==="left"||fr==="108",Ze=fr==="right"||fr==="108",Rt=wt?0:600,In=Ze?1800:1200,Wt=In-Rt,js=(Rt+In)/2,oa=Wt*.06,un=Ze?1120:565,_i=r=>[5,6,10,12,13,14].includes(r)||wt&&r>=0&&r<5||Ze&&[7,8,9,11,15].includes(r);var ur=[["\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0443 \u0441\u0430\u0434\u0430",20,20,580,260,346,178,115,148],["\u0420\u0430\u0431\u043E\u0447\u0435\u0435 \u043C\u0435\u0441\u0442\u043E \u0443 \u0441\u0430\u0434\u0430",360,20,240,260,412,182,530,48],["\u0421\u043F\u0430\u043B\u044C\u043D\u044F \u0443 \u0434\u043E\u0440\u043E\u0433\u0438",20,290,340,290,267,327,60,441],["\u041A\u043B\u0430\u0434\u043E\u0432\u0430\u044F",370,415,230,165,480,448,488,540],["\u041B\u0435\u0432\u044B\u0439 \u0445\u043E\u043B\u043B",370,290,230,115,540,335,355,320],["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F",620,20,560,385,1080,330,729,103],["\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F",620,415,320,165,687,518,860,493],["\u0425\u043E\u043B\u043B",1200,288,285,112,1315,345,1480,338],["\u041C\u0430\u0441\u0442\u0435\u0440-\u0441\u043F\u0430\u043B\u044C\u043D\u044F",1495,20,285,380,1530,345,1705,164],["\u041A\u0430\u0431\u0438\u043D\u0435\u0442",1200,20,285,258,1415,191,1265,116],["\u0412\u0430\u043D\u043D\u0430\u044F",1295,410,205,170,1338,449,1470,538],["\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431",1510,410,270,170,1555,447,1690,558],["\u041A\u0443\u0445\u043D\u044F",950,405,230,175,980,375,1110,489],["\u0422\u0435\u0440\u0440\u0430\u0441\u0430",635,-300,un,300,735,-125,1075,-490],["\u0412\u0445\u043E\u0434",600,600,170,140,685,707,685,380],["\u0422\u0443\u0430\u043B\u0435\u0442",1200,410,85,170,1242.5,444,1242.5,550]];Ze||(ur[6]=["\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F",620,415,125,165,684,518,745,480],ur[10]=["\u0421\u0430\u043D\u0443\u0437\u0435\u043B",755,415,185,165,830,475,900,546]);var vc=(r,e)=>[r,e,0,222,"pass"],Ir=(r,e,t,n=!1)=>[r,e+10,0,206,"pass",{width:e,side:t,reverse:n}],Mc=[1516,102.5,0,234,"terrace"],es={x:1124.5,z:454.5,depth:51,width:59,zones:[[1140,470,10],[1163,470,8],[1140,498,8],[1163,498,10]]},dh=[4,6,10,15].filter(_i).map(r=>ur[r].slice(1,5)),hn=[["x",Rt,0,Wt,20,[...wt?[[81,158,83,151],[469,122,93,141]]:[],[651,100,0,234,"open"],[910,224,0,234],...Ze?[[1245.5,179,93,141],Mc]:[]]],["x",Rt,580,Wt,20,[...wt?[[78,175,88,146]]:[],[635,100,0,228,"entry"],[1023,60,105,129]]],["z",Rt,20,560,20,[]],["z",In-20,20,560,20,Ze?[[326,70,0,234]]:[]],...wt?[["z",600,20,560,20,[vc(292,110)]]]:[],...Ze?[["z",1180,20,560,20,[vc(294,94)]]]:[],...wt?[["z",360,280,300,10,[Ir(297.5,70,-1)]],["x",20,280,340,10,[]],["x",370,280,230,10,[Ir(379.5,70,-1)]],["x",370,405,230,10,[Ir(427.5,70,1)]]]:[],["x",620,405,320,10,[vc(635,100)]],["z",940,405,175,10,[]],...Ze?[["x",1200,278,285,10,[Ir(1372.5,80,-1,!0)]],["x",1200,400,580,10,[Ir(1207.5,60,1),Ir(1297.5,60,1),Ir(1521,70,1)]],["z",1485,20,380,10,[Ir(296,80,-1,!0)]],["z",1285,410,170,10,[]],["z",1500,410,170,10,[]]]:[["z",745,415,165,10,[Ir(435,60,1)]]]],aa=hn.flatMap(([r,e,t,n,i,s])=>s.flatMap(([o,a,l,c,u,f])=>{if(!u||u==="pass"&&!f)return[];let h=r==="z",{width:d,side:g,reverse:x=!1}=f??{width:a-10,side:u==="entry"?1:-1},m=o+a/2+(x?1:-1)*d/2,p=(h?e:t)+i/2;return[{vertical:h,p:o,w:a,h:c,kind:u,center:p,width:d,side:g,reverse:x,hinge:m}]})),la=aa.map(({vertical:r,hinge:e,width:t,side:n,center:i})=>{let s=i+Math.min(n*t,0);return r?[s,e-2,t,4]:[e-2,s,4,t]});function Js(r,e=!0){let t=[];for(let[n,i,s,o,a,l]of r){let c=n==="z",u=c?s:i,f=u+o,h=(d,g)=>c?[i,d,a,g]:[d,s,g,a];for(let[d,g,x,m,p]of[...l,[f,0]])d>u&&t.push(h(u,d-u)),g&&!p&&(x||e)&&t.push(h(d,g)),u=d+g}return t}var hh=Ze?4:2,Ks=Array.from({length:hh+1},(r,e)=>650+e*(un-30)/hh),Sc=Js(hn),$s=[];function bM(r,e){let t=ur.findIndex(([,n,i,s,o],a)=>_i(a)&&r>=n&&r<=n+s&&e>=i&&e<=i+o);return t>=0?t:e<0||e>600||r<Rt||r>In?-1:wt&&r<620?4:Ze&&r>1190?7:5}var ca=[...wt?[[146,86],[301,136],[485,96],[144,348],[246,505],[491,345],[481,472]]:[],[707,166],[858,141],[755,362],[1075,351],...Ze?[[869,497],[704,482]]:[[687,497],[846,460]],[1059,449],...Ze?[[1337,145],[1384,342],[1242,465],[1537,114],[1660,353],[1391,469],[1650,473]]:[]],TM=[[1082,130,166],[824,85,54],[1118,485,138],[648,147,213],[984,482,139],[642,498,195],...wt?[[45,327,79],[45,543,79],[45,55,79],[45,259,79],[541,311,185],[491,526,166],[482,42,104]]:[],...Ze?[[1755,57,79],[1755,293,79],[1395,553,183],[1640,523,190],[1242,545,137],[1450,436,165],[1285,250,184],[1290,318,176],[1284,46,103],[1520,172,129],[1752,467,186]]:[[912,449,178],[862,554,159]]];var Lr=new Map;for(let[r,e,t,n,i,s,o]of[["garden","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0443 \u0441\u0430\u0434\u0430",0,0,0,24,356],["study","\u0420\u0430\u0431\u043E\u0447\u0435\u0435 \u043C\u0435\u0441\u0442\u043E \xB7 \u0441\u0430\u0434",0,1,1,364,596],["lounge","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \xB7 \u0441\u0430\u0434",0,3,5,852,1176],["road","\u0421\u043F\u0430\u043B\u044C\u043D\u044F \u0443 \u0434\u043E\u0440\u043E\u0433\u0438",1,0,2,24,356],["sink","\u041A\u0443\u0445\u043D\u044F",1,2,12,954,1176],["office","\u041A\u0430\u0431\u0438\u043D\u0435\u0442",0,4,9,1204,1481],["suite","\u041C\u0430\u0441\u0442\u0435\u0440-\u0441\u043F\u0430\u043B\u044C\u043D\u044F \xB7 \u043B\u0435\u0441",3,0,8,24,396]]){if(!_i(i))continue;let a=wt||t>=2?n:n-(t===0?2:1),l="win."+r,c=t>=2,u=ur[i][c?2:1],f=ur[i][c?4:3];Lr.set(l,{id:l,name:e,wall:t,slot:a,room:i,min:s,max:o,vertical:c,origin:u,length:f,base:hn[t][5][a]})}function wc(r,e){if(!Array.isArray(e)||e.length!==4||!e.every(Number.isFinite))return!1;let[t,n,i,s]=e;return t>=r.min&&t+n<=r.max&&n>=30&&s>=30&&i>=0&&i+s<=265}var bc=(r,e)=>r[e]||Lr.get(e).base;function RM(r,e,t){let n={...r};return t.every((i,s)=>i===e.base[s])?delete n[e.id]:n[e.id]=t,n}function PM(r,e,t,n){let[i,s,o,a]=e,l=(c,u,f)=>Math.max(u,Math.min(f,c));if(n==="start"){let c=l(i+t,r.min,i+s-30);return[c,i+s-c,o,a]}return n==="end"?[i,l(s+t,30,r.max-i),o,a]:[l(i+t,r.min,r.max-s),s,o,a]}function fa(r,e){let t=hn[e],n=t[5].slice();for(let i of Lr.values())i.wall===e&&r[i.id]&&(n[i.slot]=r[i.id]);return[...t.slice(0,5),n]}function IM(r,e){let[,t,n]=hn[r.wall],i=e[0]+e[1]/2;return r.vertical?[t+10,i]:[i,n+10]}var ph={plan:"108-01V",version:3,poses:{}};var ua=ph.poses;function Ym(r,e){return r===e||!!(r&&e&&r.length===e.length&&r.every((t,n)=>t===e[n]))}function mh(r,e=ua){return Object.keys(r).length===Object.keys(e).length&&Object.keys(r).every(t=>Ym(r[t],e[t]))}function FM(r,e,t=ua){let n={...r};for(let i of e)t[i]?n[i]=t[i]:delete n[i];return n}var hr=new Map,Qs=[],_h=oa===72?"72-"+fr:oa,Tc="bor"+_h+".01v.layout.3",yh=_h+"-01V",da=[0,0,0];function Zm(r,e=!1){return JSON.stringify({plan:yh,version:3,poses:r,...e?{custom:!0}:{}},null,2)}function VM(r){return vh(JSON.parse(r))}function vh(r){if(r?.plan!==yh||r.version!==3||!r.poses||typeof r.poses!="object"||Array.isArray(r.poses))throw Error("\u041D\u0443\u0436\u0435\u043D \u0444\u0430\u0439\u043B \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \xAB\u0411\u043E\u0440 "+oa+" \xB7 01\u0412\xBB, \u0432\u0435\u0440\u0441\u0438\u044F 3.");let e={};for(let[t,n]of Object.entries(r.poses)){if(Lr.has(t)){if(!wc(Lr.get(t),n))throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u044B \u043E\u043A\u043D\u0430.");e[t]=n;continue}if(!hr.has(t)||!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite)||n.some(i=>Math.abs(i)>2e3)||![0,1,2,3].includes(n[2]))throw Error("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u044B \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u043C\u0435\u0431\u0435\u043B\u0438.");e[t]=n}return e}var Xt={},gh=!1;function HM(r){if(Xt=r,typeof window>"u")return!1;try{return mh(r)?localStorage.removeItem(Tc):localStorage.setItem(Tc,Zm(r,!0)),!0}catch{return!1}}var pa=([r,e],t)=>[[r,e],[-e,r],[-r,-e],[e,-r]][t];function Ac(r,e=da){let[t,n,i]=e,[s,o]=pa([r.cx,r.cz],i);return[r.cx+t-s,r.cz+n-o,i]}function Mh(r,e){let[t,n,i]=Ac(r,e);return r.boxes.map(([s,o,a,l])=>{let[c,u]=pa([s,o],i),[f,h]=pa([a,l],i);return[t+c+Math.min(0,f),n+u+Math.min(0,h),Math.abs(f),Math.abs(h)]})}function GM(r,e,t,n,i,s){let o=hr.get(e),[a,l]=r[e]||da,c={...r},u=o.cx+a,f=o.cz+l;for(let h of hr.values()){if(h!==o&&!(s&&h.parent===e))continue;let[d,g,x]=r[h.id]||da,[m,p]=pa([h.cx+d-u,h.cz+g-f],i),y=[u+t+m-h.cx,f+n+p-h.cz,(x+i)%4];y.some(Boolean)?c[h.id]=y:delete c[h.id]}return c}function jm(){try{let r=JSON.parse(localStorage.getItem(Tc));if(r){let e=vh(r);if((Object.keys(e).length||r.custom===!0)&&!Km(e)&&!$m(e).error)return e}}catch{}return ua}function Ec(){let r;hr.clear(),Qs.length=0,Qs.push(...la);function e(i,s,o,a,l){r=i?hr.get(i)||{id:i,name:s,parent:o,cx:a,cz:l,boxes:[]}:null,r&&hr.set(i,r)}function t(i,s,o,a){r?(r.cx??=i+o/2,r.cz??=s+a/2,r.boxes.push([i,s,o,a])):Qs.push([i,s,o,a])}function n(){!gh&&typeof window<"u"&&(gh=!0,Xt=jm()),$s.splice(0,$s.length,...Sh(Xt))}return{piece:e,block:t,finish:n,owner:()=>r}}function Sh(r){return Qs.concat(...Array.from(hr.values(),e=>Mh(e,r[e.id])))}var Jm=hn.flatMap(([r,e,t,n,i,s])=>s.flatMap(([o,a,l,c,u])=>u?[r==="z"?[e-35,o,i+70,a]:[o,t-35,a,i+70]]:[])),ha=([r,e,t,n],[i,s,o,a])=>r<i+o&&r+t>i&&e<s+a&&e+n>s;function xh([r,e,t,n],[i,s,o,a]){return Math.max(0,Math.min(r+t,i+o)-Math.max(r,i))*Math.max(0,Math.min(e+n,s+a)-Math.max(e,s))}function Km(r){for(let t of Lr.values())if(r[t.id]&&!wc(t,r[t.id]))return"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440\u044B \u043F\u0440\u043E\u0451\u043C\u0430";let e=[];for(let t of hr.values()){let n=t.id,i=r[n]||da;if(n==="tv"&&(i[0]||i[2]))return"\u0422\u0412 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0432\u0434\u043E\u043B\u044C \u0441\u0442\u0435\u043D\u044B";for(let s of Mh(t,i)){let[o,a,l,c]=s,u=o>=635&&o+l<=635+un&&a>=-300&&a+c<=0;if(t.cz<0?!u:o<Rt+20||o+l>In-20||a<20||a+c>580)return"\u0417\u0430 \u0433\u0440\u0430\u043D\u0438\u0446\u0435\u0439 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u044F";if(Sc.some(f=>ha(f,s)))return"\u0417\u0434\u0435\u0441\u044C \u0441\u0442\u0435\u043D\u0430";if(Qs.some(f=>ha(f,s)))return"\u0417\u0434\u0435\u0441\u044C \u0441\u0442\u0430\u0446\u0438\u043E\u043D\u0430\u0440\u043D\u043E\u0435 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435";if(Jm.some(f=>ha(f,s)&&!t.boxes.some(h=>xh(f,h)>=xh(f,s))))return"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0440\u043E\u0445\u043E\u0434 \u0443 \u0434\u0432\u0435\u0440\u0438";for(let[f,h]of e)if(f!==t&&ha(h,s))return"\u041F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u044E\u0442\u0441\u044F";e.push([t,s])}}return""}function $m(r){let e=[...Sc,...Sh(r)],t=361,n=209,i=new Uint8Array(t*n),s=(l,c)=>l+c*t;for(let[l,c,u,f]of e)for(let h=Math.max(0,Math.floor((l-17)/5));h<=Math.min(t-1,(l+u+17)/5);h++)for(let d=Math.max(0,Math.floor((c+283)/5));d<=Math.min(n-1,(c+f+317)/5);d++){let g=h*5,x=d*5-300;Math.max(0,l-g,g-l-u)**2+Math.max(0,c-x,x-c-f)**2<289&&(i[s(h,d)]=1)}let o=[];function a(l){let c=l?s(140,59):s(137,189),u=[c];if(i[c])return!1;i[c]=2;for(let f=0;f<u.length;f++){let h=u[f],d=h%t,g=Math.floor(h/t);for(let x of[h+1,h-1,h+t,h-t]){let m=x%t,p=Math.floor(x/t);i[x]||Math.abs(d-m)>1||m<(Rt+20)/5||m>(In-20)/5||p>=n||p<0||(l?p>59||m<127||m>(635+un)/5:p<61||p>180&&(m<120||m>154))||(i[x]=2,u.push(x))}}return!0}if(a(!1),i[s(140,61)]!==2||Ze&&i[s(313,61)]!==2)return{error:"\u041D\u0443\u0436\u0435\u043D \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0443"};for(let[l,[c,,,,,u,f]]of ur.entries()){if(!_i(l)){o.push(null);continue}if(l===13&&(!a(!0)||Ze&&i[s(313,59)]!==2||i[s(140,59)]!==2))return{error:"\u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0432\u044B\u0445\u043E\u0434 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0443"};let h=1/0,d;if(l===14){o.push([u,f]);continue}let g=l===12?5:l,[,x,m,p,y]=ur[g];for(let _=Math.ceil(m/5)*5;_<=m+y;_+=5)for(let M=Math.ceil(x/5)*5;M<=x+p;M+=5){let w=(u-M)**2+(f-_)**2;w<h&&i[s(M/5,(_+300)/5)]===2&&(h=w,d=[M,_])}if(!d)return{error:"\u041D\u0435\u0442 \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0432 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \xAB"+c+"\xBB"};let v=e.some(([_,M,w,T])=>Math.max(0,_-u,u-_-w)**2+Math.max(0,M-f,f-M-T)**2<289);o.push(!v&&h<=13?[u,f]:d)}return{stops:o}}var wh=[["box","\u041A\u043E\u0440\u043E\u0431\u043A\u0430","\u0411\u0435\u0437 \u043E\u043A\u043E\u043D \u0438 \u0434\u0432\u0435\u0440\u0435\u0439, \u043F\u0440\u043E\u0451\u043C\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044B"],["warm","\u0422\u0451\u043F\u043B\u044B\u0439 \u043A\u043E\u043D\u0442\u0443\u0440","\u041E\u0431\u0448\u0438\u0432\u043A\u0430 OSB, \u043E\u043A\u043D\u0430 \u0438 \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0434\u0432\u0435\u0440\u0438"],["partitions","\u041A\u043E\u043D\u0442\u0443\u0440 \u0441 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0430\u043C\u0438","\u0421\u0442\u0435\u043D\u044B, \u043F\u043E\u043B \u0438 \u043F\u043E\u0442\u043E\u043B\u043E\u043A \u0432 OSB"],["rough","\u041F\u043E\u0434 \u0447\u0438\u0441\u0442\u043E\u0432\u0443\u044E","\u0413\u0438\u043F\u0441\u043E\u043A\u0430\u0440\u0442\u043E\u043D, \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430 \u0438 \u0432\u044B\u0432\u043E\u0434\u044B \u0442\u0440\u0443\u0431"],["finished","\u0427\u0438\u0441\u0442\u043E\u0432\u0430\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0430","\u0413\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u0431\u0435\u0437 \u043C\u0435\u0431\u0435\u043B\u0438"],["full","\u041F\u043E\u043B\u043D\u044B\u0439 \u0434\u043E\u043C","\u0427\u0438\u0441\u0442\u043E\u0432\u0430\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0430, \u043C\u0435\u0431\u0435\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440"]].map(([r,e,t],n)=>({id:r,title:e,description:t,label:r==="warm"?"\u0422\u0451\u043F\u043B\u044B\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043E\u043A":r==="partitions"?"\u0422\u0451\u043F\u043B\u044B\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0441 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0430\u043C\u0438":e,glazed:n>=1,divided:n>=2,osb:n<3,rough:n===3,finished:n>=4,furnished:n===5})),wn;function Qm(r){wn=wh.find(e=>e.id===r)??wh.at(-1)}Qm(typeof location>"u"?null:new URLSearchParams(location.search).get("finish"));var jM={i:5,name:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430",x:Rt+20,z:20,w:Wt-40,d:560,area:(Wt-40)*560/1e4,size:((Wt-40)/100).toFixed(2).replace(".",",")+" \xD7 5,60 \u043C",path:`M${Rt+20} 20h${Wt-40}v560h-${Wt-40}Z`};function yi(){return hn.slice(0,wn.divided?hn.length:4).map((r,e)=>fa(Xt,e))}var bh=r=>r.kind==="pass"?wn.finished:wn.glazed,Cc=()=>aa.filter(bh);function JM(){let r=Js(yi(),wn.glazed),e=wn.furnished?$s:[...la.filter((t,n)=>bh(aa[n])),...Ks.map(t=>[t-6,-293,12,12])];return[r,e]}var Th=[{id:"Workshop",name:"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F",rect:[-15.4,-4.2,4.3,5.4]},{id:"Sauna",name:"\u0411\u0430\u043D\u044F",rect:[-11,-18.7,4.6,4.8]},{id:"Guesthouse",name:"\u0413\u043E\u0441\u0442\u0435\u0432\u043E\u0439 \u0434\u043E\u043C\u0438\u043A",rect:[3.6,-18.7,8,4.6]}],Ah=[[-16.8,-14,6],[-6.3,-7.2,3.9],[-9.35,-.75,3.55],[-3.6,-2.5,2.88],[11.3,-14,4.7],[15,-19,4.2],[17,-12,3.3],[15.2,21.3,3.8],[-17,17.8,4.8],[-24,-6,5],[-23,13,6]],Eh=[[-6,23],[-4.3,23],[.52,16],[2.5,10],[2.44,4.91],[1.45,.4],[4.18,-4.4],[5,-9.6],[-9,-13.1],[-12.68,-2.5],[-10.78,4.86],[-7.4,5.47],[-2.25,5.83],[9.7,21],[-12.7,7.06],[.23,21]],Ch=[[[-5.13,25],[-5.13,20]],[[-5.13,21.4],[-1.5,20.9],[1,19],[1.6,12],[3.3,8.1],[3.2,3],[2,-1],[4,-5.7],[7.6,-7.6],[5,-11],[3.6,-15.8]],[[-10.15,7.36],[-11.4,5.1],[-13,3],[-13,1],[-11.2,-4],[-10.5,-11.6],[-11,-15]],[[-13,1],[-15,0]],[[-10.5,-11.6],[-7,-13.1],[-2,-12.1],[3.8,-13.2]],[[-8.9,7.47],[-6.5,6.1],[-2,6.75],[1.3,6.2],[3.25,4]]],eo=35,e0=50,dn=eo/2,QM=(eo*e0/100).toLocaleString("ru-RU")+" \u0441\u043E\u0442\u043A\u0438",Dr=[{id:"Workshop",name:"\u0425\u043E\u0437\u0431\u043B\u043E\u043A",rect:[-13.35,-4.2,4.3,5.4]},{id:"Sauna",name:"\u0411\u0430\u043D\u044F",rect:[3.6,-18.7,8,4.6]}],Ft=[dn-3.5-9,12.5,Wt/100,6],Rc=[Ft[0]+(js-900)/100,...Ft.slice(1)],Pc=[Ft[0]+(635+un/2-900)/100,Ft[1]-4.5,un/100,3],ma=[Ft[0]-2.15,Ft[1]+3.7,1.7,1.4],vi=[Ft[0]+5.5,20.2,6.4,5.8],Rh=[vi[0],5.6],Mi=[vi[0],21.95,6.6,9.7],ga=[-1.54,1.54].map(r=>[vi[0]+r,vi[1]+.25,2.06,4.4]);function Ic([r,e,t,n]){return[r-t/2+.12,r,r+t/2-.12].flatMap(i=>[e-n/2+.12,e+n/2-.12].map(s=>[i,s,.17,.17]))}var eS=Ic(vi),to=[-14.65,13.4,2.46,5.25],no=[18.5,20.65,22.8].map(r=>[-14.3,r,3.55,1.22]),qt=[8.35,-.9,6.12,5.31],ts=[qt[0]-4.9,qt[1],3.28,2.45],dr=[.1,-8.6],Lc=([r,e])=>Array.from({length:7},(t,n)=>{let i=n*2*Math.PI/7;return[r+Math.sin(i)*2,e+Math.cos(i)*2,i]}),xa=Lc(dr),ns=[[-14,-15,5.5],[-8,-18,4.4],[-6.3,-7.2,3.9],[-8.75,-.75,3.55],[-3.6,-2.5,2.88],[10.6,-14,4.7],[13.2,-19,4.2],[14.7,-11,3.3],[-7.45,12,4.6],[-9,21.8,3.8],[-24,-6,5],[-23,13,6]],Si=[[-6,23],[-.65,19.5],[3.95,17.55],[6.5,19.6],[-11.15,14.7],[-10.87,8.35],[2.18,5.42],[.25,2.37],[1.5,-2.16],[-3.23,-4.42],[-4.7,-9],[-1.2,-14.1],[1.15,-14.88],[-10.96,-2.45],[-7.3,5.76],[-1.5,5.24]],t0=[Ft[0]-1.61,Ft[1]-6.33],wi=[[[-5.13,25],[-5.13,22.85],[-3.75,21],[.5,19.85],[2.85,18.75],[ma[0],17.22]],[[2.85,18.75],[5.3,18.53],[Mi[0]-Mi[2]/2,19]],[[-3.75,21],[-7,19],[-11.95,16.75],[-12.09,10.15],[-11.35,6.38],[-10.35,4.85],[-11.1,1],[-9.55,-4],[-6.5,-11.6],[-3.65,-13.7]],[[-11.1,1],[-12.8,.05]],[[-3.65,-13.7],[-.6,-13.25],[2.63,-14.8]],[[-11.95,16.75],[-13.37,17.05],[-14.65,16.97],[-14.65,16.03]],[[-11.95,16.75],[-11.6,19.1],[-11.6,23.5]],[t0,[2.65,4.72],[-1.65,4.47],[-6.3,5.18],[-10.35,4.85]],[[2.65,4.72],[1.1,2.2],[.52,.05],[1.1,ts[1]],[ts[0]-1.65,ts[1]]],[[1.1,ts[1]],[-2,-3.85],[-3.94,-8.5],[-3.65,-13.7]],[[-3.94,-8.5],[-3.05,-8.5]]];function ro(r,e,t=0){return![Rc,ma,Pc,Mi,to,...no,...Dr.map(n=>n.rect),...r0].some(n=>Dc(r,e,n,t))}var n0=(r,e)=>[900+100*(r-Ft[0]),300+100*(e-Ft[1])],tS=(r,e)=>[Ft[0]+(r-900)/100,Ft[1]+(e-300)/100],Ph=([r,e,t,n])=>[...n0(r-t/2,e-n/2),t*100,n*100];function Dc(r,e,[t,n,i,s],o=0){return Math.abs(r-t)<=i/2+o&&Math.abs(e-n)<=s/2+o}var r0=Dr.map(({rect:[r,e,t,n]})=>[r,e+n/2+.8,t,1.6]);var rS=(r,e=1)=>r.toLocaleString("ru-RU",{minimumFractionDigits:e,maximumFractionDigits:e}),i0=[["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F",[[730,305],[985,305],[985,30],[1220,30],[1220,770],[730,770]],801,352,"4,90 \xD7 4,65 \u043C + \u043D\u0438\u0448\u0430 2,35 \xD7 2,75 \u043C","\u041A\u0443\u0445\u043D\u044F \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043D\u0438\u0448\u0443 \u0443 \u0442\u0435\u0445\u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u044F. \u0417\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0443\u043C\u0435\u0441\u0442\u044F\u0442\u0441\u044F \u0447\u0435\u0442\u0432\u0435\u0440\u043E. \u0418\u0437 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0435\u0441\u0442\u044C \u0432\u044B\u0445\u043E\u0434 \u043D\u0430 \u0437\u0430\u043F\u0430\u0434 \u0432 \u0441\u0430\u0434, \u0430 \u0432\u0442\u043E\u0440\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043A\u043D\u043E \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u043E \u043D\u0430 \u044E\u0433. \u041D\u0430 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0435 \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435."],["\u0421\u043F\u0430\u043B\u044C\u043D\u044F",[30,430,360,340],235,596,"3,60 \xD7 3,40 \u043C","\u041A\u0440\u043E\u0432\u0430\u0442\u044C 160 \xD7 200 \u0441\u043C, \u0434\u0432\u0435 \u0442\u0443\u043C\u0431\u044B \u0438 \u0448\u043A\u0430\u0444 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439 60 \u0441\u043C. \u0417\u0430\u043F\u0430\u0434\u043D\u043E\u0435 \u043E\u043A\u043D\u043E \u0441 \u043F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A\u043E\u043C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043E\u0442\u043E\u043F\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u0431\u043E\u0440\u0430."],["\u0414\u0435\u0442\u0441\u043A\u0430\u044F",[400,430,320,340],555,593,"3,20 \xD7 3,40 \u043C","\u041A\u0440\u043E\u0432\u0430\u0442\u044C 90 \xD7 200 \u0441\u043C \u0441\u0442\u043E\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u0442\u0435\u043D\u044B. \u0423 \u043E\u043A\u043D\u0430 \u0435\u0441\u0442\u044C \u0441\u0442\u043E\u043B \u0434\u043B\u044F \u0437\u0430\u043D\u044F\u0442\u0438\u0439, \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u0432\u0435\u0440\u044C\u044E \u2014 \u0448\u043A\u0430\u0444. \u0414\u043B\u044F \u0442\u0438\u0448\u0438\u043D\u044B \u043D\u0443\u0436\u043D\u0430 \u043F\u0435\u0440\u0435\u0433\u043E\u0440\u043E\u0434\u043A\u0430 \u0441 \u0430\u043A\u0443\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435\u043C."],["\u041A\u0430\u0431\u0438\u043D\u0435\u0442",[30,30,320,265],188,172,"3,20 \xD7 2,65 \u043C","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0435 \u043E\u043A\u043D\u043E \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u0434\u043E\u0440\u043E\u0433\u0443. \u0412\u0434\u043E\u043B\u044C \u0441\u0442\u0435\u043D\u044B \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0430\u044F \u043A\u0443\u0448\u0435\u0442\u043A\u0430. \u041F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043F\u0440\u043E\u0432\u043E\u0434\u043D\u0430\u044F \u0441\u0435\u0442\u044C \u0438 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0434\u043B\u044F \u0434\u0432\u0443\u0445 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432."],["\u0421\u0430\u043D\u0443\u0437\u0435\u043B",[565,30,220,265],674,176,"2,20 \xD7 2,65 \u043C","\u0414\u0443\u0448 100 \xD7 100 \u0441\u043C, \u0443\u043D\u0438\u0442\u0430\u0437 \u0438 \u0440\u0430\u043A\u043E\u0432\u0438\u043D\u0430. \u0421\u0442\u043E\u044F\u043A\u0438 \u0443 \u043E\u0431\u0449\u0435\u0439 \u0441 \u0442\u0435\u0445\u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435\u043C \u0441\u0442\u0435\u043D\u044B. \u041F\u0435\u0440\u0435\u0434 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044E, \u0432\u044B\u0442\u044F\u0436\u043A\u0443, \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0435 \u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043D\u0438\u0435 \u0434\u0432\u0435\u0440\u0438 \u0432 \u0445\u043E\u043B\u043B."],["\u0422\u0430\u043C\u0431\u0443\u0440",[360,30,195,265],459,161,"1,95 \xD7 2,65 \u043C","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0432\u0445\u043E\u0434, \u0434\u0432\u0435 \u0434\u0432\u0435\u0440\u0438 \u0438 \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u0448\u043A\u0430\u0444 \u0434\u043B\u044F \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u043E\u0434\u0435\u0436\u0434\u044B. \u0414\u043B\u044F \u043A\u0440\u044B\u043B\u044C\u0446\u0430 \u043D\u0443\u0436\u043D\u044B \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u0438 \u0437\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u043E\u0441\u0430\u0434\u043A\u043E\u0432."],["\u0422\u0435\u0445\u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435",[795,30,180,265],883,175,"1,80 \xD7 2,65 \u043C","\u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0443\u0445\u043D\u0435\u0439 \u0438 \u0441\u0430\u043D\u0443\u0437\u043B\u043E\u043C \u0441\u043E\u0431\u0440\u0430\u043D\u044B \u0432\u0432\u043E\u0434 \u0432\u043E\u0434\u044B, \u0432\u043E\u0434\u043E\u043D\u0430\u0433\u0440\u0435\u0432\u0430\u0442\u0435\u043B\u044C \u0438 \u0441\u0442\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u0434\u043B\u044F \u0440\u0435\u043C\u043E\u043D\u0442\u0430 \u0438 \u0437\u0430\u043C\u0435\u043D\u044B \u0442\u0435\u0445\u043D\u0438\u043A\u0438. \u041C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u0433\u0430\u0437\u043E\u0432\u043E\u0435 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0435 \u0437\u0430\u043B\u043E\u0436\u0435\u043D\u043E."],["\u0425\u043E\u043B\u043B",[30,305,700,115],386,362,"7,00 \xD7 1,15 \u043C","\u041F\u0440\u044F\u043C\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0431\u0435\u0437 \u0441\u0442\u0443\u043F\u0435\u043D\u0435\u0439 \u0441\u0432\u044F\u0437\u044B\u0432\u0430\u0435\u0442 \u0432\u0441\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u0412 \u0433\u043B\u0443\u0445\u043E\u043C \u0442\u043E\u0440\u0446\u0435 \u043F\u043E\u043C\u0435\u0441\u0442\u0438\u0442\u0441\u044F \u0431\u0435\u043B\u044C\u0435\u0432\u043E\u0439 \u0448\u043A\u0430\u0444. \u0414\u043E \u0437\u0430\u043A\u0430\u0437\u0430 \u0434\u0432\u0435\u0440\u0435\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u0434\u0432\u0435\u0440\u0438 \u0441\u0430\u043D\u0443\u0437\u043B\u0430."]].map(([r,e,t,n,i,s],o)=>{let[[a,l,c,u]]=[e],f=typeof a=="number"?[[a,l],[a+c,l],[a+c,l+u],[a,l+u]]:e,h=Math.abs(f.reduce((d,[g,x],m)=>{let[p,y]=f[(m+1)%f.length];return d+g*y-x*p},0))/2e4;return{name:r,p:f,area:h,x:t,y:n,size:i,desc:s,i:o}}),iS=i0.reduce((r,e)=>r+e.area,0),Uc=[["x",0,0,1250,30,[[110,150,90,140],[438,100,0,220,"ld"],[635,80,150,70],[1040,120,105,125]]],["x",0,770,1250,30,[[135,150,90,140],[485,150,90,140],[838,300,0,235,"patio"]]],["y",30,0,770,30,[]],["y",30,1220,770,30,[[384,320,0,235]]],["x",30,295,985,10,[[238,90,0,210,"ru"],[440,90,0,210,"ru"],[583,80,0,210,"ld"],[816,86,0,210,"lu"]]],["x",30,420,730,10,[[267,90,0,210,"rd"],[423,90,0,210,"ld"]]],...[350,555,785,975].map(r=>["y",30,r,295,10,[]]),...[390,720].map(r=>["y",430,r,770,10,[]])],s0=Uc.slice(0,4).flatMap(([r,e,t,n,i,s],o)=>s.map(([a,l,c,u,f])=>({face:["\u0412\u043E\u0441\u0442\u043E\u043A","\u0417\u0430\u043F\u0430\u0434","\u0421\u0435\u0432\u0435\u0440","\u042E\u0433"][o],x:a,w:l,h:u,s:c,type:f}))),Ih=[["desk",102,33,160,63],["chair",155,99,53,49],["sofa",34,113,80,170,90],["plant",289,38,53,53],["cab",306,103,40,87],["cab",363,52,60,220],["bench",521,144,31,53],["shower",567,32,100,100],["toilet",716,50,67,40],["sink",731,186,52,92],["tank",807,39,62,62],["washer",911,33,61,62],["cab",931,202,41,90],["cab",32,308,61,109],["rug",64,488,218,230],["night",35,472,45,43],["night",35,691,45,43],["bed",34,523,200,160],["cab",327,540,60,223],["plant",268,704,51,51],["rug",470,509,156,162],["child",626,469,90,200],["desk",482,711,135,56],["chair",523,662,47,45,180],["cab",403,552,57,152],["plant",659,713,48,48],["kitchen",988,32,230,60],["counter",1159,92,59,201],["fridge",989,96,63,64],["chair",959,309,49,46,180],["chair",959,447,49,46],["chair",891,379,43,43,90],["chair",1033,379,43,45,270],["table",928,346,110,110],["rug",809,483,303,223],["tv",733,514,37,173],["sofa",1025,489,94,198,270],["coffee",875,536,89,113],["plant",745,691,67,67],["plant",1147,313,66,66]];var sS=41*2.8,oS=s0.reduce((r,e)=>r+e.w*e.h/1e4,0),aS=(12.5+.8)*(8+.8)/Math.cos(26*Math.PI/180);var ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sd=0,Nf=1,od=2;var o0=0,Bf=1,Of=2,wr=3,Vr=0,yn=1,vt=2,Wr=0,Pi=1,ki=2,kf=3,zf=4,ad=5,ti=100,ld=101,cd=102,fd=103,ud=104,hd=200,dd=201,pd=202,md=203,Ga=204,Wa=205,gd=206,xd=207,_d=208,yd=209,vd=210,Md=211,Sd=212,wd=213,bd=214,_l=0,yl=1,vl=2,Ii=3,Ml=4,Sl=5,wl=6,bl=7,Wo=0,Td=1,Ad=2,Xr=0,Ed=1,Cd=2,Rd=3,Pd=4,Id=5,Ld=6,Dd=7;var Vf=300,zi=301,Vi=302,Us=303,Tl=304,Xo=306,Xn=1e3,gr=1001,_s=1002,jt=1003,Al=1004;var Hi=1005;var Nt=1006,Fs=1007;var Tn=1008,a0=1008,nr=1009,Hf=1010,Gf=1011,Ns=1012,El=1013,br=1014,rr=1015,Tr=1016,Cl=1017,Rl=1018,Bs=1020,Wf=35902,Xf=35899,qf=1021,Yf=1022,An=1023,ys=1026,Os=1027,ui=1028,Pl=1029,Zf=1030,Il=1031,l0=1032,Ll=1033,qo=33776,Yo=33777,Zo=33778,jo=33779,Dl=35840,Ul=35841,Fl=35842,Nl=35843,Bl=36196,Ol=37492,kl=37496,zl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,jl=37817,Jl=37818,Kl=37819,$l=37820,Ql=37821,ec=36492,tc=36494,nc=36495,rc=36283,ic=36284,sc=36285,oc=36286;var Li=2300,vs=2301,Va=2302,lf=2400,cf=2401,ff=2402;var Ud=3200,Fd=3201;var hi=0,Nd=1,ir="",yt="srgb",Di="srgb-linear",xo="linear",mt="srgb",c0=0,Ci=7680,f0=7681,u0=7682,h0=7683,d0=34055,p0=34056,m0=5386,g0=512,x0=513,_0=514,y0=515,v0=516,M0=517,S0=518,uf=519,Bd=512,Od=513,kd=514,jf=515,zd=516,Vd=517,Hd=518,Gd=519,Xa=35044,w0=35048;var Jf="300 es",Wn=2e3,_o=2001,b0={COMPUTE:"compute",RENDER:"render"};var _r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,ho=Math.PI/180,Ui=180/Math.PI;function xr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function Kf(r,e){return(r%e+e)%e}function T0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function A0(r,e,t){return r!==e?(t-r)/(e-r):0}function po(r,e,t){return(1-t)*r+t*e}function E0(r,e,t,n){return po(r,e,1-Math.exp(-t*n))}function C0(r,e=1){return e-Math.abs(Kf(r,e*2)-e)}function R0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function P0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function I0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function L0(r,e){return r+Math.random()*(e-r)}function D0(r){return r*(.5-Math.random())}function U0(r){r!==void 0&&(Lh=r);let e=Lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function F0(r){return r*ho}function N0(r){return r*Ui}function B0(r){return(r&r-1)===0&&r!==0}function O0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function k0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function z0(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*f,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*f,a*c);break;case"ZXZ":r.set(l*f,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function $e(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var sn={DEG2RAD:ho,RAD2DEG:Ui,generateUUID:xr,clamp:Je,euclideanModulo:Kf,mapLinear:T0,inverseLerp:A0,lerp:po,damp:E0,pingpong:C0,smoothstep:R0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:U0,degToRad:F0,radToDeg:N0,isPowerOfTwo:B0,ceilPowerOfTwo:O0,floorPowerOfTwo:k0,setQuaternionFromProperEuler:z0,normalize:$e,denormalize:mn},we=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==h||c!==d||u!==g){let m=1-a,p=l*h+c*d+u*g+f*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),w=Math.atan2(M,p*y);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let _=a*y;if(l=l*m+h*_,c=c*m+d*_,u=u*m+g*_,f=f*m+x*_,m===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-a*d,e[t+2]=c*g+u*d+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),h=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new k,Dh=new Pt,Ye=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],M=i[2],w=i[5],T=i[8];return s[0]=o*x+a*y+l*M,s[3]=o*m+a*v+l*w,s[6]=o*p+a*_+l*T,s[1]=c*x+u*y+f*M,s[4]=c*m+u*v+f*w,s[7]=c*p+u*_+f*T,s[2]=h*x+d*y+g*M,s[5]=h*m+d*v+g*w,s[8]=h*p+d*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,g=t*f+n*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=h*x,e[4]=(u*t-i*l)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Ye;function $f(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ms(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wd(){let r=Ms("canvas");return r.style.display="block",r}var Uh={};function Ss(r){r in Uh||(Uh[r]=!0,console.warn(r))}function Xd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Fh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let r={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ir?xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Di]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),r}var st=V0();function zr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var rs,ws=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=Ms("canvas")),rs.width=e.width,rs.height=e.height;let i=rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=zr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zr(t[n]/255)*255):t[n]=zr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,ni=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Bc(i[o].image)):s.push(Bc(i[o]))}else s=Bc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Bc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ws.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,Oc=new k,Jt=class r extends _r{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=gr,i=gr,s=Nt,o=Tn,a=An,l=nr,c=r.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=xr(),this.name="",this.source=new ni(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Vf;Jt.DEFAULT_ANISOTROPY=1;var at=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,M=(p+1)/2,w=(u+h)/4,T=(f+x)/4,P=(g+m)/4;return v>_&&v>M?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=T/n):_>M?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=P/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=T/s,i=P/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends _r{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Jt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ni(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),ya.subVectors(this.max,io),is.subVectors(e.a,io),ss.subVectors(e.b,io),os.subVectors(e.c,io),Zr.subVectors(ss,is),jr.subVectors(os,ss),bi.subVectors(is,os);let t=[0,-Zr.z,Zr.y,0,-jr.z,jr.y,0,-bi.z,bi.y,Zr.z,0,-Zr.x,jr.z,0,-jr.x,bi.z,0,-bi.x,-Zr.y,Zr.x,0,-jr.y,jr.x,0,-bi.y,bi.x,0];return!kc(t,is,ss,os,ya)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,is,ss,os,ya))?!1:(va.crossVectors(Zr,jr),t=[va.x,va.y,va.z],kc(t,is,ss,os,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ur=[new k,new k,new k,new k,new k,new k,new k,new k],Kn=new k,_a=new qn,is=new k,ss=new k,os=new k,Zr=new k,jr=new k,bi=new k,io=new k,ya=new k,va=new k,Ti=new k;function kc(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ti.fromArray(r,s);let a=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var W0=new qn,so=new k,zc=new k,yr=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(so,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(zc)),this.expandByPoint(so.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fr=new k,Vc=new k,Ma=new k,Jr=new k,Hc=new k,Sa=new k,Gc=new k,bs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fr.copy(this.origin).addScaledVector(this.direction,t),Fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Vc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=Jr.dot(this.direction),l=-Jr.dot(Ma),c=Jr.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Vc).addScaledVector(Ma,h),d}intersectSphere(e,t){Fr.subVectors(e.center,this.origin);let n=Fr.dot(this.direction),i=Fr.dot(Fr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fr)!==null}intersectTriangle(e,t,n,i,s){Hc.subVectors(t,e),Sa.subVectors(n,e),Gc.crossVectors(Hc,Sa);let o=this.direction.dot(Gc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jr.subVectors(this.origin,e);let l=a*this.direction.dot(Sa.crossVectors(Jr,Sa));if(l<0)return null;let c=a*this.direction.dot(Hc.cross(Jr));if(c<0||l+c>o)return null;let u=-a*Jr.dot(Gc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class r{constructor(e,t,n,i,s,o,a,l,c,u,f,h,d,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,f,h,d,g,x,m)}set(e,t,n,i,s,o,a,l,c,u,f,h,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),o=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,q0)}lookAt(e,t,n){let i=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Kr.crossVectors(n,Ln),Kr.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Kr.crossVectors(n,Ln)),Kr.normalize(),wa.crossVectors(Ln,Kr),i[0]=Kr.x,i[4]=wa.x,i[8]=Ln.x,i[1]=Kr.y,i[5]=wa.y,i[9]=Ln.y,i[2]=Kr.z,i[6]=wa.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],M=n[15],w=i[0],T=i[4],P=i[8],S=i[12],b=i[1],D=i[5],L=i[9],V=i[13],R=i[2],A=i[6],U=i[10],H=i[14],z=i[3],K=i[7],se=i[11],le=i[15];return s[0]=o*w+a*b+l*R+c*z,s[4]=o*T+a*D+l*A+c*K,s[8]=o*P+a*L+l*U+c*se,s[12]=o*S+a*V+l*H+c*le,s[1]=u*w+f*b+h*R+d*z,s[5]=u*T+f*D+h*A+d*K,s[9]=u*P+f*L+h*U+d*se,s[13]=u*S+f*V+h*H+d*le,s[2]=g*w+x*b+m*R+p*z,s[6]=g*T+x*D+m*A+p*K,s[10]=g*P+x*L+m*U+p*se,s[14]=g*S+x*V+m*H+p*le,s[3]=y*w+v*b+_*R+M*z,s[7]=y*T+v*D+_*A+M*K,s[11]=y*P+v*L+_*U+M*se,s[15]=y*S+v*V+_*H+M*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*f-i*c*f-s*a*h+n*c*h+i*a*d-n*l*d)+x*(+t*l*d-t*c*h+s*o*h-i*o*d+i*c*u-s*l*u)+m*(+t*c*f-t*a*d-s*o*f+n*o*d+s*a*u-n*c*u)+p*(-i*a*u-t*l*f+t*a*h+i*o*f-n*o*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=f*m*c-x*h*c+x*l*d-a*m*d-f*l*p+a*h*p,v=g*h*c-u*m*c-g*l*d+o*m*d+u*l*p-o*h*p,_=u*x*c-g*f*c+g*a*d-o*x*d-u*a*p+o*f*p,M=g*f*l-u*x*l-g*a*h+o*x*h+u*a*m-o*f*m,w=t*y+n*v+i*_+s*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=y*T,e[1]=(x*h*s-f*m*s-x*i*d+n*m*d+f*i*p-n*h*p)*T,e[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(f*l*s-a*h*s-f*i*c+n*h*c+a*i*d-n*l*d)*T,e[4]=v*T,e[5]=(u*m*s-g*h*s+g*i*d-t*m*d-u*i*p+t*h*p)*T,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*h*s-u*l*s+u*i*c-t*h*c-o*i*d+t*l*d)*T,e[8]=_*T,e[9]=(g*f*s-u*x*s-g*n*d+t*x*d+u*n*p-t*f*p)*T,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*d-t*a*d)*T,e[12]=M*T,e[13]=(u*x*i-g*f*i+g*n*h-t*x*h-u*n*m+t*f*m)*T,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*f*i-u*a*i+u*n*l-t*f*l-o*n*h+t*a*h)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,g=s*f,x=o*u,m=o*f,p=a*f,y=l*c,v=l*u,_=l*f,M=n.x,w=n.y,T=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+_)*M,i[2]=(g-v)*M,i[3]=0,i[4]=(d-_)*w,i[5]=(1-(h+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*T,i[9]=(m-y)*T,i[10]=(1-(h+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=as.set(i[0],i[1],i[2]).length(),o=as.set(i[4],i[5],i[6]).length(),a=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let c=1/s,u=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Wn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Wn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===_o)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Wn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Wn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===_o)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new k,$n=new je,X0=new k(0,0,0),q0=new k(1,1,1),Kr=new k,wa=new k,Ln=new k,Bh=new je,Oh=new Pt,Fn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y0=0,kh=new k,ls=new Pt,Nr=new je,ba=new k,oo=new k,Z0=new k,j0=new Pt,zh=new k(1,0,0),Vh=new k(0,1,0),Hh=new k(0,0,1),Gh={type:"added"},J0={type:"removed"},cs={type:"childadded",child:null},Wc={type:"childremoved",child:null},ht=class r extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new Fn,n=new Pt,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new Ye}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return kh.copy(e).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nr.lookAt(oo,ba,this.up):Nr.lookAt(ba,oo,this.up),this.quaternion.setFromRotationMatrix(Nr),i&&(Nr.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(Nr),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,j0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ht.DEFAULT_UP=new k(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new k,Br=new k,Xc=new k,Or=new k,fs=new k,us=new k,Wh=new k,qc=new k,Yc=new k,Zc=new k,jc=new at,Jc=new at,Kc=new at,ei=class r{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qn.subVectors(e,t),i.cross(Qn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Qn.subVectors(i,t),Br.subVectors(n,t),Xc.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Br),l=Qn.dot(Xc),c=Br.dot(Br),u=Br.dot(Xc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Or)===null?!1:Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Or.x),l.addScaledVector(o,Or.y),l.addScaledVector(a,Or.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return jc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),jc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(jc,s.x),o.addScaledVector(Jc,s.y),o.addScaledVector(Kc,s.z),o}static isFrontFacing(e,t,n,i){return Qn.subVectors(n,t),Br.subVectors(e,t),Qn.cross(Br).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),Qn.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;fs.subVectors(i,n),us.subVectors(s,n),qc.subVectors(e,n);let l=fs.dot(qc),c=us.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,i);let u=fs.dot(Yc),f=us.dot(Yc);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(fs,o);Zc.subVectors(e,s);let d=fs.dot(Zc),g=us.dot(Zc);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(us,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Wh.subVectors(s,i),a=(f-u)/(f-u+(d-g)),t.copy(i).addScaledVector(Wh,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(n).addScaledVector(fs,o).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function $c(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Kf(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=$c(o,s,e+1/3),this.g=$c(o,s,e),this.b=$c(o,s,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return st.workingToColorSpace(tn.copy(this),e),Math.round(Je(tn.r*255,0,255))*65536+Math.round(Je(tn.g*255,0,255))*256+Math.round(Je(tn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(tn.copy(this),t);let n=tn.r,i=tn.g,s=tn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=yt){st.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,i=tn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($r),this.setHSL($r.h+e,$r.s+t,$r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($r),e.getHSL(Ta);let n=po($r.h,Ta.h,t),i=po($r.s,Ta.s,t),s=po($r.l,Ta.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Fe;Fe.NAMES=qd;var K0=0,$t=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Pi,this.side=Vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Wa,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==Vr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},er=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kr=$0();function $0(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Dn(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Je(r,-65504,65504),kr.floatView[0]=r;let e=kr.uint32View[0],t=e>>23&511;return kr.baseTable[t]+((e&8388607)>>kr.shiftTable[t])}function Aa(r){let e=r>>10;return kr.uint32View[0]=kr.mantissaTable[kr.offsetTable[e]+(r&1023)]+kr.exponentTable[e],kr.floatView[0]}var Lt=new k,Ea=new we,Q0=0,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xa&&(e.usage=this.usage),e}};var Mo=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hf=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Aa(this.array[e*this.itemSize]);return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=Dn(t),this}getY(e){let t=Aa(this.array[e*this.itemSize+1]);return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=Dn(t),this}getZ(e){let t=Aa(this.array[e*this.itemSize+2]);return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=Dn(t),this}getW(e){let t=Aa(this.array[e*this.itemSize+3]);return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=Dn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=Dn(t),this.array[e+1]=Dn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=Dn(t),this.array[e+1]=Dn(n),this.array[e+2]=Dn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[e+0]=Dn(t),this.array[e+1]=Dn(n),this.array[e+2]=Dn(i),this.array[e+3]=Dn(s),this}},Ve=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},eg=0,Gn=new je,Qc=new ht,hs=new k,Un=new qn,ao=new qn,Yt=new k,rt=class r extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($f(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Un.min,ao.min),Un.expandByPoint(Yt),Yt.addVectors(Un.max,ao.max),Un.expandByPoint(Yt)):(Un.expandByPoint(ao.min),Un.expandByPoint(ao.max))}Un.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yt.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(e,c),Yt.add(hs)),i=Math.max(i,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let c=new k,u=new k,f=new k,h=new we,d=new we,g=new we,x=new k,m=new k;function p(P,S,b){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),h.fromBufferAttribute(s,P),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[P].add(x),a[S].add(x),a[b].add(x),l[P].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,S=y.length;P<S;++P){let b=y[P],D=b.start,L=b.count;for(let V=D,R=D+L;V<R;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new k,_=new k,M=new k,w=new k;function T(P){M.fromBufferAttribute(i,P),w.copy(M);let S=a[P];v.copy(S),v.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(w,S);let D=_.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,S=y.length;P<S;++P){let b=y[P],D=b.start,L=b.count;for(let V=D,R=D+L;V<R;V+=3)T(e.getX(V+0)),T(e.getX(V+1)),T(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new lt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new je,Ai=new bs,Ca=new yr,qh=new k,Ra=new k,Pa=new k,Ia=new k,ef=new k,La=new k,Yh=new k,Da=new k,et=class extends ht{constructor(e=new rt,t=new er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){La.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(ef.fromBufferAttribute(f,e),o?La.addScaledVector(ef,u):La.addScaledVector(ef.sub(t),u))}t.add(La)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ai.copy(e.ray).recast(e.near),!(Ca.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ca,qh)===null||Ai.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Xh.copy(s).invert(),Ai.copy(e.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let w=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);i=Ua(this,p,e,n,c,u,f,w,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Ua(this,o,e,n,c,u,f,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let w=_,T=_+1,P=_+2;i=Ua(this,p,e,n,c,u,f,w,T,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;i=Ua(this,o,e,n,c,u,f,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function tg(r,e,t,n,i,s,o,a){let l;if(e.side===yn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Vr,a),l===null)return null;Da.copy(a),Da.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:r}}function Ua(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ra),r.getVertexPosition(l,Pa),r.getVertexPosition(c,Ia);let u=tg(r,e,t,n,Ra,Pa,Ia,Yh);if(u){let f=new k;ei.getBarycoord(Yh,Ra,Pa,Ia,f),i&&(u.uv=ei.getInterpolatedAttribute(i,a,l,c,f,new we)),s&&(u.uv1=ei.getInterpolatedAttribute(s,a,l,c,f,new we)),o&&(u.normal=ei.getInterpolatedAttribute(o,a,l,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new k,materialIndex:0};ei.getNormal(Ra,Pa,Ia,h.normal),u.face=h,u.barycoord=f}return u}var It=class r extends rt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function g(x,m,p,y,v,_,M,w,T,P,S){let b=_/T,D=M/P,L=_/2,V=M/2,R=w/2,A=T+1,U=P+1,H=0,z=0,K=new k;for(let se=0;se<U;se++){let le=se*D-V;for(let me=0;me<A;me++){let ve=me*b-L;K[x]=ve*y,K[m]=le*v,K[p]=R,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=w>0?1:-1,u.push(K.x,K.y,K.z),f.push(me/T),f.push(1-se/P),H+=1}}for(let se=0;se<P;se++)for(let le=0;le<T;le++){let me=h+le+A*se,ve=h+le+A*(se+1),Ie=h+(le+1)+A*(se+1),Re=h+(le+1)+A*se;l.push(me,ve,Re),l.push(ve,Ie,Re),z+=6}a.addGroup(d,z,S),d+=z,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function on(r){let e={};for(let t=0;t<r.length;t++){let n=Gi(r[t]);for(let i in n)e[i]=n[i]}return e}function ng(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Qf(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var ac={clone:Gi,merge:on},rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wo=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qr=new k,Zh=new we,jh=new we,Zt=class extends wo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ui*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ui*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,jh),t.subVectors(jh,Zh)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,ps=1,Za=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(ds,ps,e,t);i.layers=this.layers,this.add(i);let s=new Zt(ds,ps,e,t);s.layers=this.layers,this.add(s);let o=new Zt(ds,ps,e,t);o.layers=this.layers,this.add(o);let a=new Zt(ds,ps,e,t);a.layers=this.layers,this.add(a);let l=new Zt(ds,ps,e,t);l.layers=this.layers,this.add(l);let c=new Zt(ds,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bo=class extends Jt{constructor(e=[],t=zi,n,i,s,o,a,l,c,u){super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new It(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Wr});s.uniforms.tEquirect.value=t;let o=new et(i,s),a=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Nt),new Za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Et=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},To=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xa,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new k,Ja=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},df=class extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var vr=class extends Jt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=jt,u=jt,f,h){super(null,o,a,l,c,u,i,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new je,Jh=new je,Fa=[],Kh=new qn,og=new je,lo=new et,co=new yr,nn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Kh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),co.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ms),Jh.multiplyMatrices(n,ms),lo.matrixWorld=Jh,lo.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let l=Fa[o];l.instanceId=s,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(i*this.count),i,this.count,ui,rr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tf=new k,ag=new k,lg=new Ye,bn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=tf.subVectors(n,t).cross(ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lg.getNormalMatrix(e),i=this.coplanarPoint(tf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new yr,cg=new we(.5,.5),Na=new k,Gr=class{constructor(e=new bn,t=new bn,n=new bn,i=new bn,s=new bn,o=new bn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],v=s[13],_=s[14],M=s[15];if(i[0].setComponents(c-o,d-u,p-g,M-y).normalize(),i[1].setComponents(c+o,d+u,p+g,M+y).normalize(),i[2].setComponents(c+a,d+f,p+x,M+v).normalize(),i[3].setComponents(c-a,d-f,p-x,M-v).normalize(),n)i[4].setComponents(l,h,m,_).normalize(),i[5].setComponents(c-l,d-h,p-m,M-_).normalize();else if(i[4].setComponents(c-l,d-h,p-m,M-_).normalize(),t===Wn)i[5].setComponents(c+l,d+h,p+m,M+_).normalize();else if(t===_o)i[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=cg.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pr=new je,mr=new Gr,pf=class r{constructor(){this.coordinateSystem=Wn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mr.setFromProjectionMatrix(pr,i.coordinateSystem,i.reversedDepth),mr.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mr.setFromProjectionMatrix(pr,i.coordinateSystem,i.reversedDepth),mr.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mr.setFromProjectionMatrix(pr,i.coordinateSystem,i.reversedDepth),mr.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mr.setFromProjectionMatrix(pr,i.coordinateSystem,i.reversedDepth),mr.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(pr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),mr.setFromProjectionMatrix(pr,i.coordinateSystem,i.reversedDepth),mr.containsPoint(e))return!0}return!1}clone(){return new r}};var Ka=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var mf=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};var gf=class extends Jt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=jt,this.minFilter=jt,this.generateMipmaps=!1,this.needsUpdate=!0}},Fi=class extends Jt{constructor(e,t,n,i,s,o,a,l,c,u,f,h){super(null,o,a,l,c,u,i,s,f,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var _n=class extends Jt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends Jt{constructor(e,t,n=br,i,s,o,a=jt,l=jt,c,u=ys,f=1){if(u!==ys&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ni(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Co=class r extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new k,u=new we;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class r extends rt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],h=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function y(){let _=new k,M=new k,w=0,T=(t-e)/n;for(let P=0;P<=s;P++){let S=[],b=P/s,D=b*(t-e)+e;for(let L=0;L<=i;L++){let V=L/i,R=V*l+a,A=Math.sin(R),U=Math.cos(R);M.x=D*A,M.y=-b*n+m,M.z=D*U,f.push(M.x,M.y,M.z),_.set(A,T,U).normalize(),h.push(_.x,_.y,_.z),d.push(V,1-b),S.push(g++)}x.push(S)}for(let P=0;P<i;P++)for(let S=0;S<s;S++){let b=x[S][P],D=x[S+1][P],L=x[S+1][P+1],V=x[S][P+1];(e>0||S!==0)&&(u.push(b,D,V),w+=3),(t>0||S!==s-1)&&(u.push(D,L,V),w+=3)}c.addGroup(p,w,0),p+=w}function v(_){let M=g,w=new we,T=new k,P=0,S=_===!0?e:t,b=_===!0?1:-1;for(let L=1;L<=i;L++)f.push(0,m*b,0),h.push(0,b,0),d.push(.5,.5),g++;let D=g;for(let L=0;L<=i;L++){let R=L/i*l+a,A=Math.cos(R),U=Math.sin(R);T.x=S*U,T.y=m*b,T.z=S*A,f.push(T.x,T.y,T.z),h.push(0,b,0),w.x=A*.5+.5,w.y=U*.5*b+.5,d.push(w.x,w.y),g++}for(let L=0;L<i;L++){let V=M+L,R=D+L;_===!0?u.push(R,R+1,V):u.push(R+1,R,V),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $a=class r extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new k,_=new k,M=new k;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],_),d(t[w+2],M),l(v,_,M,y)}function l(y,v,_,M){let w=M+1,T=[];for(let P=0;P<=w;P++){T[P]=[];let S=y.clone().lerp(_,P/w),b=v.clone().lerp(_,P/w),D=w-P;for(let L=0;L<=D;L++)L===0&&P===w?T[P][L]=S:T[P][L]=S.clone().lerp(b,L/D)}for(let P=0;P<w;P++)for(let S=0;S<2*(w-P)-1;S++){let b=Math.floor(S/2);S%2===0?(h(T[P][b+1]),h(T[P+1][b]),h(T[P][b])):(h(T[P][b+1]),h(T[P+1][b+1]),h(T[P+1][b]))}}function c(y){let v=new k;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function u(){let y=new k;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(_,1-M)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],M=o[y+4],w=Math.max(v,_,M),T=Math.min(v,_,M);w>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new k,v=new k,_=new k,M=new k,w=new we,T=new we,P=new we;for(let S=0,b=0;S<s.length;S+=9,b+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),M.copy(y).add(v).add(_).divideScalar(3);let D=m(M);x(w,b+0,y,D),x(T,b+2,v,D),x(P,b+4,_,D)}}function x(y,v,_,M){M<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new we:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],s=[],o=[],a=new k,l=new je;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Je(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends Nn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends Es{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,i(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Ba=new k,nf=new eu,rf=new eu,sf=new eu,rn=class extends Nn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Ba.subVectors(i[0],i[1]).add(i[0]),c=Ba);let f=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Ba.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nf.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,x,m),rf.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,x,m),sf.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(nf.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),rf.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),sf.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(nf.calc(l),rf.calc(l),sf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $h(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function fg(r,e){let t=1-r;return t*t*e}function ug(r,e){return 2*(1-r)*r*e}function hg(r,e){return r*r*e}function mo(r,e,t,n){return fg(r,e)+ug(r,t)+hg(r,n)}function dg(r,e){let t=1-r;return t*t*t*e}function pg(r,e){let t=1-r;return 3*t*t*r*e}function mg(r,e){return 3*(1-r)*r*r*e}function gg(r,e){return r*r*r*e}function go(r,e,t,n,i){return dg(r,e)+pg(r,t)+mg(r,n)+gg(r,i)}var Ro=class extends Nn{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(go(e,i.x,s.x,o.x,a.x),go(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Nn{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(go(e,i.x,s.x,o.x,a.x),go(e,i.y,s.y,o.y,a.y),go(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends Nn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Nn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Nn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(mo(e,i.x,s.x,o.x),mo(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Nn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(mo(e,i.x,s.x,o.x),mo(e,i.y,s.y,o.y),mo(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set($h(a,l.x,c.x,u.x,f.x),$h(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new we().fromArray(i))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:rn,CubicBezierCurve:Ro,CubicBezierCurve3:el,EllipseCurve:Es,LineCurve:Po,LineCurve3:tl,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Lo,SplineCurve:Do}),rl=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new nl[i.type]().fromJSON(i))}return this}},Uo=class extends rl{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Po(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Io(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Ro(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Do(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Es(e,t,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cs=class extends Uo{constructor(e){super(e),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Uo().fromJSON(i))}return this}};function xg(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Yd(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Sg(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=t;h<i;h+=t){let d=r[h],g=r[h+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Fo(s,o,t,a,l,c,0),o}function Yd(r,e,t,n,i){let s;if(i===Dg(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Qh(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Qh(o/n|0,r[o],r[o+1],s);return s&&Rs(s,s.next)&&(Bo(s),s=s.next),s}function Bi(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||At(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(r,e,t,n,i,s,o){if(!r)return;!o&&s&&Eg(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?yg(r,n,i,s):_g(r)){e.push(l.i,r.i,c.i),Bo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=vg(Bi(r),e),Fo(r,e,t,n,i,s,2)):o===2&&Mg(r,e,t,n,i,s):Fo(Bi(r),e,t,n,i,s,1);break}}}function _g(r){let e=r.prev,t=r,n=r.next;if(At(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,s,o),f=Math.min(a,l,c),h=Math.max(i,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&uo(i,a,s,l,o,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yg(r,e,t,n){let i=r.prev,s=r,o=r.next;if(At(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,h=o.y,d=Math.min(a,l,c),g=Math.min(u,f,h),x=Math.max(a,l,c),m=Math.max(u,f,h),p=xf(d,g,e,t,n),y=xf(x,m,e,t,n),v=r.prevZ,_=r.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&uo(a,u,l,f,c,h,v.x,v.y)&&At(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&uo(a,u,l,f,c,h,_.x,_.y)&&At(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&uo(a,u,l,f,c,h,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&uo(a,u,l,f,c,h,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vg(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Rs(n,i)&&jd(n,t,t.next,i)&&No(n,i)&&No(i,n)&&(e.push(n.i,t.i,i.i),Bo(t),Bo(t.next),t=r=i),t=t.next}while(t!==r);return Bi(t)}function Mg(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pg(o,a)){let l=Jd(o,a);o=Bi(o,o.next),l=Bi(l,l.next),Fo(o,e,t,n,i,s,0),Fo(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Sg(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Yd(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Rg(c))}i.sort(wg);for(let s=0;s<i.length;s++)t=bg(i[s],t);return t}function wg(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function bg(r,e){let t=Tg(r,e);if(!t)return e;let n=Jd(t,r);return Bi(n,n.next),Bi(t,t.next)}function Tg(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(Rs(r,t))return t;do{if(Rs(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zd(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);No(t,r)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Ag(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Ag(r,e){return At(r.prev,r,e.prev)<0&&At(e.next,r,r.next)<0}function Eg(r,e,t,n){let i=r;do i.z===0&&(i.z=xf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Cg(i)}function Cg(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function xf(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function Rg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Zd(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function uo(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Zd(r,e,t,n,i,s,o,a)}function Pg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Ig(r,e)&&(No(r,e)&&No(e,r)&&Lg(r,e)&&(At(r.prev,r,e.prev)||At(r,e.prev,e))||Rs(r,e)&&At(r.prev,r,r.next)>0&&At(e.prev,e,e.next)>0)}function At(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Rs(r,e){return r.x===e.x&&r.y===e.y}function jd(r,e,t,n){let i=ka(At(r,e,t)),s=ka(At(r,e,n)),o=ka(At(t,n,r)),a=ka(At(t,n,e));return!!(i!==s&&o!==a||i===0&&Oa(r,t,e)||s===0&&Oa(r,n,e)||o===0&&Oa(t,r,n)||a===0&&Oa(t,e,n))}function Oa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ka(r){return r>0?1:r<0?-1:0}function Ig(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function No(r,e){return At(r.prev,r,r.next)<0?At(r,e,r.next)>=0&&At(r,r.prev,e)>=0:At(r,e,r.prev)<0||At(r,r.next,e)<0}function Lg(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Jd(r,e){let t=_f(r.i,r.x,r.y),n=_f(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qh(r,e,t,n){let i=_f(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function _f(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dg(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var yf=class{static triangulate(e,t,n=2){return xg(e,t,n)}},Ri=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ed(e),td(n,e);let o=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,td(n,t[l]);let a=yf.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ed(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function td(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Oo=class r extends rt{constructor(e=new Cs([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ug,v,_=!1,M,w,T,P;p&&(v=p.getSpacedPoints(u),_=!0,h=!1,M=p.computeFrenetFrames(u,!1),w=new k,T=new k,P=new k),h||(m=0,d=0,g=0,x=0);let S=a.extractPoints(c),b=S.shape,D=S.holes;if(!Ri.isClockWise(b)){b=b.reverse();for(let G=0,Y=D.length;G<Y;G++){let X=D[G];Ri.isClockWise(X)&&(D[G]=X.reverse())}}function V(G){let X=10000000000000001e-36,$=G[0];for(let xe=1;xe<=G.length;xe++){let fe=xe%G.length,ye=G[fe],Ue=ye.x-$.x,Ce=ye.y-$.y,B=Ue*Ue+Ce*Ce,C=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs($.x),Math.abs($.y)),Q=X*C*C;if(B<=Q){G.splice(fe,1),xe--;continue}$=ye}}V(b),D.forEach(V);let R=D.length,A=b;for(let G=0;G<R;G++){let Y=D[G];b=b.concat(Y)}function U(G,Y,X){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Y,X)}let H=b.length;function z(G,Y,X){let $,xe,fe,ye=G.x-Y.x,Ue=G.y-Y.y,Ce=X.x-G.x,B=X.y-G.y,C=ye*ye+Ue*Ue,Q=ye*B-Ue*Ce;if(Math.abs(Q)>Number.EPSILON){let re=Math.sqrt(C),I=Math.sqrt(Ce*Ce+B*B),N=Y.x-Ue/re,W=Y.y+ye/re,q=X.x-B/I,te=X.y+Ce/I,ie=((q-N)*B-(te-W)*Ce)/(ye*B-Ue*Ce);$=N+ye*ie-G.x,xe=W+Ue*ie-G.y;let J=$*$+xe*xe;if(J<=2)return new we($,xe);fe=Math.sqrt(J/2)}else{let re=!1;ye>Number.EPSILON?Ce>Number.EPSILON&&(re=!0):ye<-Number.EPSILON?Ce<-Number.EPSILON&&(re=!0):Math.sign(Ue)===Math.sign(B)&&(re=!0),re?($=-Ue,xe=ye,fe=Math.sqrt(C)):($=ye,xe=Ue,fe=Math.sqrt(C/2))}return new we($/fe,xe/fe)}let K=[];for(let G=0,Y=A.length,X=Y-1,$=G+1;G<Y;G++,X++,$++)X===Y&&(X=0),$===Y&&($=0),K[G]=z(A[G],A[X],A[$]);let se=[],le,me=K.concat();for(let G=0,Y=R;G<Y;G++){let X=D[G];le=[];for(let $=0,xe=X.length,fe=xe-1,ye=$+1;$<xe;$++,fe++,ye++)fe===xe&&(fe=0),ye===xe&&(ye=0),le[$]=z(X[$],X[fe],X[ye]);se.push(le),me=me.concat(le)}let ve;if(m===0)ve=Ri.triangulateShape(A,D);else{let G=[],Y=[];for(let X=0;X<m;X++){let $=X/m,xe=d*Math.cos($*Math.PI/2),fe=g*Math.sin($*Math.PI/2)+x;for(let ye=0,Ue=A.length;ye<Ue;ye++){let Ce=U(A[ye],K[ye],fe);Pe(Ce.x,Ce.y,-xe),$===0&&G.push(Ce)}for(let ye=0,Ue=R;ye<Ue;ye++){let Ce=D[ye];le=se[ye];let B=[];for(let C=0,Q=Ce.length;C<Q;C++){let re=U(Ce[C],le[C],fe);Pe(re.x,re.y,-xe),$===0&&B.push(re)}$===0&&Y.push(B)}}ve=Ri.triangulateShape(G,Y)}let Ie=ve.length,Re=g+x;for(let G=0;G<H;G++){let Y=h?U(b[G],me[G],Re):b[G];_?(T.copy(M.normals[0]).multiplyScalar(Y.x),w.copy(M.binormals[0]).multiplyScalar(Y.y),P.copy(v[0]).add(T).add(w),Pe(P.x,P.y,P.z)):Pe(Y.x,Y.y,0)}for(let G=1;G<=u;G++)for(let Y=0;Y<H;Y++){let X=h?U(b[Y],me[Y],Re):b[Y];_?(T.copy(M.normals[G]).multiplyScalar(X.x),w.copy(M.binormals[G]).multiplyScalar(X.y),P.copy(v[G]).add(T).add(w),Pe(P.x,P.y,P.z)):Pe(X.x,X.y,f/u*G)}for(let G=m-1;G>=0;G--){let Y=G/m,X=d*Math.cos(Y*Math.PI/2),$=g*Math.sin(Y*Math.PI/2)+x;for(let xe=0,fe=A.length;xe<fe;xe++){let ye=U(A[xe],K[xe],$);Pe(ye.x,ye.y,f+X)}for(let xe=0,fe=D.length;xe<fe;xe++){let ye=D[xe];le=se[xe];for(let Ue=0,Ce=ye.length;Ue<Ce;Ue++){let B=U(ye[Ue],le[Ue],$);_?Pe(B.x,B.y+v[u-1].y,v[u-1].x+X):Pe(B.x,B.y,f+X)}}}ue(),_e();function ue(){let G=i.length/3;if(h){let Y=0,X=H*Y;for(let $=0;$<Ie;$++){let xe=ve[$];Ae(xe[2]+X,xe[1]+X,xe[0]+X)}Y=u+m*2,X=H*Y;for(let $=0;$<Ie;$++){let xe=ve[$];Ae(xe[0]+X,xe[1]+X,xe[2]+X)}}else{for(let Y=0;Y<Ie;Y++){let X=ve[Y];Ae(X[2],X[1],X[0])}for(let Y=0;Y<Ie;Y++){let X=ve[Y];Ae(X[0]+H*u,X[1]+H*u,X[2]+H*u)}}n.addGroup(G,i.length/3-G,0)}function _e(){let G=i.length/3,Y=0;Te(A,Y),Y+=A.length;for(let X=0,$=D.length;X<$;X++){let xe=D[X];Te(xe,Y),Y+=xe.length}n.addGroup(G,i.length/3-G,1)}function Te(G,Y){let X=G.length;for(;--X>=0;){let $=X,xe=X-1;xe<0&&(xe=G.length-1);for(let fe=0,ye=u+m*2;fe<ye;fe++){let Ue=H*fe,Ce=H*(fe+1),B=Y+$+Ue,C=Y+xe+Ue,Q=Y+xe+Ce,re=Y+$+Ce;O(B,C,Q,re)}}}function Pe(G,Y,X){l.push(G),l.push(Y),l.push(X)}function Ae(G,Y,X){Z(G),Z(Y),Z(X);let $=i.length/3,xe=y.generateTopUV(n,i,$-3,$-2,$-1);E(xe[0]),E(xe[1]),E(xe[2])}function O(G,Y,X,$){Z(G),Z(Y),Z($),Z(Y),Z(X),Z($);let xe=i.length/3,fe=y.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);E(fe[0]),E(fe[1]),E(fe[3]),E(fe[1]),E(fe[2]),E(fe[3])}function Z(G){i.push(l[G*3+0]),i.push(l[G*3+1]),i.push(l[G*3+2])}function E(G){s.push(G.x),s.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new nl[i.type]().fromJSON(i)),new r(n,e.options)}},Ug={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new we(s,o),new we(a,l),new we(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new we(o,1-l),new we(c,1-f),new we(h,1-g),new we(x,1-p)]:[new we(a,1-l),new we(u,1-f),new we(d,1-g),new we(m,1-p)]}};function Fg(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tr=class r extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ri=class r extends rt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Je(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new k,h=new we,d=new k,g=new k,x=new k,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*u*i,_=Math.sin(v),M=Math.cos(v);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*_,f.y=e[w].y,f.z=e[w].x*M,o.push(f.x,f.y,f.z),h.x=y/t,h.y=w/(e.length-1),a.push(h.x,h.y);let T=l[3*w+0]*_,P=l[3*w+1],S=l[3*w+0]*M;c.push(T,P,S)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,M=_,w=_+e.length,T=_+e.length+1,P=_+1;s.push(M,w,P),s.push(T,P,w)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var it=class r extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*h-o;for(let v=0;v<c;v++){let _=v*f-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),M=y+1+c*(p+1),w=y+1+c*p;d.push(v,_,w),d.push(_,M,w)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var ii=class r extends rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new k,h=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let w=M/t;f.x=-e*Math.cos(i+w*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(w+_,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],_=u[p][y],M=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&d.push(v,_,w),(p!==n-1||l<Math.PI)&&d.push(_,M,w)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yn=class r extends rt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new k,f=new k,h=new k;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*s,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var si=class r extends rt{constructor(e=new Lo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new we,u=new k,f=[],h=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),p()}function m(v){u=e.getPointAt(v/t,u);let _=o.normals[v],M=o.binormals[v];for(let w=0;w<=i;w++){let T=w/i*Math.PI*2,P=Math.sin(T),S=-Math.cos(T);l.x=S*_.x+P*M.x,l.y=S*_.y+P*M.y,l.z=S*_.z+P*M.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){let M=(i+1)*(v-1)+(_-1),w=(i+1)*v+(_-1),T=(i+1)*v+_,P=(i+1)*(v-1)+_;g.push(M,w,P),g.push(w,T,P)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)c.x=v/t,c.y=_/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var il=class extends $t{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Fe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Dt=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hi,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vf=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Mf=class extends $t{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hi,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sf=class extends $t{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Fe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hi,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=class extends $t{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hi,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Mr=class extends $t{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hi,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bf=class extends $t{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Fe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hi,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tf=class extends Ka{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function za(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ng(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{r:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends Oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cf:s=e,a=2*t-n;break;case ff:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cf:o=e,l=2*n-t;break;case ff:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+y*o[c+M]+v*o[l+M]+_*o[f+M];return s}},ll=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},cl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Li:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Li;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ng(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Va,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=vs;var oi=class extends Bn{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Li;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}};fl.prototype.ValueTypeName="color";var ul=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}};ul.prototype.ValueTypeName="number";var hl=class extends Oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Pt.slerpFlat(s,0,o,c-a,o,c,l);return s}},ko=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends Bn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Li;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}};dl.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},pl=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kd=new pl,Ps=class{constructor(e){this.manager=e!==void 0?e:Kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,ml=class extends Ps{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ha.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=gs.get(o);f===void 0&&(f=[],gs.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Ms("img");function l(){u(),t&&t(this);let f=gs.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}gs.delete(this),s.manager.itemEnd(e)}function c(f){u(),i&&i(f),Ha.remove(`image:${e}`);let h=gs.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}gs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ha.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var zo=class extends Ps{constructor(e){super(e)}load(e,t,n,i){let s=new Jt,o=new ml(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Sr=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Is=class extends Sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},of=new je,nd=new k,rd=new k,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=nr,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Af=class extends Vo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ui*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ef=class extends Sr{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Af}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new je,fo=new k,af=new k,Cf=class extends Vo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(fo),af.copy(n.position),af.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(af),n.updateMatrixWorld(),i.makeTranslation(-fo.x,-fo.y,-fo.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id,n.coordinateSystem,n.reversedDepth)}},Ho=class extends Sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},li=class extends wo{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rf=class extends Vo{constructor(){super(new li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pf=class extends Sr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},If=class extends Sr{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},gl=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new k)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Lf=class extends Sr{constructor(e=new gl,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}};var xl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tu="\\[\\]\\.:\\/",Bg=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",Og="[^"+tu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",nu),zg=/(WCOD+)?/.source.replace("WCOD",Og),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Gg=new RegExp("^"+kg+zg+Vg+Hg+"$"),Wg=["material","materials","bones","map"],Df=class{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Df;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cS=new Float32Array(1);var Uf=class extends Ao{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ds=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ff=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};var Go=class extends _r{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ru(r,e,t,n){let i=Xg(n);switch(t){case qf:return r*e;case ui:return r*e/i.components*i.byteLength;case Pl:return r*e/i.components*i.byteLength;case Zf:return r*e*2/i.components*i.byteLength;case Il:return r*e*2/i.components*i.byteLength;case Yf:return r*e*3/i.components*i.byteLength;case An:return r*e*4/i.components*i.byteLength;case Ll:return r*e*4/i.components*i.byteLength;case qo:case Yo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Zo:case jo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Nl:return Math.max(r,16)*Math.max(e,8)/4;case Dl:case Fl:return Math.max(r,8)*Math.max(e,8)/2;case Bl:case Ol:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case kl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case rc:case ic:return Math.ceil(r/4)*Math.ceil(e/4)*8;case sc:case oc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xg(r){switch(r){case nr:case Hf:return{byteLength:1,components:1};case Ns:case Gf:case Tr:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case br:case El:case rr:return{byteLength:4,components:1};case Wf:case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var lc={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var $d=([r,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",r);return Object.keys(e).forEach(i=>{e[i]!=null&&n.setAttribute(i,String(e[i]))}),t?.length&&t.forEach(i=>{let s=$d(i);n.appendChild(s)}),n},Jo=(r,e={})=>{let n={...lc,...e};return $d(["svg",n,r])};var qg=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];var Yg=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"}],["path",{d:"M15 12h.01"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"}],["path",{d:"M9 12h.01"}]];var Zg=[["path",{d:"M10 4 8 6"}],["path",{d:"M17 19v2"}],["path",{d:"M2 12h20"}],["path",{d:"M7 19v2"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"}]];var jg=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];var Jg=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Kg=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var $g=[["path",{d:"m6 9 6 6 6-6"}]];var Qg=[["path",{d:"m15 18-6-6 6-6"}]];var ex=[["path",{d:"m9 18 6-6-6-6"}]];var tx=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];var nx=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var rx=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"}],["path",{d:"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];var ix=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var sx=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];var ox=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Qd=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var ax=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var ep=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var lx=[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]];var cx=[["path",{d:"m14 10 7-7"}],["path",{d:"M20 10h-6V4"}],["path",{d:"m3 21 7-7"}],["path",{d:"M4 14h6v6"}]];var fx=[["path",{d:"M5 12h14"}]];var ux=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]];var tp=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];var hx=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"}],["path",{d:"M12 22V12"}],["polyline",{points:"3.29 7 12 12 20.71 7"}],["path",{d:"m7.5 4.27 9 5.15"}]];var np=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M9 21V9"}]];var dx=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var px=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];var mx=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var gx=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var xx=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];var _x=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];var yx=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var vx=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];var Mx=[["path",{d:"m4 4 2.5 2.5"}],["path",{d:"M13.5 6.5a4.95 4.95 0 0 0-7 7"}],["path",{d:"M15 5 5 15"}],["path",{d:"M14 17v.01"}],["path",{d:"M10 16v.01"}],["path",{d:"M13 13v.01"}],["path",{d:"M16 10v.01"}],["path",{d:"M11 20v.01"}],["path",{d:"M17 14v.01"}],["path",{d:"M20 11v.01"}]];var Sx=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var rp=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];var wx=[["path",{d:"M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18"}],["path",{d:"M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"}]];var bx=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];var Tx=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var Ax=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];var Ex=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var ip=(...r)=>{let e=new Set;for(let t of r)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var iu=r=>{if(r==null||typeof r!="object")return!1;for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&r[e]!=null)return!0;return!1};var sp=r=>{let e="",t=!1;for(let n of r){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var op=r=>{let e=sp(r);return e.charAt(0).toUpperCase()+e.slice(1)};var Cx=r=>Array.from(r.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),ap=r=>typeof r=="string"?r.split(" ").filter(Boolean):!r||!r.class?[]:r.class&&typeof r.class=="string"?r.class.split(" ").filter(Boolean):r.class&&Array.isArray(r.class)?r.class.filter(Boolean):[],su=(r,{nameAttr:e,icons:t,attrs:n})=>{let i=r.getAttribute(e);if(i==null)return;let s=op(i),o=t[s];if(!o)return console.warn(`${r.outerHTML} icon name was not found in the provided icons object.`);let a=Cx(r),l=iu(a)||iu(n)?{}:{"aria-hidden":"true"},c={...lc,"data-lucide":i,...l,...n,...a},u=ap(a),f=ap(n),h=ip("lucide",`lucide-${i}`,...u,...f);h&&Object.assign(c,{class:h});let d=Jo(o,c);return r.parentNode?.replaceChild(d,r)};var ou=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var au=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var lu=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];var Rx=({icons:r={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:i}={})=>{if(!Object.values(r).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(o=>su(o,{nameAttr:e,icons:r,attrs:t})),i&&Array.from(n.querySelectorAll("template")).forEach(a=>Rx({icons:r,nameAttr:e,attrs:t,root:a.content,inTemplates:i})),e==="data-lucide"){let o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>su(a,{nameAttr:"icon-name",icons:r,attrs:t})))}};var lp=[{sun:[-11,18,-16],power:4.7,tone:16773335,sky:15332351,haze:14279917,ambient:1.04,env:.54,bounce:[1,1.02,1.04],lamp:.12},{sun:[-8,6.8,-20],power:5.7,tone:16761220,sky:16767930,haze:16768186,ambient:.74,env:.37,bounce:[1.03,.82,.65],lamp:.43},{sun:[4,9,-16],power:.31,tone:9878271,sky:5601200,haze:5269646,ambient:.32,env:.13,bounce:[.22,.23,.33],lamp:1}];function cb(r,e,t){let n=document.createElement("div");n.className="tabs sky-choices",n.setAttribute("role","group"),n.setAttribute("aria-label","\u041E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435");function i(s){Array.from(n.children).forEach((o,a)=>{o.classList.toggle("active",s===a),o.setAttribute("aria-pressed",s===a)})}for(let[s,[o,a]]of[["\u0414\u0435\u043D\u044C",au],["\u0417\u0430\u043A\u0430\u0442",lu],["\u0421\u0443\u043C\u0435\u0440\u043A\u0438",ou]].entries()){let l=document.createElement("button");l.title=o,l.setAttribute("aria-label",o);let c=document.createElement("span");c.textContent=o,l.append(Jo(a,{width:18,height:18,"stroke-width":1.8}),c),n.append(l),l.onclick=()=>{i(s),t(s)}}i(e),r.prepend(n)}function Lp(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Dx(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];r.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,r1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,i1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,s1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,A1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,L1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,D1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,G1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,J1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,r2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,c2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,w2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,z2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,H2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Z2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,e_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,t_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,i_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,u_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Ux,alphahash_pars_fragment:Fx,alphamap_fragment:Nx,alphamap_pars_fragment:Bx,alphatest_fragment:Ox,alphatest_pars_fragment:kx,aomap_fragment:zx,aomap_pars_fragment:Vx,batching_pars_vertex:Hx,batching_vertex:Gx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:Zx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:Kx,clipping_planes_vertex:$x,color_fragment:Qx,color_pars_fragment:e1,color_pars_vertex:t1,color_vertex:n1,common:r1,cube_uv_reflection_fragment:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:l1,emissivemap_pars_fragment:c1,colorspace_fragment:f1,colorspace_pars_fragment:u1,envmap_fragment:h1,envmap_common_pars_fragment:d1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:A1,envmap_vertex:g1,fog_vertex:x1,fog_pars_vertex:_1,fog_fragment:y1,fog_pars_fragment:v1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:S1,lights_lambert_fragment:w1,lights_lambert_pars_fragment:b1,lights_pars_begin:T1,lights_toon_fragment:E1,lights_toon_pars_fragment:C1,lights_phong_fragment:R1,lights_phong_pars_fragment:P1,lights_physical_fragment:I1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:U1,lights_fragment_end:F1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:k1,map_fragment:z1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:G1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:j1,morphtarget_vertex:J1,normal_fragment_begin:K1,normal_fragment_maps:$1,normal_pars_fragment:Q1,normal_pars_vertex:e2,normal_vertex:t2,normalmap_pars_fragment:n2,clearcoat_normal_fragment_begin:r2,clearcoat_normal_fragment_maps:i2,clearcoat_pars_fragment:s2,iridescence_pars_fragment:o2,opaque_fragment:a2,packing:l2,premultiplied_alpha_fragment:c2,project_vertex:f2,dithering_fragment:u2,dithering_pars_fragment:h2,roughnessmap_fragment:d2,roughnessmap_pars_fragment:p2,shadowmap_pars_fragment:m2,shadowmap_pars_vertex:g2,shadowmap_vertex:x2,shadowmask_pars_fragment:_2,skinbase_vertex:y2,skinning_pars_vertex:v2,skinning_vertex:M2,skinnormal_vertex:S2,specularmap_fragment:w2,specularmap_pars_fragment:b2,tonemapping_fragment:T2,tonemapping_pars_fragment:A2,transmission_fragment:E2,transmission_pars_fragment:C2,uv_pars_fragment:R2,uv_pars_vertex:P2,uv_vertex:I2,worldpos_vertex:L2,background_vert:D2,background_frag:U2,backgroundCube_vert:F2,backgroundCube_frag:N2,cube_vert:B2,cube_frag:O2,depth_vert:k2,depth_frag:z2,distanceRGBA_vert:V2,distanceRGBA_frag:H2,equirect_vert:G2,equirect_frag:W2,linedashed_vert:X2,linedashed_frag:q2,meshbasic_vert:Y2,meshbasic_frag:Z2,meshlambert_vert:j2,meshlambert_frag:J2,meshmatcap_vert:K2,meshmatcap_frag:$2,meshnormal_vert:Q2,meshnormal_frag:e_,meshphong_vert:t_,meshphong_frag:n_,meshphysical_vert:r_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:o_,points_vert:a_,points_frag:l_,shadow_vert:c_,shadow_frag:f_,sprite_vert:u_,sprite_frag:h_},Ne={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ar={basic:{uniforms:on([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:on([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:on([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:on([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:on([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:on([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:on([Ne.points,Ne.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:on([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:on([Ne.common,Ne.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:on([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:on([Ne.sprite,Ne.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:on([Ne.common,Ne.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:on([Ne.lights,Ne.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ar.physical={uniforms:on([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var cc={r:0,b:0,g:0},Wi=new Fn,d_=new je;function p_(r,e,t,n,i,s,o){let a=new Fe(0),l=s===!0?0:1,c,u,f=null,h=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,M=g(v);M===null?p(a,l):M&&M.isColor&&(p(M,1),_=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Xo)?(u===void 0&&(u=new et(new It(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Gi(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Wi.copy(_.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(Wi)),u.material.toneMapped=st.getTransfer(M.colorSpace)!==mt,(f!==M||h!==M.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,f=M,h=M.version,d=r.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new et(new it(2,2),new xn({name:"BackgroundMaterial",uniforms:Gi(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:Vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=st.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,d=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(cc,Qf(r)),n.buffers.color.setClear(cc.r,cc.g,cc.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:y}}function m_(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(b,D,L,V,R){let A=!1,U=f(V,L,D);s!==U&&(s=U,c(s.object)),A=d(b,V,L,R),A&&g(b,V,L,R),R!==null&&e.update(R,r.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,_(b,D,L,V),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return r.createVertexArray()}function c(b){return r.bindVertexArray(b)}function u(b){return r.deleteVertexArray(b)}function f(b,D,L){let V=L.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let A=R[D.id];A===void 0&&(A={},R[D.id]=A);let U=A[V];return U===void 0&&(U=h(l()),A[V]=U),U}function h(b){let D=[],L=[],V=[];for(let R=0;R<t;R++)D[R]=0,L[R]=0,V[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,D,L,V){let R=s.attributes,A=D.attributes,U=0,H=L.getAttributes();for(let z in H)if(H[z].location>=0){let se=R[z],le=A[z];if(le===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),se===void 0||se.attribute!==le||le&&se.data!==le.data)return!0;U++}return s.attributesNum!==U||s.index!==V}function g(b,D,L,V){let R={},A=D.attributes,U=0,H=L.getAttributes();for(let z in H)if(H[z].location>=0){let se=A[z];se===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let le={};le.attribute=se,se&&se.data&&(le.data=se.data),R[z]=le,U++}s.attributes=R,s.attributesNum=U,s.index=V}function x(){let b=s.newAttributes;for(let D=0,L=b.length;D<L;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let L=s.newAttributes,V=s.enabledAttributes,R=s.attributeDivisors;L[b]=1,V[b]===0&&(r.enableVertexAttribArray(b),V[b]=1),R[b]!==D&&(r.vertexAttribDivisor(b,D),R[b]=D)}function y(){let b=s.newAttributes,D=s.enabledAttributes;for(let L=0,V=D.length;L<V;L++)D[L]!==b[L]&&(r.disableVertexAttribArray(L),D[L]=0)}function v(b,D,L,V,R,A,U){U===!0?r.vertexAttribIPointer(b,D,L,R,A):r.vertexAttribPointer(b,D,L,V,R,A)}function _(b,D,L,V){x();let R=V.attributes,A=L.getAttributes(),U=D.defaultAttributeValues;for(let H in A){let z=A[H];if(z.location>=0){let K=R[H];if(K===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){let se=K.normalized,le=K.itemSize,me=e.get(K);if(me===void 0)continue;let ve=me.buffer,Ie=me.type,Re=me.bytesPerElement,ue=Ie===r.INT||Ie===r.UNSIGNED_INT||K.gpuType===El;if(K.isInterleavedBufferAttribute){let _e=K.data,Te=_e.stride,Pe=K.offset;if(_e.isInstancedInterleavedBuffer){for(let Ae=0;Ae<z.locationSize;Ae++)p(z.location+Ae,_e.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)m(z.location+Ae);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let Ae=0;Ae<z.locationSize;Ae++)v(z.location+Ae,le/z.locationSize,Ie,se,Te*Re,(Pe+le/z.locationSize*Ae)*Re,ue)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)p(z.location+_e,K.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<z.locationSize;_e++)m(z.location+_e);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let _e=0;_e<z.locationSize;_e++)v(z.location+_e,le/z.locationSize,Ie,se,le*Re,le/z.locationSize*_e*Re,ue)}}else if(U!==void 0){let se=U[H];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(z.location,se);break;case 3:r.vertexAttrib3fv(z.location,se);break;case 4:r.vertexAttrib4fv(z.location,se);break;default:r.vertexAttrib1fv(z.location,se)}}}}y()}function M(){P();for(let b in n){let D=n[b];for(let L in D){let V=D[L];for(let R in V)u(V[R].object),delete V[R];delete D[L]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let L in D){let V=D[L];for(let R in V)u(V[R].object),delete V[R];delete D[L]}delete n[b.id]}function T(b){for(let D in n){let L=n[D];if(L[b.id]===void 0)continue;let V=L[b.id];for(let R in V)u(V[R].object),delete V[R];delete L[b.id]}}function P(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function g_(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(r.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function l(c,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x_(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==An&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==nr&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==rr&&!P)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:w}}function __(r){let e=this,t=null,n=0,i=!1,s=!1,o=new bn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=r.get(f);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=u(g,h,v,d);for(let M=0;M!==v;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function y_(r){let e=new WeakMap;function t(o,a){return a===Us?o.mapping=zi:a===Tl&&(o.mapping=Vi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Us||a===Tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ja(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var zs=4,cp=[.125,.215,.35,.446,.526,.582],Yi=20,cu=new li,fp=new Fe,fu=null,uu=0,hu=0,du=!1,qi=(1+Math.sqrt(5))/2,ks=1/qi,up=[new k(-qi,ks,0),new k(qi,ks,0),new k(-ks,0,qi),new k(ks,0,qi),new k(0,qi,-ks),new k(0,qi,ks),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],v_=new k,hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=v_}=s;fu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,uu,hu),this._renderer.xr.enabled=du,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Tr,format:An,colorSpace:Di,depthBuffer:!1},i=hp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M_(s)),this._blurMaterial=S_(s,e,t)}return i}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,n,i,s){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(fp),f.toneMapping=Xr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let x=new er({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new et(new It,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(fp),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));let M=this._cubeSize;fc(i,_*M,v>2?M:0,M,M),f.setRenderTarget(i),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===zi||e.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dp());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;fc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=up[(i-s-1)%up.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new et(this._lodPlanes[i],c),h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Yi;m>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],y=0;for(let T=0;T<Yi;++T){let P=T/x,S=Math.exp(-P*P/2);p.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let _=this._sizeLods[i],M=3*_*(i>v-zs?i-v+zs:0),w=4*(this._cubeSize-_);fc(t,M,w,3*_,2*_),l.setRenderTarget(t),l.render(f,cu)}};function M_(r){let e=[],t=[],n=[],i=r,s=r-zs+1+cp.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-zs?l=cp[o-r+zs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,P=w>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(S,x*g*w),v.set(h,m*g*w);let b=[w,w,w,w,w,w];_.set(b,p*g*w)}let M=new rt;M.setAttribute("position",new lt(y,x)),M.setAttribute("uv",new lt(v,m)),M.setAttribute("faceIndex",new lt(_,p)),e.push(M),i>zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hp(r,e,t){let n=new gn(r,e,t);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function S_(r,e,t){let n=new Float32Array(Yi),i=new k(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function dp(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function pp(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wr,depthTest:!1,depthWrite:!1})}function Tu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w_(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Us||l===Tl,u=l===zi||l===Vi;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new hc(r)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new hc(r)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function b_(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function T_(r,e,t,n){let i={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)e.update(h[d],r.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let M=y[v+0],w=y[v+1],T=y[v+2];h.push(M,w,w,T,T,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let M=v+0,w=v+1,T=v+2;h.push(M,w,w,T,T,M)}}else return;let m=new($f(h)?So:Mo)(h,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let h=s.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function A_(r,e,t){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){r.drawElements(n,d,s,h*o),t.update(d,n,1)}function c(h,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,h*o,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function E_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function C_(r,e,t){let n=new WeakMap,i=new at;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*M*4*f),T=new yo(w,_,M,f);T.type=rr,T.needsUpdate=!0;let P=v*4;for(let b=0;b<f;b++){let D=m[b],L=p[b],V=y[b],R=_*M*4*b;for(let A=0;A<D.count;A++){let U=A*P;d===!0&&(i.fromBufferAttribute(D,A),w[R+U+0]=i.x,w[R+U+1]=i.y,w[R+U+2]=i.z,w[R+U+3]=0),g===!0&&(i.fromBufferAttribute(L,A),w[R+U+4]=i.x,w[R+U+5]=i.y,w[R+U+6]=i.z,w[R+U+7]=0),x===!0&&(i.fromBufferAttribute(V,A),w[R+U+8]=i.x,w[R+U+9]=i.y,w[R+U+10]=i.z,w[R+U+11]=V.itemSize===4?i.w:1)}}h={count:f,texture:T,size:new we(_,M)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function R_(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Dp=new Jt,mp=new Ni(1,1),Up=new yo,Fp=new Ya,Np=new bo,gp=[],xp=[],_p=new Float32Array(16),yp=new Float32Array(9),vp=new Float32Array(4);function Hs(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=gp[i];if(s===void 0&&(s=new Float32Array(i),gp[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ot(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function dc(r,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function P_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function I_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2fv(this.addr,e),Ot(t,e)}}function L_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;r.uniform3fv(this.addr,e),Ot(t,e)}}function D_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4fv(this.addr,e),Ot(t,e)}}function U_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;vp.set(n),r.uniformMatrix2fv(this.addr,!1,vp),Ot(t,n)}}function F_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;yp.set(n),r.uniformMatrix3fv(this.addr,!1,yp),Ot(t,n)}}function N_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;_p.set(n),r.uniformMatrix4fv(this.addr,!1,_p),Ot(t,n)}}function B_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function O_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2iv(this.addr,e),Ot(t,e)}}function k_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3iv(this.addr,e),Ot(t,e)}}function z_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4iv(this.addr,e),Ot(t,e)}}function V_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function H_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2uiv(this.addr,e),Ot(t,e)}}function G_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3uiv(this.addr,e),Ot(t,e)}}function W_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4uiv(this.addr,e),Ot(t,e)}}function X_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(mp.compareFunction=jf,s=mp):s=Dp,t.setTexture2D(e||s,i)}function q_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fp,i)}function Y_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Np,i)}function Z_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Up,i)}function j_(r){switch(r){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return U_;case 35675:return F_;case 35676:return N_;case 5124:case 35670:return B_;case 35667:case 35671:return O_;case 35668:case 35672:return k_;case 35669:case 35673:return z_;case 5125:return V_;case 36294:return H_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return Z_}}function J_(r,e){r.uniform1fv(this.addr,e)}function K_(r,e){let t=Hs(e,this.size,2);r.uniform2fv(this.addr,t)}function $_(r,e){let t=Hs(e,this.size,3);r.uniform3fv(this.addr,t)}function Q_(r,e){let t=Hs(e,this.size,4);r.uniform4fv(this.addr,t)}function ey(r,e){let t=Hs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function ty(r,e){let t=Hs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ny(r,e){let t=Hs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ry(r,e){r.uniform1iv(this.addr,e)}function iy(r,e){r.uniform2iv(this.addr,e)}function sy(r,e){r.uniform3iv(this.addr,e)}function oy(r,e){r.uniform4iv(this.addr,e)}function ay(r,e){r.uniform1uiv(this.addr,e)}function ly(r,e){r.uniform2uiv(this.addr,e)}function cy(r,e){r.uniform3uiv(this.addr,e)}function fy(r,e){r.uniform4uiv(this.addr,e)}function uy(r,e,t){let n=this.cache,i=e.length,s=dc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Dp,s[o])}function hy(r,e,t){let n=this.cache,i=e.length,s=dc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Fp,s[o])}function dy(r,e,t){let n=this.cache,i=e.length,s=dc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Np,s[o])}function py(r,e,t){let n=this.cache,i=e.length,s=dc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Up,s[o])}function my(r){switch(r){case 5126:return J_;case 35664:return K_;case 35665:return $_;case 35666:return Q_;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return ry;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=my(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Mp(r,e){r.seq.push(e),r.map[e.id]=e}function gy(r,e,t){let n=r.name,i=n.length;for(pu.lastIndex=0;;){let s=pu.exec(n),o=pu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Mp(t,c===void 0?new mu(a,r,e):new gu(a,r,e));break}else{let f=t.map[a];f===void 0&&(f=new xu(a),Mp(t,f)),t=f}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);gy(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Sp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var xy=37297,_y=0;function yy(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wp=new Ye;function vy(r){st._getMatrix(wp,st.workingColorSpace,r);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(r)){case xo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function bp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+yy(r.getShaderSource(e),a)}else return s}function My(r,e){let t=vy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sy(r,e){let t;switch(e){case Ed:t="Linear";break;case Cd:t="Reinhard";break;case Rd:t="Cineon";break;case Pd:t="ACESFilmic";break;case Ld:t="AgX";break;case Dd:t="Neutral";break;case Id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new k;function wy(){st.getLuminanceCoefficients(uc);let r=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Ty(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ay(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ko(r){return r!==""}function Tp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ap(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(r){return r.replace(Ey,Ry)}var Cy=new Map;function Ry(r,e){let t=Qe[e];if(t===void 0){let n=Cy.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _u(t)}var Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(r){return r.replace(Py,Iy)}function Iy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ly(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Bf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===wr&&(e="SHADOWMAP_TYPE_VSM"),e}function Dy(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case zi:case Vi:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uy(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Vi&&(e="ENVMAP_MODE_REFRACTION"),e}function Fy(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wo:e="ENVMAP_BLENDING_MULTIPLY";break;case Td:e="ENVMAP_BLENDING_MIX";break;case Ad:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function By(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ly(t),c=Dy(t),u=Uy(t),f=Fy(t),h=Ny(t),d=by(t),g=Ty(s),x=i.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(m=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Xr?Sy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,My("linearToOutputTexel",t.outputColorSpace),wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=_u(o),o=Tp(o,t),o=Ap(o,t),a=_u(a),a=Tp(a,t),a=Ap(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,M=Sp(i,i.VERTEX_SHADER,v),w=Sp(i,i.FRAGMENT_SHADER,_);i.attachShader(x,M),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(D){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(M)||"",R=i.getShaderInfoLog(w)||"",A=L.trim(),U=V.trim(),H=R.trim(),z=!0,K=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,w);else{let se=bp(i,M,"vertex"),le=bp(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+A+`
`+se+`
`+le)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(U===""||H==="")&&(K=!1);K&&(D.diagnostics={runnable:z,programLog:A,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(M),i.deleteShader(w),P=new Vs(i,x),S=Ay(i,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,xy)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_y++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Oy=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};function ky(r,e,t,n,i,s,o){let a=new vo,l=new yu,c=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,D,L,V){let R=L.fog,A=V.geometry,U=S.isMeshStandardMaterial?L.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),z=H&&H.mapping===Xo?H.image.height:null,K=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let se=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,le=se!==void 0?se.length:0,me=0;A.morphAttributes.position!==void 0&&(me=1),A.morphAttributes.normal!==void 0&&(me=2),A.morphAttributes.color!==void 0&&(me=3);let ve,Ie,Re,ue;if(K){let ft=Ar[K];ve=ft.vertexShader,Ie=ft.fragmentShader}else ve=S.vertexShader,Ie=S.fragmentShader,l.update(S),Re=l.getVertexShaderID(S),ue=l.getFragmentShaderID(S);let _e=r.getRenderTarget(),Te=r.state.buffers.depth.getReversed(),Pe=V.isInstancedMesh===!0,Ae=V.isBatchedMesh===!0,O=!!S.map,Z=!!S.matcap,E=!!H,G=!!S.aoMap,Y=!!S.lightMap,X=!!S.bumpMap,$=!!S.normalMap,xe=!!S.displacementMap,fe=!!S.emissiveMap,ye=!!S.metalnessMap,Ue=!!S.roughnessMap,Ce=S.anisotropy>0,B=S.clearcoat>0,C=S.dispersion>0,Q=S.iridescence>0,re=S.sheen>0,I=S.transmission>0,N=Ce&&!!S.anisotropyMap,W=B&&!!S.clearcoatMap,q=B&&!!S.clearcoatNormalMap,te=B&&!!S.clearcoatRoughnessMap,ie=Q&&!!S.iridescenceMap,J=Q&&!!S.iridescenceThicknessMap,oe=re&&!!S.sheenColorMap,pe=re&&!!S.sheenRoughnessMap,Me=!!S.specularMap,de=!!S.specularColorMap,De=!!S.specularIntensityMap,j=I&&!!S.transmissionMap,ge=I&&!!S.thicknessMap,be=!!S.gradientMap,Le=!!S.alphaMap,Se=S.alphaTest>0,he=!!S.alphaHash,Oe=!!S.extensions,We=Xr;S.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(We=r.toneMapping);let pt={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ve,fragmentShader:Ie,defines:S.defines,customVertexShaderID:Re,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ae,batchingColor:Ae&&V._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&V.instanceColor!==null,instancingMorph:Pe&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:_e===null?r.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Di,alphaToCoverage:!!S.alphaToCoverage,map:O,matcap:Z,envMap:E,envMapMode:E&&H.mapping,envMapCubeUVHeight:z,aoMap:G,lightMap:Y,bumpMap:X,normalMap:$,displacementMap:h&&xe,emissiveMap:fe,normalMapObjectSpace:$&&S.normalMapType===Nd,normalMapTangentSpace:$&&S.normalMapType===hi,metalnessMap:ye,roughnessMap:Ue,anisotropy:Ce,anisotropyMap:N,clearcoat:B,clearcoatMap:W,clearcoatNormalMap:q,clearcoatRoughnessMap:te,dispersion:C,iridescence:Q,iridescenceMap:ie,iridescenceThicknessMap:J,sheen:re,sheenColorMap:oe,sheenRoughnessMap:pe,specularMap:Me,specularColorMap:de,specularIntensityMap:De,transmission:I,transmissionMap:j,thicknessMap:ge,gradientMap:be,opaque:S.transparent===!1&&S.blending===Pi&&S.alphaToCoverage===!1,alphaMap:Le,alphaTest:Se,alphaHash:he,combine:S.combine,mapUv:O&&x(S.map.channel),aoMapUv:G&&x(S.aoMap.channel),lightMapUv:Y&&x(S.lightMap.channel),bumpMapUv:X&&x(S.bumpMap.channel),normalMapUv:$&&x(S.normalMap.channel),displacementMapUv:xe&&x(S.displacementMap.channel),emissiveMapUv:fe&&x(S.emissiveMap.channel),metalnessMapUv:ye&&x(S.metalnessMap.channel),roughnessMapUv:Ue&&x(S.roughnessMap.channel),anisotropyMapUv:N&&x(S.anisotropyMap.channel),clearcoatMapUv:W&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:q&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:pe&&x(S.sheenRoughnessMap.channel),specularMapUv:Me&&x(S.specularMap.channel),specularColorMapUv:de&&x(S.specularColorMap.channel),specularIntensityMapUv:De&&x(S.specularIntensityMap.channel),transmissionMapUv:j&&x(S.transmissionMap.channel),thicknessMapUv:ge&&x(S.thicknessMap.channel),alphaMapUv:Le&&x(S.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&($||Ce),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!A.attributes.uv&&(O||Le),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:V.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:We,decodeVideoTexture:O&&S.map.isVideoTexture===!0&&st.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&st.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vt,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(r.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],D;if(b){let L=Ar[b];D=ac.clone(L.uniforms)}else D=S.uniforms;return D}function M(S,b){let D;for(let L=0,V=u.length;L<V;L++){let R=u[L];if(R.cacheKey===b){D=R,++D.usedTimes;break}}return D===void 0&&(D=new By(r,b,S,s),u.push(D)),D}function w(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function T(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:P}}function zy(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Vy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Rp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Pp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,d,g,x,m){let p=r[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},r[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,h,d,g,x,m){let p=o(f,h,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(f,h,d,g,x,m){let p=o(f,h,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||Vy),n.length>1&&n.sort(h||Rp),i.length>1&&i.sort(h||Rp)}function u(){for(let f=e,h=r.length;f<h;f++){let d=r[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function Hy(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Pp,r.set(n,[o])):i>=s.length?(o=new Pp,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Gy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Fe};break;case"SpotLight":t={position:new k,direction:new k,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function Wy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Xy=0;function qy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Yy(r){let e=new Gy,t=Wy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,s=new je,o=new je;function a(c){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,M=0,w=0,T=0;c.sort(qy);for(let S=0,b=c.length;S<b;S++){let D=c[S],L=D.color,V=D.intensity,R=D.distance,A=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=L.r*V,f+=L.g*V,h+=L.b*V;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],V);T++}else if(D.isDirectionalLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,z=t.get(D);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=A,n.directionalShadowMatrix[d]=D.shadow.matrix,y++}n.directional[d]=U,d++}else if(D.isSpotLight){let U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(L).multiplyScalar(V),U.distance=R,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[x]=U;let H=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,H.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[x]=H.matrix,D.castShadow){let z=t.get(D);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=A,_++}x++}else if(D.isRectAreaLight){let U=e.get(D);U.color.copy(L).multiplyScalar(V),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=U,m++}else if(D.isPointLight){let U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let H=D.shadow,z=t.get(D);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=A,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=U,g++}else if(D.isHemisphereLight){let U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(V),U.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[p]=U,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=T,n.version=Xy++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Ip(r){let e=new Yy(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Zy(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new Ip(r),e.set(i,[a])):s>=o.length?(a=new Ip(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ky(r,e,t){let n=new Gr,i=new we,s=new we,o=new at,a=new sl({depthPacking:Fd}),l=new ol,c={},u=t.maxTextureSize,f={[Vr]:yn,[yn]:Vr,[vt]:vt},h=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:jy,fragmentShader:Jy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bf;let p=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=r.getRenderTarget(),b=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Wr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let V=p!==wr&&this.type===wr,R=p===wr&&this.type!==wr;for(let A=0,U=w.length;A<U;A++){let H=w[A],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let K=z.getFrameExtents();if(i.multiply(K),s.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/K.x),i.x=s.x*K.x,z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/K.y),i.y=s.y*K.y,z.mapSize.y=s.y)),z.map===null||V===!0||R===!0){let le=this.type!==wr?{minFilter:jt,magFilter:jt}:{};z.map!==null&&z.map.dispose(),z.map=new gn(i.x,i.y,le),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();let se=z.getViewportCount();for(let le=0;le<se;le++){let me=z.getViewport(le);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),L.viewport(o),z.updateMatrices(H,le),n=z.getFrustum(),_(T,P,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===wr&&y(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,b,D)};function y(w,T){let P=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(T,null,P,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(T,null,P,d,x,null)}function v(w,T,P,S){let b=null,D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)b=D;else if(b=P.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=b.uuid,V=T.uuid,R=c[L];R===void 0&&(R={},c[L]=R);let A=R[V];A===void 0&&(A=b.clone(),R[V]=A,T.addEventListener("dispose",M)),b=A}if(b.visible=T.visible,b.wireframe=T.wireframe,S===wr?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=r.properties.get(b);L.light=P}return b}function _(w,T,P,S,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===wr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let V=e.update(w),R=w.material;if(Array.isArray(R)){let A=V.groups;for(let U=0,H=A.length;U<H;U++){let z=A[U],K=R[z.materialIndex];if(K&&K.visible){let se=v(w,K,S,b);w.onBeforeShadow(r,w,T,P,V,se,z),r.renderBufferDirect(P,null,V,se,w,z),w.onAfterShadow(r,w,T,P,V,se,z)}}}else if(R.visible){let A=v(w,R,S,b);w.onBeforeShadow(r,w,T,P,V,A,null),r.renderBufferDirect(P,null,V,A,w,null),w.onAfterShadow(r,w,T,P,V,A,null)}}let L=w.children;for(let V=0,R=L.length;V<R;V++)_(L[V],T,P,S,b)}function M(w){w.target.removeEventListener("dispose",M);for(let P in c){let S=c[P],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var $y={[_l]:yl,[vl]:wl,[Ml]:bl,[Ii]:Sl,[yl]:_l,[wl]:vl,[bl]:Ml,[Sl]:Ii};function Qy(r,e){function t(){let j=!1,ge=new at,be=null,Le=new at(0,0,0,0);return{setMask:function(Se){be!==Se&&!j&&(r.colorMask(Se,Se,Se,Se),be=Se)},setLocked:function(Se){j=Se},setClear:function(Se,he,Oe,We,pt){pt===!0&&(Se*=We,he*=We,Oe*=We),ge.set(Se,he,Oe,We),Le.equals(ge)===!1&&(r.clearColor(Se,he,Oe,We),Le.copy(ge))},reset:function(){j=!1,be=null,Le.set(-1,0,0,0)}}}function n(){let j=!1,ge=!1,be=null,Le=null,Se=null;return{setReversed:function(he){if(ge!==he){let Oe=e.get("EXT_clip_control");he?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ge=he;let We=Se;Se=null,this.setClear(We)}},getReversed:function(){return ge},setTest:function(he){he?_e(r.DEPTH_TEST):Te(r.DEPTH_TEST)},setMask:function(he){be!==he&&!j&&(r.depthMask(he),be=he)},setFunc:function(he){if(ge&&(he=$y[he]),Le!==he){switch(he){case _l:r.depthFunc(r.NEVER);break;case yl:r.depthFunc(r.ALWAYS);break;case vl:r.depthFunc(r.LESS);break;case Ii:r.depthFunc(r.LEQUAL);break;case Ml:r.depthFunc(r.EQUAL);break;case Sl:r.depthFunc(r.GEQUAL);break;case wl:r.depthFunc(r.GREATER);break;case bl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Le=he}},setLocked:function(he){j=he},setClear:function(he){Se!==he&&(ge&&(he=1-he),r.clearDepth(he),Se=he)},reset:function(){j=!1,be=null,Le=null,Se=null,ge=!1}}}function i(){let j=!1,ge=null,be=null,Le=null,Se=null,he=null,Oe=null,We=null,pt=null;return{setTest:function(ft){j||(ft?_e(r.STENCIL_TEST):Te(r.STENCIL_TEST))},setMask:function(ft){ge!==ft&&!j&&(r.stencilMask(ft),ge=ft)},setFunc:function(ft,Pr,cr){(be!==ft||Le!==Pr||Se!==cr)&&(r.stencilFunc(ft,Pr,cr),be=ft,Le=Pr,Se=cr)},setOp:function(ft,Pr,cr){(he!==ft||Oe!==Pr||We!==cr)&&(r.stencilOp(ft,Pr,cr),he=ft,Oe=Pr,We=cr)},setLocked:function(ft){j=ft},setClear:function(ft){pt!==ft&&(r.clearStencil(ft),pt=ft)},reset:function(){j=!1,ge=null,be=null,Le=null,Se=null,he=null,Oe=null,We=null,pt=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,w=null,T=new Fe(0,0,0),P=0,S=!1,b=null,D=null,L=null,V=null,R=null,A=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=H>=2);let K=null,se={},le=r.getParameter(r.SCISSOR_BOX),me=r.getParameter(r.VIEWPORT),ve=new at().fromArray(le),Ie=new at().fromArray(me);function Re(j,ge,be,Le){let Se=new Uint8Array(4),he=r.createTexture();r.bindTexture(j,he),r.texParameteri(j,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(j,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Oe=0;Oe<be;Oe++)j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?r.texImage3D(ge,0,r.RGBA,1,1,Le,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(ge+Oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return he}let ue={};ue[r.TEXTURE_2D]=Re(r.TEXTURE_2D,r.TEXTURE_2D,1),ue[r.TEXTURE_CUBE_MAP]=Re(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[r.TEXTURE_2D_ARRAY]=Re(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ue[r.TEXTURE_3D]=Re(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(r.DEPTH_TEST),o.setFunc(Ii),X(!1),$(Nf),_e(r.CULL_FACE),G(Wr);function _e(j){u[j]!==!0&&(r.enable(j),u[j]=!0)}function Te(j){u[j]!==!1&&(r.disable(j),u[j]=!1)}function Pe(j,ge){return f[j]!==ge?(r.bindFramebuffer(j,ge),f[j]=ge,j===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ge),j===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ae(j,ge){let be=d,Le=!1;if(j){be=h.get(ge),be===void 0&&(be=[],h.set(ge,be));let Se=j.textures;if(be.length!==Se.length||be[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Oe=Se.length;he<Oe;he++)be[he]=r.COLOR_ATTACHMENT0+he;be.length=Se.length,Le=!0}}else be[0]!==r.BACK&&(be[0]=r.BACK,Le=!0);Le&&r.drawBuffers(be)}function O(j){return g!==j?(r.useProgram(j),g=j,!0):!1}let Z={[ti]:r.FUNC_ADD,[ld]:r.FUNC_SUBTRACT,[cd]:r.FUNC_REVERSE_SUBTRACT};Z[fd]=r.MIN,Z[ud]=r.MAX;let E={[hd]:r.ZERO,[dd]:r.ONE,[pd]:r.SRC_COLOR,[Ga]:r.SRC_ALPHA,[vd]:r.SRC_ALPHA_SATURATE,[_d]:r.DST_COLOR,[gd]:r.DST_ALPHA,[md]:r.ONE_MINUS_SRC_COLOR,[Wa]:r.ONE_MINUS_SRC_ALPHA,[yd]:r.ONE_MINUS_DST_COLOR,[xd]:r.ONE_MINUS_DST_ALPHA,[Md]:r.CONSTANT_COLOR,[Sd]:r.ONE_MINUS_CONSTANT_COLOR,[wd]:r.CONSTANT_ALPHA,[bd]:r.ONE_MINUS_CONSTANT_ALPHA};function G(j,ge,be,Le,Se,he,Oe,We,pt,ft){if(j===Wr){x===!0&&(Te(r.BLEND),x=!1);return}if(x===!1&&(_e(r.BLEND),x=!0),j!==ad){if(j!==m||ft!==S){if((p!==ti||_!==ti)&&(r.blendEquation(r.FUNC_ADD),p=ti,_=ti),ft)switch(j){case Pi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ki:r.blendFunc(r.ONE,r.ONE);break;case kf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Pi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ki:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}y=null,v=null,M=null,w=null,T.set(0,0,0),P=0,m=j,S=ft}return}Se=Se||ge,he=he||be,Oe=Oe||Le,(ge!==p||Se!==_)&&(r.blendEquationSeparate(Z[ge],Z[Se]),p=ge,_=Se),(be!==y||Le!==v||he!==M||Oe!==w)&&(r.blendFuncSeparate(E[be],E[Le],E[he],E[Oe]),y=be,v=Le,M=he,w=Oe),(We.equals(T)===!1||pt!==P)&&(r.blendColor(We.r,We.g,We.b,pt),T.copy(We),P=pt),m=j,S=!1}function Y(j,ge){j.side===vt?Te(r.CULL_FACE):_e(r.CULL_FACE);let be=j.side===yn;ge&&(be=!be),X(be),j.blending===Pi&&j.transparent===!1?G(Wr):G(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let Le=j.stencilWrite;a.setTest(Le),Le&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),fe(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?_e(r.SAMPLE_ALPHA_TO_COVERAGE):Te(r.SAMPLE_ALPHA_TO_COVERAGE)}function X(j){b!==j&&(j?r.frontFace(r.CW):r.frontFace(r.CCW),b=j)}function $(j){j!==sd?(_e(r.CULL_FACE),j!==D&&(j===Nf?r.cullFace(r.BACK):j===od?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Te(r.CULL_FACE),D=j}function xe(j){j!==L&&(U&&r.lineWidth(j),L=j)}function fe(j,ge,be){j?(_e(r.POLYGON_OFFSET_FILL),(V!==ge||R!==be)&&(r.polygonOffset(ge,be),V=ge,R=be)):Te(r.POLYGON_OFFSET_FILL)}function ye(j){j?_e(r.SCISSOR_TEST):Te(r.SCISSOR_TEST)}function Ue(j){j===void 0&&(j=r.TEXTURE0+A-1),K!==j&&(r.activeTexture(j),K=j)}function Ce(j,ge,be){be===void 0&&(K===null?be=r.TEXTURE0+A-1:be=K);let Le=se[be];Le===void 0&&(Le={type:void 0,texture:void 0},se[be]=Le),(Le.type!==j||Le.texture!==ge)&&(K!==be&&(r.activeTexture(be),K=be),r.bindTexture(j,ge||ue[j]),Le.type=j,Le.texture=ge)}function B(){let j=se[K];j!==void 0&&j.type!==void 0&&(r.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function C(){try{r.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{r.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function re(){try{r.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function I(){try{r.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function N(){try{r.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function W(){try{r.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q(){try{r.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{r.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ie(){try{r.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function J(){try{r.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function oe(j){ve.equals(j)===!1&&(r.scissor(j.x,j.y,j.z,j.w),ve.copy(j))}function pe(j){Ie.equals(j)===!1&&(r.viewport(j.x,j.y,j.z,j.w),Ie.copy(j))}function Me(j,ge){let be=c.get(ge);be===void 0&&(be=new WeakMap,c.set(ge,be));let Le=be.get(j);Le===void 0&&(Le=r.getUniformBlockIndex(ge,j.name),be.set(j,Le))}function de(j,ge){let Le=c.get(ge).get(j);l.get(ge)!==Le&&(r.uniformBlockBinding(ge,Le,j.__bindingPointIndex),l.set(ge,Le))}function De(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},K=null,se={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,w=null,T=new Fe(0,0,0),P=0,S=!1,b=null,D=null,L=null,V=null,R=null,ve.set(0,0,r.canvas.width,r.canvas.height),Ie.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Te,bindFramebuffer:Pe,drawBuffers:Ae,useProgram:O,setBlending:G,setMaterial:Y,setFlipSided:X,setCullFace:$,setLineWidth:xe,setPolygonOffset:fe,setScissorTest:ye,activeTexture:Ue,bindTexture:Ce,unbindTexture:B,compressedTexImage2D:C,compressedTexImage3D:Q,texImage2D:ie,texImage3D:J,updateUBOMapping:Me,uniformBlockBinding:de,texStorage2D:q,texStorage3D:te,texSubImage2D:re,texSubImage3D:I,compressedTexSubImage2D:N,compressedTexSubImage3D:W,scissor:oe,viewport:pe,reset:De}}function ev(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,C){return d?new OffscreenCanvas(B,C):Ms("canvas")}function x(B,C,Q){let re=1,I=Ce(B);if((I.width>Q||I.height>Q)&&(re=Q/Math.max(I.width,I.height)),re<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let N=Math.floor(re*I.width),W=Math.floor(re*I.height);f===void 0&&(f=g(N,W));let q=C?g(N,W):f;return q.width=N,q.height=W,q.getContext("2d").drawImage(B,0,0,N,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+N+"x"+W+")."),q}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){r.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?r.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(B,C,Q,re,I=!1){if(B!==null){if(r[B]!==void 0)return r[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let N=C;if(C===r.RED&&(Q===r.FLOAT&&(N=r.R32F),Q===r.HALF_FLOAT&&(N=r.R16F),Q===r.UNSIGNED_BYTE&&(N=r.R8)),C===r.RED_INTEGER&&(Q===r.UNSIGNED_BYTE&&(N=r.R8UI),Q===r.UNSIGNED_SHORT&&(N=r.R16UI),Q===r.UNSIGNED_INT&&(N=r.R32UI),Q===r.BYTE&&(N=r.R8I),Q===r.SHORT&&(N=r.R16I),Q===r.INT&&(N=r.R32I)),C===r.RG&&(Q===r.FLOAT&&(N=r.RG32F),Q===r.HALF_FLOAT&&(N=r.RG16F),Q===r.UNSIGNED_BYTE&&(N=r.RG8)),C===r.RG_INTEGER&&(Q===r.UNSIGNED_BYTE&&(N=r.RG8UI),Q===r.UNSIGNED_SHORT&&(N=r.RG16UI),Q===r.UNSIGNED_INT&&(N=r.RG32UI),Q===r.BYTE&&(N=r.RG8I),Q===r.SHORT&&(N=r.RG16I),Q===r.INT&&(N=r.RG32I)),C===r.RGB_INTEGER&&(Q===r.UNSIGNED_BYTE&&(N=r.RGB8UI),Q===r.UNSIGNED_SHORT&&(N=r.RGB16UI),Q===r.UNSIGNED_INT&&(N=r.RGB32UI),Q===r.BYTE&&(N=r.RGB8I),Q===r.SHORT&&(N=r.RGB16I),Q===r.INT&&(N=r.RGB32I)),C===r.RGBA_INTEGER&&(Q===r.UNSIGNED_BYTE&&(N=r.RGBA8UI),Q===r.UNSIGNED_SHORT&&(N=r.RGBA16UI),Q===r.UNSIGNED_INT&&(N=r.RGBA32UI),Q===r.BYTE&&(N=r.RGBA8I),Q===r.SHORT&&(N=r.RGBA16I),Q===r.INT&&(N=r.RGBA32I)),C===r.RGB&&(Q===r.UNSIGNED_INT_5_9_9_9_REV&&(N=r.RGB9_E5),Q===r.UNSIGNED_INT_10F_11F_11F_REV&&(N=r.R11F_G11F_B10F)),C===r.RGBA){let W=I?xo:st.getTransfer(re);Q===r.FLOAT&&(N=r.RGBA32F),Q===r.HALF_FLOAT&&(N=r.RGBA16F),Q===r.UNSIGNED_BYTE&&(N=W===mt?r.SRGB8_ALPHA8:r.RGBA8),Q===r.UNSIGNED_SHORT_4_4_4_4&&(N=r.RGBA4),Q===r.UNSIGNED_SHORT_5_5_5_1&&(N=r.RGB5_A1)}return(N===r.R16F||N===r.R32F||N===r.RG16F||N===r.RG32F||N===r.RGBA16F||N===r.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function _(B,C){let Q;return B?C===null||C===br||C===Bs?Q=r.DEPTH24_STENCIL8:C===rr?Q=r.DEPTH32F_STENCIL8:C===Ns&&(Q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===br||C===Bs?Q=r.DEPTH_COMPONENT24:C===rr?Q=r.DEPTH_COMPONENT32F:C===Ns&&(Q=r.DEPTH_COMPONENT16),Q}function M(B,C){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==jt&&B.minFilter!==Nt?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function w(B){let C=B.target;C.removeEventListener("dispose",w),P(C),C.isVideoTexture&&u.delete(C)}function T(B){let C=B.target;C.removeEventListener("dispose",T),b(C)}function P(B){let C=n.get(B);if(C.__webglInit===void 0)return;let Q=B.source,re=h.get(Q);if(re){let I=re[C.__cacheKey];I.usedTimes--,I.usedTimes===0&&S(B),Object.keys(re).length===0&&h.delete(Q)}n.remove(B)}function S(B){let C=n.get(B);r.deleteTexture(C.__webglTexture);let Q=B.source,re=h.get(Q);delete re[C.__cacheKey],o.memory.textures--}function b(B){let C=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(C.__webglFramebuffer[re]))for(let I=0;I<C.__webglFramebuffer[re].length;I++)r.deleteFramebuffer(C.__webglFramebuffer[re][I]);else r.deleteFramebuffer(C.__webglFramebuffer[re]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[re])}else{if(Array.isArray(C.__webglFramebuffer))for(let re=0;re<C.__webglFramebuffer.length;re++)r.deleteFramebuffer(C.__webglFramebuffer[re]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let re=0;re<C.__webglColorRenderbuffer.length;re++)C.__webglColorRenderbuffer[re]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[re]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Q=B.textures;for(let re=0,I=Q.length;re<I;re++){let N=n.get(Q[re]);N.__webglTexture&&(r.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(Q[re])}n.remove(B)}let D=0;function L(){D=0}function V(){let B=D;return B>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),D+=1,B}function R(B){let C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function A(B,C){let Q=n.get(B);if(B.isVideoTexture&&ye(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Q.__version!==B.version){let re=B.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Q,B,C);return}}else B.isExternalTexture&&(Q.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Q.__webglTexture,r.TEXTURE0+C)}function U(B,C){let Q=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){ue(Q,B,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Q.__webglTexture,r.TEXTURE0+C)}function H(B,C){let Q=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){ue(Q,B,C);return}t.bindTexture(r.TEXTURE_3D,Q.__webglTexture,r.TEXTURE0+C)}function z(B,C){let Q=n.get(B);if(B.version>0&&Q.__version!==B.version){_e(Q,B,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+C)}let K={[Xn]:r.REPEAT,[gr]:r.CLAMP_TO_EDGE,[_s]:r.MIRRORED_REPEAT},se={[jt]:r.NEAREST,[Al]:r.NEAREST_MIPMAP_NEAREST,[Hi]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[Fs]:r.LINEAR_MIPMAP_NEAREST,[Tn]:r.LINEAR_MIPMAP_LINEAR},le={[Bd]:r.NEVER,[Gd]:r.ALWAYS,[Od]:r.LESS,[jf]:r.LEQUAL,[kd]:r.EQUAL,[Hd]:r.GEQUAL,[zd]:r.GREATER,[Vd]:r.NOTEQUAL};function me(B,C){if(C.type===rr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Nt||C.magFilter===Fs||C.magFilter===Hi||C.magFilter===Tn||C.minFilter===Nt||C.minFilter===Fs||C.minFilter===Hi||C.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(B,r.TEXTURE_WRAP_S,K[C.wrapS]),r.texParameteri(B,r.TEXTURE_WRAP_T,K[C.wrapT]),(B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY)&&r.texParameteri(B,r.TEXTURE_WRAP_R,K[C.wrapR]),r.texParameteri(B,r.TEXTURE_MAG_FILTER,se[C.magFilter]),r.texParameteri(B,r.TEXTURE_MIN_FILTER,se[C.minFilter]),C.compareFunction&&(r.texParameteri(B,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(B,r.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===jt||C.minFilter!==Hi&&C.minFilter!==Tn||C.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");r.texParameterf(B,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ve(B,C){let Q=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",w));let re=C.source,I=h.get(re);I===void 0&&(I={},h.set(re,I));let N=R(C);if(N!==B.__cacheKey){I[N]===void 0&&(I[N]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),I[N].usedTimes++;let W=I[B.__cacheKey];W!==void 0&&(I[B.__cacheKey].usedTimes--,W.usedTimes===0&&S(C)),B.__cacheKey=N,B.__webglTexture=I[N].texture}return Q}function Ie(B,C,Q){return Math.floor(Math.floor(B/Q)/C)}function Re(B,C,Q,re){let N=B.updateRanges;if(N.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,Q,re,C.data);else{N.sort((J,oe)=>J.start-oe.start);let W=0;for(let J=1;J<N.length;J++){let oe=N[W],pe=N[J],Me=oe.start+oe.count,de=Ie(pe.start,C.width,4),De=Ie(oe.start,C.width,4);pe.start<=Me+1&&de===De&&Ie(pe.start+pe.count-1,C.width,4)===de?oe.count=Math.max(oe.count,pe.start+pe.count-oe.start):(++W,N[W]=pe)}N.length=W+1;let q=r.getParameter(r.UNPACK_ROW_LENGTH),te=r.getParameter(r.UNPACK_SKIP_PIXELS),ie=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let J=0,oe=N.length;J<oe;J++){let pe=N[J],Me=Math.floor(pe.start/4),de=Math.ceil(pe.count/4),De=Me%C.width,j=Math.floor(Me/C.width),ge=de,be=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,De),r.pixelStorei(r.UNPACK_SKIP_ROWS,j),t.texSubImage2D(r.TEXTURE_2D,0,De,j,ge,be,Q,re,C.data)}B.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,q),r.pixelStorei(r.UNPACK_SKIP_PIXELS,te),r.pixelStorei(r.UNPACK_SKIP_ROWS,ie)}}function ue(B,C,Q){let re=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(re=r.TEXTURE_3D);let I=ve(B,C),N=C.source;t.bindTexture(re,B.__webglTexture,r.TEXTURE0+Q);let W=n.get(N);if(N.version!==W.__version||I===!0){t.activeTexture(r.TEXTURE0+Q);let q=st.getPrimaries(st.workingColorSpace),te=C.colorSpace===ir?null:st.getPrimaries(C.colorSpace),ie=C.colorSpace===ir||q===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let J=x(C.image,!1,i.maxTextureSize);J=Ue(C,J);let oe=s.convert(C.format,C.colorSpace),pe=s.convert(C.type),Me=v(C.internalFormat,oe,pe,C.colorSpace,C.isVideoTexture);me(re,C);let de,De=C.mipmaps,j=C.isVideoTexture!==!0,ge=W.__version===void 0||I===!0,be=N.dataReady,Le=M(C,J);if(C.isDepthTexture)Me=_(C.format===Os,C.type),ge&&(j?t.texStorage2D(r.TEXTURE_2D,1,Me,J.width,J.height):t.texImage2D(r.TEXTURE_2D,0,Me,J.width,J.height,0,oe,pe,null));else if(C.isDataTexture)if(De.length>0){j&&ge&&t.texStorage2D(r.TEXTURE_2D,Le,Me,De[0].width,De[0].height);for(let Se=0,he=De.length;Se<he;Se++)de=De[Se],j?be&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,de.width,de.height,oe,pe,de.data):t.texImage2D(r.TEXTURE_2D,Se,Me,de.width,de.height,0,oe,pe,de.data);C.generateMipmaps=!1}else j?(ge&&t.texStorage2D(r.TEXTURE_2D,Le,Me,J.width,J.height),be&&Re(C,J,oe,pe)):t.texImage2D(r.TEXTURE_2D,0,Me,J.width,J.height,0,oe,pe,J.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){j&&ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,Me,De[0].width,De[0].height,J.depth);for(let Se=0,he=De.length;Se<he;Se++)if(de=De[Se],C.format!==An)if(oe!==null)if(j){if(be)if(C.layerUpdates.size>0){let Oe=ru(de.width,de.height,C.format,C.type);for(let We of C.layerUpdates){let pt=de.data.subarray(We*Oe/de.data.BYTES_PER_ELEMENT,(We+1)*Oe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,We,de.width,de.height,1,oe,pt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,de.width,de.height,J.depth,oe,de.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Se,Me,de.width,de.height,J.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,de.width,de.height,J.depth,oe,pe,de.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Se,Me,de.width,de.height,J.depth,0,oe,pe,de.data)}else{j&&ge&&t.texStorage2D(r.TEXTURE_2D,Le,Me,De[0].width,De[0].height);for(let Se=0,he=De.length;Se<he;Se++)de=De[Se],C.format!==An?oe!==null?j?be&&t.compressedTexSubImage2D(r.TEXTURE_2D,Se,0,0,de.width,de.height,oe,de.data):t.compressedTexImage2D(r.TEXTURE_2D,Se,Me,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?be&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,de.width,de.height,oe,pe,de.data):t.texImage2D(r.TEXTURE_2D,Se,Me,de.width,de.height,0,oe,pe,de.data)}else if(C.isDataArrayTexture)if(j){if(ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,Me,J.width,J.height,J.depth),be)if(C.layerUpdates.size>0){let Se=ru(J.width,J.height,C.format,C.type);for(let he of C.layerUpdates){let Oe=J.data.subarray(he*Se/J.data.BYTES_PER_ELEMENT,(he+1)*Se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,he,J.width,J.height,1,oe,pe,Oe)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,pe,J.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Me,J.width,J.height,J.depth,0,oe,pe,J.data);else if(C.isData3DTexture)j?(ge&&t.texStorage3D(r.TEXTURE_3D,Le,Me,J.width,J.height,J.depth),be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,pe,J.data)):t.texImage3D(r.TEXTURE_3D,0,Me,J.width,J.height,J.depth,0,oe,pe,J.data);else if(C.isFramebufferTexture){if(ge)if(j)t.texStorage2D(r.TEXTURE_2D,Le,Me,J.width,J.height);else{let Se=J.width,he=J.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(r.TEXTURE_2D,Oe,Me,Se,he,0,oe,pe,null),Se>>=1,he>>=1}}else if(De.length>0){if(j&&ge){let Se=Ce(De[0]);t.texStorage2D(r.TEXTURE_2D,Le,Me,Se.width,Se.height)}for(let Se=0,he=De.length;Se<he;Se++)de=De[Se],j?be&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,oe,pe,de):t.texImage2D(r.TEXTURE_2D,Se,Me,oe,pe,de);C.generateMipmaps=!1}else if(j){if(ge){let Se=Ce(J);t.texStorage2D(r.TEXTURE_2D,Le,Me,Se.width,Se.height)}be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,oe,pe,J)}else t.texImage2D(r.TEXTURE_2D,0,Me,oe,pe,J);m(C)&&p(re),W.__version=N.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function _e(B,C,Q){if(C.image.length!==6)return;let re=ve(B,C),I=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+Q);let N=n.get(I);if(I.version!==N.__version||re===!0){t.activeTexture(r.TEXTURE0+Q);let W=st.getPrimaries(st.workingColorSpace),q=C.colorSpace===ir?null:st.getPrimaries(C.colorSpace),te=C.colorSpace===ir||W===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ie=C.isCompressedTexture||C.image[0].isCompressedTexture,J=C.image[0]&&C.image[0].isDataTexture,oe=[];for(let he=0;he<6;he++)!ie&&!J?oe[he]=x(C.image[he],!0,i.maxCubemapSize):oe[he]=J?C.image[he].image:C.image[he],oe[he]=Ue(C,oe[he]);let pe=oe[0],Me=s.convert(C.format,C.colorSpace),de=s.convert(C.type),De=v(C.internalFormat,Me,de,C.colorSpace),j=C.isVideoTexture!==!0,ge=N.__version===void 0||re===!0,be=I.dataReady,Le=M(C,pe);me(r.TEXTURE_CUBE_MAP,C);let Se;if(ie){j&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Le,De,pe.width,pe.height);for(let he=0;he<6;he++){Se=oe[he].mipmaps;for(let Oe=0;Oe<Se.length;Oe++){let We=Se[Oe];C.format!==An?Me!==null?j?be&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,0,0,We.width,We.height,Me,We.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,De,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,0,0,We.width,We.height,Me,de,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,De,We.width,We.height,0,Me,de,We.data)}}}else{if(Se=C.mipmaps,j&&ge){Se.length>0&&Le++;let he=Ce(oe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Le,De,he.width,he.height)}for(let he=0;he<6;he++)if(J){j?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,oe[he].width,oe[he].height,Me,de,oe[he].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,De,oe[he].width,oe[he].height,0,Me,de,oe[he].data);for(let Oe=0;Oe<Se.length;Oe++){let pt=Se[Oe].image[he].image;j?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,0,0,pt.width,pt.height,Me,de,pt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,De,pt.width,pt.height,0,Me,de,pt.data)}}else{j?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Me,de,oe[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,De,Me,de,oe[he]);for(let Oe=0;Oe<Se.length;Oe++){let We=Se[Oe];j?be&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,0,0,Me,de,We.image[he]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,De,Me,de,We.image[he])}}}m(C)&&p(r.TEXTURE_CUBE_MAP),N.__version=I.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Te(B,C,Q,re,I,N){let W=s.convert(Q.format,Q.colorSpace),q=s.convert(Q.type),te=v(Q.internalFormat,W,q,Q.colorSpace),ie=n.get(C),J=n.get(Q);if(J.__renderTarget=C,!ie.__hasExternalTextures){let oe=Math.max(1,C.width>>N),pe=Math.max(1,C.height>>N);I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?t.texImage3D(I,N,te,oe,pe,C.depth,0,W,q,null):t.texImage2D(I,N,te,oe,pe,0,W,q,null)}t.bindFramebuffer(r.FRAMEBUFFER,B),fe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,I,J.__webglTexture,0,xe(C)):(I===r.TEXTURE_2D||I>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,I,J.__webglTexture,N),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(B,C,Q){if(r.bindRenderbuffer(r.RENDERBUFFER,B),C.depthBuffer){let re=C.depthTexture,I=re&&re.isDepthTexture?re.type:null,N=_(C.stencilBuffer,I),W=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=xe(C);fe(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,q,N,C.width,C.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,q,N,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,N,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,W,r.RENDERBUFFER,B)}else{let re=C.textures;for(let I=0;I<re.length;I++){let N=re[I],W=s.convert(N.format,N.colorSpace),q=s.convert(N.type),te=v(N.internalFormat,W,q,N.colorSpace),ie=xe(C);Q&&fe(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie,te,C.width,C.height):fe(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie,te,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,te,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ae(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(C.depthTexture);re.__renderTarget=C,(!re.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),A(C.depthTexture,0);let I=re.__webglTexture,N=xe(C);if(C.depthTexture.format===ys)fe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,I,0,N):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,I,0);else if(C.depthTexture.format===Os)fe(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,I,0,N):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,I,0);else throw new Error("Unknown depthTexture format")}function O(B){let C=n.get(B),Q=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){let re=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),re){let I=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,re.removeEventListener("dispose",I)};re.addEventListener("dispose",I),C.__depthDisposeCallback=I}C.__boundDepthTexture=re}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let re=B.texture.mipmaps;re&&re.length>0?Ae(C.__webglFramebuffer[0],B):Ae(C.__webglFramebuffer,B)}else if(Q){C.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[re]),C.__webglDepthbuffer[re]===void 0)C.__webglDepthbuffer[re]=r.createRenderbuffer(),Pe(C.__webglDepthbuffer[re],B,!1);else{let I=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=C.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,N),r.framebufferRenderbuffer(r.FRAMEBUFFER,I,r.RENDERBUFFER,N)}}else{let re=B.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Pe(C.__webglDepthbuffer,B,!1);else{let I=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,N),r.framebufferRenderbuffer(r.FRAMEBUFFER,I,r.RENDERBUFFER,N)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(B,C,Q){let re=n.get(B);C!==void 0&&Te(re.__webglFramebuffer,B,B.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Q!==void 0&&O(B)}function E(B){let C=B.texture,Q=n.get(B),re=n.get(C);B.addEventListener("dispose",T);let I=B.textures,N=B.isWebGLCubeRenderTarget===!0,W=I.length>1;if(W||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=C.version,o.memory.textures++),N){Q.__webglFramebuffer=[];for(let q=0;q<6;q++)if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[q]=[];for(let te=0;te<C.mipmaps.length;te++)Q.__webglFramebuffer[q][te]=r.createFramebuffer()}else Q.__webglFramebuffer[q]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let q=0;q<C.mipmaps.length;q++)Q.__webglFramebuffer[q]=r.createFramebuffer()}else Q.__webglFramebuffer=r.createFramebuffer();if(W)for(let q=0,te=I.length;q<te;q++){let ie=n.get(I[q]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),o.memory.textures++)}if(B.samples>0&&fe(B)===!1){Q.__webglMultisampledFramebuffer=r.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let q=0;q<I.length;q++){let te=I[q];Q.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Q.__webglColorRenderbuffer[q]);let ie=s.convert(te.format,te.colorSpace),J=s.convert(te.type),oe=v(te.internalFormat,ie,J,te.colorSpace,B.isXRRenderTarget===!0),pe=xe(B);r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,oe,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,Q.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),B.depthBuffer&&(Q.__webglDepthRenderbuffer=r.createRenderbuffer(),Pe(Q.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(N){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),me(r.TEXTURE_CUBE_MAP,C);for(let q=0;q<6;q++)if(C.mipmaps&&C.mipmaps.length>0)for(let te=0;te<C.mipmaps.length;te++)Te(Q.__webglFramebuffer[q][te],B,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,te);else Te(Q.__webglFramebuffer[q],B,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(C)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let q=0,te=I.length;q<te;q++){let ie=I[q],J=n.get(ie),oe=r.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(oe=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),me(oe,ie),Te(Q.__webglFramebuffer,B,ie,r.COLOR_ATTACHMENT0+q,oe,0),m(ie)&&p(oe)}t.unbindTexture()}else{let q=r.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(q=B.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,re.__webglTexture),me(q,C),C.mipmaps&&C.mipmaps.length>0)for(let te=0;te<C.mipmaps.length;te++)Te(Q.__webglFramebuffer[te],B,C,r.COLOR_ATTACHMENT0,q,te);else Te(Q.__webglFramebuffer,B,C,r.COLOR_ATTACHMENT0,q,0);m(C)&&p(q),t.unbindTexture()}B.depthBuffer&&O(B)}function G(B){let C=B.textures;for(let Q=0,re=C.length;Q<re;Q++){let I=C[Q];if(m(I)){let N=y(B),W=n.get(I).__webglTexture;t.bindTexture(N,W),p(N),t.unbindTexture()}}}let Y=[],X=[];function $(B){if(B.samples>0){if(fe(B)===!1){let C=B.textures,Q=B.width,re=B.height,I=r.COLOR_BUFFER_BIT,N=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=n.get(B),q=C.length>1;if(q)for(let ie=0;ie<C.length;ie++)t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let te=B.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let ie=0;ie<C.length;ie++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(I|=r.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(I|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,W.__webglColorRenderbuffer[ie]);let J=n.get(C[ie]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,Q,re,0,0,Q,re,I,r.NEAREST),l===!0&&(Y.length=0,X.length=0,Y.push(r.COLOR_ATTACHMENT0+ie),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Y.push(N),X.push(N),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,X)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Y))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let ie=0;ie<C.length;ie++){t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,W.__webglColorRenderbuffer[ie]);let J=n.get(C[ie]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,J,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let C=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function xe(B){return Math.min(i.maxSamples,B.samples)}function fe(B){let C=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(B){let C=o.render.frame;u.get(B)!==C&&(u.set(B,C),B.update())}function Ue(B,C){let Q=B.colorSpace,re=B.format,I=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Q!==Di&&Q!==ir&&(st.getTransfer(Q)===mt?(re!==An||I!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}function Ce(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.setTexture2D=A,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Z,this.setupRenderTarget=E,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=fe}function tv(r,e){function t(n,i=ir){let s,o=st.getTransfer(i);if(n===nr)return r.UNSIGNED_BYTE;if(n===Cl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Xf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hf)return r.BYTE;if(n===Gf)return r.SHORT;if(n===Ns)return r.UNSIGNED_SHORT;if(n===El)return r.INT;if(n===br)return r.UNSIGNED_INT;if(n===rr)return r.FLOAT;if(n===Tr)return r.HALF_FLOAT;if(n===qf)return r.ALPHA;if(n===Yf)return r.RGB;if(n===An)return r.RGBA;if(n===ys)return r.DEPTH_COMPONENT;if(n===Os)return r.DEPTH_STENCIL;if(n===ui)return r.RED;if(n===Pl)return r.RED_INTEGER;if(n===Zf)return r.RG;if(n===Il)return r.RG_INTEGER;if(n===Ll)return r.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===jo)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ul||n===Fl||n===Nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Ol||n===kl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Bl||n===Ol)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===jl||n===Jl||n===Kl||n===$l||n===Ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ec)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ic||n===sc||n===oc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:nv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new it(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends _r{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Mu,p={},y=t.getContextAttributes(),v=null,_=null,M=[],w=[],T=new we,P=null,S=new Zt;S.viewport=new at;let b=new Zt;b.viewport=new at;let D=[S,b],L=new xl,V=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let _e=M[ue];return _e===void 0&&(_e=new Ts,M[ue]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ue){let _e=M[ue];return _e===void 0&&(_e=new Ts,M[ue]=_e),_e.getGripSpace()},this.getHand=function(ue){let _e=M[ue];return _e===void 0&&(_e=new Ts,M[ue]=_e),_e.getHandSpace()};function A(ue){let _e=w.indexOf(ue.inputSource);if(_e===-1)return;let Te=M[_e];Te!==void 0&&(Te.update(ue.inputSource,ue.frame,c||o),Te.dispatchEvent({type:ue.type,data:ue.inputSource}))}function U(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let ue=0;ue<M.length;ue++){let _e=w[ue];_e!==null&&(w[ue]=null,M[ue].disconnect(_e))}V=null,R=null,m.reset();for(let ue in p)delete p[ue];e.setRenderTarget(v),d=null,h=null,f=null,i=null,_=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){s=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ue){if(i=ue,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Pe=null,Ae=null;y.depth&&(Ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Os:ys,Pe=y.stencil?Bs:br);let O={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(O),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new gn(h.textureWidth,h.textureHeight,{format:An,type:nr,depthTexture:new Ni(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:An,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(ue){for(let _e=0;_e<ue.removed.length;_e++){let Te=ue.removed[_e],Pe=w.indexOf(Te);Pe>=0&&(w[Pe]=null,M[Pe].disconnect(Te))}for(let _e=0;_e<ue.added.length;_e++){let Te=ue.added[_e],Pe=w.indexOf(Te);if(Pe===-1){for(let O=0;O<M.length;O++)if(O>=w.length){w.push(Te),Pe=O;break}else if(w[O]===null){w[O]=Te,Pe=O;break}if(Pe===-1)break}let Ae=M[Pe];Ae&&Ae.connect(Te)}}let z=new k,K=new k;function se(ue,_e,Te){z.setFromMatrixPosition(_e.matrixWorld),K.setFromMatrixPosition(Te.matrixWorld);let Pe=z.distanceTo(K),Ae=_e.projectionMatrix.elements,O=Te.projectionMatrix.elements,Z=Ae[14]/(Ae[10]-1),E=Ae[14]/(Ae[10]+1),G=(Ae[9]+1)/Ae[5],Y=(Ae[9]-1)/Ae[5],X=(Ae[8]-1)/Ae[0],$=(O[8]+1)/O[0],xe=Z*X,fe=Z*$,ye=Pe/(-X+$),Ue=ye*-X;if(_e.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Ue),ue.translateZ(ye),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Ae[10]===-1)ue.projectionMatrix.copy(_e.projectionMatrix),ue.projectionMatrixInverse.copy(_e.projectionMatrixInverse);else{let Ce=Z+ye,B=E+ye,C=xe-Ue,Q=fe+(Pe-Ue),re=G*E/B*Ce,I=Y*E/B*Ce;ue.projectionMatrix.makePerspective(C,Q,re,I,Ce,B),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function le(ue,_e){_e===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(_e.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(i===null)return;let _e=ue.near,Te=ue.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),L.near=b.near=S.near=_e,L.far=b.far=S.far=Te,(V!==L.near||R!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,R=L.far),L.layers.mask=ue.layers.mask|6,S.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let Pe=ue.parent,Ae=L.cameras;le(L,Pe);for(let O=0;O<Ae.length;O++)le(Ae[O],Pe);Ae.length===2?se(L,S,b):L.projectionMatrix.copy(S.projectionMatrix),me(ue,L,Pe)};function me(ue,_e,Te){Te===null?ue.matrix.copy(_e.matrixWorld):(ue.matrix.copy(Te.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(_e.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(_e.projectionMatrix),ue.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Ui*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(ue){l=ue,h!==null&&(h.fixedFoveation=ue),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ue)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(ue){return p[ue]};let ve=null;function Ie(ue,_e){if(u=_e.getViewerPose(c||o),g=_e,u!==null){let Te=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Pe=!1;Te.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let E=0;E<Te.length;E++){let G=Te[E],Y=null;if(d!==null)Y=d.getViewport(G);else{let $=f.getViewSubImage(h,G);Y=$.viewport,E===0&&(e.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(_))}let X=D[E];X===void 0&&(X=new Zt,X.layers.enable(E),X.viewport=new at,D[E]=X),X.matrix.fromArray(G.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(G.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Y.x,Y.y,Y.width,Y.height),E===0&&(L.matrix.copy(X.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(X)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let E=f.getDepthInformation(Te[0]);E&&E.isValid&&E.texture&&m.init(E,i.renderState)}if(Ae&&Ae.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let E=0;E<Te.length;E++){let G=Te[E].camera;if(G){let Y=p[G];Y||(Y=new Eo,p[G]=Y);let X=f.getCameraImage(G);Y.sourceTexture=X}}}}for(let Te=0;Te<M.length;Te++){let Pe=w[Te],Ae=M[Te];Pe!==null&&Ae!==void 0&&Ae.update(Pe,_e,c||o)}ve&&ve(ue,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Re=new Lp;Re.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){ve=ue},this.dispose=function(){}}},Xi=new Fn,iv=new je;function sv(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qf(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Xi.copy(_),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(Xi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ov(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(g(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(y,M);let w=e.render.frame;s[y.id]!==w&&(h(y),s[y.id]=w)}function u(y){let v=f();y.__bindingPointIndex=v;let _=r.createBuffer(),M=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=i[y.id],_=y.uniforms,M=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,T=_.length;w<T;w++){let P=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,b=P.length;S<b;S++){let D=P[S];if(d(D,w,S,M)===!0){let L=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],R=0;for(let A=0;A<V.length;A++){let U=V[A],H=x(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,L+R,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,v,_,M){let w=y.value,T=v+"_"+_;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let P=M[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return M[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(y){let v=y.uniforms,_=0,M=16;for(let T=0,P=v.length;T<P;T++){let S=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,D=S.length;b<D;b++){let L=S[b],V=Array.isArray(L.value)?L.value:[L.value];for(let R=0,A=V.length;R<A;R++){let U=V[R],H=x(U),z=_%M,K=z%H.boundary,se=z+K;_+=K,se!==0&&M-se<H.storage&&(_+=M-se),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=H.storage}}}let w=_%M;return w>0&&(_+=M-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var wu=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=yt;let w=0,T=0,P=null,S=-1,b=null,D=new at,L=new at,V=null,R=new Fe(0),A=0,U=t.width,H=t.height,z=1,K=null,se=null,le=new at(0,0,U,H),me=new at(0,0,U,H),ve=!1,Ie=new Gr,Re=!1,ue=!1,_e=new je,Te=new k,Pe=new at,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function Z(){return P===null?z:1}let E=n;function G(F,ee){return t.getContext(F,ee)}try{let F={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Se,!1),E===null){let ee="webgl2";if(E=G(ee,F),E===null)throw G(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Y,X,$,xe,fe,ye,Ue,Ce,B,C,Q,re,I,N,W,q,te,ie,J,oe,pe,Me,de,De;function j(){Y=new b_(E),Y.init(),Me=new tv(E,Y),X=new x_(E,Y,e,Me),$=new Qy(E,Y),X.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),xe=new E_(E),fe=new zy,ye=new ev(E,Y,$,fe,X,Me,xe),Ue=new y_(_),Ce=new w_(_),B=new Dx(E),de=new m_(E,B),C=new T_(E,B,xe,de),Q=new R_(E,C,B,xe),J=new C_(E,X,ye),q=new __(fe),re=new ky(_,Ue,Ce,Y,X,de,q),I=new sv(_,fe),N=new Hy,W=new Zy(Y),ie=new p_(_,Ue,Ce,$,Q,d,l),te=new Ky(_,Q,X),De=new ov(E,xe,X,$),oe=new g_(E,Y,xe),pe=new A_(E,Y,xe),xe.programs=re.programs,_.capabilities=X,_.extensions=Y,_.properties=fe,_.renderLists=N,_.shadowMap=te,_.state=$,_.info=xe}j();let ge=new Su(_,E);this.xr=ge,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let F=Y.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Y.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(F){F!==void 0&&(z=F,this.setSize(U,H,!1))},this.getSize=function(F){return F.set(U,H)},this.setSize=function(F,ee,ae=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=F,H=ee,t.width=Math.floor(F*z),t.height=Math.floor(ee*z),ae===!0&&(t.style.width=F+"px",t.style.height=ee+"px"),this.setViewport(0,0,F,ee)},this.getDrawingBufferSize=function(F){return F.set(U*z,H*z).floor()},this.setDrawingBufferSize=function(F,ee,ae){U=F,H=ee,z=ae,t.width=Math.floor(F*ae),t.height=Math.floor(ee*ae),this.setViewport(0,0,F,ee)},this.getCurrentViewport=function(F){return F.copy(D)},this.getViewport=function(F){return F.copy(le)},this.setViewport=function(F,ee,ae,ce){F.isVector4?le.set(F.x,F.y,F.z,F.w):le.set(F,ee,ae,ce),$.viewport(D.copy(le).multiplyScalar(z).round())},this.getScissor=function(F){return F.copy(me)},this.setScissor=function(F,ee,ae,ce){F.isVector4?me.set(F.x,F.y,F.z,F.w):me.set(F,ee,ae,ce),$.scissor(L.copy(me).multiplyScalar(z).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(F){$.setScissorTest(ve=F)},this.setOpaqueSort=function(F){K=F},this.setTransparentSort=function(F){se=F},this.getClearColor=function(F){return F.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(F=!0,ee=!0,ae=!0){let ce=0;if(F){let ne=!1;if(P!==null){let Ee=P.texture.format;ne=Ee===Ll||Ee===Il||Ee===Pl}if(ne){let Ee=P.texture.type,Be=Ee===nr||Ee===br||Ee===Ns||Ee===Bs||Ee===Cl||Ee===Rl,ze=ie.getClearColor(),ke=ie.getClearAlpha(),Xe=ze.r,qe=ze.g,He=ze.b;Be?(g[0]=Xe,g[1]=qe,g[2]=He,g[3]=ke,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=Xe,x[1]=qe,x[2]=He,x[3]=ke,E.clearBufferiv(E.COLOR,0,x))}else ce|=E.COLOR_BUFFER_BIT}ee&&(ce|=E.DEPTH_BUFFER_BIT),ae&&(ce|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ie.dispose(),N.dispose(),W.dispose(),fe.dispose(),Ue.dispose(),Ce.dispose(),Q.dispose(),de.dispose(),De.dispose(),re.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",cr),ge.removeEventListener("sessionend",sh),gi.stop()};function be(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let F=xe.autoReset,ee=te.enabled,ae=te.autoUpdate,ce=te.needsUpdate,ne=te.type;j(),xe.autoReset=F,te.enabled=ee,te.autoUpdate=ae,te.needsUpdate=ce,te.type=ne}function Se(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function he(F){let ee=F.target;ee.removeEventListener("dispose",he),Oe(ee)}function Oe(F){We(F),fe.remove(F)}function We(F){let ee=fe.get(F).programs;ee!==void 0&&(ee.forEach(function(ae){re.releaseProgram(ae)}),F.isShaderMaterial&&re.releaseShaderCache(F))}this.renderBufferDirect=function(F,ee,ae,ce,ne,Ee){ee===null&&(ee=Ae);let Be=ne.isMesh&&ne.matrixWorld.determinant()<0,ze=zm(F,ee,ae,ce,ne);$.setMaterial(ce,Be);let ke=ae.index,Xe=1;if(ce.wireframe===!0){if(ke=C.getWireframeAttribute(ae),ke===void 0)return;Xe=2}let qe=ae.drawRange,He=ae.attributes.position,nt=qe.start*Xe,gt=(qe.start+qe.count)*Xe;Ee!==null&&(nt=Math.max(nt,Ee.start*Xe),gt=Math.min(gt,(Ee.start+Ee.count)*Xe)),ke!==null?(nt=Math.max(nt,0),gt=Math.min(gt,ke.count)):He!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,He.count));let Ct=gt-nt;if(Ct<0||Ct===1/0)return;de.setup(ne,ce,ze,ae,ke);let St,_t=oe;if(ke!==null&&(St=B.get(ke),_t=pe,_t.setIndex(St)),ne.isMesh)ce.wireframe===!0?($.setLineWidth(ce.wireframeLinewidth*Z()),_t.setMode(E.LINES)):_t.setMode(E.TRIANGLES);else if(ne.isLine){let Ge=ce.linewidth;Ge===void 0&&(Ge=1),$.setLineWidth(Ge*Z()),ne.isLineSegments?_t.setMode(E.LINES):ne.isLineLoop?_t.setMode(E.LINE_LOOP):_t.setMode(E.LINE_STRIP)}else ne.isPoints?_t.setMode(E.POINTS):ne.isSprite&&_t.setMode(E.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))_t.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Ge=ne._multiDrawStarts,bt=ne._multiDrawCounts,ot=ne._multiDrawCount,Rn=ke?B.get(ke).bytesPerElement:1,Qi=fe.get(ce).currentProgram.getUniforms();for(let Pn=0;Pn<ot;Pn++)Qi.setValue(E,"_gl_DrawID",Pn),_t.render(Ge[Pn]/Rn,bt[Pn])}else if(ne.isInstancedMesh)_t.renderInstances(nt,Ct,ne.count);else if(ae.isInstancedBufferGeometry){let Ge=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,bt=Math.min(ae.instanceCount,Ge);_t.renderInstances(nt,Ct,bt)}else _t.render(nt,Ct)};function pt(F,ee,ae){F.transparent===!0&&F.side===vt&&F.forceSinglePass===!1?(F.side=yn,F.needsUpdate=!0,sa(F,ee,ae),F.side=Vr,F.needsUpdate=!0,sa(F,ee,ae),F.side=vt):sa(F,ee,ae)}this.compile=function(F,ee,ae=null){ae===null&&(ae=F),p=W.get(ae),p.init(ee),v.push(p),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),F!==ae&&F.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights();let ce=new Set;return F.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ee=ne.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let ze=Ee[Be];pt(ze,ae,ne),ce.add(ze)}else pt(Ee,ae,ne),ce.add(Ee)}),p=v.pop(),ce},this.compileAsync=function(F,ee,ae=null){let ce=this.compile(F,ee,ae);return new Promise(ne=>{function Ee(){if(ce.forEach(function(Be){fe.get(Be).currentProgram.isReady()&&ce.delete(Be)}),ce.size===0){ne(F);return}setTimeout(Ee,10)}Y.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ft=null;function Pr(F){ft&&ft(F)}function cr(){gi.stop()}function sh(){gi.start()}let gi=new Lp;gi.setAnimationLoop(Pr),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(F){ft=F,ge.setAnimationLoop(F),F===null?gi.stop():gi.start()},ge.addEventListener("sessionstart",cr),ge.addEventListener("sessionend",sh),this.render=function(F,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(ee),ee=ge.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,ee,P),p=W.get(F,v.length),p.init(ee),v.push(p),_e.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Ie.setFromProjectionMatrix(_e,Wn,ee.reversedDepth),ue=this.localClippingEnabled,Re=q.init(this.clippingPlanes,ue),m=N.get(F,y.length),m.init(),y.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Ee=_.xr.getDepthSensingMesh();Ee!==null&&_c(Ee,ee,-1/0,_.sortObjects)}_c(F,ee,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,se),O=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,O&&ie.addToRenderList(m,F),this.info.render.frame++,Re===!0&&q.beginShadows();let ae=p.state.shadowsArray;te.render(ae,F,ee),Re===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,ne=m.transmissive;if(p.setupLights(),ee.isArrayCamera){let Ee=ee.cameras;if(ne.length>0)for(let Be=0,ze=Ee.length;Be<ze;Be++){let ke=Ee[Be];ah(ce,ne,F,ke)}O&&ie.render(F);for(let Be=0,ze=Ee.length;Be<ze;Be++){let ke=Ee[Be];oh(m,F,ke,ke.viewport)}}else ne.length>0&&ah(ce,ne,F,ee),O&&ie.render(F),oh(m,F,ee);P!==null&&T===0&&(ye.updateMultisampleRenderTarget(P),ye.updateRenderTargetMipmap(P)),F.isScene===!0&&F.onAfterRender(_,F,ee),de.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Re===!0&&q.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function _c(F,ee,ae,ce){if(F.visible===!1)return;if(F.layers.test(ee.layers)){if(F.isGroup)ae=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ee);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Ie.intersectsSprite(F)){ce&&Pe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(_e);let Be=Q.update(F),ze=F.material;ze.visible&&m.push(F,Be,ze,ae,Pe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Ie.intersectsObject(F))){let Be=Q.update(F),ze=F.material;if(ce&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Pe.copy(F.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Pe.copy(Be.boundingSphere.center)),Pe.applyMatrix4(F.matrixWorld).applyMatrix4(_e)),Array.isArray(ze)){let ke=Be.groups;for(let Xe=0,qe=ke.length;Xe<qe;Xe++){let He=ke[Xe],nt=ze[He.materialIndex];nt&&nt.visible&&m.push(F,Be,nt,ae,Pe.z,He)}}else ze.visible&&m.push(F,Be,ze,ae,Pe.z,null)}}let Ee=F.children;for(let Be=0,ze=Ee.length;Be<ze;Be++)_c(Ee[Be],ee,ae,ce)}function oh(F,ee,ae,ce){let ne=F.opaque,Ee=F.transmissive,Be=F.transparent;p.setupLightsView(ae),Re===!0&&q.setGlobalState(_.clippingPlanes,ae),ce&&$.viewport(D.copy(ce)),ne.length>0&&ia(ne,ee,ae),Ee.length>0&&ia(Ee,ee,ae),Be.length>0&&ia(Be,ee,ae),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ah(F,ee,ae,ce){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new gn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Tr:nr,minFilter:Tn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[ce.id],Be=ce.viewport||D;Ee.setSize(Be.z*_.transmissionResolutionScale,Be.w*_.transmissionResolutionScale);let ze=_.getRenderTarget(),ke=_.getActiveCubeFace(),Xe=_.getActiveMipmapLevel();_.setRenderTarget(Ee),_.getClearColor(R),A=_.getClearAlpha(),A<1&&_.setClearColor(16777215,.5),_.clear(),O&&ie.render(ae);let qe=_.toneMapping;_.toneMapping=Xr;let He=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),Re===!0&&q.setGlobalState(_.clippingPlanes,ce),ia(F,ae,ce),ye.updateMultisampleRenderTarget(Ee),ye.updateRenderTargetMipmap(Ee),Y.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let gt=0,Ct=ee.length;gt<Ct;gt++){let St=ee[gt],_t=St.object,Ge=St.geometry,bt=St.material,ot=St.group;if(bt.side===vt&&_t.layers.test(ce.layers)){let Rn=bt.side;bt.side=yn,bt.needsUpdate=!0,lh(_t,ae,ce,Ge,bt,ot),bt.side=Rn,bt.needsUpdate=!0,nt=!0}}nt===!0&&(ye.updateMultisampleRenderTarget(Ee),ye.updateRenderTargetMipmap(Ee))}_.setRenderTarget(ze,ke,Xe),_.setClearColor(R,A),He!==void 0&&(ce.viewport=He),_.toneMapping=qe}function ia(F,ee,ae){let ce=ee.isScene===!0?ee.overrideMaterial:null;for(let ne=0,Ee=F.length;ne<Ee;ne++){let Be=F[ne],ze=Be.object,ke=Be.geometry,Xe=Be.group,qe=Be.material;qe.allowOverride===!0&&ce!==null&&(qe=ce),ze.layers.test(ae.layers)&&lh(ze,ee,ae,ke,qe,Xe)}}function lh(F,ee,ae,ce,ne,Ee){F.onBeforeRender(_,ee,ae,ce,ne,Ee),F.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ne.onBeforeRender(_,ee,ae,ce,F,Ee),ne.transparent===!0&&ne.side===vt&&ne.forceSinglePass===!1?(ne.side=yn,ne.needsUpdate=!0,_.renderBufferDirect(ae,ee,ce,ne,F,Ee),ne.side=Vr,ne.needsUpdate=!0,_.renderBufferDirect(ae,ee,ce,ne,F,Ee),ne.side=vt):_.renderBufferDirect(ae,ee,ce,ne,F,Ee),F.onAfterRender(_,ee,ae,ce,ne,Ee)}function sa(F,ee,ae){ee.isScene!==!0&&(ee=Ae);let ce=fe.get(F),ne=p.state.lights,Ee=p.state.shadowsArray,Be=ne.state.version,ze=re.getParameters(F,ne.state,Ee,ee,ae),ke=re.getProgramCacheKey(ze),Xe=ce.programs;ce.environment=F.isMeshStandardMaterial?ee.environment:null,ce.fog=ee.fog,ce.envMap=(F.isMeshStandardMaterial?Ce:Ue).get(F.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&F.envMap===null?ee.environmentRotation:F.envMapRotation,Xe===void 0&&(F.addEventListener("dispose",he),Xe=new Map,ce.programs=Xe);let qe=Xe.get(ke);if(qe!==void 0){if(ce.currentProgram===qe&&ce.lightsStateVersion===Be)return fh(F,ze),qe}else ze.uniforms=re.getUniforms(F),F.onBeforeCompile(ze,_),qe=re.acquireProgram(ze,ke),Xe.set(ke,qe),ce.uniforms=ze.uniforms;let He=ce.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(He.clippingPlanes=q.uniform),fh(F,ze),ce.needsLights=Hm(F),ce.lightsStateVersion=Be,ce.needsLights&&(He.ambientLightColor.value=ne.state.ambient,He.lightProbe.value=ne.state.probe,He.directionalLights.value=ne.state.directional,He.directionalLightShadows.value=ne.state.directionalShadow,He.spotLights.value=ne.state.spot,He.spotLightShadows.value=ne.state.spotShadow,He.rectAreaLights.value=ne.state.rectArea,He.ltc_1.value=ne.state.rectAreaLTC1,He.ltc_2.value=ne.state.rectAreaLTC2,He.pointLights.value=ne.state.point,He.pointLightShadows.value=ne.state.pointShadow,He.hemisphereLights.value=ne.state.hemi,He.directionalShadowMap.value=ne.state.directionalShadowMap,He.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,He.spotShadowMap.value=ne.state.spotShadowMap,He.spotLightMatrix.value=ne.state.spotLightMatrix,He.spotLightMap.value=ne.state.spotLightMap,He.pointShadowMap.value=ne.state.pointShadowMap,He.pointShadowMatrix.value=ne.state.pointShadowMatrix),ce.currentProgram=qe,ce.uniformsList=null,qe}function ch(F){if(F.uniformsList===null){let ee=F.currentProgram.getUniforms();F.uniformsList=Vs.seqWithValue(ee.seq,F.uniforms)}return F.uniformsList}function fh(F,ee){let ae=fe.get(F);ae.outputColorSpace=ee.outputColorSpace,ae.batching=ee.batching,ae.batchingColor=ee.batchingColor,ae.instancing=ee.instancing,ae.instancingColor=ee.instancingColor,ae.instancingMorph=ee.instancingMorph,ae.skinning=ee.skinning,ae.morphTargets=ee.morphTargets,ae.morphNormals=ee.morphNormals,ae.morphColors=ee.morphColors,ae.morphTargetsCount=ee.morphTargetsCount,ae.numClippingPlanes=ee.numClippingPlanes,ae.numIntersection=ee.numClipIntersection,ae.vertexAlphas=ee.vertexAlphas,ae.vertexTangents=ee.vertexTangents,ae.toneMapping=ee.toneMapping}function zm(F,ee,ae,ce,ne){ee.isScene!==!0&&(ee=Ae),ye.resetTextureUnits();let Ee=ee.fog,Be=ce.isMeshStandardMaterial?ee.environment:null,ze=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Di,ke=(ce.isMeshStandardMaterial?Ce:Ue).get(ce.envMap||Be),Xe=ce.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,qe=!!ae.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),He=!!ae.morphAttributes.position,nt=!!ae.morphAttributes.normal,gt=!!ae.morphAttributes.color,Ct=Xr;ce.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let St=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,_t=St!==void 0?St.length:0,Ge=fe.get(ce),bt=p.state.lights;if(Re===!0&&(ue===!0||F!==b)){let fn=F===b&&ce.id===S;q.setState(ce,F,fn)}let ot=!1;ce.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==bt.state.version||Ge.outputColorSpace!==ze||ne.isBatchedMesh&&Ge.batching===!1||!ne.isBatchedMesh&&Ge.batching===!0||ne.isBatchedMesh&&Ge.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ge.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ge.instancing===!1||!ne.isInstancedMesh&&Ge.instancing===!0||ne.isSkinnedMesh&&Ge.skinning===!1||!ne.isSkinnedMesh&&Ge.skinning===!0||ne.isInstancedMesh&&Ge.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ge.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ge.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ge.instancingMorph===!1&&ne.morphTexture!==null||Ge.envMap!==ke||ce.fog===!0&&Ge.fog!==Ee||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==q.numPlanes||Ge.numIntersection!==q.numIntersection)||Ge.vertexAlphas!==Xe||Ge.vertexTangents!==qe||Ge.morphTargets!==He||Ge.morphNormals!==nt||Ge.morphColors!==gt||Ge.toneMapping!==Ct||Ge.morphTargetsCount!==_t)&&(ot=!0):(ot=!0,Ge.__version=ce.version);let Rn=Ge.currentProgram;ot===!0&&(Rn=sa(ce,ee,ne));let Qi=!1,Pn=!1,Zs=!1,Tt=Rn.getUniforms(),Vn=Ge.uniforms;if($.useProgram(Rn.program)&&(Qi=!0,Pn=!0,Zs=!0),ce.id!==S&&(S=ce.id,Pn=!0),Qi||b!==F){$.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Tt.setValue(E,"projectionMatrix",F.projectionMatrix),Tt.setValue(E,"viewMatrix",F.matrixWorldInverse);let Sn=Tt.map.cameraPosition;Sn!==void 0&&Sn.setValue(E,Te.setFromMatrixPosition(F.matrixWorld)),X.logarithmicDepthBuffer&&Tt.setValue(E,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Tt.setValue(E,"isOrthographic",F.isOrthographicCamera===!0),b!==F&&(b=F,Pn=!0,Zs=!0)}if(ne.isSkinnedMesh){Tt.setOptional(E,ne,"bindMatrix"),Tt.setOptional(E,ne,"bindMatrixInverse");let fn=ne.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Tt.setValue(E,"boneTexture",fn.boneTexture,ye))}ne.isBatchedMesh&&(Tt.setOptional(E,ne,"batchingTexture"),Tt.setValue(E,"batchingTexture",ne._matricesTexture,ye),Tt.setOptional(E,ne,"batchingIdTexture"),Tt.setValue(E,"batchingIdTexture",ne._indirectTexture,ye),Tt.setOptional(E,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Tt.setValue(E,"batchingColorTexture",ne._colorsTexture,ye));let Hn=ae.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&J.update(ne,ae,Rn),(Pn||Ge.receiveShadow!==ne.receiveShadow)&&(Ge.receiveShadow=ne.receiveShadow,Tt.setValue(E,"receiveShadow",ne.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Vn.envMap.value=ke,Vn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&ee.environment!==null&&(Vn.envMapIntensity.value=ee.environmentIntensity),Pn&&(Tt.setValue(E,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&Vm(Vn,Zs),Ee&&ce.fog===!0&&I.refreshFogUniforms(Vn,Ee),I.refreshMaterialUniforms(Vn,ce,z,H,p.state.transmissionRenderTarget[F.id]),Vs.upload(E,ch(Ge),Vn,ye)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Vs.upload(E,ch(Ge),Vn,ye),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Tt.setValue(E,"center",ne.center),Tt.setValue(E,"modelViewMatrix",ne.modelViewMatrix),Tt.setValue(E,"normalMatrix",ne.normalMatrix),Tt.setValue(E,"modelMatrix",ne.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let fn=ce.uniformsGroups;for(let Sn=0,yc=fn.length;Sn<yc;Sn++){let xi=fn[Sn];De.update(xi,Rn),De.bind(xi,Rn)}}return Rn}function Vm(F,ee){F.ambientLightColor.needsUpdate=ee,F.lightProbe.needsUpdate=ee,F.directionalLights.needsUpdate=ee,F.directionalLightShadows.needsUpdate=ee,F.pointLights.needsUpdate=ee,F.pointLightShadows.needsUpdate=ee,F.spotLights.needsUpdate=ee,F.spotLightShadows.needsUpdate=ee,F.rectAreaLights.needsUpdate=ee,F.hemisphereLights.needsUpdate=ee}function Hm(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(F,ee,ae){let ce=fe.get(F);ce.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),fe.get(F.texture).__webglTexture=ee,fe.get(F.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ae,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ee){let ae=fe.get(F);ae.__webglFramebuffer=ee,ae.__useDefaultFramebuffer=ee===void 0};let Gm=E.createFramebuffer();this.setRenderTarget=function(F,ee=0,ae=0){P=F,w=ee,T=ae;let ce=!0,ne=null,Ee=!1,Be=!1;if(F){let ke=fe.get(F);if(ke.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(E.FRAMEBUFFER,null),ce=!1;else if(ke.__webglFramebuffer===void 0)ye.setupRenderTarget(F);else if(ke.__hasExternalTextures)ye.rebindTextures(F,fe.get(F.texture).__webglTexture,fe.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let He=F.depthTexture;if(ke.__boundDepthTexture!==He){if(He!==null&&fe.has(He)&&(F.width!==He.image.width||F.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(F)}}let Xe=F.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let qe=fe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(qe[ee])?ne=qe[ee][ae]:ne=qe[ee],Ee=!0):F.samples>0&&ye.useMultisampledRTT(F)===!1?ne=fe.get(F).__webglMultisampledFramebuffer:Array.isArray(qe)?ne=qe[ae]:ne=qe,D.copy(F.viewport),L.copy(F.scissor),V=F.scissorTest}else D.copy(le).multiplyScalar(z).floor(),L.copy(me).multiplyScalar(z).floor(),V=ve;if(ae!==0&&(ne=Gm),$.bindFramebuffer(E.FRAMEBUFFER,ne)&&ce&&$.drawBuffers(F,ne),$.viewport(D),$.scissor(L),$.setScissorTest(V),Ee){let ke=fe.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke.__webglTexture,ae)}else if(Be){let ke=ee;for(let Xe=0;Xe<F.textures.length;Xe++){let qe=fe.get(F.textures[Xe]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,ae,ke)}}else if(F!==null&&ae!==0){let ke=fe.get(F.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ke.__webglTexture,ae)}S=-1},this.readRenderTargetPixels=function(F,ee,ae,ce,ne,Ee,Be,ze=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=fe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Be!==void 0&&(ke=ke[Be]),ke){$.bindFramebuffer(E.FRAMEBUFFER,ke);try{let Xe=F.textures[ze],qe=Xe.format,He=Xe.type;if(!X.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=F.width-ce&&ae>=0&&ae<=F.height-ne&&(F.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ze),E.readPixels(ee,ae,ce,ne,Me.convert(qe),Me.convert(He),Ee))}finally{let Xe=P!==null?fe.get(P).__webglFramebuffer:null;$.bindFramebuffer(E.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(F,ee,ae,ce,ne,Ee,Be,ze=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=fe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Be!==void 0&&(ke=ke[Be]),ke)if(ee>=0&&ee<=F.width-ce&&ae>=0&&ae<=F.height-ne){$.bindFramebuffer(E.FRAMEBUFFER,ke);let Xe=F.textures[ze],qe=Xe.format,He=Xe.type;if(!X.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,nt),E.bufferData(E.PIXEL_PACK_BUFFER,Ee.byteLength,E.STREAM_READ),F.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ze),E.readPixels(ee,ae,ce,ne,Me.convert(qe),Me.convert(He),0);let gt=P!==null?fe.get(P).__webglFramebuffer:null;$.bindFramebuffer(E.FRAMEBUFFER,gt);let Ct=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Xd(E,Ct,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,nt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ee),E.deleteBuffer(nt),E.deleteSync(Ct),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ee=null,ae=0){let ce=Math.pow(2,-ae),ne=Math.floor(F.image.width*ce),Ee=Math.floor(F.image.height*ce),Be=ee!==null?ee.x:0,ze=ee!==null?ee.y:0;ye.setTexture2D(F,0),E.copyTexSubImage2D(E.TEXTURE_2D,ae,0,0,Be,ze,ne,Ee),$.unbindTexture()};let Wm=E.createFramebuffer(),Xm=E.createFramebuffer();this.copyTextureToTexture=function(F,ee,ae=null,ce=null,ne=0,Ee=null){Ee===null&&(ne!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=ne,ne=0):Ee=0);let Be,ze,ke,Xe,qe,He,nt,gt,Ct,St=F.isCompressedTexture?F.mipmaps[Ee]:F.image;if(ae!==null)Be=ae.max.x-ae.min.x,ze=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,Xe=ae.min.x,qe=ae.min.y,He=ae.isBox3?ae.min.z:0;else{let Hn=Math.pow(2,-ne);Be=Math.floor(St.width*Hn),ze=Math.floor(St.height*Hn),F.isDataArrayTexture?ke=St.depth:F.isData3DTexture?ke=Math.floor(St.depth*Hn):ke=1,Xe=0,qe=0,He=0}ce!==null?(nt=ce.x,gt=ce.y,Ct=ce.z):(nt=0,gt=0,Ct=0);let _t=Me.convert(ee.format),Ge=Me.convert(ee.type),bt;ee.isData3DTexture?(ye.setTexture3D(ee,0),bt=E.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ye.setTexture2DArray(ee,0),bt=E.TEXTURE_2D_ARRAY):(ye.setTexture2D(ee,0),bt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,ee.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,ee.unpackAlignment);let ot=E.getParameter(E.UNPACK_ROW_LENGTH),Rn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Qi=E.getParameter(E.UNPACK_SKIP_PIXELS),Pn=E.getParameter(E.UNPACK_SKIP_ROWS),Zs=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,St.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,St.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Xe),E.pixelStorei(E.UNPACK_SKIP_ROWS,qe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,He);let Tt=F.isDataArrayTexture||F.isData3DTexture,Vn=ee.isDataArrayTexture||ee.isData3DTexture;if(F.isDepthTexture){let Hn=fe.get(F),fn=fe.get(ee),Sn=fe.get(Hn.__renderTarget),yc=fe.get(fn.__renderTarget);$.bindFramebuffer(E.READ_FRAMEBUFFER,Sn.__webglFramebuffer),$.bindFramebuffer(E.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let xi=0;xi<ke;xi++)Tt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,fe.get(F).__webglTexture,ne,He+xi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,fe.get(ee).__webglTexture,Ee,Ct+xi)),E.blitFramebuffer(Xe,qe,Be,ze,nt,gt,Be,ze,E.DEPTH_BUFFER_BIT,E.NEAREST);$.bindFramebuffer(E.READ_FRAMEBUFFER,null),$.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ne!==0||F.isRenderTargetTexture||fe.has(F)){let Hn=fe.get(F),fn=fe.get(ee);$.bindFramebuffer(E.READ_FRAMEBUFFER,Wm),$.bindFramebuffer(E.DRAW_FRAMEBUFFER,Xm);for(let Sn=0;Sn<ke;Sn++)Tt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Hn.__webglTexture,ne,He+Sn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Hn.__webglTexture,ne),Vn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,fn.__webglTexture,Ee,Ct+Sn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,fn.__webglTexture,Ee),ne!==0?E.blitFramebuffer(Xe,qe,Be,ze,nt,gt,Be,ze,E.COLOR_BUFFER_BIT,E.NEAREST):Vn?E.copyTexSubImage3D(bt,Ee,nt,gt,Ct+Sn,Xe,qe,Be,ze):E.copyTexSubImage2D(bt,Ee,nt,gt,Xe,qe,Be,ze);$.bindFramebuffer(E.READ_FRAMEBUFFER,null),$.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Vn?F.isDataTexture||F.isData3DTexture?E.texSubImage3D(bt,Ee,nt,gt,Ct,Be,ze,ke,_t,Ge,St.data):ee.isCompressedArrayTexture?E.compressedTexSubImage3D(bt,Ee,nt,gt,Ct,Be,ze,ke,_t,St.data):E.texSubImage3D(bt,Ee,nt,gt,Ct,Be,ze,ke,_t,Ge,St):F.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ee,nt,gt,Be,ze,_t,Ge,St.data):F.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ee,nt,gt,St.width,St.height,_t,St.data):E.texSubImage2D(E.TEXTURE_2D,Ee,nt,gt,Be,ze,_t,Ge,St);E.pixelStorei(E.UNPACK_ROW_LENGTH,ot),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Rn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Qi),E.pixelStorei(E.UNPACK_SKIP_ROWS,Pn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Zs),Ee===0&&ee.generateMipmaps&&E.generateMipmap(bt),$.unbindTexture()},this.initRenderTarget=function(F){fe.get(F).__webglFramebuffer===void 0&&ye.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ye.setTextureCube(F,0):F.isData3DTexture?ye.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ye.setTexture2DArray(F,0):ye.setTexture2D(F,0),$.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,$.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Bp={type:"change"},Eu={type:"start"},zp={type:"end"},pc=new bs,Op=new bn,av=Math.cos(70*sn.DEG2RAD),kt=new k,En=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Au=1e-6,kp=class extends Go{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ci.ROTATE,MIDDLE:ci.DOLLY,RIGHT:ci.PAN},this.touches={ONE:fi.ROTATE,TWO:fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Pt,this._lastTargetPosition=new k,this._quat=new Pt().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ds,this._sphericalDelta=new Ds,this._scale=1,this._panOffset=new k,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new k,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=lv.bind(this),this._onPointerUp=fv.bind(this),this._onContextMenu=xv.bind(this),this._onMouseWheel=dv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=gv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=hv.bind(this),this._interceptControlDown=_v.bind(this),this._interceptControlUp=yv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bp),this.update(),this.state=xt.NONE}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),i<-Math.PI?i+=En:i>Math.PI&&(i-=En),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=kt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pc.origin.copy(this.object.position),pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pc.direction))<av?this.object.lookAt(this.target):(Op.setFromNormalAndCoplanarPoint(this.object.up,this.target),pc.intersectPlane(Op,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Au||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Au||this._lastTargetPosition.distanceToSquared(this.target)>Au?(this.dispatchEvent(Bp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;kt.copy(i).sub(this.target);let s=kt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function lv(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function cv(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function fv(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zp),this.state=xt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function uv(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=xt.DOLLY;break;case ci.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=xt.ROTATE}break;case ci.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Eu)}function hv(r){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function dv(r){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(r.preventDefault(),this.dispatchEvent(Eu),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(zp))}function pv(r){this.enabled!==!1&&this._handleKeyDown(r)}function mv(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=xt.TOUCH_ROTATE;break;case fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=xt.TOUCH_DOLLY_PAN;break;case fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Eu)}function gv(r){switch(this._trackPointer(r),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=xt.NONE}}function xv(r){this.enabled!==!1&&r.preventDefault()}function _v(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yv(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gs=Math.PI/180;function dT(r,e,t,n,i){let s=e/t,o=2*Math.atan(Math.tan(54*Gs)*Math.min(1,s))/Gs,a=s<1?n*o/124:n;return r.aspect=s,r.fov=i?Math.min(96,54/Math.min(1,s)):Math.min(108,2*Math.atan(Math.tan(a*Gs/2)/s)/Gs),i?r.clearViewOffset():r.setViewOffset(e,t,0,t*.085,e,t),Math.round(2*Math.atan(Math.tan(r.fov*Gs/2)*s)/Gs)}function pT(r,e,t,n){let[i,s]=r==="fast"?[1,22e5]:r==="fine"?[2,62e5]:[Math.min(1.65,Math.max(n,1.25)),4e6];return Math.min(i,Math.sqrt(s/(e*t)))}function $o(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new rt,c=0;for(let u=0;u<r.length;++u){let f=r[u],h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let h=0;h<r.length;++h){let d=r[h].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=r[h].attributes.position.count}l.setIndex(f)}for(let u in s){let f=Vp(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][h]);let g=Vp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Vp(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new lt(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let g=0;g<t;g++){let x=u.getComponent(h,g);a.setComponent(h+f,g,x)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Hp(r,e,t){let n=r.filter(u=>!t.has(u.userData.facade));if(n.length===r.length&&!e.length)return $o(r);if(!n.length&&!e.length)return null;let i=$o([...n,...e]),s=new Uint32Array(i.attributes.position.count),o=new Map,a=0,l=0;function c(u,f){let{position:h,normal:d}=u.attributes;return[(Math.abs(d.getY(f))>.6?d.getY(f)>0?1:2:Math.abs(d.getX(f))>.6?d.getX(f)>0?3:4:d.getZ(f)>0?5:6)+u.userData.facade*10,Math.round((u.userData.facade>=2?h.getZ(f):h.getX(f))/24),Math.round(h.getY(f)/24)]}for(let u of r){let f=u.attributes.position.count;if(t.has(u.userData.facade))for(let h=0;h<f;h++){let[d,g,x]=c(u,h);o.set(d*1e5+g*100+x,a+h),o.has(d)||o.set(d,a+h)}else for(let h=0;h<f;h++)s[l++]=a+h;a+=f}i.userData.newStart=l;for(let u of e)for(let f=0;f<u.attributes.position.count;f++){let[h,d,g]=c(u,f),x=h*1e5+d*100+g,m=o.get(x);for(let p=1;p<=8&&m===void 0;p++)m=o.get(x-100*p)??o.get(x+100*p)??o.get(x-p)??o.get(x+p);s[l++]=m??o.get(h)??0}return i.userData.lightMapIndex=s,i.userData.originalCount=a,i}function Gp(r,e){let t=r.userData.newStart,n=r.index.array,i=new Float32Array(e.length),s=new Uint16Array(e.length/3);for(let o=0;o<5;o++){i.fill(0),s.fill(0);for(let a=0;a<n.length;a+=3)if(!(n[a]<t))for(let l=0;l<3;l++){let c=n[a+l],u=n[a+(l+1)%3];s[c]++,s[u]++;for(let f=0;f<3;f++)i[3*c+f]+=e[3*u+f],i[3*u+f]+=e[3*c+f]}for(let a=t;a<s.length;a++)if(s[a])for(let l=a*3;l<a*3+3;l++)e[l]=Math.round(.32*e[l]+.68*i[l]/s[a])}}var{cos:Zi,sin:sr,PI:vv,abs:Cu,pow:Mv}=Math;function Wp(r,e,t,n=0){let i=new ii(1,48,22),s=i.attributes.position,o=(a,l)=>Math.sign(a)*Mv(Cu(a),l);for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),u=s.getZ(a),f=o(l,.42),h=o(u,.42),d=1-.048*Math.exp(-c*c*24),x=(sr(f*14+n)*Zi(h*7)+.5*sr(h*18+n))*(f*f+h*h)*.046;s.setXYZ(a,f*r*.5*d,t*.5*(o(c,.77)+x-.055*Zi(3*h+f)),h*e*.5*d)}return i.computeVertexNormals(),i}function Xp(r,e,t,n){let i=new it(1,1,76,72).rotateX(-vv/2),s=i.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,l=s.getZ(o)*2,c=Math.min(1,Math.max(0,(a-.05)/.9)),u=Math.max(0,Cu(a-.5)-.45)*31,f=r>90?6.6:2.6,h=Cu(l),d=Math.max(0,(h-.77)/.23),g=Math.sign(l)*(Math.min(h/.77,1)*e*.5+sr(d*1.5)*5),x=t*(1-Zi(d*1.55)),m=sr(c*32+l*4+n)*1.12+Zi(23*l+c*5)*.49+sr(l*10+c*15)*.71,p=2.3*Math.exp(-((c-.055)**2)*400),y=sr(14*c+3*Zi(l*5+n))+sr(19*l+8*c+sr(3*l))+sr(44*l+12*c+n)*.34,v=f*(Zi(u)-1)-f*.44*d*d,M=(r>90?.71:.53)*(y*.94+m*(.55+h*.48)+p*.78);s.setXYZ(o,(c-.5)*r+Math.sign(a-.5)*sr(u)*f*.55+1.5*sr(l*4+n)+.74*Zi(11*l+c),v+M-x,g+Math.sign(l)*d*m*.68)}return i.computeVertexNormals(),i}var Sv=Ze?[[1053],[1243,!1],[1330,!1],[1395],[1463]]:[[1053],[798,!1],[899]];function qp({box:r,rod:e,tube:t,cyl:n}){function i(s,o,a,l,c,u=2){for(let f=0;f<u;f++){let h=(f-(u-1)/2)*7.2,d=s+c*h,g=o-l*h,x=(m,p=0)=>[d+l*m,g+c*m,a+p];e(x(-.2),x(.8),3.45,"socket"),e(x(.8),x(.88),2.96,"black"),t([x(.9),x(5,1.3),x(8,-.5),x(9,-5)],.42,"cable")}}if(i(767,20,30,0,1),i(950,474,110,1,0,3),i(930,405,30,0,-1),i(754,405,95,0,-1,1),i(620,248,53,1,0,3),i(620,449,95,1,0,1),wt){for(let s of[55,244,326,538])i(20,s,32,1,0);i(528,280,30,0,-1,3),i(518,415,95,0,1,1)}if(Ze){i(1440,278,33,0,-1),i(1495,235,95,1,0,1);for(let s of[57,294])i(1780,s,32,-1,0);i(1315,580,105,0,-1),i(1660,580,32,0,-1)}for(let[s,o]of ca)n(s,o,269.3,2.4,.8,"socket"),t([[s,o,270],[s+1,o,262],[s-2,o+2,253],[s,o+4,248]],.56,"cable"),n(s,o+4,245,1.3,3,"cream");for(let[s,o=!0]of Sv){for(let l of o?[-1,1]:[1]){let c=s+l*7.5;e([c,580,53],[c,573,53],1.45,"brass"),e([c,574,53],[c,571,53],1.86,l<0?"hotPipe":"coldPipe")}e([s,580,33],[s,570,33],3.1,"socket"),e([s,570,33],[s,580-10.3,33],2.55,"black")}r(620,490,117,4,43,59,"steel"),r(624,492,119,.4,39,55,"socket");for(let s of[125,141,157])for(let o=0;o<8;o++)r(624.4,495+o*4,s,2,3.8,10,"cream"),r(626.4,495.5+o*4,s+3,1.25,2.8,3,o?"black":"coldPipe")}var{PI:ji,sin:Yp,cos:Zp}=Math;function jp({box:r,add:e,cyl:t,rod:n,tube:i,plant:s,vase:o,orb:a,pillow:l}){function c(R,A,U,H,z,K=32){e(new ri(H.map(([se,le])=>new we(se,le)),K),z,R,A,U)}function u(R,A,U,H,z){c(R,A,U,[[0,0],[.45,0],[.53,.1],[.89,.32],[1,.55],[.95,.58],[.8,.35],[.44,.12],[0,.12]].map(([K,se])=>[K*H,se*H]),z)}function f(R,A,U,H="ivory"){c(R,A,U,[[0,0],[3.3,0],[4,2],[4.3,8.5],[3.9,8.5],[3.6,2],[0,1.3]],H,24),t(R,A,U+7,3.8,.12,"coffee"),i([[R+4,A,U+7.5],[R+6.6,A,U+7.1],[R+6.5,A,U+3.7],[R+4,A,U+2.6]],.55,H)}function h(R,A,U,H){r(R,A,U,15,20,.35,H,.1),r(R+.25,A+.4,U+.35,14.4,19.2,1.45,"ivory"),r(R,A,U+1.8,15,20,.35,H,.1),r(R,A,U,.5,20,2,H),r(R+11,A,U+2.15,.42,20,.1,"walnut")}function d(R,A,U,H,z,K="loom"){r(R,A,z,U,H,.72,"rug"),e(new it(U,H,Math.ceil(U/8),Math.ceil(H/8)).rotateX(-ji/2),K,R+U/2,A+H/2,z+.76)}function g(R,A,U,H,z,K){let se=new Mt(.76*H,H,z,80,3,!0),le=se.attributes.position;for(let me=0;me<le.count;me++){let ve=me%81%2?.94:1;le.setX(me,le.getX(me)*ve),le.setZ(me,le.getZ(me)*ve)}se.computeVertexNormals(),e(se,K,R,A,U+z/2),t(R,A,U,H,.55,"brass"),t(R,A,U-.12,H*.9,.2,"led"),t(R,A,U+z,H*.76,.5,"brass")}function x(R,A,U,H){let z=R+U*H/2;for(let se of[10,33])r(z+(U>0?0:-1),A-17,se,1,34,13,"oak",.35),r(z+(U>0?1:-2.3),A-5,se+5,1.3,10,1.5,"brass",.4);let K=R-U*5;t(K,A,49,7,1,"brass"),o(K,A,50,6.8,15,"sageGlaze"),t(K,A,63,1.1,9,"brass"),g(K,A,70,12,16,"parchment"),A<160||A>410?h(R+U*12-7.5,A-10,49,"pine"):u(R+U*13,A,49,6,"clay")}function m(R,A,U,H,z){let K=A+U/2,se=z?"sage":H?"linen":"clay",le=H?9:8;for(let ve=0;ve<le;ve++)r(H?R+186:R+8,A+ve*U/le+.3,51,6,U/le-.6,54,se,2.9);for(let ve of[-1,1])e(l(31,35,12,ve+.35),ve>0?"pineFabric":"honey",R+(H?145:55),K+ve*U*.327,69,0,.12*ve,H?.64:-.64);let me=H?R+13:R+181;r(me,A+3,19,6,U-6,9,"walnut",1),d(H?R-23:R+5,A-32,218,U+64,.3,"weave")}function p(){r(620.1,63,8,2,155,234,"pine");for(let R=0;R<30;R++)r(622.1,65+5*R,13,1.6,3.8,227,"walnut",.35);for(let R of[16,238])r(623.7,66,R,.9,149,1,"led");for(let R=0;R<3;R++)r(641,64+R*51,21,.8,49,21,"oak"),r(642,80+R*51,38,.9,16,1.1,"brass");r(625,64,44,16,153,1,"stone");for(let R=0;R<2;R++)r(627,168+R,45+3*R,12,19,3,R?"ivory":"clay");r(627,102,45,8,61,5,"device",1)}function y(){t(1082,130,266,8,4,"brass"),t(1082,130,206,.52,60,"metal"),t(1082,130,197,3.3,11,"brass");for(let R=0;R<3;R++){let A=[29,24,16][R];c(1082,130,177+R*7,[[A-2,0],[A,0],[A,.9],[A*.89,3.4],[A*.55,9],[A*.49,9],[A*.49,8],[A-2,0]],R===1?"walnut":"oak",56)}a(1082,130,180,17,17,6,"led");for(let R of[1052,1112])for(let A of[111,150]){r(R-20,A-9,74.55,7,18,.5,"sage",.22),r(R-17.5,A-8,75,.9,15,.3,"brass");for(let z=0;z<3;z++)r(R-18.2+z*.93,A-9,75,.38,4,.3,"brass");let U=R+19,H=A+(A<130?10:-10);c(U,H,74.1,[[0,0],[3.2,0],[3.65,8],[3.25,8],[3,.6],[0,.6]],"greenGlass",20)}}function v(R=!1){for(let A=0;A<13;A++)for(let U=0;U<3;U++)r(1178.7,448+10*A,89+U*19,1.2,9.78,18.75,(A+2*U)%5?"pool":"seaGlass",.11);r(1177.5,448,145,1.2,130,1,"brass");for(let A=0;A<2;A++)r(950.5,520+A*29,89,1,28.7,55,"stone");if(!R){for(let A of[145,188])r(950,520,A,22,57,3,"oak",.45),r(967,522,A-.8,1.4,53,.8,"led");for(let A=0;A<4;A++)u(961,531,148+A*2.7,9,"ivory");for(let A=0;A<2;A++){let U=549+A*16;t(960,U,148,6,14+A*2,A===1?"sageGlaze":"ivory"),t(960,U,162+A*2,6.3,1.8,"walnut")}s(961,532,191,7,26),o(961,553,191,8,29,"sageGlaze"),o(963,569,191,6,19,"clay");for(let A=0;A<2;A++){let U=953+A*3,H=555-A*14,z=30-A*6;r(U,H-10,89,2,20,z,A?"oak":"walnut",.9),r(U,H-2,89+z,2,4,8,A?"oak":"walnut",.9),t(U,H,94+z,1,2.2,"metal",1,0,ji/2)}u(988,550,89,13,"sageGlaze");for(let A=0;A<4;A++){let U=988+5*Zp(1.57*A),H=550+5*Yp(1.57*A);a(U,H,96+A%2,4,4,4.6,A%2?"pear":"ochre"),n([U,H,100],[U+1,H,102],.32,"walnut")}d(976,365,117,145,.24,"loom"),r(1118.5,451,16,1.4,66,60,"black",.6),r(1118,455,21,1,58,37,"screen");for(let A of[464,504])t(1117,A,65,3,2,"brass",3,0,ji/2);r(1114,456,56,4,56,2,"steel",.6)}}function _(R,A,U){r(R+38,A+27,76,71,29,.28,U?"sage":"pine",.12);let H=R+17,z=A+11;t(H,z,76,7,.8,"brass"),n([H,z,77],[H-5,z,109],.78,"metal"),n([H-5,z,109],[H+8,z+9,122],.83,"brass"),a(H-5,z,109,2,2,2,"brass"),t(H+8,z+9,113,3,9,"pine",8),t(H+8,z+9,112.7,6.9,.45,"led"),f(R+118,A+51,76,U?"clay":"ivory");for(let K=0;K<6;K++)r(R+54+K*5,A+35,77.04,4.25,5,.15,"steel")}function M(R,A,U,H,z,K){let se=R+(U>H?K:4),le=A+(U>H?4:K);if(z!==92&&z!==134){r(se,le,z+3,32,32,24,(K+z)%3?"basket":"cream",1),U>H&&(r(se+10,le-.3,z+13,12,.5,6,"walnut"),r(se+11,le-.65,z+14,10,.4,4,"ivory"));return}for(let me=0;me<2;me++){let ve=se+8+(U>H?16*me:8),Ie=le+8+(U>H?8:16*me),Re=17+(K+me+z)%3*4;t(ve,Ie,z+3,6.4,Re,["amber","ivory","sageGlaze"][(K+me+z)%3]),t(ve,Ie,z+3+Re,6.6,2,"oak"),t(ve,Ie,z+9,6.48,6,"cream"),t(ve,Ie,z+15,6.51,.5,"brass")}}function w(){r(1512,575,1,266,4,245,"walnut");for(let R of[1514,1601,1688,1774])r(R,519,8,2.4,56,235,"oak"),r(R+.5,518.8,48,1.5,.4,147,"led");for(let R=0;R<3;R++){let A=1518+R*86;for(let U=0;U<2;U++)r(A,520,11+U*15,79,51,14.4,"oak",.45),r(A+26,519,20+U*15,27,1.4,1.3,"brass")}r(1777,419,18,3,88,215,"walnut",.8),r(1776.6,422,21,.4,82,209,"steel");for(let R of[420,505])r(1776,R,19,1,1.2,213,"led");d(1538,423,211,79,.32,"weave")}function T(){r(620,451,82,1.3,104,126,"walnut");for(let R of[455,549])r(622.35,R,87,1.3,1,116,"led");r(621,454,211,11,98,2,"oak"),r(628,457,210,1.2,92,.8,"led")}function P(R,A){r(R,578,51,A,1.8,160,"pine");for(let U=0;U<12;U++)r(R+1+U*(A-6)/11,575,52,4,3,159,"oak");for(let U of[R+11,R+A/2,R+A-11])r(U-1.5,569,158,3,7,3,"brass"),r(U-1.5,569,158,3,2,7,"brass");r(R,551,211,A,28,4,"oak",.65),r(R+4,555,210,A-8,1,.8,"led"),r(R+4,555,215,35,23,23,"basket",1.8),s(R+A-15,564,215,7,30),r(R+5,538,48,27,38,3,"clay",1);for(let U=0;U<3;U++)r(R+9+U*6,537,49,1.5,39,2.4,"linen",.45);for(let U=0;U<4;U++){let H=R+10+U*13;r(H,542,8,11,26,3,"ivory",1.4),r(H,544,11,11,24,6,U<2?"walnut":"sage",2.8);for(let z of[552,555,558])r(H+2,z,16.9,7,.8,.42,"linen")}}function S(R,A,U,H){for(let z of[-11,11])n([R+z,A,U],[R+z,A+H*9,U+3],.65,"brass");r(R-21,A+H*9-1.6,U+1,42,3.2,3,"brass",1),r(R-20,A+H*9-1,U+.9,40,2,.4,"led")}function b(R=!1){r(764,20.2,6,124,1.5,262,"travertine");for(let A of[765,886])r(A,21.7,7,1,1,260,"brass");if(r(766,21.7,146,120,.5,.5,"walnut"),wt){r(20.1,21,6,1.4,258,263,"moss");for(let A=0;A<14;A++)r(21.5,23+18.2*A,9,1,1.1,114,"oak");r(21.6,23,124,2,254,1.4,"brass"),r(21.7,23,125.5,1,254,.8,"led"),r(20.1,291,130,1.2,288,139,"plasterRose"),R||(S(528,290,203,1),d(387,311,190,71,.48,"loom"),d(423,433,124,87,.3,"weave"),r(374,541,174,221,1.2,1.5,"led"))}if(Ze){r(1495.1,21,8,1.3,266,258,"moss");for(let A of[48,57,66,75,84,255,264,273])r(1496.4,A,10,1.5,3.4,254,"oak");for(let A of[98,248])r(1496.6,A,64,1.1,1.6,117,"led");if(r(1496.5,106,65,1.4,138,4,"walnut"),r(1202,276.6,6,169,1.2,263,"moss"),R)return;S(1285,276,202,-1),S(1282,289,197,1),d(1212,309,246,64,.28,"weave"),r(1200.1,39,110,2.3,121,81,"walnut"),r(1202.4,41,112,1,117,77,"basket");for(let[A,U,H,z,K]of[[48,148,24,32,"ivory"],[79,151,35,25,"sage"],[122,143,24,37,"cream"],[65,119,38,21,"linen"],[119,119,23,18,"clay"]]){r(1203.5,A,U,.35,H,z,K),a(1204,A+H/2,U+z-2,1,1,1,"brass");for(let se=0;se<3;se++)r(1203.9,A+3,U+3+se*2,.18,H-7-se*2,.45,"walnut")}w()}}function D(){if(Ze){for(let R of[1376,1424])t(R,415,65,1,137,"brass");for(let R=0;R<12;R++)n([1376,415,74+R*11],[1424,415,74+R*11],.8,"brass");for(let[R,A,U]of[[1379,140,"linen"],[1401,162,"sage"]])r(R,417,A-54,20,2.8,56,U,1.2),r(R,419.8,A-49,20,.2,1.4,"basket"),r(R,414,A,20,5.8,2.5,U,1);r(1200.2,411,8,1.1,166,107,"travertine"),r(1283.5,411,8,1.3,166,107,"travertine");for(let R of[1200.3,1283.4])r(R,411,115,1.4,166,1.4,"brass");for(let R of[1376,1414])n([R,579,228],[R,569,228],1.2,"brass"),a(R,567,228,6.8,6.8,6.8,"led");for(let R of[1214,1271])t(R,564,149,1,3,"brass"),a(R,564,146,3.3,3.3,3.3,"led")}else{for(let R of[422,477])r(936,R,119,1.2,1.3,94,"led");r(758,578,8,88,.8,87,"travertine");for(let R of[556,571])n([755,R,151],[762,R,151],.9,"brass"),r(761,R-6,101,2,12,51,R===556?"sage":"linen",.9),r(763,R-6,105,.24,12,1,"ochre")}}function L(R,A){e(l(47,32,12,A),"linen",R,-135,62,-1.05,ji),e(l(33,31,11,A+1),A===960?"clay":"sage",R-13,-149,58,-.87,ji-.25)}function V(R){f(R-18,-137,42,"ivory"),f(R+14,-157,42,"sageGlaze"),t(R+13,-131,42,7,1,"brass");for(let A=0;A<4;A++)t(R+13+6*Zp(A*ji/2),-131+6*Yp(A*ji/2),43,.45,16,"metal");t(R+13,-131,43,3.6,10,"ivory"),a(R+13,-131,54,1.1,1.1,2.2,"led"),t(R+13,-131,59,7.3,2,"metal")}return{nightstand:x,bed:m,tvWall:p,dining:y,kitchen:v,desk:_,pantryShelf:M,entry:T,bench:P,walls:b,washrooms:D,terraceSeat:L,coffee:V,runner:d}}function Jp({add:r,box:e,rod:t,tube:n,cyl:i,block:s}){s(1430,410,70,170),e(1431,411,.4,68,168,5,"shade",1),e(1430.7,410.5,5,3.2,169,48.5,"ivory",.65),e(1496.1,410.5,5,3.2,169,48.5,"ivory",.65);for(let x of[410.5,576.3])e(1433.9,x,5,62.2,3.2,48.5,"ivory",.6);e(1443,410,97,46,12,2.4,"stone",.7);for(let x=0;x<3;x++){let m=1450+11*x,p=[14,18,11][x];i(m,416,99.4,3.5,p,["amber","sageGlaze","ivory"][x]),i(m,416,99.4+p,1.8,2.7,"metal"),i(m,416,103,3.55,5,"cream")}let l=[[34,74,2,52,0],[34.9,74.9,2,53,0],[34.9,74.9,2,55,0],[34.6,74.6,2,55.7,0],[34,74,2,56,0],[28,65,13,56,0],[27,64,13,55.6,0],[26,63,13,54.2,0],[25.6,61,13,50,1],[25,57,14,39,4],[24,52,15,24,7],[23,50,15,19,8],[21,48,14,15,8],[18,45,13,13,8],[15,42,12,12,8],[10,31,9,11.8,9],[3,12,2,11.7,10]],c=[],u=[],f=[],h=48;for(let[x,[m,p,y,v,_]]of l.entries()){let M=p+10;for(let w=0;w<h;w++){let T=Math.floor(w/12),P=(T+w%12/11)*Math.PI/2,S=(T===0||T===3?1:-1)*(m-y)+y*Math.cos(P),b=(T<2?1:-1)*(M-y)+y*Math.sin(P)+_;c.push(S,v,b),f.push(S/70+.5,b/170+.5);let D=x*h+w,L=x*h+(w+1)%h;x&&u.push(D-h,D,L,L,L-h,D-h)}}let d=c.length/3;c.push(0,11.7,10),f.push(.5,.5);for(let x=0;x<h;x++)u.push(d,d-h+(x+1)%h,d-h+x);let g=new rt;g.setAttribute("position",new Ve(c,3)),g.setAttribute("uv",new Ve(f,2)),g.setIndex(u),g.computeVertexNormals(),r(g,"ceramic",1465,495,0),i(1465,548,11.95,3.8,.7,"steel"),t([1465,562,44],[1465,566,44],2.7,"steel");for(let x of[-8,8])t([1465+x,579,72],[1465+x,573,72],3.2,"steel");t([1452,573,72],[1478,573,72],2.6,"steel"),n([[1465,573,72],[1465,565,72],[1465,557,72],[1465,556,69]],1.65,"steel"),e(1470,565,74,2,9,1.3,"steel",.4)}var{cos:On,sin:zt,PI:Vt}=Math;function Ru({level:r,walls:e=hn,furnishing:t,facade:n,layer:i,piece:s,block:o,box:a,cyl:l,add:c,plant:u,vase:f,piping:h,curtain:d,books:g,solid:x,pillow:m,blanket:p,rand:y}){let v=(O,Z,E,G,Y,X,$=!0)=>c(new it(E,G,Math.ceil(E/6),Math.ceil(G/6)).rotateX($?-Vt/2:Vt/2),X,O+E/2,Z+G/2,Y),_=(O,Z,E,G,Y,X,$)=>c(new ii(1,20,12).scale(G,Y===0?G:X,Y||G),$,O,Z,E),M=(O,Z,E,G)=>{let Y=new k(O[0],O[2],O[1]),X=new k(Z[0],Z[2],Z[1]),$=X.clone().sub(Y),xe=Y.add(X).multiplyScalar(.5);c(new Mt(E,E,$.length(),10).applyQuaternion(new Pt().setFromUnitVectors(new k(0,1,0),$.normalize())),G,xe.x,xe.z,xe.y)},w=(O,Z,E)=>c(new si(new rn(O.map(([G,Y,X])=>new k(G,X,Y))),22,Z,9),E,0,0,0),T=(O,Z,E,G,Y,X,$=!1)=>{let xe=(ye,Ue,Ce)=>a(O+zt(X)*Ce-(G-ye)/2,Z+On(X)*Ce-1,E-(Y-ye)/2,G-ye,2,Y-ye,Ue,0,0,X);xe(0,"walnut",0),xe(2.6,"ivory",.65);let fe=O===22&&Z<280?"herbarium":O===1285?"abstract":O===1322||O===1283?"herbarium":$?"dunes":"hills";c(new it(G-12,Y-12),fe,O+zt(X)*1.8,Z+On(X)*1.8,E,0,X)},P=jp({box:a,add:c,cyl:l,rod:M,tube:w,plant:u,vase:f,orb:_,pillow:m}),S=r?.osb,b=r?.rough,D=!r||r.finished;if(c(x(Wt,30,600,0,60),"stone",js,300,-15.3),v(Rt,0,Wt,600,0,S?"osb":b?"screed":"floor"),D||i("Roof"),v(Rt,0,Wt,600,270,S?"osb":b?"drywall":"top",!1),D||i(""),D)for(let[O,Z,E,G]of dh)for(let Y=0;Y<E;Y+=60)for(let X=0;X<G;X+=60)v(O+Y,Z+X,Math.min(E-Y,60)-.26,Math.min(G-X,60)-.26,.29,"tile");function L([O,Z,E,G,Y,X],$){n($<4?$:null);let xe=O==="z",fe=xe?E:Z,ye=fe+G,Ue=$<4,Ce=$===0||$===2?-1:1,B=(re,I,N,W,q=0,te=Y,ie="paint",J=0)=>{if(I>0&&W>0)return xe?a(Z+q,re,N,te,I,W,ie,J):a(re,E+q,N,I,te,W,ie,J)};function C(re,I,N,W){if(!(W<=0||I<=0)){if(B(re,I,N,W,0,Y,S?"osb":b?"drywall":"paint"),!N&&D)for(let q of[-1.1,Y])B(re,I,.2,7,q,1.1,"cream");if(Ue&&!S){let q=Ce>0?Y:-2;B(re,I,N,W,q,2,"exterior");for(let te=re+3;te<re+I-1;te+=11)B(te,2.1,N,W,q+(Ce>0?2:-2),2,"shade")}}}let Q=fe;for(let[re,I,N,W,q,te]of[...X,[ye,0]]){if(C(Q,re-Q,0,270),Q=re+I,!I)break;if(C(re,I,0,N),C(re,I,N+W,270-N-W),r&&(!r.glazed||q==="pass"&&!D))continue;if(q==="pass"){let J=te?(I-te.width)/2-.3:2.3,oe=te?4:3;for(let pe of[re,re+I-J])B(pe,J,0,W,-.7,Y+1.4,"oak");B(re,I,W-oe,oe,-.7,Y+1.4,"oak");continue}for(let J of[re,re+I-5])B(J,5,N,W,4,11,"metal");if(B(re,I,N+W-5,5,4,11,"metal"),B(re,I,N,1.7,4,11,"metal"),N&&D&&B(re-1,I+2,N-2.8,3,-3,Y+6,"oak"),q)continue;let ie=I>118?2:1;for(let J=0;J<ie;J++){let oe=re+J*I/ie,pe=I/ie;B(oe+3,pe-6,N+2,W-5,9,1,"glass");for(let Me of[oe+2,oe+pe-4])B(Me,2,N,W,7,5,"metal");N&&I>90&&B(oe+7,2.1,N+W*.5,14,Ce>0?3:12,5,"brass")}}}e.forEach(L),n(null),i("Roof");let V=147,R=Math.atan2(V,300);a(Rt-7,-8,271.5,Wt+14,616,9,"roof");for(let O of[-1,1]){let Z=342/On(R),E=O*R;c(x(Wt+80,10,Z,0,42),"roof",js,300+O*171,427-171*V/300,E);for(let G=Rt-38;G<In+41;G+=46)c(x(2.4,2.2,Z,0,80),"metal",G,300+O*171,427-171*V/300+6.6,E);for(let G of[Rt+1,In-3])for(let Y=0;Y<50;Y++)a(G,O<0?294-Y*6:300+Y*6,277,2,6,147-Y*2.94,S?"osb":"exterior")}for(let[O,Z,E,G]of[[635,-300,un,300],[600,600,170,140]]){i(Z<0?"Deck":""),a(O,Z,-28,E,G,23,"shade");for(let Y=0;Y<G;Y+=15)a(O,Z+Y,-5,E,Math.min(14.55,G-Y),4,"deck",.5)}a(600,740,-28,170,37,13,"deck"),i("Deck"),a(644,-338,-28,190,38,13,"deck");let A=Ks.length-1;for(let O of Ks)o(O-6,-293,12,12),a(O-6,-293,-1,12,12,231,"oak",.6),a(O-6.5,-293.5,0,13,13,12,"metal",.3);i("Canopy"),a(635,-294,219,un,14,15,"oak"),a(635,-16,247,un,12,13,"oak");let U=-Math.atan2(28,286),H=un+16;for(let O=0;O<=A*5;O++){let Z=635+O*un/(A*5);a(Z-3,-310,247,6,314,10,"oak",0,U),D&&O%5===2&&l(Z,-156,245,5,2,"led")}a(627,-314,257,H,316,5,"roof",0,U);for(let O=631;O<627+H;O+=46)a(O,-314,262,2,316,2,"metal",0,U);if(a(627,-315,237,H,4,13,"metal"),i(""),a(598,601,243,174,134,9,"roof"),D)for(let O=602;O<770;O+=9)a(O,604,240,7,128,3,"exterior");if(D)for(let O of[615,755])l(O,669,239,6,1.5,"led"),a(O-4,604,128,8,7,39,"metal",1),a(O-3,611,132,6,1,31,"led");if(b&&qp({box:a,rod:M,tube:w,cyl:l}),!D)return;(!r||r.furnished)&&t?.();for(let[O,Z]of ca)l(O,Z,268,6.8,2,"cream"),l(O,Z,267.6,5.6,.4,"led");if(r&&!r.furnished){P.walls(!0),P.kitchen(!0);return}function z(O){n(0);for(let[Z,E]of O.filter(([G,Y,X,$,xe])=>G<360||G>=850&&G<1180||xe==="terrace")){let G=Z+E,Y=Math.max(Z-31,Z<600?20:Z<1200?851:1495),X=Math.min(G+31,G<600?356:G<1200?1180:1780);a(Y,28,265,X-Y,3,3,"metal");for(let $ of[Math.max(Z-9,Y+15),Math.min(G+10,X-15)])d($,29,30,265)}n(null)}z(e[0][5]);function K(O,Z,E,G=1,Y=270){a(O,Z,0,2,E,Y,"walnut");for(let X=0;X<E-2;X+=4.5)a(O+(G===1?2:-2),Z+X,0,2,3.55,Y,"oak")}function se([O,Z,E,G]){n(3);for(let[Y,X]of E>132?[[31,319]]:[[31,Math.min(319,O-2)],[Math.max(31,O+Z+2),319]])X-Y<4||(K(1778,Y,X-Y,-1,130),a(1775,Y,130,3,X-Y,1,"led"));(O>234||O+Z<116||E>226||E+G<148)&&T(1778,175,187,115,74,-Vt/2,!1),n(null)}function le(O,Z,E,G=!1,Y=G?"master":"guest"){let X=Y==="child";s(Y,G?"\u041A\u0440\u043E\u0432\u0430\u0442\u044C \xB7 180 \xD7 200":"\u041A\u0440\u043E\u0432\u0430\u0442\u044C \xB7 160 \xD7 200"),o(O,Z,200,E);let $=Z+E/2,xe=G?-1:1,fe=G?O+200:O,ye=Ue=>fe+xe*Ue;a(O,Z,8,200,E,24,"oak",2),a(O,Z,31,200,E,21,"linen",6),a(fe+(G?-9:0),Z-2,12,9,E+4,91,"upholstery",4);for(let Ue of[-1,1])c(m(46,71,19,Ue),"linen",ye(35),$+Ue*E*.242,61,0,Ue*.05,-xe*.2);c(p(143,E,32,1.8),"linen",ye(129),$,60),c(p(48,E+6,32,3.7),X?"sage":G?"clay":"basket",ye(159),$,65),c(m(37,54,15,3),X?"clay":"sage",ye(59),$,65,0,0,-xe*.44),P.bed(O,Z,E,G,X);for(let Ue of X?[55,259]:[Z-28,Z+E+28]){let Ce=ye(G?20:25),B=X?40:42;s(Y+(Ue<Z?"A":"B"),"\u041F\u0440\u0438\u043A\u0440\u043E\u0432\u0430\u0442\u043D\u0430\u044F \u0442\u0443\u043C\u0431\u0430",Y),o(Ce-B/2,Ue-20,B,40),a(Ce-B/2+.1,Ue-19.9,5,B-.2,39.8,44,"walnut",1.5),a(Ce-B/2,Ue-20,31,B,40,.75,"metal"),P.nightstand(Ce,Ue,xe,B)}if(s(),G){se(e[3][5][0]);return}if(X){T(22,$,176,112,71,Vt/2,!0);return}K(20,Z-56,E+112,xe,130),a(22,Z-56,130,3,E+112,1,"led"),T(22,$,187,115,74,Vt/2,!0)}if(wt||Ze){let O=function(E,G,Y,X,$=238,xe=!1,fe=!1){o(E,G,Y,X),a(E,G,1,Y,X,$,"oak");let ye=Math.max(1,Math.round((xe?X:Y)/49));for(let Ue=0;Ue<ye;Ue++)if(xe){let Ce=fe?E+Y:E-2;a(Ce,G+Ue*X/ye,4,2,X/ye-.65,$-5,"cream",.3),a(Ce+(fe?2:-2),G+(Ue+.85)*X/ye,79,2,2,53,"brass")}else{let Ce=fe?G-2:G+X;a(E+Ue*Y/ye,Ce,4,Y/ye-.6,2,$-5,"cream",.3),a(E+(Ue+.86)*Y/ye,Ce+(fe?-2:2),79,2,2,53,"brass")}},Z=function(E,G,Y){o(E,G,Y,56);for(let X of[6,43,199,244])a(E,G,X,Y,56,3,"oak");for(let X of[E,E+Y-2])a(X,G,0,2,56,246,"oak");l(E+Y/2,G+29,181-Y/2,1.5,Y,"brass",1.5,0,Vt/2);for(let X=10;X<Y-6;X+=9+y()*5){let $=80+y()*41;w([[E+X,G+30,183],[E+X,G+27,184],[E+X,G+26,179],[E+X,G+29,175]],.55,"brass");let xe=["clothes","linen","sage","walnut","upholstery","mat"][Math.floor(y()*6)];M([E+X,G+29,175],[E+X,G+9,164],1,"oak"),M([E+X,G+29,175],[E+X,G+49,164],1,"oak");let fe=new Mt(1,1,1,28,14),ye=fe.attributes.position;for(let Ce=0;Ce<ye.count;Ce++){let B=.5-ye.getY(Ce),C=ye.getX(Ce),Q=ye.getZ(Ce),re=Math.min(1,B*7);ye.setXYZ(Ce,C*(2.3+B*1.1)+.75*zt(12*Q+B*3+X)+.6*B*zt(X),-B*$+1.55*zt(Q*4+X)*B,Q*(8+13*re+B*1.5)+.6*zt(X+B*5))}fe.computeVertexNormals(),c(fe,xe,E+X,G+29,175,0,.06*zt(X));let Ue=$*(y()<.4?.28:.59);for(let Ce of[-1,1]){let B=G+29+Ce*20;c(new Mt(5,3.6,Ue,14,8).scale(.7,1,1),xe,E+X,B,164-Ue/2,-Ce*.09,0,zt(X)*.035),_(E+X,B-Ce*2,163,3.6,5.2,5,xe)}}for(let X=6;X<Y-34;X+=40)a(E+X,G+3,202,33,45,27,"basket",1),a(E+X+10,G+2,217,12,1,4,"cream");a(E+3,G+4,198,Y-6,1,1,"led")};if(wt&&le(20,355,160),Ze&&le(1575,85,180,!0),wt&&le(20,78,160,!1,"child"),Ze&&(o(1495,113,6,124),a(1495,154,107,3,42,26,"metal",.5),a(1498,113,84.5,2.7,124,71,"black",.8),a(1500.7,114,85.5,.3,122,69,"screen")),wt&&(s("closet","\u0428\u043A\u0430\u0444 \u0443 \u0441\u0430\u0434\u0430"),O(475,220,125,60,224,!1,!0),s("wardrobe","\u0428\u043A\u0430\u0444 \u0432 \u0441\u043F\u0430\u043B\u044C\u043D\u0435"),O(300,396,60,180,238,!0),s()),Ze&&(s("entryCloset","\u0428\u043A\u0430\u0444 \u0432 \u043F\u0440\u0438\u0445\u043E\u0436\u0435\u0439"),O(880,432,60,146,250,!0),s()),Ze&&Z(1511,519,268),wt)for(let[E,G,Y,X]of[[370,540,230,40],[370,415,40,125],[560,415,40,125]]){o(E,G,Y,X);for(let $ of[E,E+Y-3])for(let xe of[G,G+X-3])a($,xe,0,3,3,222,"walnut");for(let $=8;$<220;$+=42){a(E,G,$,Y,X,3,"oak");for(let xe=6;xe<Math.max(Y,X)-34;xe+=44)(xe+$)%6!==0&&P.pantryShelf(E,G,Y,X,$,xe)}}}s("sofa","\u0423\u0433\u043B\u043E\u0432\u043E\u0439 \u0434\u0438\u0432\u0430\u043D",null,823.5,205),o(725,198,197,72),o(850,140,72,61),P.runner(667,126,259,168,.21,"loom");for(let[O,Z,E,G]of[[725,198,197,72],[850,140,72,65]]){for(let Y of[O+6,O+E-6])for(let X of[Z+7,Z+G-7])l(Y,X,0,3,14,"walnut");a(O,Z,10,E,G,21,"upholstery",4)}for(let O=0;O<3;O++){let Z=725+O*65.6;a(Z,198,28,65,58,18,"upholstery",6),h(Z+32,227,38,64,56),a(Z,253,22,65,17,50,"upholstery",5),a(Z+1,240,42,63,18,40,"linen",8,-.165)}a(850,141,28,58,57,18,"upholstery",6),a(906,140,21,16,115,53,"upholstery",5),a(891,141,43,17,65,41,"linen",8,0,0,-.17),c(m(42,43,16,1),"clay",759,225,61,-1,.3),c(m(35,47,14,3),"basket",817,231,58,-1.1,-.15),c(m(40,38,15,2),"sage",868,223,62,-1,-.38);for(let O=0;O<4;O++)a(732+O*5,195,46.6,5.2,38,1.2,O===1?"basket":"sage",.5);a(732,194,16,20,1.6,31,"sage",.65);for(let O=0;O<12;O++)l(733+O*1.6,194,12,.35,5,"linen");s("tv","\u0422\u0412 \u0438 \u0442\u0443\u043C\u0431\u0430"),P.tvWall(),a(620,63,19,21,155,25,"walnut",1.2),o(620,63,21,155),a(625,69,69,4.7,144,82,"black",1.3),a(629.8,70,70,.25,142,80,"screen"),u(631,80,45,7,30),f(632,201,45,7,17,"ceramic"),s(),a(781,23,.4,86,103,3,"stone",.7),o(793,27,61,52),l(824,51,3.4,22,74,"black",22,0,0,.92),a(805,68,22,38,6,40,"black",3),a(808,74,26,32,.6,32,"device",.15);for(let O of[5,17,75])l(824,51,O,22.3,1.3,"metal",22.3,0,0,.93);a(805,73,30,1,2,24,"steel"),a(804,75,31,2,2,21,"metal",.8),a(817,71,13,14,2,1.8,"steel");for(let O=0;O<3;O++)M([810,75.2,28+3*O],[837,75.2,32-O],1.6,"walnut");l(824,51,76,7.8,386,"black"),l(824,51,461,13,4,"metal"),l(824,51,264,12,6,"metal");function me(O,Z,E){o(O-20,Z-20,40,40);for(let X of[-1,1])for(let $ of[-1,1])l(O+X*15,Z+$*15,0,2,43,"walnut",1.45,-$*.12,X*.12);a(O-20,Z-20,40,40,40,5,"oak",2),a(O-20,Z-20,44,40,40,6,"upholstery",2.9);for(let X of[-1,1])l(O+zt(E)*17+On(E)*X*15,Z+On(E)*17-zt(E)*X*15,43,1.4,32,"walnut");let G=x(44,20,5,2.4,3),Y=G.attributes.position;for(let X=0;X<Y.count;X++){let $=Y.getX(X)/22;Y.setZ(X,Y.getZ(X)-$*$*7)}G.computeVertexNormals(),c(G,"oak",O+zt(E)*21,Z+On(E)*21,75,-.13,E)}s("table","\u041E\u0431\u0435\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0442\u043E\u043B"),a(1022,93,70,120,75,4,"oak",1.95),o(1022,93,120,75);for(let O of[1032,1132])for(let Z of[103,158])l(O,Z,0,3.4,70,"walnut",2.5);for(let O of[1052,1112])for(let Z of[72,189]){s("chair"+O+Z,"\u041E\u0431\u0435\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0442\u0443\u043B","table"),me(O,Z,Z<130?Vt:0),s("table");let E=Z<130?111:150;l(O,E,74.1,16,.3,"basket"),l(O,E,74.4,12,1.6,"ivory",9),l(O,E,76,8,4,"sageGlaze",5),l(O,E,80,7.3,.14,"ivory"),a(O+14,E-9,74.6,1.3,18,.5,"steel",.2)}f(1082,130,74,8,19,"ceramic");for(let O=0;O<11;O++){let Z=2.4*O,E=12+8*zt(O*3.6),G=29+9*On(O*2.7),Y=fe=>[1082+On(Z)*(2+E*fe*fe),130+zt(Z)*(2+E*fe*fe),91+G*fe];w([Y(0),Y(.36),Y(.75),Y(1)],.168,"olive");for(let fe=1;fe<=6;fe++){let[ye,Ue,Ce]=Y(.16+.12*fe),B=Z+(fe%2?1:-1)*1.3,C=new it(1,1,4,6),Q=C.attributes.position;for(let re=0;re<Q.count;re++){let I=Q.getY(re)+.5,N=Q.getX(re);Q.setXYZ(re,N*4.4*(.01+zt(I*Vt)**.63),I*6.8,zt(I*Vt)*.91-N*N*.9)}C.computeVertexNormals(),c(C,fe%3?"olive":"foliage",ye,Ue,Ce,.85+.4*On(fe+O),B,fe*.09)}let[X,$,xe]=Y(1);if(O%3)for(let fe=0;fe<3;fe++){let ye=X+On(2.1*fe)*1.34,Ue=$+zt(2.1*fe)*1.34,Ce=xe+.67*fe;for(let B=0;B<6;B++){let C=B*Vt/3;c(new ii(1,6,4).scale(.57,.24,1.08),"ivory",ye+zt(C)*.98,Ue+On(C)*.98,Ce,-.51,C)}l(ye,Ue,Ce,.48,.56,"ochre")}}P.dining(),s("fig","\u041D\u0430\u043F\u043E\u043B\u044C\u043D\u043E\u0435 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0435"),u(1150,53,0,16,138),o(1135,35,32,32),s(),T(1178,129,148,70,96,-Vt/2,!0);function ve(O,Z,E=!1){let G=E?"study":"desk";s(G,E?"\u0421\u0442\u043E\u043B \u0443 \u0441\u0430\u0434\u0430":"\u0421\u0442\u043E\u043B \u0441 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u043C");let Y=140,X=60;o(O,Z,Y,X),a(O,Z,72,Y,X,4,"oak",1.2);for(let xe of[O+6,O+Y-6])for(let fe of[Z+6,Z+X-6])l(xe,fe,0,2.4,72,"walnut");s(E?"smallSeat":"seat","\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0441\u0442\u0443\u043B",G),me(O+70,Z+(E?95:84),0),s(G);let $=O+70;a($-12,Z+8,76,24,16,2,"steel",.5),l($,Z+15,78,2,23,"steel"),a($-31,Z+16,88,62,4,37,"steel",1.3),a($-30,Z+19.9,89,60,.32,35,"screen"),a($-20,Z+32,76,40,11,1,"metal",.45),_($+30,Z+38,77,3,5,1.6,"metal"),P.desk(O,Z,E),g(O+7,Z+20,76),u(O+120,Z+36,76,7,28)}if(wt&&(ve(460,20,!0),s(),T(528,290,153,100,83,0,!0)),Ze){ve(1265,22),s("shelves","\u041D\u0438\u0437\u043A\u0430\u044F \u0442\u0443\u043C\u0431\u0430 \xB7 120 \xD7 35 \u0441\u043C"),o(1448,27,35,120);for(let O of[5,36,68])a(1448,27,O,35,120,3,"oak");for(let O of[27,85,144])a(1448,O,0,35,3,70,"oak");for(let O=0;O<11;O++)a(1452,31+O*4.4,39,23,4,18+y()*9,["clay","linen","sage","mat"][O%4]);u(1465,51,71,10,43),f(1465,122,71,9,24,"ivory"),s("studySofa","\u0414\u0438\u0432\u0430\u043D \xB7 160 \xD7 80 \u0441\u043C"),P.runner(1209,163,159,108,.3,"weave"),o(1205,196,160,80);for(let O of[1214,1356])for(let Z of[205,267])l(O,Z,0,3,15,"walnut");a(1205,196,12,160,80,19,"pineFabric",5),a(1205,259,22,160,17,58,"pineFabric",6);for(let O of[1205,1352])a(O,196,22,13,72,41,"pineFabric",5);for(let O of[1218,1285])a(O,196,29,67,61,17,"pineFabric",6),a(O,241,43,67,18,40,"linen",7,-.165);c(m(39,38,16,2),"honey",1241,225,61,-1,-.38),c(m(32,32,14,1),"clay",1320,226,60,-.94,.28),s(),T(1285,276,158,108,68,Vt),T(1282,290,151,110,70,0),o(1300,520,60,60),a(1300,520,1,60,60,85,"ceramic",1.25),l(1330,519,44,22,4,"steel",22,Vt/2),c(new Yn(18,2,10,36),"metal",1330,516,46),l(1330,516,45.5,17,1,"greenGlass",17,Vt/2),a(1308,519,72,28,1,8,"device"),l(1346,517,74.5,4,3,"steel",4,Vt/2)}function Ie(O,Z,E="ceramic"){a(O-22,Z-16,89,44,32,1,E),l(O,Z,90.01,2.35,.2,"metal");for(let G of[-22,20])a(O+G,Z-16,89,2,32,8,E,.8);for(let G of[-16,14])a(O-21,Z+G,89,42,2,8,E,.8);w([[O,Z+21,89],[O,Z+21,114],[O,Z+5,115],[O,Z+4,109]],1.3,"steel")}o(950,520,230,60),o(1120,388,60,60),o(1120,448,60,72),a(950,521,6,170,58,79,"oak"),a(1120,448,6,60,132,79,"oak");for(let O of[1011,1065])a(O,520,6,53,2,79,"cream");a(1119,449,7,2,70,78,"cream");for(let O of[7,33,59])a(951,520,O,58,2,25.4,"cream"),a(963,518,O+21,34,2,1.2,"metal");a(950,520,85,170,60,4,"stone",.5),a(1120,448,85,60,132,4,"stone",.5),Ie(1053,550,"steel"),a(es.x,es.z,89,es.depth,es.width,1,"device",.45);for(let[O,Z,E]of es.zones)c(new Yn(E,.21,6,56),"steel",O,Z,90.05,Vt/2),a(O-1.6,Z-.1,90.01,3.2,.2,.05,"steel"),a(O-.1,Z-1.6,90.01,.2,3.2,.05,"steel");for(let O of[466,473,495,502])l(1127.5,O,90.01,.7,.08,"steel");a(1127.3,478,90.01,.4,12,.06,"steel"),a(1120,388,0,59,60,219,"steel",1.5);for(let O of[76,169])a(1119,389,O,1,58,1,"metal");a(1143,448,148,37,129,101,"oak");for(let O=0;O<3;O++)a(1141,448+O*43,149,2,42.5,99,"cream");a(1143,451,147,2,123,1,"led"),a(1135,454,144,45,60,4,"steel"),u(1100,557,89,9,37);function Re(O,Z){o(O,535,Z,45),a(O,536,30,Z,43,55,"oak",1),a(O,535,85,Z,44,4,"stone",.6),a(O,535,60,Z,1,1,"walnut"),Ie(O+Z*.5,554),a(O,577,119,Z,2,95,"metal",1),a(O,575,118,Z,1,1,"led")}Ze&&Re(1365,60);function ue(O,Z,E){let G=O+zt(E)*21,Y=Z+On(E)*21;a(G-18,Y-8,0,36,16,80,"ceramic",3,0,E),c(new Mt(17,12,39,32,5).scale(1,1,1.32),"ceramic",O,Z,19.5,0,E),c(new Mt(17.5,17.5,3,44).scale(1,1,1.36),"ceramic",O-zt(E)*7,Z-On(E)*7,41,0,E),l(G,Y,80,2.8,.4,"steel"),o(O-(E?31:18),Z-(E?18:31),E?62:36,E?36:62)}if(Ze){ue(1242.5,549,0),Jp({add:c,box:a,rod:M,tube:w,cyl:l,block:o});for(let[O,Z]of[[1419,570]])l(O,Z,89,3.1,10,"amber"),l(O,Z,99,1.3,3,"metal"),a(O-1,Z-5,102,2,6,1,"metal",.3)}if(!Ze){ue(802,549,0),o(895,420,45,60),a(896,420,28,43,60,57,"oak",1),a(895,420,85,45,60,4,"stone",.6),a(900,425,89,33,50,2,"ceramic",1);for(let O of[900,931])a(O,425,90,2,50,6,"ceramic",.7);for(let O of[425,473])a(900,O,90,33,2,6,"ceramic",.7);l(915,450,91,2,.4,"metal"),w([[936,450,89],[936,450,114],[916,450,115],[915,450,110]],1.3,"steel"),a(937,420,119,2,60,95,"metal",1),a(936,420,118,1,60,1,"led"),o(850,490,90,90),a(850,490,0,90,90,6,"ivory",2),a(850,491,6,1,88,198,"glass"),a(851,490,6,88,1,198,"glass");for(let O of[851,896,938])l(O,491,6,1,198,"metal");for(let O of[6,202])a(850,490,O,90,2,2,"steel"),a(850,490,O,2,90,2,"steel");a(892,488,98,1.6,3,22,"metal"),l(920,559,6,4,.5,"steel"),l(935,525,90,1.5,117,"steel"),M([935,525,207],[903,525,207],1.3,"steel"),l(903,525,203,12,4,"metal"),a(934,514,95,5,22,6,"steel",1)}if(a(644,490,.4,80,77,1.2,"mat"),a(620,455,87,2,96,116,"oak",1),a(622,459,91,1,88,108,"steel"),Ze){s("bench","\u0411\u0430\u043D\u043A\u0435\u0442\u043A\u0430 \u0441 \u043E\u0431\u0443\u0432\u043D\u0438\u0446\u0435\u0439 \u0438 \u0432\u0435\u0448\u0430\u043B\u043A\u043E\u0439");let O=746,Z=70;for(let E of[4,40])a(O,537,E,Z,43,4,"oak",1);for(let E of[O+1,O+Z-4])a(E,537,4,3,43,36,"oak");a(O,537,44,Z,43,6,"sage",2.8),P.bench(O,Z),o(O,537,Z,43),s()}P.entry(),P.walls(),P.washrooms();function _e(O,Z,E,G=!1){let Y=Math.ceil(E/15);for(let X=0;X<Y;X++)for(let $=0;$<5;$++){let xe=X*E/Y,fe=E/Y-.28,ye=(X+$*3)%7===0?"sage":"sageGlaze";G?a(O,Z+xe,7+$*31,1,fe,30.75,ye,.12):a(O+xe,Z,7+$*31,fe,1,30.75,ye,.12)}G?a(O-.2,Z,162,1.3,E,1,"brass"):a(O,Z-.2,162,E,1.3,1,"brass")}function Te(O,Z,E){for(let G=0;G<3;G++)a(O,Z,E+G*5,29,18,5,G===1?"sage":"linen",2),a(O+3,Z-.2,E+G*5+1,1.5,.4,3,"basket")}function Pe(O,Z,E){for(let G=0;G<3;G++){let Y=[12,16,10][G];l(O+G*8,Z,E,3,Y,["amber","ivory","sageGlaze"][G]),l(O+G*8,Z,E+Y,1.6,2.4,"brass"),l(O+G*8,Z,E+3,3.05,4,"cream")}}if(Ze){_e(1200,578.8,85),a(1201,557,153,83,22,92,"oak",1);for(let O of[1202,1243]){a(O,555,154,40,2,90,"oak",.5);for(let Z=0;Z<9;Z++)a(O+2+Z*4.25,554,155,1,1,88,"walnut")}a(1201,555,151,82,2,1.3,"led"),a(1201,557,108,83,22,4,"oak",.8),u(1217,567,112,7,30),f(1242,567,112,7,20,"amber");for(let O of[1261,1272])l(O,567,112,5,11,"linen");T(1283,490,165,48,64,-Vt/2,!0),M([1202,490,72],[1210,490,72],1,"brass"),M([1210,490,72],[1210,505,72],1,"brass"),l(1210,498,66.5,5.6,11,"linen",5.6,Vt/2),a(1215,493,58,.65,10,14,"linen"),l(1273,554,.5,5,23,"metal"),l(1273,554,23,1,22,"brass"),a(1219,467,.6,47,45,1.3,"rug",.6),_e(1498.9,410,170,!0),a(1296,519,86.5,67,61,3,"oak",.8),Te(1302,544,89.5),u(1348,562,89.5,7,33);for(let O of[145,190])a(1297,557,O,63,22,3,"oak",.5),a(1300,559,O-1,57,1,1,"led");Pe(1305,567,148),f(1344,567,148,7,21,"ivory"),Te(1314,559,193);for(let O of[1366,1423])a(O,575,118,1.5,1.5,96,"led");a(1365,574,214,60,3,2,"brass"),a(1365,541,28,60,1.4,1,"led"),a(1354,431,.55,62,81,1.4,"rug",.55);for(let O of[436,504])a(1356,O,1.96,58,1.7,.1,"sage");M([1489,569,74],[1489,569,211],1.3,"brass"),M([1489,569,211],[1465,569,211],1.3,"brass"),l(1465,569,208,10,3,"metal"),w([[1471,571,74],[1483,561,62],[1487,557,146],[1488,564,164]],1,"steel"),a(1431,514,55,68,16,2.5,"oak",.6),l(1481,522,57.5,4,8,"ivory"),l(1481,522,65.6,.6,1.3,"ember")}else{_e(755,578.8,94),a(756,559,145,92,21,76,"oak",1);for(let O of[757,803])a(O,557,146,45,2,74,"cream",.5);a(759,558,143,87,2,1.2,"led"),a(756,558,106,92,22,3,"oak"),Pe(766,568,109),u(830,568,109,6,26),a(935,420,214,4,60,1,"led"),a(936,499,162,1,65,1.5,"brass"),a(920,541,131,19,37,2,"oak"),Pe(921,560,133),T(840,417,159,61,51,0,!0)}a(1137,532,89,38,33,33,"device",1.8),a(1134,533,115,5,31,7,"steel",.8),a(1125,533,89,18,31,2,"metal",.7);for(let O of[541,555])l(1132,O,91,4.7,8,"ceramic",3.3),l(1132,O,99,4,.2,"coffee"),l(1133,O,111,1.2,5,"steel"),c(new Yn(2.5,.65,6,14),"ceramic",1132,O+4,95,0,Vt/2);for(let O of[1020,1074])a(O,518,79,34,2,1.25,"metal");P.kitchen(),a(1117,401,82,2,2,63,"metal"),i("Deck"),P.runner(Ze?885:822,-222,Ze?369:353,145,-.82,"weave");for(let O of[960,1185]){let Z=Ze?O:O-67;s("patio"+O,"\u041A\u0440\u0435\u0441\u043B\u043E \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0435"),o(Z-40,-190,80,80),P.terraceSeat(Z,O);for(let E of[Z-34,Z+34])for(let G of[-182,-115])l(E,G,-1,3,56,"oak");a(Z-38,-188,32,76,78,6,"oak",2),a(Z-34,-184,38,68,66,12,"linen",5),a(Z-36,-123,40,72,14,54,"upholstery",6,.13);for(let E of[Z-38,Z+32])a(E,-189,55,6,79,4,"oak",1)}s("coffee","\u0421\u0442\u043E\u043B\u0438\u043A \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0435");let Ae=Ze?1071:1004;o(Ae-31,-177,63,63),l(Ae,-146,0,13,38,"walnut",19),l(Ae,-146,38,32,4,"oak"),u(Ae,-146,42,7,27),P.coffee(Ae);for(let O of Ze?[694,1700]:[694])s("pot"+O,"\u041A\u0430\u0448\u043F\u043E"),u(O,-186,0,22,152),o(O-23,-209,46,46);return s(),(O,Z)=>{L(Z,O),O===0&&z(Z[5]),Ze&&O===3&&se(Z[5][0]),n(null)}}var{sin:or,cos:Ws,PI:Xs}=Math,di=k;var Kp={osb:[16777215,.86,240],drywall:[16777215,.94,240],screed:[12564911,.95,190],socket:[4540743,.74],cable:[3355954,.6],hotPipe:[13977129,.55],coldPipe:[1665961,.55],moss:[7570296,.85,135],plasterRose:[13213062,.86,140],pine:[4217171,.48],travertine:[14732726,.56,120],pool:[7771017,.28],seaGlass:[9939873,.25],pineFabric:[4612956,.94,56],honey:[13212248,.9,45],parchment:[16770748,.7],loom:[14993065,.94],weave:[14206643,.95],herbarium:[16775661,.9],abstract:[16774371,.91],frost:[14279135,.88],privacy:[14279135,.88],ember:[16742705,.6],top:[16645109,.86,250],roof:[3423036,.52,100,.32],clothes:[10658715,.8,53],hills:[16777215,.82],dunes:[16777215,.82],ivory:[16775402,.48],coffee:[3481105,.14],tile:[15657700,.36,220],basket:[13675899,.89,35],steel:[10658980,.29,70,.63],sageGlaze:[6387562,.22],amber:[8865316,.24],greenGlass:[3427408,.14,60,.26],pear:[10266946,.49],ochre:[14850085,.56],deck:[12095078,.65,190],oak:[15124120,.52,180],walnut:[9990734,.48,145],floor:[12887684,.49,201],paint:[16645109,.86,250],stone:[15131096,.39,218],rug:[14273974,.92,52],linen:[15854557,.88,46],sage:[8754050,.85,60],clay:[12942161,.89,64],upholstery:[14537403,.91,72],metal:[3619386,.28,80,.47],ceramic:[16776698,.26,100],led:[16770751,.32],device:[1382427,.18,60,.23],brass:[14064976,.32,60,.68],screen:[1317660,.17,100,.32],glass:[13492717,.09],black:[1382683,.6],mat:[6838088,.92,40],foliage:[5796408,.52],olive:[8689233,.52],cream:[15458509,.6],exterior:[11697230,.65,160],shade:[10049842,.77,135]};function Pu(r,e,t,n,i){n=Math.min(n,r*.49,e*.49,t*.49);let s=d=>Math.ceil(d/i)+(n?4:0),o=new It(r,e,t,s(r),s(e),s(t));if(!n)return o;let a=o.attributes.position,l=o.attributes.normal,c=new di,u=new di,f=new di(r/2,e/2,t/2);function h(d,g){let x=s(g*2),m=Math.round((d/g+1)*x*.5);return m<2?-g+n*m*.5:m>x-2?g-n*(x-m)*.5:(g-n)*((m-2)/(x-4)*2-1)}for(let d=0;d<a.count;d++){c.fromBufferAttribute(a,d);for(let g of["x","y","z"])c[g]=h(c[g],f[g]),u[g]=sn.clamp(c[g],n-f[g],f[g]-n);c.sub(u).normalize(),l.setXYZ(d,c.x,c.y,c.z),u.addScaledVector(c,n),a.setXYZ(d,u.x,u.y,u.z)}return o}function Iu(){if(hr.size)return;let r=Ec(),e=()=>{};Ru({...r,facade:e,layer:e,box:e,cyl:e,add:e,plant:e,vase:e,piping:e,curtain:e,books:e,pillow:e,blanket:e,rand:()=>.5,solid:(t,n,i)=>new It(t,n,i)}),r.finish()}function $p(r=!1,e=!1,t=null){let n=wn.furnished;(t||!n)&&Iu();let i=t?.cut&&!t.roof,s=!1,o=n?Ec():{owner:()=>null,block:()=>{},finish:()=>{}},a="";function l(L){r&&(a=L)}let c=null,u=!1,f=L=>{c=L},h=new Map,d=new Map,g=new ht,x=513,m=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296;function p(L,V,R,A,U,H=0,z=0,K=0){if(t){if(s&&!t.furn||!t.roof&&(a==="Roof"||a==="Canopy"||V==="top"))return;if(i){let Te=L.attributes.position,Pe=!1;for(let Ae=0;Ae<Te.count;Ae++)Te.getY(Ae)+U<115?Pe=!0:Te.setY(Ae,115-U);if(!Pe)return}}g.position.set(R-900,U,A-300),g.rotation.set(H,z,K,"YXZ"),g.updateMatrix();let{position:se,normal:le,uv:me}=L.attributes,ve=Kp[V]?.[2]||100,Ie=new di,Re=new di,ue=m();if(t&&V!=="osb"&&V!=="drywall")L.applyMatrix4(g.matrix);else if(["hills","dunes","herbarium","abstract","loom","weave"].includes(V)||V==="foliage"||V==="olive")L.applyMatrix4(g.matrix);else if(V!=="linen"&&V!=="upholstery"&&V!=="clay"&&V!=="sage"&&V!=="rug"&&V!=="mat"){L.applyMatrix4(g.matrix);for(let Te=0;Te<se.count;Te++){Ie.fromBufferAttribute(le,Te),Re.fromBufferAttribute(se,Te);let Pe=Math.abs(Ie.x)>.7?Re.z:Re.x,Ae=Math.abs(Ie.y)>.7?Re.z:Re.y;(V==="floor"||V==="deck"||V==="walnut"||V==="oak"&&U<0)&&([Pe,Ae]=[Ae,Pe]),me.setXY(Te,Pe/ve+(V==="oak"||V==="walnut"?ue:0),Ae/ve)}}else{L.computeBoundingBox();let Te=L.boundingBox.getSize(new di);for(let Pe=0;Pe<se.count;Pe++)if(Re.fromBufferAttribute(se,Pe),L.type==="BoxGeometry"){let Ae=L.groups.findIndex(Z=>Pe<=L.index.getX(Z.start+Z.count-2)),O=Math.floor(Ae/2);me.setXY(Pe,(O===0?Re.z:Re.x)/ve,(O===1?Re.z:Re.y)/ve)}else L.type==="SphereGeometry"?me.setXY(Pe,(Re.x+.25*Re.y)/ve,(Re.z+.19*Re.y)/ve):me.setXY(Pe,me.getX(Pe)*(Te.x+Te.y)/ve,me.getY(Pe)*(Te.z+Te.y)/ve);L.applyMatrix4(g.matrix)}if(L.userData.owner=o.owner(),L.userData.facade=c,u)return h.has(V)||h.set(V,[]),h.get(V).push(L),L;d.has(V)||d.set(V,[]);let _e=d.get(V);return(!_e.length||_e.at(-1).part!==a)&&_e.push({part:a,list:[]}),_e.at(-1).list.push(L),L}function y(L,V,R,A,U,H,z="cream",K=0,se=0,le=0,me=0){if(t)return i&&R>=115?void 0:p(Pu(A,H,U,Math.min(2,K),2e3),z,L+A/2,V+U/2,R+H/2,se,le,me);let ve=z==="deck"?20:z==="rug"?6:z==="stone"?7:Math.min(A,H,U)<3?20:8;return p(Pu(A,H,U,K,ve),z,L+A/2,V+U/2,R+H/2,se,le,me)}function v(L,V,R,A,U,H,z=A,K=0,se=0,le=1){let me=A<1.6?8:A<7?14:36;return p(new Mt(A,z,U,me,Math.ceil(U/9)).scale(1,1,le),H,L,V,R+U/2,K,0,se)}function _(L,V,R,A,U){let H=[];for(let K=0;K<48;K++){let se=K*Xs/24,le=me=>Math.sign(me)*Math.pow(Math.abs(me),.27);H.push(new di(le(Ws(se))*(A/2-.6),0,le(or(se))*(U/2-.6)))}let z=new rn(H,!0);p(new si(z,56,.36,6,!0),"upholstery",L,V,R)}function M(L,V,R,A,U,H){let z=[[0,0],[.65,0],[.86,.02],[1,.25],[.92,.56],[.46,.78],[.4,.85],[.4,1],[.31,1],[.29,.8],[0,.7]];p(new ri(z.map(([K,se])=>new we(A*K,U*se)),24),H,L,V,R)}function w(L,V,R,A,U){let H=[[0,0],[.66,0],[.71,.02],[.85,.21],[.94,.52],[1,.93],[1,1],[.91,1],[.91,.92],[0,.91]];if(p(new ri(H.map(([z,K])=>new we(z*A,U*.26*K)),42),"cream",L,V,R),v(L,V,R+U*.248,A*.893,.4,"mat"),U>100){for(let z=0;z<3;z++){let K=z*2.39+V*.01,se=U*(.68-z*.089),le=ve=>new di(or(K)*A*(.09+.57*ve*ve),se*ve,Ws(K)*A*(.09+.57*ve*ve)),me=new rn([le(0),le(.5),le(1)]);p(new si(me,15,.68,7),"walnut",L,V,R+U*.246);for(let ve=0;ve<12;ve++){let Ie=.21+ve*.071,Re=le(Ie),ue=K+ve*2.4,_e=(.9+m()*.45)*A*(1.28-.4*Ie),Te=Ie*.8+.11+m()*.4,Pe=new it(1,1,6,12),Ae=Pe.attributes.position;for(let O=0;O<Ae.count;O++){let Z=Ae.getY(O)+.5,E=Ae.getX(O),G=.59*_e*(.01+or(Xs*Z)**.78),Y=(.08*Math.abs(E)+.016*or(Z*17+ve)*E)*or(Xs*Z);Ae.setXYZ(O,G*E,_e*(Z*Te-.82*Z*Z+Y),_e*Z*(1.12-.46*Ie))}Pe.computeVertexNormals(),p(Pe,ve%4?"foliage":"olive",L+Re.x,V+Re.z,R+U*.246+Re.y,0,ue,.3*or(ue))}}return}for(let z=0;z<20;z++){let K=z*2.3999,se=(.5+m()*.45)*U,le=A*(.45+m()*.89),me=new it(1,1,4,9),ve=me.attributes.position;for(let Ie=0;Ie<ve.count;Ie++){let Re=.5+ve.getY(Ie),ue=ve.getX(Ie),_e=A*.78*(.02+Math.sin(Xs*Re)**.72);ve.setXYZ(Ie,_e*ue,se*(Re-.39*Re*Re+ue*ue*.1),le*Re*Re*1.35)}me.computeVertexNormals(),p(me,z%3?"foliage":"olive",L+or(K)*A*.23,V+Ws(K)*A*.23,R+U*.22,0,K)}}function T(L,V,R){for(let A=0;A<3;A++){let U=A*.102;y(L,V,R+A*3,20,27,3,["mat","clay","sage"][A],.2,0,U),y(L-.1,V+.2,R+A*3+.4,20.2,26.6,2.2,"cream",0,0,U)}}function P(L,V,R,A,U=!1){let H=new it(1,1,86,38),z=H.attributes.position;for(let K=0;K<z.count;K++){let se=z.getX(K),le=z.getY(K)+.5,me=se*R*(1.28-.35*le)+or(se*35+le*5)*.8;z.setXYZ(K,me,le*A+1.8+Ws(34*se)*.6,or(se*39+le*.65+Ws(se*13)*.53)*4.6+or(81*se-le)*1.27+Ws(11*se+le*2)*2.1+or(se*130+le*3)*.44)}H.computeVertexNormals(),p(H,"linen",L,V,0,0,U?-Xs/2:0);for(let K=-3;K<=3;K++)p(new Yn(2.35,.4,5,14),"brass",L+(U?0:5.7*K),V+(U?5.7*K:0),265.5,0,U?0:Xs/2)}let S=Ru({...o,level:wn,walls:t||!n?yi():hn,furnishing:()=>{s=!0},facade:f,layer:l,box:y,cyl:v,add:p,plant:w,vase:M,piping:_,curtain:P,books:T,solid:Pu,pillow:Wp,blanket:Xp,rand:m});o.finish();let b=new Set(t||!n?[]:[...Lr.values()].filter(L=>Xt[L.id]).map(L=>L.wall));u=!0;for(let L of b)S(L,fa(Xt,L));for(let L of d.values())for(let{list:V}of L)for(let R of V){let A=R.userData.owner;if(!A||!Xt[A.id])continue;let[U,H,z]=Ac(A,Xt[A.id]);R.translate(900,0,300).rotateY(-z*Math.PI/2).translate(U-900,0,H-300)}let D=new Et;D.scale.setScalar(.01);for(let[L,V]of d)for(let R of V){let{part:A}=R,U=e?R.list.filter(ve=>!ve.userData.owner):R.list;if(!U.length)continue;let[H,z,,K=0]=Kp[L],se=b.size?Hp(U,R===V[0]?h.get(L)||[]:[],b):$o(U);if(!se)continue;let le=new Dt({color:H,roughness:z,metalness:K});le.name=L,["foliage","olive","linen","clay","sage","rug","parchment"].includes(L)&&(le.side=vt),(L==="frost"||L==="privacy")&&Object.assign(le,{transparent:!0,opacity:L==="privacy"?.98:.77,depthWrite:!1}),L==="glass"&&Object.assign(le,{transparent:!0,opacity:.095,side:vt,depthWrite:!1}),L==="parchment"&&le.emissive.set(16763270).multiplyScalar(.48),L==="ember"&&le.emissive.set(16732432).multiplyScalar(5),L==="led"&&le.emissive.set(16767900).multiplyScalar(3);let me=new et(se,le);me.castShadow=me.receiveShadow=L!=="glass",me.name=A,D.add(me)}return D}var[Zn,Qt]=Dr.map(({id:r,rect:e})=>{let[t,n,i,s]=Ph(e).map(Math.round);return{id:r,x:t,z:n,w:i,d:s,walls:[[0,0,i,20],[0,20,20,s-40],[i-20,20,20,s-40]],objects:[],doors:[],rooms:[]}});Qt.facades=[[[480,240,92,205,"glass"]],[[66,128,133,194,"frost"],[217,172,0,207],[406,182,2,207,"glass"],[606,128,133,194,"frost"]]];Zn.facades=[[],[[43,344,0,207]]];Qt.walls.push([0,440,217,20],[389,440,411,20],[208,20,10,128],[208,228,10,212],[218,250,96,10],[398,250,37,10],[425,20,10,230],[584,305,10,135],[594,305,26,10],[700,305,80,10]);Qt.doors.push([217,456,86,"entry"],[389,456,-86,"entry"],[213,228,-80,"steam"],[314,255,84,"wash"],[620,310,80,"wc"]);Qt.objects.push([21,21,74,222,"bench"],[95,62,33,160,"step"],[95,21,111,41,"bench"],[89,262,72,72,"stove"],[25,373,60,56,"tub"],[221,24,95,96,"drain"],[316,21,2,82,"screen"],[387,35,37,99,"bench"],[221,262,80,38,"bench"],[462,22,244,77,"sofa"],[462,99,77,75,"sofa"],[555,126,116,60,"table"],[728,99,50,175,"tea"],[596,387,38,51,"basin"],[713,355,66,40,"toilet"]);Zn.walls.push([0,520,43,20],[387,520,43,20]);Zn.doors.push([43,536,172,"gate"],[387,536,-172,"gate"]);Zn.objects.push([21,30,51,234,"rack"],[94,21,241,54,"rack"],[374,44,35,188,"tools"],[40,294,74,151,"mower"],[22,279,12,190,"rail"],...[242,298,354].map((r,e)=>[r-25,277+e%2*23,50,181,"bike"]));var mc=[Qt,Zn],wv=r=>r[4]!=="drain",GT=mc.flatMap(r=>[...r.walls,...r.objects.filter(wv)].map(([e,t,n,i])=>[r.x+e,r.z+t,n,i])),WT=(r,e)=>mc.find(t=>r>=t.x&&r<=t.x+t.w&&e>=t.z&&e<=t.z+t.d),Qp=[];function pi(r,e,t,n,i,s,o,a,l){let c=24+Qp.length,u=[r.x+n,r.z+i,Math.atan2(s-n,i-o)*180/Math.PI,a],f={id:c,key:e,name:t,view:u,area:l};r.rooms.push(f),Qp.push(f)}var Ji=(r,e)=>r*e/1e4;pi(Qt,"lounge","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043E\u0442\u0434\u044B\u0445\u0430",473,308,600,116,-.18,Ji(345,420)+Ji(217,180)-Ji(196,135));pi(Qt,"wash","\u0414\u0443\u0448\u0435\u0432\u0430\u044F",365,221,291,54,-.27,Ji(207,230));pi(Qt,"steam","\u041F\u0430\u0440\u043D\u0430\u044F",173,247,72,103,-.24,Ji(188,420));pi(Qt,"heater","\u041A\u0430\u043C\u0435\u043D\u043A\u0430",163,139,112,318,-.37);pi(Qt,"wc","\u0421\u0430\u043D\u0443\u0437\u0435\u043B \u0431\u0430\u043D\u0438",650,331,707,413,-.56,Ji(186,125));pi(Zn,"storage","\u0425\u043E\u0437\u0431\u043B\u043E\u043A",186,518,210,218,-.27,Ji(390,500));pi(Zn,"bikes","\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u044B",133,179,308,397,-.32);pi(Zn,"tools","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C",177,280,170,57,-.2);function XT(r,e,t){return e-=r.x,t-=r.z,r===Zn?r.rooms[0]:r.rooms[e<213?2:e<430&&t<255?1:e>589&&t>310?4:0]}function bv(){let r=[];for(let[e,t,n,i,s,o]of yi()){let a=e==="x",l=a?t:n,c=l;for(let[u,f]of[...o,[l+i,0]])u>c&&r.push([a?"z":"x",(a?n:t)+s/2,c+1,u-1]),c=u+f}return r}function Lu(r,e,t,n,i,s,o){let a=n-r[t];if(!a||(a>0?e.min[t]<=n:e.max[t]>=n))return!1;for(let l of[e.min[t],e.max[t]]){let c=a/(l-r[t]);if(r[i]+c*(e.min[i]-r[i])<s||r[i]+c*(e.max[i]-r[i])>o)return!1}return!0}function Tv(r,e,t,n){if(r.y>270&&n&&Lu(r,e,"y",271.5,"x",Rt,In)&&Lu(r,e,"y",271.5,"z",0,600))return!0;if(r.y<=0||r.y>=270)return!1;for(let[i,s,o,a]of t)if(Lu(r,e,i,s,i==="x"?"z":"x",o,a))return!0;return!1}var Du=[0,365,610,945,1190,1490,1800],mi=[];for(let r=0;r<6;r++)for(let e of[!1,!0]){let t=r===2||r===3||r===5?405:285;mi.push(new qn(new k(Du[r],0,e?t:0),new k(Du[r+1],270,e?600:t)))}function Av(r,e,t){if(r<0||r>1800||t<0||t>600||e<0||e>270)return 0;let n=0;for(;n<10&&r>=Du[n/2+1];)n+=2;return n+(t<mi[n].max.z?1:2)}function JT(r){for(let e of[...r.children]){let{geometry:t,material:n}=e;if(e.name||n.transparent||!t.index||t.index.count<24e3||["floor","top","roof","exterior","shade"].includes(n.name))continue;let i=t.attributes.position,s=t.index.array,o=new Uint8Array(i.count),a=new Uint32Array(mi.length+1);for(let f=0;f<i.count;f++)o[f]=Av(i.getX(f)+900,i.getY(f),i.getZ(f)+300);let l=new Uint8Array(s.length/3);for(let f=0,h=0;f<s.length;f+=3,h++){let d=o[s[f]],g=d===o[s[f+1]]&&d===o[s[f+2]]?d:0;l[h]=g,a[g]+=3}for(let f=1;f<a.length;f++)a[f]<9e3&&(a[0]+=a[f],a[f]=0);if(a[0]===s.length)continue;let c=Array.from(a,f=>f?new s.constructor(f):null),u=new Uint32Array(a.length);for(let f=0,h=0;f<s.length;f+=3,h++){let d=a[l[h]]?l[h]:0,g=c[d],x=u[d];g[x]=s[f],g[x+1]=s[f+1],g[x+2]=s[f+2],u[d]+=3}r.remove(e);for(let[f,h]of c.entries()){if(!h)continue;let d=new rt;for(let[x,m]of Object.entries(t.attributes))d.setAttribute(x,m);d.setIndex(new lt(h,1));let g=new et(d,n);if(g.castShadow=e.castShadow,g.receiveShadow=e.receiveShadow,f){let x=mi[f-1].clone().translate(new k(-900,0,-300));d.boundingBox=x,d.boundingSphere=x.getBoundingSphere(new yr),g.layers.set(f+1)}r.add(g)}t.dispose()}}function KT(r,e,t=()=>!0,n){let i=bv(),s=new k,o=(1<<mi.length)-1<<2,a=r.children.find(h=>h.isDirectionalLight);a&&(a.shadow.camera.layers.mask|=o);let l=new je,c=new Gr,u=new je().makeTranslation(-900,0,-300),f;return r.onBeforeRender=(h,d,g)=>{if(g.layers.mask|=o,n&&g.layers.enable(n.layer),!f||!g.isPerspectiveCamera||h.isWebGLRenderer&&h.shadowMap.needsUpdate)return;l.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),l.multiply(e.matrixWorld).multiply(u),c.setFromProjectionMatrix(l,g.coordinateSystem),s.setFromMatrixPosition(g.matrixWorld),e.worldToLocal(s),s.x+=900,s.z+=300,n&&n.check(g,c,s,g===f,i);let x=t();for(let m=0;m<mi.length;m++)(!c.intersectsBox(mi[m])||g===f&&Tv(s,mi[m],i,x))&&g.layers.disable(m+2)},h=>{f=h}}function em(r=2){let e=new it(1,1,r,2),{position:t,normal:n}=e.attributes,i=new k;for(let s=0;s<t.count;s++){let o=t.getX(s),a=t.getY(s);t.setZ(s,-.38*(o*o+a*a)),i.set(2*o,2*a,.63).normalize(),n.setXYZ(s,i.x,i.y,i.z)}return e}function eA(r){let e=[],t=em(),n=em(1),i=new je,s=new Fe;for(let a of[...r.children]){if(!a.isInstancedMesh||!["Foliage","Understory","Blooms","Pebbles"].includes(a.name))continue;let l=a.name==="Foliage"&&a.material.map,c=new Map;for(let u=0;u<a.count;u++){let f=a.instanceMatrix.array,h=f[u*16+12],d=f[u*16+14],g=!!l&&(Math.abs(h)>40||Math.abs(d)>45),x=g?64:l?36:26,m=[g,Math.floor(h/x),Math.floor(d/x)].join("/");c.has(m)||c.set(m,{far:g,ids:[]}),c.get(m).ids.push(u)}for(let{far:u,ids:f}of c.values()){let h=new nn(a.geometry,a.material,Math.max(1001,f.length));h.count=f.length,h.name=a.name,h.castShadow=a.castShadow,h.receiveShadow=a.receiveShadow,h.renderOrder=a.renderOrder,f.forEach((d,g)=>{a.getMatrixAt(d,i),h.setMatrixAt(g,i),a.instanceColor&&(a.getColorAt(d,s),h.setColorAt(g,s))}),h.computeBoundingSphere(),h.boundingSphere.radius+=.25,u&&e.push([h,a.geometry]),r.add(h)}r.remove(a),a.dispose()}let o=null;return(a,l=!1)=>{let c=l?n:a?null:t;if(o!==c){o=c;for(let[u,f]of e)u.geometry=c??f}}}var jn=Uint8Array,qs=Uint16Array,Ev=Int32Array,tm=new jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),nm=new jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Cv=new jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),rm=function(r,e){for(var t=new qs(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new Ev(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},im=rm(tm,2),sm=im.b,Rv=im.r;sm[28]=258,Rv[258]=28;var om=rm(nm,0),Pv=om.b,nA=om.r,Nu=new qs(32768);for(ct=0;ct<32768;++ct)qr=(ct&43690)>>1|(ct&21845)<<1,qr=(qr&52428)>>2|(qr&13107)<<2,qr=(qr&61680)>>4|(qr&3855)<<4,Nu[ct]=((qr&65280)>>8|(qr&255)<<8)>>1;var qr,ct,Qo=(function(r,e,t){for(var n=r.length,i=0,s=new qs(e);i<n;++i)r[i]&&++s[r[i]-1];var o=new qs(e);for(i=1;i<e;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(t){a=new qs(1<<e);var l=15-e;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],u=e-r[i],f=o[r[i]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)a[Nu[f]>>l]=c}else for(a=new qs(n),i=0;i<n;++i)r[i]&&(a[i]=Nu[o[r[i]-1]++]>>15-r[i]);return a}),ea=new jn(288);for(ct=0;ct<144;++ct)ea[ct]=8;var ct;for(ct=144;ct<256;++ct)ea[ct]=9;var ct;for(ct=256;ct<280;++ct)ea[ct]=7;var ct;for(ct=280;ct<288;++ct)ea[ct]=8;var ct,am=new jn(32);for(ct=0;ct<32;++ct)am[ct]=5;var ct;var Iv=Qo(ea,9,1);var Lv=Qo(am,5,1),Uu=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},ar=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},Fu=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},Dv=function(r){return(r+7)/8|0},Uv=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new jn(r.subarray(e,t))};var Fv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Yr=function(r,e,t){var n=new Error(e||Fv[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Yr),!t)throw n;return n},Nv=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new jn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new jn(i*3));var c=function(O){var Z=t.length;if(O>Z){var E=new jn(Math.max(Z*2,O));E.set(t),t=E}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,g=e.d,x=e.m,m=e.n,p=i*8;do{if(!d){u=ar(r,f,1);var y=ar(r,f+1,3);if(f+=3,y)if(y==1)d=Iv,g=Lv,x=9,m=5;else if(y==2){var w=ar(r,f,31)+257,T=ar(r,f+10,15)+4,P=w+ar(r,f+5,31)+1;f+=14;for(var S=new jn(P),b=new jn(19),D=0;D<T;++D)b[Cv[D]]=ar(r,f+D*3,7);f+=T*3;for(var L=Uu(b),V=(1<<L)-1,R=Qo(b,L,1),D=0;D<P;){var A=R[ar(r,f,V)];f+=A&15;var v=A>>4;if(v<16)S[D++]=v;else{var U=0,H=0;for(v==16?(H=3+ar(r,f,3),f+=2,U=S[D-1]):v==17?(H=3+ar(r,f,7),f+=3):v==18&&(H=11+ar(r,f,127),f+=7);H--;)S[D++]=U}}var z=S.subarray(0,w),K=S.subarray(w);x=Uu(z),m=Uu(K),d=Qo(z,x,1),g=Qo(K,m,1)}else Yr(1);else{var v=Dv(f)+4,_=r[v-4]|r[v-3]<<8,M=v+_;if(M>i){l&&Yr(0);break}a&&c(h+_),t.set(r.subarray(v,M),h),e.b=h+=_,e.p=f=M*8,e.f=u;continue}if(f>p){l&&Yr(0);break}}a&&c(h+131072);for(var se=(1<<x)-1,le=(1<<m)-1,me=f;;me=f){var U=d[Fu(r,f)&se],ve=U>>4;if(f+=U&15,f>p){l&&Yr(0);break}if(U||Yr(2),ve<256)t[h++]=ve;else if(ve==256){me=f,d=null;break}else{var Ie=ve-254;if(ve>264){var D=ve-257,Re=tm[D];Ie=ar(r,f,(1<<Re)-1)+sm[D],f+=Re}var ue=g[Fu(r,f)&le],_e=ue>>4;ue||Yr(3),f+=ue&15;var K=Pv[_e];if(_e>3){var Re=nm[_e];K+=Fu(r,f)&(1<<Re)-1,f+=Re}if(f>p){l&&Yr(0);break}a&&c(h+131072);var Te=h+Ie;if(h<K){var Pe=s-K,Ae=Math.min(K,Te);for(Pe+h<0&&Yr(3);h<Ae;++h)t[h]=n[Pe+h]}for(;h<Te;++h)t[h]=t[h-K]}}e.l=d,e.p=me,e.b=h,e.f=u,d&&(u=1,e.m=x,e.d=g,e.n=m)}while(!u);return h!=t.length&&o?Uv(t,0,h):t.subarray(0,h)};var Bv=new jn(0);function lm(r,e){return Nv(r,{i:2},e&&e.out,e&&e.dictionary)}var Ov=typeof TextDecoder<"u"&&new TextDecoder,kv=0;try{Ov.decode(Bv,{stream:!0}),kv=1}catch{}function Bu(r){let e=r[0]==="!",t=e?r.slice(1):r,n;if(Uint8Array.fromBase64)n=Uint8Array.fromBase64(t);else{let s=atob(t);n=new Uint8Array(s.length);for(let o=0;o<s.length;o++)n[o]=s.charCodeAt(o)}if(!e)return n;let i=lm(n);for(let s=3;s<i.length;s++)i[s]+=i[s-3];return i}var zv={108:()=>import("./indirect-BPC6OMUL.js"),36:()=>import("./starter-indirect-OXSEVYXC.js"),left:()=>import("./left-indirect-Z5BYELQC.js"),right:()=>import("./right-indirect-VQ3HS4YD.js")},Vv={108:()=>import("./shell-XVNTRCZZ.js"),36:()=>import("./starter-shell-GFVJ63R7.js"),left:()=>import("./left-shell-7P3XTRVD.js"),right:()=>import("./right-shell-CU4WAZ3N.js")},Ki={},Ou,ku;async function fA(){Ou??=Promise.all([import("./materials-OWGRAG4A.js"),import("./surfaces-C5YWC4YM.js"),zv[fr]()]).then(([r,e,t])=>{Ki.textures={...e.default,...r.default},Ki.light=Bu(t.default)}).catch(r=>{throw Ou=null,r}),Iu(),Object.keys(Xt).length&&(ku??=Vv[fr]().then(({default:r})=>{Ki.shell=Object.fromEntries(Object.entries(r).map(([e,t])=>[e,Bu(t)]))}).catch(r=>{throw ku=null,r})),await Promise.all([Ou,ku])}var ta=new k;function Jn(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;ta.copy(e),ta[n]=0,ta.normalize();let c=.5*o/(o+a),u=1-ta.angleTo(r)/l;return Math.sign(ta[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Er=class r extends It{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,x=new k,m=.5/o;for(let p=0,y=0;p<f.length;p+=3,y+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[y+0]=Jn(x,c,"z","y",s,n),d[y+1]=1-Jn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Jn(x,c,"z","y",s,n),d[y+1]=1-Jn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[y+0]=1-Jn(x,c,"x","z",s,e),d[y+1]=Jn(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Jn(x,c,"x","z",s,e),d[y+1]=1-Jn(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[y+0]=1-Jn(x,c,"x","y",s,e),d[y+1]=1-Jn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[y+0]=Jn(x,c,"x","y",s,e),d[y+1]=1-Jn(x,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Cn=Math.PI,Ke=2436140,Hv=11832152,Kt=6909545,an=15657176,ln=14726532,Ys=16109985,vn=12551766,Cr=7701880,gc=12080176,Gv=new It,Wv=new Mt(.5,.5,1,24),cm=new tr(.5,1),Xv=new Er(1,1,1,2,.1),fm={wood:["oak_veneer_01",[1.42,1.9,2.7]],linen:["rough_linen",[1.55,1.42,1.26]],stone:["marble_01",[1.24,1.24,1.22]],paint:["white_plaster_02",[1.18,1.18,1.18]]};function um(r,e){let t=new Map,n=new ht,i=new k,s=i.clone(),o=new Ye,a=new Fe;function l(g,x,m,p,y,v,_,M,w,T){t.has(x)||t.set(x,{pos:[],normal:[],uv:[],rgb:[],idx:[]});let P=t.get(x),S=P.pos.length/3,{position:b,normal:D}=g.attributes;n.position.set(p,y,v),n.scale.set(_,M,w),T?.isQuaternion?n.quaternion.copy(T):n.rotation.set(...T||[0,0,0]),n.updateMatrix(),o.getNormalMatrix(n.matrix),a.setHex(m);for(let L=0;L<b.count;L++){i.fromBufferAttribute(b,L).applyMatrix4(n.matrix),s.fromBufferAttribute(D,L).applyMatrix3(o).normalize(),P.pos.push(i.x,i.y,i.z),P.normal.push(s.x,s.y,s.z);let V=Math.abs(s.y)>.65,R=!V&&Math.abs(s.x)>Math.abs(s.z)?i.z:i.x,A=V?i.z:i.y,U=V?w>_:M>Math.max(_,w);P.uv.push((U?R:A)/133,(U?A:R)/218);let H=x==="lit"?1:(.83+.17*s.y)*(.74+.26*Math.min(1,Math.max(0,i.y)/44));P.rgb.push(a.r*H,a.g*H,a.b*H),g.index||P.idx.push(S+L)}if(g.index)for(let L of g.index.array)P.idx.push(S+L)}let c=(...g)=>l(Gv,...g),u=(...g)=>l(Wv,...g),f=(...g)=>l(Xv,...g);function h(g,x,m,p,y="metal"){let v=new k(...x),_=new k(...m).sub(v),M=_.length();u(y,g,...v.addScaledVector(_,.5).toArray(),p,M,p,new Pt().setFromUnitVectors(new k(0,1,0),_.normalize()))}function d(){for(let[g,x]of t){let m=new rt;for(let[v,_,M]of[["position",x.pos,3],["normal",x.normal,3],["uv",x.uv,2],["color",x.rgb,3]])m.setAttribute(v,new Ve(_,M));m.setIndex(x.idx);let p=new Dt({vertexColors:!0,roughness:.8});if(p.name="annex-"+g,fm[g]){let[v,_]=fm[g];p.map=e(v+"_diff_1k.jpg"),p.normalMap=e(v+"_nor_gl_1k.jpg",!1),p.normalScale.setScalar(.32),p.color.fromArray(_)}g==="ceramic"&&(p.roughness=.26),g==="metal"&&Object.assign(p,{metalness:.38,roughness:.48}),g==="glass"&&Object.assign(p,{opacity:.19,transparent:!0,depthWrite:!1,roughness:.14,metalness:.3}),g==="lit"&&p.emissive.set(16760691).multiplyScalar(2.6),g==="coal"&&p.emissive.set(16730634).multiplyScalar(1.7),g==="frost"&&p.emissive.set(16770758).multiplyScalar(.31);let y=new et(m,p);y.castShadow=g!=="glass",y.receiveShadow=!0,r.add(y)}}return{shape:l,box:c,disc:u,rod:h,soft:f,finish:d}}function qv(r,{box:e,disc:t}){let{w:n,d:i}=r,s=r===Qt;e("paint",5852741,n/2,-8.5,i/2,n,16,i),e("wood",10054730,n/2,226,i/2,n,6,i);for(let h=20;h<n-20;h+=12)e("wood",s?ln:Ys,h+6,222,i/2,11.67,2,i-40);let o=s?13:7,a=s?7:9,l=(n-40)/o,c=(i-40)/a;for(let h=0;h<o;h++)for(let d=0;d<a;d++)e("stone",s?h<7?9471609:12760481:10000786,20+l*(h+.5),-.34,20+c*(d+.5),l-.34,.68,c-.34);let u=(h,d,g,x,m=0,p=224)=>e("paint",s?15655371:14275518,h+g/2,m+p/2,d+x/2,g,p,x);for(let[h,d,g,x]of r.walls)d===0||d===i-20||(u(h,d,g,x),e("wood",8741698,h+g/2,4,d+x/2,g+1,8,x+1));function f(h,d){let g=0,x=h===0?-.8:i+.8;function m(p,y,v,_){if(y<=0||_<=0)return;u(p,h,y,20,v,_);let M=Math.ceil(y/14.5),w=y/M;for(let T=0;T<M;T++)e("wood",[vn,12158289,13078875][T%3],p+(T+.5)*w,v+_/2-(v?0:8),x,w-.48,_+(v?0:16),2)}for(let[p,y,v,_,M]of d){m(g,p-g,0,224),m(p,y,0,v),m(p,y,_,224-_);let w=h+10,T=_-v;for(let P of[p,p+y])e("metal",Ke,P,v+T/2,w,4,T,24);e("metal",Ke,p+y/2,_,w,y,4,24),M&&(e(M,11322556,p+y/2,v+T/2,w,y-2,T,1),e("wood",ln,p+y/2,v,w,y+6,4,28),y>140&&e("metal",Ke,p+y/2,v+T/2,w,4,T,6)),g=p+y}m(g,n-g,0,224)}f(0,r.facades[0]),f(i-20,r.facades[1]);for(let[h,d,g,x]of r.doors){if(["gate","entry"].includes(x))continue;let m=x==="steam",p=g/2,y=Math.abs(g);u(m?h-5:h+p-y/2,m?d+p-y/2:d-5,m?10:y,m?y:10,203,21);for(let v of[0,g])e("wood",vn,h+(m?0:v),102,d+(m?v:0),m?13:3,204,m?3:13);e("wood",vn,h+(m?0:p),204,d+(m?p:0),m?13:y,4,m?y:13)}for(let[h,d]of s?[[328,339],[554,218],[671,368],[325,112],[693,163]]:[])t("metal",Ke,h,220,d,13,2,13),t("lit",an,h,218.8,d,10,1,10)}function Yv(r,e,t,n){let[i,s,o,a]=e,l=new Et,c=Math.sign(o),u=Math.abs(o),f=a==="steam"||a==="wash"||a==="wc"?201:205;l.position.set(i,0,s),a==="steam"&&(l.rotation.y=-Cn/2),t.add(l);let{box:h,finish:d}=um(l,n),g=a==="gate"||a==="entry",x=a==="gate",m=a==="steam",p=o/2;if(g){let y=x?13:7,v=u/y;for(let _=0;_<y;_++){let M=c*(_+.5)*v;for(let[w,T]of[[70,138],[198,14]])h("wood",x?9986879:vn,M,w,0,v-.32,T,5)}for(let _ of[140,190])h("metal",Ke,p,_,0,u,5,6);h("glass",11189697,p,165,0,u,49,1);for(let _=0;_<=(x?3:1);_++)h("metal",Ke,o*_/(x?3:1),165,0,4,54,6);for(let _ of[29,116,195])h("metal",Ke,c*18,_,3.8,36,5,2)}else h(m?"glass":"wood",m?7757904:ln,p,f/2+1,0,u-2,f,m?1:4);for(let y of[-1,1]){let v=o-c*10;h(m?"wood":"metal",m?Ys:Ke,v,100,y*7,3,g?34:24,3);for(let _ of[91,109])h("metal",Ke,v,_,y*3.5,2,2,7)}d(),l.name="Door-"+a,l.userData.portal={x:r.x+i,z:r.z+s,width:o,type:a}}function xA(r){let e=[];r.traverse(n=>{n.userData.portal&&e.push(n)});let t;return(n,i,s=performance.now())=>{let o=!1,a=t===void 0?1:Math.min(.12,(s-t)/1e3);t=s;for(let l of e){let{x:c,z:u,width:f,type:h}=l.userData.portal,d=h==="steam",g=h==="gate"||h==="entry",x=d?i-u:n-c,m=(d?n-c:i-u)*(h==="wc"?-1:1),p=g?Math.abs(x-f)-Math.abs(f):Math.abs(x-f/2)-Math.abs(f/2),y=Math.hypot(Math.max(0,p)*2.1,Math.max(-m,m-Math.abs(f))),v=g?104:48,_=y<v?1:0,M=l.userData.a??0,w=Math.max(1-sn.smoothstep(y,15,v),sn.clamp(_,M-a*2.7,M+a*3.4));w!==_&&(o=!0),l.userData.a=w;let T=(d||h==="wc"?1:-1)*Math.sign(f);l.rotation.y=(d?-Cn/2:0)+T*w*Cn/2}return o}}function Zv({box:r,disc:e,rod:t,soft:n,shape:i}){for(let s=0;s<35;s++){let o=26+s*12,a=[ln,13869939,14462588,14924170][s%4];r("wood",a,21,111,o,2,220,11.67),(o<148||o>228)&&r("wood",a,207,111,o,2,220,11.65)}for(let s=0;s<16;s++){let o=25.875+s*11.75;r("wood",ln,o,111,21,11.44,220,2),(o<66||o>194)&&r("wood",ln,o,111,439,11.44,220,2)}for(let s of[114,126,138])r("wood",Ys,25,s,134,4,10,218),r("wood",Ys,115,s,25,178,10,4);for(let s of[82,144])r("lit",an,23.5,s,134,1.9,1.6,216);for(let[s,o,a,l,c]of Qt.objects.filter(u=>["bench","step"].includes(u[4]))){let u=c==="step"?44:s<208?89:46,f=a<l,h=Math.floor(Math.min(a,l)/9),d=Math.min(a,l)/h;for(let g=0;g<h;g++)r("wood",Ys,s+(f?d*(g+.5):a/2),u-2,o+(f?l/2:d*(g+.5)),f?d-.8:a-1,4,f?l-1:d-.8);for(let g of[s+6,s+a-6])for(let x of[o+7,o+l-7])r("wood",vn,g,u/2-2,x,5,u-4,5);for(let g of[u-10,u-22])r("wood",ln,s+(f?a-2:a/2),g,o+(f?l/2:l-2),f?3:a,10,f?l:3);r("lit",an,s+a-5,u-16,o+l/2,1.5,2,l-7)}r("stone",6118486,125,1,298,80,2,80),r("metal",Ke,125,36,298,54,68,54);for(let s=0;s<15;s++)for(let o of[97,153])r("metal",Kt,o,43,274+s*3.4,1.6,56,1.3);e("metal",Ke,125,152,298,15,160,15),e("metal",Kt,125,218,298,29,6,29);for(let s=0;s<48;s++){let o=10+16*(s*.618%1);i(cm,"paint",[3421746,5461331,7763052][s%3],125+o*Math.sin(s*2.4),75+Math.sin(s)*4,298+o*Math.cos(s*2.4),13,12,16,[s,s*.62,0])}r("metal",Kt,125,33,270,43,39,4),r("metal",2104341,125,33,267,36,30,3);for(let s=0;s<10;s++)i(cm,"coal",gc,111+s*3,22+Math.sin(s)*2,265,5,4,3);for(let s=0;s<3;s++)t(6832945,[112,24+4*s,264],[137,25+5*s,264],3,"wood");for(let s=0;s<7;s++)r("metal",Ke,111+s*4.6,24,263,.8,11,1);r("glass",Ke,125,33,262,35,29,1),r("metal",Hv,146,34,265,2,23,3),e("wood",vn,56,18,402,46,36,46);for(let s of[6,30])e("metal",Ke,56,s,402,47,3,47);e("metal",6378044,56,36.4,402,41,1,41),t(Ys,[49,35,402],[74,71,390],3,"wood");for(let s of[218.8,424.2])for(let o=0;o<4;o++)for(let[a,l]of s<300?[[20,64],[84,64],[228,22]]:[[20,58],[78,57],[135,57],[192,58]])r("stone",12037789,s,o*55+28,a+l/2,1.6,54.7,l-.3);for(let s=0;s<4;s++)for(let o=0;o<4;o++)r("stone",12037789,244+s*51.5,28+o*55,20.8,51.25,54.7,1.6);r("metal",Ke,271,.5,39,78,1,6),r("glass",10268326,317,102,62,1,204,82);for(let s of[2,204])r("metal",Ke,317,s,62,2,2,82);r("metal",Ke,317,102,103,2,205,2),r("metal",Ke,269,101,28,34,6,9),t(Ke,[269,103,27],[269,204,27],2.7),t(Ke,[269,204,27],[269,204,70],2.7),e("metal",Ke,269,201,70,30,3,30);for(let s=0;s<3;s++)e("metal",s===1?Cr:8739127,345+s*13,120,31,8,21,8),e("metal",Ke,345+s*13,132,31,4,4,4);r("wood",ln,358,108,31,58,4,17);for(let s of[402,406,410])n("linen",an,s,50+(s-402)*2,72,29,8,49);for(let s of[151,192])r("metal",Ke,419,163,s,10,3,4),n("linen",s===151?Cr:an,416,128,s,6,74,32);for(let s=0;s<4;s++){let o=231+s*19;r("metal",Ke,o,162,265,3,6,9),s<2&&n("linen",s?Cr:an,o,124,269,16,79,9)}r("wood",vn,417,116,261,34,173,3),r("metal",11056558,417,116,263,30,168,2),r("linen",11839119,588,.64,142,232,1.2,165);for(let s of[-1,1])for(let o=0;o<3;o++)r("linen",6641997,588,1.3,142+s*(77-3*o),228,.3,1.3);for(let[s,o,a,l]of Qt.objects.filter(c=>c[4]==="sofa")){r("wood",vn,s+a/2,18,o+l/2,a,22,l),r("wood",4667437,s+a/2,4,o+l/2,a-9,8,l-9);let c=a>150?3:1;for(let u=0;u<c;u++)n("linen",Cr,s+(u+.5)*a/c,37,o+l/2,a/c-1,19,l-1)}for(let s=0;s<3;s++)n("linen",Cr,503+s*81,60,35,80,56,19,[-.11,0,0]);n("linen",Cr,473,56,108,19,55,132),n("linen",Cr,697,47,62,18,42,72);for(let[s,o]of[504,551,664].entries())n("linen",[an,12285001,an][s],o,65,57,43,42,19,[-.23,.14,s===1?.26:-.14]);n("wood",ln,613,45,156,116,6,60);for(let s of[567,659])for(let o of[136,176])r("metal",Ke,s,23,o,4,43,4);e("wood",vn,610,49,155,44,2,44);for(let s of[598,622])for(let o of[147,163])e("paint",an,s,54,o,9,8,9),e("paint",5387306,s,58.1,o,7,1,7);for(let s of[477,721])for(let o=0;o<7;o++)r("linen",an,s+o*3,111,29+Math.sin(o*3.8)*3,5,213,5);for(let s of[84,92])r("wood",ln,600,s,22,244,3,6);r("wood",vn,755,45,186,48,88,174);for(let s=0;s<4;s++)r("wood",ln,730,46,121+s*43.5,3,82,42.6);r("stone",an,754,91,186,52,5,176);for(let s of[146,182]){r("wood",ln,766,s,182,28,4,156);for(let o=0;o<6;o++)e("paint",o%2?an:Cr,764,s+8,124+o*14,10,12,10);for(let o of[225,248])e("wood",vn,765,s+11,o,17,18,17)}e("metal",Ke,748,105,155,22,24,22),e("wood",vn,748,119,155,15,4,15),e("paint",Cr,749,105,236,16,23,16);for(let s=0;s<6;s++)t(5665873,[749,116,236],[748+Math.sin(s)*14,130+s*3,236+Math.cos(s)*20],1),n("paint",5601106,748+Math.sin(s)*14,130+s*3,236+Math.cos(s)*20,9,17,4,[s,0,s]);e("metal",Ke,613,199,156,1,43,1),e("lit",an,613,172,156,22,9,22);for(let s=0;s<10;s++)e("wood",vn,613,170+s*2,156,46-s*3,1.6,46-s*3);r("wood",ln,766,61,377,27,122,122),n("ceramic",15986663,743,33,375,32,28,37),e("ceramic",15986663,731,34,375,40,26,37),e("ceramic",16777215,733,49,375,44,4,38),r("ceramic",16777215,745,49,375,23,4,38),r("metal",Ke,752,101,375,2,15,24),r("wood",ln,614,57,414,36,54,48),n("ceramic",an,614,87,414,38,12,49),n("ceramic",13749702,614,93,414,27,2,38),e("metal",Kt,614,94,414,4,1,4),t(Ke,[601,94,414],[601,111,414],2.7),t(Ke,[601,111,414],[615,111,414],2.7),e("metal",11322047,596,151,408,52,3,52,[0,0,Cn/2])}function jv({box:r,disc:e,rod:t,soft:n,shape:i}){for(let l of[115,315])for(let c of[136,397])r("metal",Kt,l,218,c,13,5,148),r("lit",an,l,214,c,10,3,144);let s=[6913908,12818789,11120292,12760995,5858399];for(let[l,c,u,f]of Zn.objects.filter(h=>h[4]==="rack")){let h=u<f;for(let d of[l+2,l+u-2])for(let g of[c+2,c+f-2])r("metal",Ke,d,105,g,4,210,4);for(let[d,g]of[10,61,108,155,201].entries()){if(r("wood",ln,l+u/2,g,c+f/2,u,4,f),r("metal",Kt,l+(h?u:u/2),g-2,c+(h?f/2:f),h?2:u,5,h?f:2),d===4)continue;let x=d===0?4:d+4,m=(h?f:u)/x;for(let p=0;p<x;p++){let y=l+(h?u/2:(p+.5)*m),v=c+(h?(p+.5)*m:f/2),_=d===0?39:28+Math.sin(p*12+d)*6,M=h?42:m-6,w=h?m-6:42,T=s[(p+2*d)%5];n("paint",T,y,g+_/2+2,v,M,_,w),r("metal",T,y,g+_+3,v,M+2,3,w+2),r("metal",Ke,y+(h?21:0),g+_-5,v+(h?0:21),h?1:14,4,h?14:1),r("paint",an,y+(h?21:0),g+11,v+(h?0:21),h?1:16,7,h?16:1)}}}for(let l of[63,153])r("wood",ln,406,l,141,7,13,218);for(let l=0;l<5;l++){let c=62+l*36,u=165+9*(l%3);if(t(vn,[391,39,c],[399,u,c],4,"wood"),r("metal",Ke,400,153,c,14,4,8),l<2){n("metal",l?Kt:Cr,391,31,c,6,36,24),r("metal",gc,399,u,c,4,5,16);for(let f of[-6,6])r("metal",gc,399,u-5,c+f,4,11,3)}else if(l===4)r("wood",vn,391,26,c,16,30,31);else{r("metal",Ke,391,36,c,4,5,33);for(let f=-15;f<=15;f+=3)r("metal",Kt,391,26,c+f,2,18,1)}}let o=new Yn(.5,.028,8,48);for(let l=0;l<6;l++)i(o,"paint",4679508,25+l*2,139,371,67,67,67,[0,Cn/2,0]);r("metal",Ke,29,174,371,17,5,17),n("metal",gc,77,22,396,58,22,76),n("metal",Ke,77,43,398,41,26,47);for(let l=0;l<8;l++)r("metal",Kt,77,56,384+4*l,27,1,1.8);n("linen",4540220,77,32,339,52,47,63);for(let l of[47,107]){for(let c of[369,420])e("metal",Ke,l,13,c,26,10,26,[0,0,Cn/2]),e("metal",Kt,l,13,c,15,12,15,[0,0,Cn/2]);t(Kt,[l,27,360],[l,99,298],3)}t(Ke,[47,99,298],[107,99,298],5);let a=new Yn(.47,.032,8,56);for(let[l,[c,u]]of Zn.objects.filter(f=>f[4]==="bike").entries()){let f=c+25,h=u+36,d=[11885362,13088395,4218977][l],g=(x,m,p,y,v=3,_=d)=>t(_,[f,x,h+m],[f,p,h+y],v);for(let x of[h,h+109]){i(a,"paint",2105889,f,35,x,70,70,70,[0,Cn/2,0]),i(o,"metal",Kt,f,35,x,60,60,60,[0,Cn/2,0]);for(let m=0;m<20;m++)t(Kt,[f+(m%2?2:-2),35,x],[f,35+30*Math.cos(m*Cn/10),x+30*Math.sin(m*Cn/10)],.42);e("metal",Kt,f,35,x,9,13,9,[0,0,Cn/2])}g(35,0,30,45),g(35,0,78,32),g(30,45,91,29,4),g(75,33,81,91,4),g(30,45,69,95,5),g(35,109,96,86,4,Ke),n("metal",Ke,f,92,h+30,17,6,26),t(Kt,[f-23,97,h+86],[f+23,97,h+86],2.7);for(let x of[-1,1])t(Ke,[f+x*17,97,h+86],[f+x*24,97,h+86],3.7),t(Kt,[f+x*4,30,h+45],[f+x*6,30+x*12,h+45],2),r("metal",Ke,f+x*10,30+x*12,h+45,10,2,7),r("metal",Kt,f+x*5,10,h,3,20,36);e("metal",Ke,f,30,h+45,18,6,18,[0,0,Cn/2]),r("metal",Kt,f,1,h,45,2,43)}}function hm(r,e){for(let t of mc){let c=function(f,h,d,g,x=.1){a.setMatrixAt(a.count++,l.makeScale(d,1,g).setPosition(f,x,h))},n=new Et;n.name=t.id+"Interior",n.position.set((t.x-900)/100+Ft[0],.165,(t.z-300)/100+Ft[1]),n.scale.setScalar(.01),r.add(n);let i=um(n,e);qv(t,i),t===Qt?Zv(i):jv(i),i.finish();for(let f of t.doors)Yv(t,f,n,e);let s=new Uint8Array(4096*4);for(let f=0;f<4096;f++){let h=(f%64-31.5)/32,d=(Math.floor(f/64)-31.5)/32;s[f*4+3]=Math.floor(135*Math.max(0,1-h**4-d**4)**2)}let o=new vr(s,64,64);o.magFilter=Nt,o.needsUpdate=!0;let a=new nn(new it(1,1).rotateX(-Cn/2),new er({transparent:!0,map:o,depthWrite:!1}),64),l=new je;a.count=0;for(let[f,h,d,g,x]of t.objects)if(!["screen","drain","rail","tools"].includes(x))if(x==="table")for(let m of[567,659])for(let p of[136,176])c(m,p,20,20,1.52);else if(x==="bike")for(let m of[h+36,h+145])c(f+25,m,30,54);else c(f+d/2,h+g/2,d+22,g+22,x==="sofa"?1.5:.12);n.add(a);let u=t===Qt?[[610,177,154,3.25,16766370],[118,146,133,2.1,16756319],[322,115,192,2,16770758],[680,369,183,1.4,16768936]]:[[207,236,174,6.6,16774109]];for(let[f,h,d,g,x]of u){let m=new Ho(x,g,t===Qt?2.95:4.7,2);m.position.set(f,d,h),n.add(m)}}}function dm({p:r,w:e,h:t}){let n=new Et,i=(e-10)/100,s=(t-7)/100;n.name=r===Mc[0]?"SuiteDoor":"GardenDoor";let o=new Dt({color:2630946,metalness:.4,roughness:.36}),a=new Dt({color:12113118,transparent:!0,opacity:.115,roughness:.07,metalness:.38,depthWrite:!1}),l=new Dt({color:11901553,metalness:.68,roughness:.29});function c(u,f,h,d,g,x,m=o){let p=new et(new It(d,g,x),m);p.position.set(u,f,h),n.add(p)}for(let u of[.02,i-.02])c(u,s/2,.025,.04,s,.056);for(let u of[.022,s-.022])c(i/2,u,.025,i-.08,.044,.056);c(i/2,s/2,.025,i-.08,s-.088,.012,a);for(let u of[-1,1])c(i-.021,1.03,.025+u*.053,.023,.024,.062,l),c(i-.078,1.03,.025+u*.082,.135,.021,.022,l);return n}function Jv(r,e,t,n){let i=new Et,s=t?.057:.038,{oak:o,panel:a,metal:l,brass:c}=n,u=(f,h,d,g,x,m,p)=>{let y=new et(new It(g,x,m),p);y.position.set(f,h,d),i.add(y)};u(r/2,e/2,0,r,e,s,t?o:a);for(let f of[-1,1]){let h=f*s/2;if(t){for(let d=.045;d<r;d+=.09)u(d,e/2,h,.005,e,.003,l);u(r-.105,1.04,h+f*.04,.025,.5,.026,l);for(let d of[.83,1.25])u(r-.105,d,h+f*.02,.022,.023,.042,l)}else{let d=r-.065;u(d,e/2,h,.072,e,.002,o),u(d,1.005,h+f*.005,.045,.138,.009,c),u(d,1.04,h+f*.028,.021,.021,.052,l),u(d-.05,1.04,h+f*.055,.12,.021,.02,l),u(d,.973,h+f*.011,.01,.02,.004,l)}}return i}function pm(){let r=new Et;r.name="AutomaticDoors";let e=(n,i=0)=>new Dt({color:n,roughness:.58,metalness:i}),t={oak:e(12028512),panel:e(14997180),metal:e(3419688,.35),brass:e(13015904,.45)};for(let n of Cc()){let{width:i,h:s,vertical:o,kind:a,center:l,hinge:c,reverse:u}=n,f=new Et;if(f.name=a==="pass"?"InteriorDoor":a==="entry"?"EntranceDoor":"TerraceDoor",f.position.set(((o?l:c)-900)/100,.015,((o?c:l)-300)/100),f.rotation.y=(o?-Math.PI/2:0)+(u?Math.PI:0),a==="pass"||a==="entry"){let h=a==="entry";f.add(Jv(i/100,h?(s-7)/100:2,h,t))}else{let h=dm(n);f.add(h)}r.add(f)}return r}function wA(r){let e=r.getObjectByName("AutomaticDoors"),t=Cc(),n=t.map(()=>({amount:0,open:!1})),i;return(s,o,a=performance.now())=>{let l=!1,c=i===void 0?0:Math.min(.1,(a-i)/1e3);i=a;for(let[u,{vertical:f,p:h,w:d,center:g,side:x,width:m,reverse:p}]of t.entries()){let y=f?o:s,v=f?s:o,_=Math.max(0,h-y,y-h-d),M=(v-g)*x,w=Math.hypot(_*2.6,M),T=n[u],P=e.children[u],S=M>0?m:0;T.open=w<(T.open?129:100)+S;let b=Number(T.open),D=1-sn.smoothstep(w,26+S,86+S);T.amount=Math.max(D,sn.clamp(b,T.amount-c*2.4,T.amount+c*2.9)),T.amount!==b&&(l=!0);let L=sn.smoothstep(T.amount,0,1),V=x*(f?1:-1)*(p?-1:1);P.children[0].rotation.y=V*L*Math.PI/2}return l}}var mm={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},ra=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Gu(e)}),this.register(function(e){return new Wu(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new nh(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let s=new Hu,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](s));s.setPlugins(o),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,i,s,t)})}},tt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},zu="KHR_mesh_quantization",kn={};kn[jt]=tt.NEAREST;kn[Al]=tt.NEAREST_MIPMAP_NEAREST;kn[Hi]=tt.NEAREST_MIPMAP_LINEAR;kn[Nt]=tt.LINEAR;kn[Fs]=tt.LINEAR_MIPMAP_NEAREST;kn[Tn]=tt.LINEAR_MIPMAP_LINEAR;kn[gr]=tt.CLAMP_TO_EDGE;kn[Xn]=tt.REPEAT;kn[_s]=tt.MIRRORED_REPEAT;var gm={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Kv=new Fe,xm=12,$v=1179937895,Qv=2,_m=8,eM=1313821514,tM=5130562;function na(r,e){return r.length===e.length&&r.every(function(t,n){return t===e[n]})}function nM(r){return new TextEncoder().encode(r).buffer}function rM(r){return na(r.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function iM(r,e,t){let n={min:new Array(r.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(r.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=e;i<e+t;i++)for(let s=0;s<r.itemSize;s++){let o;r.itemSize>4?o=r.array[i*r.itemSize+s]:(s===0?o=r.getX(i):s===1?o=r.getY(i):s===2?o=r.getZ(i):s===3&&(o=r.getW(i)),r.normalized===!0&&(o=sn.normalize(o,r.array))),n.min[s]=Math.min(n.min[s],o),n.max[s]=Math.max(n.max[s],o)}return n}function vm(r){return Math.ceil(r/4)*4}function Vu(r,e=0){let t=vm(r.byteLength);if(t!==r.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(r)),e!==0)for(let i=r.byteLength;i<t;i++)n[i]=e;return n.buffer}return r}function ym(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function sM(r,e){if(typeof OffscreenCanvas<"u"&&r instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),r.convertToBlob({type:e,quality:t})}else return new Promise(t=>r.toBlob(t,e))}var Hu=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r180"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let i=this,s=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),u=Object.keys(a),f=Object.keys(l);if(u.length>0&&(o.extensionsUsed=u),f.length>0&&(o.extensionsRequired=f),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.binary===!0){let h=new FileReader;h.readAsArrayBuffer(c),h.onloadend=function(){let d=Vu(h.result),g=new DataView(new ArrayBuffer(_m));g.setUint32(0,d.byteLength,!0),g.setUint32(4,tM,!0);let x=Vu(nM(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(_m));m.setUint32(0,x.byteLength,!0),m.setUint32(4,eM,!0);let p=new ArrayBuffer(xm),y=new DataView(p);y.setUint32(0,$v,!0),y.setUint32(4,Qv,!0);let v=xm+m.byteLength+x.byteLength+g.byteLength+d.byteLength;y.setUint32(8,v,!0);let _=new Blob([p,m,x,g,d],{type:"application/octet-stream"}),M=new FileReader;M.readAsArrayBuffer(_),M.onloadend=function(){t(M.result)}}}else if(o.buffers&&o.buffers.length>0){let h=new FileReader;h.readAsDataURL(c),h.onloadend=function(){let d=h.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in s.gltfExtensions)t.extensions[o]=s.gltfExtensions[o],i[o]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new k;for(let i=0,s=e.count;i<s;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new k;for(let s=0,o=n.count;s<o;s++)i.fromBufferAttribute(n,s),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(s,i.x,i.y,i.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};(t.offset.x!==0||t.offset.y!==0)&&(i.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(i.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(i.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(d){return d.colorSpace===yt?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof Fi&&(e=await this.decompressTextureAsync(e)),t instanceof Fi&&(t=await this.decompressTextureAsync(t));let i=e?e.image:null,s=t?t.image:null,o=Math.max(i?i.width:0,s?s.width:0),a=Math.max(i?i.height:0,s?s.height:0),l=ym();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let u=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let d=n(e),g=c.getImageData(0,0,o,a).data;for(let x=2;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}if(s){c.drawImage(s,0,0,o,a);let d=n(t),g=c.getImageData(0,0,o,a).data;for(let x=1;x<g.length;x+=4)u.data[x]=d(g[x]/256)*256}c.putImageData(u,0,0);let h=(e||t).clone();return h.source=new ni(l),h.colorSpace=ir,h.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),h}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,i,s){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case tt.BYTE:case tt.UNSIGNED_BYTE:a=1;break;case tt.SHORT:case tt.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;s===tt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=vm(i*l),u=new DataView(new ArrayBuffer(c)),f=0;for(let g=n;g<n+i;g++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[g*e.itemSize+x]:(x===0?m=e.getX(g):x===1?m=e.getY(g):x===2?m=e.getZ(g):x===3&&(m=e.getW(g)),e.normalized===!0&&(m=sn.normalize(m,e.array))),t===tt.FLOAT?u.setFloat32(f,m,!0):t===tt.INT?u.setInt32(f,m,!0):t===tt.UNSIGNED_INT?u.setUint32(f,m,!0):t===tt.SHORT?u.setInt16(f,m,!0):t===tt.UNSIGNED_SHORT?u.setUint16(f,m,!0):t===tt.BYTE?u.setInt8(f,m):t===tt.UNSIGNED_BYTE&&u.setUint8(f,m),f+=a}f%l!==0&&(f+=l-f%l)}let h={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(h.target=s),s===tt.ARRAY_BUFFER&&(h.byteStride=l),this.byteOffset+=c,o.bufferViews.push(h),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let o=Vu(s.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let s=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=tt.FLOAT;else if(e.array.constructor===Int32Array)a=tt.INT;else if(e.array.constructor===Uint32Array)a=tt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=tt.SHORT;else if(e.array.constructor===Uint16Array)a=tt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=tt.BYTE;else if(e.array.constructor===Uint8Array)a=tt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=e.count),i===0)return null;let l=iM(e,n,i),c;t!==void 0&&(c=e===t.index?tt.ELEMENT_ARRAY_BUFFER:tt.ARRAY_BUFFER);let u=this.processBufferView(e,a,n,i,c),f={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(f.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(f)-1}processImage(e,t,n,i="image/png"){if(e!==null){let s=this,o=s.cache,a=s.json,l=s.options,c=s.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),f=i+":flipY/"+n.toString();if(u[f]!==void 0)return u[f];a.images||(a.images=[]);let h={mimeType:i},d=ym();d.width=Math.min(e.width,l.maxTextureSize),d.height=Math.min(e.height,l.maxTextureSize);let g=d.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,d.height),g.scale(1,-1)),e.data!==void 0){t!==An&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let p=0;p<m.length;p+=4)m[p+0]=e.data[p+0],m[p+1]=e.data[p+1],m[p+2]=e.data[p+2],m[p+3]=e.data[p+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(sM(d,i).then(m=>s.processBufferViewImage(m)).then(m=>{h.bufferView=m})):h.uri=ws.getDataURL(d,i);let x=a.images.push(h)-1;return u[f]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:kn[e.magFilter],minFilter:kn[e.minFilter],wrapS:kn[e.wrapS],wrapT:kn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,s=this.json;if(i.textures.has(e))return i.textures.get(e);s.textures||(s.textures=[]),e instanceof Fi&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType;o==="image/webp"&&(o="image/png");let a={sampler:this.processSampler(e),source:this.processImage(e.image,e.format,e.flipY,o)};e.name&&(a.name=e.name),await this._invokeAllAsync(async function(c){c.writeTexture&&await c.writeTexture(e,a)});let l=s.textures.push(a)-1;return i.textures.set(e,l),l}async processMaterialAsync(e){let t=this.cache,n=this.json;if(t.materials.has(e))return t.materials.get(e);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);let i={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let s=e.color.toArray().concat([e.opacity]);if(na(s,[1,1,1,1])||(i.pbrMetallicRoughness.baseColorFactor=s),e.isMeshStandardMaterial?(i.pbrMetallicRoughness.metallicFactor=e.metalness,i.pbrMetallicRoughness.roughnessFactor=e.roughness):(i.pbrMetallicRoughness.metallicFactor=0,i.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let a=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),l={index:await this.processTextureAsync(a),texCoord:a.channel};this.applyTextureTransform(l,a),i.pbrMetallicRoughness.metallicRoughnessTexture=l}if(e.map){let a={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(a,e.map),i.pbrMetallicRoughness.baseColorTexture=a}if(e.emissive){let a=e.emissive;if(Math.max(a.r,a.g,a.b)>0&&(i.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let c={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(c,e.emissiveMap),i.emissiveTexture=c}}if(e.normalMap){let a={index:await this.processTextureAsync(e.normalMap),texCoord:e.normalMap.channel};e.normalScale&&e.normalScale.x!==1&&(a.scale=e.normalScale.x),this.applyTextureTransform(a,e.normalMap),i.normalTexture=a}if(e.aoMap){let a={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(a.strength=e.aoMapIntensity),this.applyTextureTransform(a,e.aoMap),i.occlusionTexture=a}e.transparent?i.alphaMode="BLEND":e.alphaTest>0&&(i.alphaMode="MASK",i.alphaCutoff=e.alphaTest),e.side===vt&&(i.doubleSided=!0),e.name!==""&&(i.name=e.name),this.serializeUserData(e,i),await this._invokeAllAsync(async function(a){a.writeMaterialAsync&&await a.writeMaterialAsync(e,i)});let o=n.materials.push(i)-1;return t.materials.set(e,o),o}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let _=0,M=e.material.length;_<M;_++)i.push(e.material[_].uuid);else i.push(e.material.uuid);let s=i.join(":");if(t.meshes.has(s))return t.meshes.get(s);let o=e.geometry,a;e.isLineSegments?a=tt.LINES:e.isLineLoop?a=tt.LINE_LOOP:e.isLine?a=tt.LINE_STRIP:e.isPoints?a=tt.POINTS:a=e.material.wireframe?tt.LINES:tt.TRIANGLES;let l={},c={},u=[],f=[],h={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let g=null;for(let _ in o.attributes){if(_.slice(0,5)==="morph")continue;let M=o.attributes[_];if(_=h[_]||_.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(_)||(_="_"+_),t.attributes.has(this.getUID(M))){c[_]=t.attributes.get(this.getUID(M));continue}g=null;let T=M.array;_==="JOINTS_0"&&!(T instanceof Uint16Array)&&!(T instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new lt(new Uint16Array(T),M.itemSize,M.normalized)):(T instanceof Uint32Array||T instanceof Int32Array)&&!_.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${_}" converted to type FLOAT.`),g=ra.Utils.toFloat32BufferAttribute(M));let P=this.processAccessor(g||M,o);P!==null&&(_.startsWith("_")||this.detectMeshQuantization(_,M),c[_]=P,t.attributes.set(this.getUID(M),P))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let _=[],M=[],w={};if(e.morphTargetDictionary!==void 0)for(let T in e.morphTargetDictionary)w[e.morphTargetDictionary[T]]=T;for(let T=0;T<e.morphTargetInfluences.length;++T){let P={},S=!1;for(let b in o.morphAttributes){if(b!=="position"&&b!=="normal"){S||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),S=!0);continue}let D=o.morphAttributes[b][T],L=b.toUpperCase(),V=o.attributes[b];if(t.attributes.has(this.getUID(D,!0))){P[L]=t.attributes.get(this.getUID(D,!0));continue}let R=D.clone();if(!o.morphTargetsRelative)for(let A=0,U=D.count;A<U;A++)for(let H=0;H<D.itemSize;H++)H===0&&R.setX(A,D.getX(A)-V.getX(A)),H===1&&R.setY(A,D.getY(A)-V.getY(A)),H===2&&R.setZ(A,D.getZ(A)-V.getZ(A)),H===3&&R.setW(A,D.getW(A)-V.getW(A));P[L]=this.processAccessor(R,o),t.attributes.set(this.getUID(V,!0),P[L])}f.push(P),_.push(e.morphTargetInfluences[T]),e.morphTargetDictionary!==void 0&&M.push(w[T])}l.weights=_,M.length>0&&(l.extras={},l.extras.targetNames=M)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let _=[];for(let M=0,w=o.attributes.position.count;M<w;M++)_[M]=M;o.setIndex(_),m=!0}let p=x?e.material:[e.material],y=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let _=0,M=y.length;_<M;_++){let w={mode:a,attributes:c};if(this.serializeUserData(o,w),f.length>0&&(w.targets=f),o.index!==null){let P=this.getUID(o.index);(y[_].start!==void 0||y[_].count!==void 0)&&(P+=":"+y[_].start+":"+y[_].count),t.attributes.has(P)?w.indices=t.attributes.get(P):(w.indices=this.processAccessor(o.index,o,y[_].start,y[_].count),t.attributes.set(P,w.indices)),w.indices===null&&delete w.indices}let T=await this.processMaterialAsync(p[y[_].materialIndex]);T!==null&&(w.material=T),u.push(w)}m===!0&&o.setIndex(null),l.primitives=u,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(_){_.writeMesh&&_.writeMesh(e,l)});let v=n.meshes.push(l)-1;return t.meshes.set(s,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[zu])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let i=e.split("_",1)[0];mm[i]&&mm[i].includes(n)&&(this.extensionsUsed[zu]=!0,this.extensionsRequired[zu]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:e.right*2,ymag:e.top*2,zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:i.perspective={aspectRatio:e.aspect,yfov:sn.degToRad(e.fov),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(i.name=e.type),t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),e=ra.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,o=[],a=[];for(let c=0;c<s.length;++c){let u=s[c],f=ut.parseTrackName(u.name),h=ut.findNode(t,f.nodeName),d=gm[f.propertyName];if(f.objectName==="bones"&&(h.isSkinnedMesh===!0?h=h.skeleton.getBoneByName(f.objectIndex):h=void 0),!h||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,x=u.values.length/u.times.length;d===gm.morphTargetInfluences&&(x/=h.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):u.getInterpolation()===Li?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new lt(u.times,g)),output:this.processAccessor(new lt(u.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:i.get(h),path:d}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(s.bones.length*16),c=new je;for(let f=0;f<s.bones.length;++f)a.push(n.get(s.bones[f])),c.copy(s.boneInverses[f]),c.multiply(e.bindMatrix).toArray(l,f*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new lt(l,16)),joints:a,skeleton:n.get(o)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;t.nodes||(t.nodes=[]);let s={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();na(a,[0,0,0,1])||(s.rotation=a),na(l,[0,0,0])||(s.translation=l),na(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),rM(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(s.mesh=a)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(s)-1;if(i.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||n.onlyVisible===!1){let f=await this.processNodeAsync(u);f!==null&&a.push(f)}}a.length>0&&(s.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,s)}),o}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let i={};e.name!==""&&(i.name=e.name),t.scenes.push(i);let s=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(i.nodes=s),this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new Hr;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)e[i]instanceof Hr?await this.processSceneAsync(e[i]):n.push(e[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Gu=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,i=n.json,s=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},s[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Wu=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},Xu=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),s.clearcoatTexture=o}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),s.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},qu=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Yu=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),s.iridescenceTexture=o}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],s.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1],e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Zu=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),s.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},ju=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),s.thicknessTexture=o}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Ju=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Ku=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Kv)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),s.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),s.specularColorTexture=o}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},$u=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),s.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),s.sheenColorTexture=o}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},Qu=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap)};n.applyTextureTransform(o,e.anisotropyMap),s.anisotropyTexture=o}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},eh=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},th=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,s={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),s.bumpTexture=o}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,i[this.name]=!0}},nh=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,s=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=new je,c=new k,u=new Pt,f=new k;for(let d=0;d<i.count;d++)i.getMatrixAt(d,l),l.decompose(c,u,f),c.toArray(s,d*3),u.toArray(o,d*4),f.toArray(a,d*3);let h={TRANSLATION:n.processAccessor(new lt(s,3)),ROTATION:n.processAccessor(new lt(o,4)),SCALE:n.processAccessor(new lt(a,3))};i.instanceColor&&(h._COLOR_0=n.processAccessor(i.instanceColor)),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:h},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};ra.Utils={insertKeyframe:function(r,e){let n=r.getValueSize(),i=new r.TimeBufferType(r.times.length+1),s=new r.ValueBufferType(r.values.length+n),o=r.createInterpolant(new r.ValueBufferType(n)),a;if(r.times.length===0){i[0]=e;for(let l=0;l<n;l++)s[l]=0;a=0}else if(e<r.times[0]){if(Math.abs(r.times[0]-e)<.001)return 0;i[0]=e,i.set(r.times,1),s.set(o.evaluate(e),0),s.set(r.values,n),a=0}else if(e>r.times[r.times.length-1]){if(Math.abs(r.times[r.times.length-1]-e)<.001)return r.times.length-1;i[i.length-1]=e,i.set(r.times,0),s.set(r.values,0),s.set(o.evaluate(e),r.values.length),a=i.length-1}else for(let l=0;l<r.times.length;l++){if(Math.abs(r.times[l]-e)<.001)return l;if(r.times[l]<e&&r.times[l+1]>e){i.set(r.times.slice(0,l+1),0),i[l+1]=e,i.set(r.times.slice(l+1),l+2),s.set(r.values.slice(0,(l+1)*n),0),s.set(o.evaluate(e),(l+1)*n),s.set(r.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return r.times=i,r.values=s,a},mergeMorphTargetTracks:function(r,e){let t=[],n={},i=r.tracks;for(let s=0;s<i.length;++s){let o=i[s],a=ut.parseTrackName(o.name),l=ut.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(vs)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let f;if(n[l.uuid]===void 0){f=o.clone();let d=new f.ValueBufferType(c*f.times.length);for(let g=0;g<f.times.length;g++)d[g*c+u]=f.values[g];f.name=(a.nodeName||"")+".morphTargetInfluences",f.values=d,n[l.uuid]=f,t.push(f);continue}let h=o.createInterpolant(new o.ValueBufferType(1));f=n[l.uuid];for(let d=0;d<f.times.length;d++)f.values[d*c+u]=h.evaluate(f.times[d]);for(let d=0;d<o.times.length;d++){let g=this.insertKeyframe(f,o.times[d]);f.values[g*c+u]=o.values[d]}}return r.tracks=t,r},toFloat32BufferAttribute:function(r){let e=new lt(new Float32Array(r.count*r.itemSize),r.itemSize,!1);if(!r.normalized&&!r.isInterleavedBufferAttribute)return e.array.set(r.array),e;for(let t=0,n=r.count;t<n;t++)for(let i=0;i<r.itemSize;i++)e.setComponent(t,i,r.getComponent(t,i));return e}};function Mm({add:r,rod:e,trunk:t,clusters:n,rand:i,rock:s,edge:o}){let{sin:a,cos:l,PI:c}=Math,u=(h,d)=>h+(d-h)*i();function f(h,d,g,x,m){let p=g*(x?.0105:.014),y=u(-.06,.06)*g,v=u(-.035,.035)*g,_=S=>new k(h+y*S*S,S*g,d+v*S),M=x?15065549:10047790,w=m?6:3;for(let S=0;S<w;S++){let b=S/w,D=x?S===0?12039329:M:b<.3?6307371:M;e(D,_(b-.005),_((S+1)/w+.005),p*(1-.83*b),t)}if(x&&m)for(let S=0;S<68;S++){let b=u(.01,.71),D=S*2.4,L=_(b),V=p*(1-.83*Math.floor(b*w)/w)*(1-.38*(b*w%1));r(s,3486512,L.x+l(D)*V*.89,L.y,L.z+a(D)*V*.89,p*.22,u(.009,.034),p*u(.24,.76),u(-.28,.28),-D,0,"matte")}let T=m?15:9,P=x?i()<.5?8430404:9875279:i()<.5?3167291:4349238;for(let S=0;S<T;S++){let b=S/T,D=S*2.4+u(-.3,.3),L=(x?.26:.48)+b*(x?.65:.44),V=_(L),R=g*(x?.186:.148)*(1-.77*b)*u(.68,1.14),A=_(L+.075).add(new k(l(D)*R,0,a(D)*R)),U=V.clone().lerp(A,.57);U.y+=g*(x?.039:-.015),m&&(e(x?12037783:7749675,V,U,p*.31,t),e(x?5785911:6371876,U,A,p*.16,t));let H=g*(x?.086:.089)*(1-.56*b),z=(K,se,le)=>n.push({X:K.x,y:K.y,Z:K.z,s:se,k:1,c:P,a:D,pine:!x,birch:x,drop:le});if(z(A,H,!1),m&&x)for(let K of[-1,1]){let se=A.clone().add(new k(-a(D)*K*H*.48,-H*u(.7,1.35),l(D)*K*H*.48));e(5326645,A,se,.012,t),z(se,H*.44,!0)}else m&&z(U,H*.83,!1)}}for(let h=0;h<3;h++)for(let d=0;d<21;d++){let g=26-d*4.05+u(-1.3,1.3),x=i()<(h===0?.45:.25);f(o+3.8+h*4.65+u(-1,1),g,x?u(9,14):u(14,21),x,h===0)}for(let h=0;h<15;h++){let d=24-h*3.65+u(-.75,.75);f(o+u(.95,1.95),d,u(6.6,11.4),!0,!0)}}function Sm(r=!1,e=!0,t=!0,n=null){let i=new Et,s={},o={};i.scale.setScalar(.01),i.name="\u0411\u043E\u0440 100";let a=["\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435","\u0421\u0442\u0435\u043D\u044B \u0438 \u043F\u0440\u043E\u0451\u043C\u044B","\u041A\u0440\u043E\u0432\u043B\u044F","\u041E\u0431\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430"].map(x=>{let m=new Et;return m.name=x,i.add(m),m}),l=0,c=3291195,u=16118506,f=13408613,h=15130576,d=8951681;function g(x,m,p,y,v,_,M=u,w=0){if(y<=0||v<=0||_<=0)return;let T=s[M]??=new Dt({color:M,roughness:.84,transparent:M===10012377,opacity:M===10012377?.44:1}),P=o[w]??=w?new Mt(.5,.5,1,24):new It,S=new et(P,T);return S.scale.set(y,_,v),S.position.set(x+y/2-625,p+_/2,m+v/2-400),S.castShadow=S.receiveShadow=!T.transparent,a[l].add(S),S}g(0,0,-28,1250,800,26,9734782);for(let x=0;x<40;x++)g(0,x*20,-2,1250,20,2,[14993314,15323311,15060139][x%3]);if(g(355,30,0,625,270,1,13290438),g(985,30,0,235,165,1,13290438),l=1,Uc.forEach(([x,m,p,y,v,_],M)=>{let w=m,T=r||!t?280:116;function P(S,b,D,L,V,R=0,A=v){if(L<=D||D>=T||b<=0)return;let U=Math.min(L,T)-D,H=x=="x"?[S,p+R,D,b,A,U]:[p+R,S,D,A,b,U];if(g(...H,V),V===u&&M<4){let z=[-1.6,v,-1.6,v][M];P(S,b,D,L,f,z,1.6);for(let K=S+2;K<S+b;K+=14)P(K,1,D,L,10054724,z+(z<0?-.3:1.55),.45)}V===u&&L>=T&&(H[2]=T,H[5]=1.4,g(...H,c))}for(let[S,b,D,L,V]of[..._,[y,0]]){if(P(w,S-w,0,T,u),w=S+b,!b)break;if(P(S,b,0,D,u),P(S,b,D+L,T,u),!V||V=="patio"){if(n&&V==="patio")for(let A of[S,S+2*b/3])P(A,b/3,D,D+L,10012377,14,2);else P(S,b,D,D+L,10012377,14,2);P(S,b,D,D+6,c,10,10),P(S,b,D+L-6,D+L,c,10,10);let R=b>220?3:b>100?2:1;for(let A=0;A<=R;A++)P(S+(b-6)*A/R,6,D,D+L,c,10,10)}else if(n){let R=M===0?c:12028512;for(let A of[-1,1]){let U=A<0?-1.5:v;for(let H of[S-6,S+b-2])P(H,8,0,L+6,R,U,1.5);P(S+2,b-4,L-2,L+6,R,U,1.5)}for(let A of[S,S+b-2])P(A,2,0,L,R);P(S,b,L-2,L,R)}else M===0&&P(S,b,0,L,6313031,12,7)}}),l=2,r){let x=26*Math.PI/180;for(let m of[-1,1]){let p=440/Math.cos(x),y=g(-40,400+m*220-p/2,280+180*Math.tan(x),1330,p,12,c);y.rotation.x=m*x;for(let M=0;M<26;M++){let w=g(-6+M*50,400+m*220-p/2,280+180*Math.tan(x)+10,2.2,p,4,4278603);w.rotation.x=m*x}for(let M=0;M<29;M++){let w=m===1?400+M*14:400-(M+1)*14,T=Math.max(0,Math.tan(x)*(400-M*14));for(let P of[-1.6,1250])g(P,w,280,1.6,14,T,f)}let v=new Cs;v.moveTo(-400,280),v.lineTo(0,280+400*Math.tan(x)),v.lineTo(400,280),v.closePath();let _=new et(new Oo(v,{depth:28,bevelEnabled:!1}),s[f]);_.rotation.y=Math.PI/2,_.position.x=m<0?-625:597,_.castShadow=!0,a[2].add(_)}}if(l=3,e)for(let[x,m,p,y,v,_]of Ih){let M=(w,T,P,S=0)=>g(m,p,w,y,v,T,P,S);if(x=="rug")n||M(0,2,13221549);else if(x=="plant"){M(1,38,12619106,1);for(let w=0;w<8;w++){let T=g(m+y*.28,p+v*.33,31,y*.45,v*.35,36+w%3*8,w%2?6849874:5398840,1);T.rotation.order="YXZ",T.rotation.y=w*2.39,T.rotation.x=.24+w/8,T.position.x+=Math.sin(w*2.39)*y*.28,T.position.z+=Math.cos(w*2.39)*v*.28}}else if(x=="bed"||x=="child")M(2,34,f),M(36,18,u),x=="bed"?(g(m+71,p,54,y-71,v,7,d),g(m+14,p+9,54,38,67,13),g(m+14,p+85,54,38,67,13)):(g(m,p+61,54,y,v-61,7,13737082),g(m+10,p+9,54,y-20,34,11));else if(x=="sofa"){M(0,40,h),g(m+(_==90?0:y-18),p,40,18,v,43,13616308);for(let w of[p,p+v-14])g(m,w,40,y,14,21,h);for(let w=0;w<3;w++)g(m+(_==90?18:0),p+15+w*(v-28)/3,40,y-18,(v-28)/3-2,9,15722972)}else if(["desk","chair","coffee","table","bench"].includes(x)){let w=x=="desk"||x=="table"?71:40;M(w,6,x=="chair"?14269080:f,x=="coffee"||x=="table"?1:0);for(let T of[.21,.79])for(let P of[.21,.79])g(m+y*T-2,p+v*P-2,0,4,4,w,7492672);if(x=="chair"){let T=g(m,p+v/2-2,46,y,4,38,f);T.rotation.y=-_*Math.PI/180||0,T.position.z+=Math.cos((_||0)*Math.PI/180)*v*.43,T.position.x-=Math.sin((_||0)*Math.PI/180)*y*.43}x=="desk"&&g(m+32,p+9,77,64,5,39,c)}else x=="tank"||x=="toilet"?M(0,x=="tank"?145:42,u,1):x=="shower"?(M(0,6,u),g(m+y-2,p,7,2,v,170,10012377)):x=="tv"?(M(0,38,f),g(m+5,p+15,46,6,v-30,85,c)):x=="cab"||x=="fridge"?M(1,r||!t?210:103,x=="cab"?13941143:12568259):x=="night"?M(0,44,f):(M(1,83,14537926),M(84,5,u),x=="counter"&&g(m+6,p+32,89,47,63,2,c),x=="kitchen"&&g(m+19,p+9,89,69,40,2,8886941))}return n&&n({house:i,layers:a,box:g}),i}var{sin:Ht,cos:cn,PI:Mn}=Math,xc=2*Mn,zn=k,oM=new It,wm=new Mt(1,1,1,14),rh=new Mt(.62,1,1,7),bm=new tr(1,0),ih=new tr(1,1),Tm=new Er(.61,.115,.63,3,.047),Am=new Er(.61,.6,.112,3,.047),aM=new it(1,1).rotateX(-Mn/2),Rr=3291195,Gt=12421976,dt=2566956,$i=7360568;function Em(r=!1,e=!1){let t=412,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=()=>n()*2-1,s=I=>I[Math.floor(n()*I.length)],o=[],a=[],l=new Et,c=new Map,u=new ht,f=new zn,h=new zn,d=new Ye,g=new zn(0,1,0),x=new Map,m=I=>(x.has(I)||x.set(I,new Fe(I)),x.get(I)),p=()=>s([11828297,12882011,Gt,12949605,11499849]),y="Field";function v(I="matte"){let N=y+"_"+I;return c.has(N)||c.set(N,{pos:[],normal:[],col:[],idx:[],uv:[],kind:I}),c.get(N)}function _(I,N,W,q,te,ie,J,oe,pe=0,Me=0,de=0,De="matte",j=null){u.position.set(W,q,te),u.scale.set(ie,J,oe),j?u.quaternion.copy(j):u.rotation.set(pe,Me,de,"YXZ"),u.updateMatrix(),d.getNormalMatrix(u.matrix),r&&De==="matte"&&(y==="Orchard"||y==="Pines"?De="bark":y==="Water"&&I===ih?De="stone":[Rr,dt,5263955,4278603].includes(N)?De="metal":(y==="Fence"||[Gt,$i,7753780,11828297,12882011,12949605,11499849,10054724].includes(N))&&(De="timber"));let ge=v(De),be=ge.pos.length/3,Le=I.attributes,Se=m(N);for(let he=0;he<Le.position.count;he++){if(f.fromBufferAttribute(Le.position,he).applyMatrix4(u.matrix),h.fromBufferAttribute(Le.normal,he).applyMatrix3(d).normalize(),ge.pos.push(f.x,f.y,f.z),ge.normal.push(h.x,h.y,h.z),ge.col.push(Se.r,Se.g,Se.b),(De==="grass"||De==="gravel")&&ge.uv.push(f.x/5,f.z/5),De==="fabric"&&ge.uv.push(Le.uv.getX(he),Le.uv.getY(he)),De==="timber"||De==="stone"||De==="bark"){let Oe=Math.abs(h.y)<.65,We=Oe&&Math.abs(h.x)>Math.abs(h.z)?f.z:f.x,pt=Oe?f.y:f.z;De==="bark"?ge.uv.push(Le.uv.getX(he)*.56,Le.uv.getY(he)*J*.55):De==="stone"?ge.uv.push((f.x+.56*f.y)*.65,(f.z-.65*f.y)*.65):J>Math.max(ie,oe)?ge.uv.push(We*.74,pt*.46):ge.uv.push(pt*.74,We*.46)}I.index||ge.idx.push(be+he)}if(I.index)for(let he of I.index.array)ge.idx.push(be+he)}let M=(...I)=>_(oM,...I),w=(...I)=>_(bm,...I),T=(...I)=>_(wm,...I);function P(I,N,W,q,te=rh){let ie=new zn().subVectors(W,N),J=ie.length(),oe=N.clone().lerp(W,.5);_(te,I,oe.x,oe.y,oe.z,q,J,q,0,0,0,"matte",new Pt().setFromUnitVectors(g,ie.normalize()))}function S(I,N,W,q,te,ie=.012,J="gravel"){_(aM,te,I,ie,N,W,1,q,0,0,0,J)}S(0,0,290,290,9015890,-.06,"grass");let b=r?dn:20;S(0,0,2*b,50,8557390,0,"grass"),S(0,29,180,4.6,12627349,.005),S(...r?Mi:[5,20.55,7.8,12.5],14337703);function D(I,N=1.08){let W=new rn(I.map(([J,oe])=>new zn(J,0,oe))),q=W.getSpacedPoints(Math.ceil(W.getLength()*(r?18:3))),te=v("gravel"),ie=r?[-1,-.84,.84,1]:[-1,1];q.forEach((J,oe)=>{let pe=q[Math.min(q.length-1,oe+1)].clone().sub(q[Math.max(0,oe-1)]).normalize();for(let[Me,de]of ie.entries()){let De=r&&Math.abs(de)===1,j=de*N*.5+(De?.019*Ht(oe*3.79+de)+.013*cn(oe*1.41):0),ge=J.x+pe.z*j,be=J.z-pe.x*j,Le=te.pos.length/3,Se=Le-ie.length;te.pos.push(ge,De?.003:.022,be),te.normal.push(0,1,0),te.uv.push(ge/5,be/5),te.col.push(...m(De?10059869:14075305).toArray()),oe&&Me&&te.idx.push(Se-1,Le-1,Se,Le-1,Le,Se)}})}for(let I of r?wi:Ch)D(I);for(let I=25.3;I<27;I+=.52)M(13286823,-5.13,.025,I,1.22,.08,.44);y="Fence";function L(I,N,W,q=!1){let te=Math.ceil(W/.15),ie=W/te;for(let J=0;J<te;J++){let oe=(J+.5)*ie;M(s([8546640,9205086,7824465]),I+(q?0:oe),.79,N+(q?oe:0),q?.065:ie-.012,1.58,q?ie-.012:.065)}for(let J=0;J<=Math.ceil(W/2.5);J++){let oe=J*W/Math.ceil(W/2.5);M(6444358,I+(q?0:oe),.85,N+(q?oe:0),.15,1.7,.15)}}function V(I,N,W,q){let te=v("wire"),ie=te.pos.length/3;for(let[J,oe]of[[0,.04],[W,.04],[W,1.54],[0,1.54]])te.pos.push(I+(q?0:J),oe,N+(q?J:0)),te.normal.push(q?-1:0,0,q?0:1),te.col.push(...m(4609100).toArray()),te.uv.push(J/.075,(oe-.04)/.15);te.idx.push(ie,ie+1,ie+2,ie,ie+2,ie+3);for(let J=0;J<=W;J+=2.5)q&&J===0||M(dt,I+(q?0:J),.8,N+(q?J:0),.052,1.6,.052);for(let J of[.045,1.54])M(dt,I+(q?0:W/2),J,N+(q?W/2:0),q?.012:W,.012,q?W:.012)}r?(V(-b,-25,2*b,!1),V(b,-25,50,!0)):(L(-20,-25,40),L(20,-25,50,!0)),L(-b,-25,50,!0);let[R,A]=r?Rh:[5,5],U=R-A/2,H=R+A/2;L(-b,25,b-5.83),L(-4.43,25,U+4.43),L(H,25,b-H);for(let[I,N]of[[-5.13,1.4],[R-A/4,A/2],[R+A/4,A/2]]){for(let W of[.13,1.45])M(dt,I,W,25,N,.08,.07);for(let W=-N/2;W<=N/2+.001;W+=.1)M(dt,I+W,.8,25,.03,1.4,.035);N>2&&M(dt,I,.8,25,Math.hypot(N,1.32),.05,.04,0,0,(I<R?1:-1)*Math.atan2(1.32,N))}if(!r){let I=new Set(c.keys()),N=Sm(!0,!0,!1);N.position.set(-4,.29,-13.5),N.updateMatrixWorld(!0),N.traverse(W=>{if(!W.isMesh)return;y=["Base","Walls","Roof","Interior"][N.children.indexOf(W.parent)]||"House";let q=new zn,te=new zn,ie=new Pt;W.matrixWorld.decompose(q,ie,te);let J=W.material.color.getHex();J===13408613&&(J=Gt),_(W.geometry,J,q.x,q.y,q.z,te.x,te.y,te.z,0,0,0,W.material.transparent?"glass":"matte",ie)}),y="Trim";for(let W of[-17.9,-9.1]){M(dt,-4,2.92,W,13.32,.16,.12);for(let q of[-10.2,2.2])T(dt,q,1.48,W,.055,2.94,.055)}M(16775404,-4,3.015,-13.5,12,.08,7.5);for(let[W,q,te]of[[-8.15,-9.87,1.5],[-4.65,-9.87,1.5],[-.37,-9.87,3]])for(let ie=0;ie<8;ie++)for(let J of[-1,1])T(14997185,W+J*(te/2-.043*ie),1.635,q+.02*(ie%2),.034,2.59,.046);T(dt,-.42,2.61,-13.49,.012,.76,.012),_(new Mt(.09,.28,.21,22),16766618,-.42,2.2,-13.49,1,1,1,0,0,0,"light"),y="Porch",z(-5.35,-18.9,3.5,2.8),M(Gt,-5.35,.067,-20.47,2,.134,.34),y="Deck",z(-.5,-8.2,4.9,2.6),M(Gt,-.37,.067,-6.72,2.45,.134,.36),K(-1.89,-7.94,.35),K(.91,-7.94,-.35),T($i,-1.15,.49,-7.85,.19,.41,.19),T(Gt,-1.15,.702,-7.85,.25,.04,.25);for(let[W,q]of c)if(!I.has(W))for(let te=0;te<q.pos.length;te+=3)q.pos[te]=-10.5-q.pos[te],q.pos[te+2]=.5-q.pos[te+2],q.normal[te]*=-1,q.normal[te+2]*=-1}function z(I,N,W,q,te=.275){M(7753780,I,te/2-.024,N,W-.08,te-.048,q-.04);let ie=Math.ceil(q/.14);for(let J=0;J<ie;J++)M(p(),I,te-.025,N-q/2+(J+.5)*q/ie,W,.05,q/ie-.006)}function K(I,N,W,q=.28){let te=(ie,J,oe,pe,Me,de,De,j=0)=>M(ie,I+J*cn(W)+pe*Ht(W),q+oe,N-J*Ht(W)+pe*cn(W),Me,de,De,j,W);for(let ie of[-1,1]){for(let J of[-1,1])te(Gt,ie*.32,.19,J*.27,.05,.44,.052,J*.35);te(Gt,ie*.32,.48,0,.052,.045,.71),te(Gt,ie*.32,.407,0,.035,.15,.035)}te(Gt,0,.3,0,.71,.055,.72),_(Tm,14865335,I,q+.375,N,1,1,1,0,W,0,"fabric"),te(Gt,0,.6,-.41,.7,.66,.05,-.28),_(Am,13878693,I-.36*Ht(W),q+.65,N-.36*cn(W),1,1,1,-.28,W,0,"fabric")}function se(I,N,W,q,te,ie=.42){let J=Math.atan(ie),oe=(te/2+.24)/Math.cos(J);for(let pe of[-1,1]){let Me=N+pe*(te/2+.24)/2,de=W+ie*(te/4-.12);M(Rr,I,de,Me,q+.42,.12,oe,pe*J);for(let De=-q/2;De<q/2+.1;De+=.46)M(5263955,I+De,de+.075,Me,.022,.042,oe,pe*J)}}function le(I,N,W,q){let te=2.48,ie=N+q/2,J=y==="Workshop",oe=y==="Sauna";e||M(Gt,I,te/2,N,W,te,q);for(let pe of[-1,1])M(dt,I+pe*(W/2-.025),1.25,ie+.065,.09,2.5,.11),M(Rr,I+pe*(W/2-.12),1.2,N-q/2-.11,.09,2.4,.09),M(Rr,I,2.41,N+pe*(q/2+.24),W+.49,.125,.12);M(dt,I,2.29,ie+.055,W,.085,.12);for(let pe=-W/2+.04;pe<W/2;pe+=.145){let Me=p();e||M(Me,I+pe,te/2,N+q/2,.137,te,.04)}for(let pe=-q/2;pe<q/2;pe+=.14){let Me=te+.42*(q/2-Math.abs(pe));for(let de of[-1,1])M(p(),I+de*W/2,Me/2,N+pe,.045,Me,.137)}if(!e)if(J){M(dt,I,1.21,ie+.068,3.56,2.19,.095);for(let pe of[-1,1]){let Me=I+pe*.866;for(let de=0;de<13;de++)M(8936768,Me+(de-6)*.13,1.21,ie+.128,.124,2.06,.044,0,0,0,"timber");M(dt,Me,1.84,ie+.165,1.54,.48,.054);for(let de=-1;de<=1;de++)M(3491145,Me+de*.49,1.84,ie+.2,.454,.39,.03,0,0,0,"tint");for(let de of[.44,1.44,2.15])M(Rr,I+pe*1.52,de,ie+.18,.42,.056,.04);M(dt,I+pe*.098,1.14,ie+.205,.04,.32,.05)}}else{if(r&&oe)for(let Me of[-2.7,2.7])M(dt,I+Me,1.8,ie+.066,1.28,.61,.098),M(10268323,I+Me,1.8,ie+.124,1.15,.49,.032,0,0,0,"privacy"),M(Gt,I+Me,1.47,ie+.12,1.39,.06,.22);let pe=oe?2:4;for(let Me=0;Me<pe;Me++){let de=I+(Me-(pe-1)/2)*1.94;M(dt,de,1.217,ie+.066,1.83,2.13,.098);for(let De of[-1,1])if(oe&&Me===0){for(let ge=0;ge<7;ge++)M(12024392,de+De*.437+(ge-3)*.116,1.217,ie+.13,.112,2.02,.04,0,0,0,"timber");M(2437426,de+De*.437,1.66,ie+.162,.55,.72,.018,0,0,0,"tint")}else if(M(2699310,de+De*.437,1.217,ie+.123,.814,2.015,.024,0,0,0,"tint"),!oe)for(let ge=0;ge<4;ge++)M(12299159,de+De*(.769-.037*ge),1.217,ie+.14,.034,2,.014);M(dt,de-.069,1.19,ie+.2,.032,.42,.04)}}if(r){for(let pe of[-1,1]){let Me=I+pe*(W/2-.16);M(dt,Me,1.88,ie+.18,.125,.31,.16),M(15060108,Me,1.88,ie+.263,.09,.16,.012,0,0,0,"light")}if(!oe){let pe=I-W/2-.5,Me=ie+.68;_(new Mt(.294,.205,.48,26),5589309,pe,.24,Me,1,1,1),T(3155742,pe,.48,Me,.274,.012,.274),a.push({x:pe,z:Me,base:.485,size:.5,kind:3})}}if(oe){let pe=I-(r?2.75:1.22),Me=I-(r?2.72:1.66);T(dt,pe,3.45,N+.68,.126,2.38,.126),T(Rr,pe,4.65,N+.68,.22,.07,.22),T(Rr,pe,3.21,N+.68,.23,.22,.23);for(let de of[-1,1])M(dt,Me+.57*de,.73,ie+.44,.05,1.16,.52);for(let de=0;de<6;de++)for(let De=0;De<6;De++){let j=Me-.45+De*.18,ge=.27+de*.164;T($i,j,ge,ie+.44,.095,.46,.095,Mn/2),T(14003838,j,ge,ie+.68+Ht(de+3*De)*.016,.079,.04,.079,Mn/2)}}if(!J&&(!oe||r)){for(let pe of[-.68,.68])for(let Me of[-.21,.21])M(dt,6.4+pe,.37,-15.58+Me,.052,.44,.052);for(let pe=0;pe<5;pe++)M(Gt,6.4,.6,-15.84+pe*.129,1.65,.06,.118);M(Gt,6.4,.85,-15.85,1.65,.49,.064);for(let pe of[-.39,.39])_(Tm,14998982,6.4+pe,.68,-15.56,1.24,1,.82,0,0,0,"fabric"),_(Am,12627342,6.4+pe,.91,-15.74,1.24,.68,1,-.15,0,0,"fabric")}se(I,N,te,W,q),z(I,N+q/2+.8,W,1.6,.165)}for(let I of r?Dr:Th)y=I.id,le(...I.rect);let[me,ve,Ie,Re]=r?vi:[5,17.4,7.6,5.8];y="Carport",se(me,ve,2.54,Ie,Re,.29);for(let[I,N,W,q]of Ic([me,ve,Ie,Re]))M(Gt,I,1.25,N,W,2.5,q);for(let I of[me-Ie/2+.12,me,me+Ie/2-.12])M(Gt,I,2.4,ve,.15,.22,Re);for(let I of[ve-Re/2+.12,ve+Re/2-.12])M(Gt,me,2.44,I,Ie,.18,.18);y="Cars";let ue=r?ga:[[3.23,17.65],[6.81,17.65]];for(let[I,[N,W]]of ue.entries()){let q=I?3488830:14605266,te=new Er(1.81,.69,4.32,3,.18),ie=new Er(1.74,.64,3.04,3,.12),J=ie.attributes.position;for(let oe=0;oe<J.count;oe++){let pe=J.getY(oe),Me=(pe+.32)/.64;J.setXYZ(oe,J.getX(oe)*(1-Me*.144),pe,J.getZ(oe)*(1-Me*.365)+.134*Me)}ie.computeVertexNormals(),_(te,q,N,.633,W,1,1,1,0,0,0,"paintwork"),_(ie,2503478,N,1.135,W+.2,1,1,1,0,0,0,"tint"),_(new Er(1.49,.082,1.97,3,.038),q,N,1.445,W+.33,1,1,1,0,0,0,"paintwork"),M(dt,N,.48,W-2.19,1.15,.18,.04),M(dt,N,.63,W+2.162,.53,.14,.02);for(let oe of[-1,1]){M(9576988,N+oe*.59,.768,W+2.144,.49,.136,.04),M(15065814,N+oe*.59,.75,W-2.149,.47,.115,.085),M(dt,N+oe*.785,1.159,W+.205,.086,.581,.088,0,0,oe*.207),M(q,N+oe*.929,1.032,W-.59,.19,.084,.144);for(let pe of[-1,1]){let Me=W+pe*1.36;M(dt,N+oe*.909,.868,W+.35+pe*.54,.167,.025,.02,0,Mn/2),T(2433830,N+oe*.85,.35,Me,.326,.216,.326,0,0,Mn/2),T(9672087,N+oe*.965,.35,Me,.218,.019,.218,0,0,Mn/2,"metal"),T(dt,N+oe*.979,.35,Me,.178,.018,.178,0,0,Mn/2);for(let de=0;de<5;de++)M(12171180,N+oe*.991,.35,Me,.017,.04,.405,de*Mn/5);T(Rr,N+oe*1.005,.35,Me,.063,.024,.063,0,0,Mn/2)}}}y="Potager";for(let[I,N,W,q]of r?no:[12,14,16].map(te=>[12.4,te,3.55,1.22])){M($i,I,.22,N,W,.44,q),M(4731685,I,.45,N,W-.15,.025,q-.13);for(let te=0;te<16;te++){let ie=I-1.42+te%8*.4,J=N+(te<8?-.24:.24),oe=s([6650164,8426305,5399341]),pe=.15+n()*.16;r?a.push({x:ie,z:J,size:.34+pe*.35,kind:3,base:.46}):w(oe,ie,.56,J,.24,pe,.23)}}let[_e,Te,Pe,Ae]=r?to:[16.9,14,2.46,5.25];function O(I,N){return new zn(_e+(Pe/2-.01)*cn(I*Mn/14),.03+2.25*Ht(I*Mn/14),N)}for(let I=0;I<14;I++){let N=O(I,Te),W=O(I+1,Te),q=N.clone().lerp(W,.5);for(let te=0;te<=7;te++)P(16446167,O(I,Te-Ae/2+te*Ae/7),O(I+1,Te-Ae/2+te*Ae/7),.032,wm);M(12637385,q.x,q.y,Te,N.distanceTo(W),.016,Ae,0,0,Math.atan2(W.y-N.y,W.x-N.x),"glass"),I%3===1&&M(15656144,N.x,N.y,Te,.034,.034,Ae)}let[Z,E]=r?dr:[7.6,-7.6];y="Fire",T(13746085,Z,.005,E,3.46,.06,3.46,0,0,0,"gravel");for(let[I,N,W]of r?xa:Lc([Z,E]))K(I,N,W+Mn,.047);T(dt,Z,.2,E,.55,.34,.55),_(new Mt(.76,.52,.25,32),5586998,Z,.422,E,1,1,1),T(3155745,Z,.55,E,.62,.023,.62);for(let I=0;I<8;I++){let N=I*2.4;T(5388330,Z+.21*cn(N),.62+.04*(I%3),E+.21*Ht(N),.085,.76,.092,Mn/2-.16,N,0,"bark")}for(let I=0;I<35;I++){let N=I*2.4,W=Math.sqrt(I)*.085;w(12406291,Z+W*cn(N),.577,E+W*Ht(N),.073,.04,.063,0,N,0,"ember")}for(let I=0;I<9;I++)w(6827795,Z+.27*i(),.598,E+.27*i(),.078,.04+n()*.07,.07,0,0,i()*.44,"ember");y="Water";let[G,Y]=r?qt:[9.9,2.7],[X,$,xe,fe]=r?ts:[5,2.7,3.28,2.45],ye=(I,N=1)=>[G+6.05*cn(I)*N,Y+5.25*Ht(I)*N];r||_(new Mt(1,1,.045,90),4222322,9.9,.04,2.7,6.12,1,5.31,0,0,0,"water");for(let I=0;I<55;I++){let[N,W]=ye(I*xc/55,1+i()*.018),q=N<X&&Math.abs(W-$)<1.7;_(ih,s([9735815,7765381,9012609,11183774]),N,q?-.58:.056,W,.24+n()*.48,.18+n()*.31,.28+.21*Ht(I*.88)**2,n(),n())}for(let I=0;I<56;I++){let N=I*2.399,W=Math.sqrt(I)*.185,q=.07+n()*.085,te=G-1.9+cn(N)*W,ie=Y+1.8+Ht(N)*W*.77;if(T(s([7442488,5271090,6519599]),te,.077+n()*.009,ie,q,.01,q),I%9===1){for(let J=0;J<10;J++)w(16772319,te+cn(J*.628)*.046,.117,ie+Ht(J*.628)*.046,.021,.039,.037,.58,-J*.628+1.57);T(15313462,te,.123,ie,.021,.02,.021)}}if(r)for(let I=0;I<260;I++){let N=I*2.39996,W=1.04+.08*Ht(I*7.1),[q,te]=ye(N,W);if(q<X&&Math.abs(te-$)<1.9)continue;let ie=.08+.15*(.5+.5*cn(I*1.76));_(ih,11048321,q,.05,te,ie,ie*.69,ie*1.12,N,I)}if(y="Jetty",M(Gt,X-1.82,.09,$,.36,.18,2.35),z(X,$,xe,fe,.38),K(X+.42,$+.1,1.97,.38),!r){y="Rainwater";for(let I of[9.58,18.42]){M(Rr,-6.5,2.935,I,13.33,.115,.115);for(let N of[-12.67,-.33]){T(Rr,N,1.49,I,.046,2.86,.046);for(let W of[.42,1.56,2.54])T(dt,N,W,I,.056,.04,.056)}}}y="Meadow",S(0,-62.5,2*b,75,11509336,-.045,"grass"),y="Neighbors";let Ue=new rt;Ue.setAttribute("position",new Ve([0,0,-.5,0,1,0,0,0,.5],3)),Ue.computeVertexNormals();for(let I of[-14,10]){M(14995374,-32,1.71,I,10,3.54,8),se(-32,I,3.46,10,8,.59);for(let N of[-2.4,0,2.4])M(4473918,-26.96,1.82,I+N,.08,1.6,1.5);for(let N of[-3,0,3])M(6510409,-32+N,1.82,I+4.05,1.5,1.6,.1);_(Ue,14337703,-26.982,3.46,I,1,2.38,8)}L(-44,-2,44-b),L(-44,25,44-b);function Ce(I,N,W,q=!1,te=!1){let ie=s(q?[3164199,4218421,3623722,5136429]:[7439664,8819778,5335083,7963697]),J=W*(q?.155:.34);_(rh,q?$i:s([7623222,14537401]),I,W*.4,N,W*.019,W*.83,W*.019);for(let oe=0;oe<(te?7:13);oe++){let pe=oe*2.39,Me=oe/(te?7:13),de=W*((q?.46:.52)+Me*.4),De=J*(1-Me*.58)*(.68+n()*.41),j=I+cn(pe)*De,ge=N+Ht(pe)*De;if(te||P($i,new zn(I,de-.12*W,N),new zn(j,de,ge),W*.008),y==="Orchard")for(let Se=0;Se<3;Se++){let he=pe+Se*2.1;P($i,new zn(I*.32+.68*j,de-.038*W,N*.32+.68*ge),new zn(j+.26*cn(he),de+.21,ge+.26*Ht(he)),.014)}let be=J*(.48+n()*.33),Le=q?1.52:1;if(r){if(o.push({X:j,y:de,Z:ge,s:be,k:Le,c:ie,a:pe,pine:q,orchard:y==="Orchard"}),!te)for(let Se=0;Se<6;Se++)n();continue}if(w(ie,j,de,ge,be,be*Le,be*.96,i()*.25,pe),!te)for(let Se=0;Se<6;Se++){let he=i(),Oe=Se*2.39,We=be*Math.sqrt(1-he*he);w(Se%3?ie:q?5992757:10266174,j+We*cn(Oe),de+be*he*Le,ge+We*Ht(Oe),be*.39,be*.52,be*.43,0,Oe)}}}if(y="Pines",r)y="MixedForest",Mm({add:_,rod:P,trunk:rh,clusters:o,rand:n,rock:bm,edge:dn}),y="Pines";else for(let I=0;I<3;I++)for(let N=0;N<20;N++)Ce(23.4+I*4.8+i()*1.23,26-N*4.3+i()*1.7,11+n()*8,!0,I>0);for(let I=0;I<39;I++)Ce(-79+I*4.1,-104-n()*12,12+n()*10,!0,!0);let B=t;for(let I=0;I<28;I++)Ce(b+2+n()*2.5,23.2-I*1.93,r?1.1+n()*1.7:2.4+n()*3.5,!1,!0);if(r){for(let I=0;I<32;I++)Ce(-53+n()*4,-53+I*3.1,8+n()*8,!0,!0);for(let I=0;I<37;I++)Ce(-54+I*2.9,41+n()*6,6+n()*11,!0,!0);for(let I=0;I<32;I++)Ce(-25+I*1.7,-95-n()*5,4+n()*6,!1,!0);for(let I=0;I<43;I++)Ce(-55+I*2.7,36+n()*4,3.5+n()*4.6,!1,!0)}t=B,y="Orchard";for(let I of r?ns:Ah)Ce(...I);y="Beds";function C(I,N,W,q){r&&a.push({x:I,z:N,size:W,kind:q});let te=s([5334057,6386476,4741676,6517554]);w(te,I,W*.24,N,W*.88,W*.4,W*.89);for(let ie=0;ie<14;ie++){let J=ie*2.4,oe=W*n()*.84,pe=W*(.52+n()*.43),Me=I+oe*Ht(J),de=N+oe*cn(J);w(ie%2?te:8884288,Me,pe*.39,de,W*.17,.49*pe,W*.17,.38,J),q===1||q===0?w(s(q===1?[10518969,12624328,7884934]:[16775915,15066301,15461066]),Me,pe*.87,de,W*(q?.056:.14),W*(q?.28:.15),W*(q?.054:.14),.16,J):q===2&&w(13217133,Me,pe,de,.037,.26,.039,.41,J)}}for(let I=0;I<48;I++){let N=I*xc/48;if(N>2.54&&N<3.92||I%5===1)continue;let[W,q]=ye(N,1.17);C(W,q,.49+n()*.65,I%4)}for(let I=0;I<89;I++){let N=(b-1.3)*i(),W=-23.75+n()*1.22;I%3===0&&(N=b-1.3+i()*.46,W=-21+n()*44),I%3===1&&(N=1.3-b+i()*.46,W=-21+n()*44),(!r||N<15||W<10||W>16)&&C(N,W,.54+n()*.85,I%4)}let Q=r?[[-9.5,23.6,6,1],[-3.4,23.4,1.7,1.4],[2,23,7,1.4],[6.2,21,.7,5],[-8,8.5,4,.86],[-15,2,3,1],[14.9,21,.55,5]]:[[-13,22,12,2],[-1.8,23,4,1.3],[14.5,23,9.2,1.4],[-14.5,11,1.3,6],[-4,8.8,6,.86],[-16,2,3,1],[9.8,17,.4,6]];for(let[I,N,W,q]of[...Q,[-8,-16,1.5,3],[12,-7,1.5,3],[-1.45,-17,1.25,4],[8.9,-17,.6,5],[-15,25.9,8,.8],[r?2:14,26,r?7:10,.7]])for(let te=0;te<Math.max(W,q)*1.8;te++)C(I+W*i()*.5,N+q*i()*.5,.47+n()*.72,te%4);if(r)for(let I=0;I<126;I++){let N=I*2.399;if(N%xc>2.76&&N%xc<3.6||Ht(5*N)<-.22)continue;let[W,q]=ye(N,1.008+.038*cn(I*4));a.push({x:W,z:q,size:.54+.47*Ht(I*.47)**2,kind:I%7?3:2})}y="Lighting";for(let[I,N]of r?Si:Eh)T(dt,I,.31,N,.066,.61,.066),T(16764025,I,.631,N,.063,.125,.063,0,0,0,"light"),T(dt,I,.714,N,.073,.042,.073);let re=r?wi.flatMap(I=>new rn(I.map(([N,W])=>new zn(N,0,W))).getPoints(96)):[];l.userData.plants=a.filter(I=>I.base||ro(I.x,I.z,I.size)&&!re.some(N=>(N.x-I.x)**2+(N.z-I.z)**2<(.6+I.size*.78)**2));for(let[I,N]of c){if(r&&I==="Beds_matte")continue;let W=new rt;for(let[ie,J]of[["position",N.pos],["color",N.col],["normal",N.normal],["uv",N.uv]])J.length&&W.setAttribute(ie,new Ve(J,ie==="uv"?2:3));W.setIndex(N.idx);let q=new Dt({vertexColors:!0,roughness:.84});if(q.name=N.kind,N.kind==="wire"){let ie=new Uint8Array(8192);for(let oe=0;oe<2048;oe++)ie.set([255,255,255,oe%32===0||oe<32?255:0],oe*4);let J=new vr(ie,32,64);J.wrapS=J.wrapT=Xn,J.magFilter=Nt,J.minFilter=Tn,J.generateMipmaps=!0,J.anisotropy=4,J.needsUpdate=!0,Object.assign(q,{map:J,transparent:!0,side:vt,depthWrite:!1,forceSinglePass:!0})}N.kind==="glass"&&Object.assign(q,{transparent:!0,opacity:I.startsWith("Potager")?.35:.14,roughness:.11,side:vt}),N.kind==="privacy"&&Object.assign(q,{roughness:.43,metalness:.18}),N.kind==="paintwork"&&Object.assign(q,{metalness:.25,roughness:.28}),N.kind==="tint"&&Object.assign(q,{metalness:.35,roughness:.19,envMapIntensity:2.1}),N.kind==="metal"&&Object.assign(q,{metalness:.34,roughness:.64}),N.kind==="light"&&q.emissive.set(16756305).multiplyScalar(1.1),N.kind==="ember"&&q.emissive.set(16727301).multiplyScalar(.64),N.kind==="water"&&Object.assign(q,{roughness:.14,metalness:.18});let te=new et(W,q);te.name=I,te.receiveShadow=!0,te.castShadow=!["grass","gravel","glass","water","wire"].includes(N.kind),l.add(te)}return l.userData.clusters=o,l.rotation.y=Mn/2,l.updateMatrixWorld(!0),l}var lr=class r extends et{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Zt;let n=this,i=t.color!==void 0?new Fe(t.color):new Fe(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||r.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new bn,f=new k,h=new k,d=new k,g=new je,x=new k(0,0,-1),m=new at,p=new k,y=new k,v=new at,_=new je,M=this.camera,w=new gn(s,o,{samples:c,type:Tr}),T=new xn({name:l.name!==void 0?l.name:"unspecified",uniforms:ac.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(P,S,b){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(h,d),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(h),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),y.subVectors(h,x),y.reflect(f).negate(),y.add(h),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(f),M.lookAt(y),M.far=b.far,M.updateMatrixWorld(),M.projectionMatrix.copy(b.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(M.projectionMatrix),_.multiply(M.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,h),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let L=M.projectionMatrix;v.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],v.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],v.z=-1,v.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(v)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-a,L.elements[14]=m.w,n.visible=!1;let V=P.getRenderTarget(),R=P.xr.enabled,A=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(w),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(S,M),P.xr.enabled=R,P.shadowMap.autoUpdate=A,P.setRenderTarget(V);let U=b.viewport;U!==void 0&&P.state.viewport(U),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};lr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Cm(r,e){let t=295,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,{sin:i,cos:s,sqrt:o}=Math,a=new ht,l=new Fe,c=new k(0,1,0);function u(T,P,S,b=!0){let D=new Mr({vertexColors:!!T.attributes.color,side:vt}),L=new nn(T,D,P);return L.name=S,L.castShadow=b,L.receiveShadow=!0,L.count=0,r.add(L),(V,R,A,U,H,z,K,se,le,me=1,ve)=>{a.position.set(V,R,A),a.scale.set(U,H,z),ve?a.quaternion.setFromUnitVectors(c,ve):a.rotation.set(se,K,0,"YXZ"),a.updateMatrix(),L.setMatrixAt(L.count,a.matrix),L.setColorAt(L.count++,l.setHex(le).multiplyScalar(me))}}let f=wi.map(T=>new rn(T.map(([P,S])=>new k(P,0,S)))),h=f.flatMap(T=>T.getSpacedPoints(Math.ceil(T.getLength()*6))),d=(T,P,S)=>h.some(b=>(b.x-T)**2+(b.z-P)**2<S*S),g=u(new tr(1,0),16e3,"Pebbles",!1);for(let T of f){let P=Math.ceil(T.getLength()*40);for(let S=0;S<P;S++){let b=S/P,D=T.getPointAt(b),L=T.getTangentAt(b);for(let V of[-1,1]){let R=.43+.19*n()**.7,A=.009+.022*n()**2,U=D.x+L.z*V*R,H=D.z-L.x*V*R;Math.hypot(U-dr[0],H-dr[1])<3.46||g(U,R>.552?.003:.017,H,A,A*.49,A*.75,6*n(),.22*n(),11310966,.45+n()*.95)}}}let x=new rt;x.setAttribute("position",new Ve([0,0,0,-.45,.12,.43,0,.24,.52,.45,.12,.43,0,.04,1],3)),x.setAttribute("color",new Ve([.35,.35,.29,.88,.86,.82,.67,.73,.6,1,1,.87,1.3,1.24,1.02],3)),x.setIndex([0,1,2,2,1,4,0,2,3,2,4,3]),x.computeVertexNormals();let m=u(x,64e3,"Understory"),p=u(new Mt(.63,1,1,4,1,!0),8800,"Twigs"),y=u(new tr(1,0),14e3,"Blooms"),v=new k;function _(T,P,S,b,D,L,V,R){let A=v.set(b,D,L).length();p(T+b/2,P+D/2,S+L/2,V,A,V,0,0,R,1,v.normalize())}function M(T,P,S,b,D){if(Math.abs(T)+S>dn||!ro(T,P,S+.12)||d(T,P,S+.54)||((T-qt[0])/(qt[2]+S))**2+((P-qt[1])/(qt[3]+S))**2<1)return;e(T,P,S*.95,S*.95,S*.92,185);let L=[5665080,5863219,7374912,4218417][Math.floor(n()*4)];for(let V=0;V<46;V++){let R=V*2.3999,A=o(n()),U=S*A*i(R),H=S*A*s(R),z=b*(.68+n()*.43)*o(1-.72*A*A);_(T,0,P,U,z,H,.009,5653800);for(let me=0;me<14;me++){let ve=.23+me*.057,Ie=(.115+n()*.14)*(.82+b*.28);m(T+U*ve,z*ve,P+H*ve,Ie*.59,Ie,Ie,me*2.4+R,.31-n()*1.04,L,ve*(.66+n()*.72))}if(!D||n()<.52)continue;let K=T+U,se=P+H,le=z+.055;_(K,z,se,0,.065,0,.004,L);for(let me=0;me<13;me++){let ve=me*2.4,Ie=o(me)*.024;y(K+Ie*s(ve),le+.074-me*.005,se+Ie*i(ve),.039,.028,.041,ve,n()*.6,D,.77+n()*.42)}}}for(let[T,P,S,b]of[[-13.7,7.2,.89,1.21],[-12.97,6.42,.61,.8],[-14.5,8.2,.9,1.44],[-14.8,5.6,.57,.71],[-7.6,7.32,.62,.75],[-9.25,8.3,.8,.93],[-3.1,5.82,.48,.65],[.6,5.88,.42,.6],[-7.8,16.46,.72,1.05],[-10.6,20.36,.9,1.12],[-3.2,17,.65,.79],[6,17,.74,1.22],[9.2,14.3,.8,1.02],[11.3,16.2,.72,1.15],[-15.8,-.4,.85,.85],[-12.93,-6.8,.65,1.1],[-13,-7.7,.79,.78],[-14.2,-16,.71,1.21],[-7.9,-15.86,.75,1.22],[-1.57,-15.62,.76,1.02],[8.95,-15.6,.93,1.12],[11.84,-7.3,.86,1.22],[12.72,-6,.73,.82],[11.3,-4.88,.75,.9],[14.5,-2.62,.87,1.1],[15.6,.7,.85,1.45],[15.85,3,.97,1.19],[15.51,6.95,.89,1.1],[12.8,8.66,.74,.92],[11.7,5.25,.48,.48],[1.42,7,.6,.73],[-5.65,10.48,.73,.8]])M(T,P,S,b,n()>.42?14998971:0);function w(T,P,S){for(let b=0;b<108;b++){let D=b*2.4,L=S*o(n()),V=T+L*s(D),R=P+L*i(D);if(!ro(V,R,.2)||d(V,R,.61))continue;let A=(.17+n()*.23)*(1-.32*L/S);for(let z=0;z<5;z++)m(V,0,R,.03,A*.59,A*.6,D+z*2.4,-n()*.97,7244090,.58+n()*.43);if(n()<.66)continue;let U=.09*i(D),H=.09*s(D);_(V,0,R,U,A,H,.0032,7175989);for(let z=0;z<9;z++)m(V+U,A,R+H,.018,.024,.032,z*.698+D,n()*.6-.33,16775915);y(V+U,A+.005,R+H,.012,.008,.012,0,0,14983979)}}for(let[T,P]of ns.filter(([S])=>Math.abs(S)<dn)){e(T,P,.56,.56,.88,170),w(T,P,1.13);for(let S=0;S<5;S++){let b=S*2.4;_(T+.27*i(b),-.02,P+.27*s(b),-.27*i(b),.25,-.27*s(b),.054,6374187)}}for(let[T,P]of[[-12.61,5.9],[-13.49,4.8],[-14.81,3.8],[-7.13,7.4],[-5,7.9],[-11.27,1.83],[-9.56,2.1],[-8.3,2.42],[-11.66,4.4],[5.05,6.16],[5.71,-4.28],[7.6,-3.76],[-7.1,21.2]])w(T,P,.83);for(let T of[.23,.44,1.49,2.46,3.94,4.14,5.24,5.55])for(let P=0;P<21;P++){let S=T+n()*.21,b=.84+n()*.113,D=qt[0]+6.05*s(S)*b,L=qt[1]+5.25*i(S)*b,V=.55+n()*.84;for(let A=0;A<5;A++)m(D,0,L,.04,V,V*.91,S+A*2.4,-1.47+n()*.46,7570742);if(P%3)continue;let R=n()*.24-.12;_(D,0,L,R,V,0,.009,7832631),_(D+R*.77,V*.77,L,R*.17,V*.17,0,.028,6897187)}}function Rm(r){let e=r.userData.clusters,t=762,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d");for(let v=0;v<64;v++){let _=v*2.39,M=99*Math.sqrt(n()),w=128+M*Math.sin(_),T=128+M*Math.cos(_);for(let P=0;P<25;P++){let S=n()*Math.PI*2,b=Math.sqrt(n())*22,D=.43+.55*n();s.fillStyle="rgb("+Math.round(250*D)+","+Math.round(250*D)+","+Math.round(222*D)+")",s.beginPath(),s.ellipse(w+Math.sin(S)*b,T+Math.cos(S)*b,1+n()*2.2,2+n()*4.6,-S,0,Math.PI*2),s.fill()}}let o=new _n(i);o.colorSpace=yt;let a=new Mr({map:o,alphaTest:.39,side:vt});a.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(normal*.58+mat3(viewMatrix)*vec3(0.,1.,0.));
    `)};let l=new it(1,1,3,3),{position:c,normal:u}=l.attributes,f=new k;for(let v=0;v<c.count;v++){let _=c.getX(v),M=c.getY(v);c.setZ(v,-.38*(_*_+M*M)),f.set(2*_,2*M,.63).normalize(),u.setXYZ(v,f.x,f.y,f.z)}let h=new nn(l,a,e.length*8),d=new rt;d.setAttribute("position",new Ve([0,0,-.55,-.26,.04,0,0,.13,.55,.26,.04,0,0,-.055,0],3)),d.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]),d.computeVertexNormals();let g=new nn(d,new Mr({side:vt}),e.filter(v=>v.orchard).length*300),x=new ht,m=new Fe,p=0,y=0;for(let{X:v,y:_,Z:M,s:w,k:T,c:P,a:S,orchard:b,pine:D,birch:L,drop:V}of e){for(let R=0;R<(b?4:8);R++){let A=R*2.4+S;x.position.set(v+Math.cos(A)*w*.38,_+(n()-.5)*w*.95,M+Math.sin(A)*w*.38),x.rotation.set(-n()*1.34,A,n()*2.9,"YXZ");let U=w*(b?1.58:2.05);V&&x.rotation.set(-.21,A,(n()-.5)*.44,"YXZ"),x.scale.set(V?U*.64:U,U*(V?1.64:D?.88:L?1.19:1),U),x.updateMatrix(),h.setMatrixAt(p,x.matrix),h.setColorAt(p++,m.setHex(P).multiplyScalar(.92+n()*.45))}if(b)for(let R=0;R<300;R++){let A=R*2.4+S,U=.54+.53*n(),H=n()*2-1,z=U*Math.sqrt(1-H*H);x.position.set(v+Math.cos(A)*w*z,_+w*U*H,M+Math.sin(A)*w*z),x.rotation.set(n()*1.46-.61,A,n()*1.1-.55,"YXZ"),x.scale.setScalar(.074+.086*n()),x.updateMatrix(),g.setMatrixAt(y,x.matrix),g.setColorAt(y++,m.setHex(P).multiplyScalar((.6+n()*.65)*(.93+H*.42)))}}h.count=p,g.count=y;for(let v of[h,g])v.castShadow=!0,v.receiveShadow=v===g,v.name="Foliage",r.add(v)}function Pm(r){let{sin:e,cos:t,PI:n}=Math,i=887,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=[4678446,6913842,7439440,9345607,5007420].map(c=>new Fe(c)),a=[16248531,10121669,14860673,8295481].map(c=>new Fe(c)),l=new Map;for(let{x:c,z:u,size:f,kind:h,base:d=0}of r.userData.plants){let _=function(M,w,T,P,S,b,D,L){let V=e(S),R=t(S),A=y?5:3;for(let z=0;z<=A;z++){let K=z/A,se=P*K*K,le=b*Math.sin(K*2.99+.15),me=M+V*se,ve=w+R*se,Ie=d+T*K*(L?1:1.4-.5*K),Re=x.length/3;x.push(me-R*le,Ie,ve+V*le,me+R*le,Ie,ve-V*le);for(let ue of[.92,1.08])m.push(...D.clone().multiplyScalar((.19+K*.9)*ue).toArray());z&&p.push(Re-2,Re-1,Re,Re,Re-1,Re+1)}if(!L)return;let U=a[h],H=h===0?8:9;for(let z=0;z<H;z++){let K=z*2.399,se=(h===0?.049:.019)*f,le=M+P*V+t(K)*se,me=w+P*R+e(K)*se,ve=T-(h===0?0:z*.016*f),Ie=x.length/3;x.push(le-se,ve,me,le,ve+.015,me+se,le+se,ve,me,le,ve+.023,me-se,le,ve+.041,me);for(let Re of[.74,.91,.89,.82,1.35])m.push(...U.clone().multiplyScalar(Re).toArray());p.push(Ie,Ie+1,Ie+4,Ie+1,Ie+2,Ie+4,Ie+2,Ie+3,Ie+4,Ie+3,Ie,Ie+4)}},g=Math.floor(c/9)+","+Math.floor(u/9);l.has(g)||l.set(g,{positions:[],colors:[],indices:[]});let{positions:x,colors:m,indices:p}=l.get(g),y=Math.hypot(c+6.5,u-14)<12,v=d?19:y?100:42;for(let M=0;M<v;M++){let w=M*2.3999,T=s()*.63*f,P=M<v*.19&&h!==3;_(c+e(w)*T,u+t(w)*T,(P?.65+s()*.48:.3+s()*.44)*f,(P?.15:.19+s()*.29)*f,w,(P?.005:y?.026:.06)*f,o[M%5],P)}}for(let{positions:c,colors:u,indices:f}of l.values()){let h=new rt;h.setAttribute("position",new Ve(c,3)),h.setAttribute("color",new Ve(u,3)),h.setIndex(f),h.computeVertexNormals();let d=new Dt({vertexColors:!0,side:vt,roughness:.89}),g=new et(h,d);g.castShadow=g.receiveShadow=!0,g.name="Flowers",r.add(g)}}function lM(r){let e=new zo,t=new Map,n=!1,i=0;function s(o,a=!0){if(t.has(o))return t.get(o);i++;let l=()=>{n?c.dispose():--i===0&&r()},c=e.load(Ki.textures[o],l,void 0,l);return a&&(c.colorSpace=yt),o!=="sky.jpg"&&(c.wrapS=c.wrapT=Xn,c.anisotropy=6),t.set(o,c),c}return{load:s,dispose(){n=!0;for(let o of t.values())o.dispose()}}}function cM(){let r={...lr.ReflectorShader};r.uniforms={...r.uniforms,time:{value:0}},r.vertexShader=`varying vec3 surface;
`+r.vertexShader.replace("vUv =","surface=(modelMatrix*vec4(position,1.)).xyz; vUv ="),r.fragmentShader=`uniform float time; varying vec3 surface;
`+r.fragmentShader.replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
      vec2 uv=vUv.xy/vUv.w;
      vec2 p=surface.xz;
      float r=sin(p.x*13.+p.y*9.+sin(p.y*8.+time*.74)+time*1.24)*.33+sin(p.y*25.+p.x*14.+sin(p.x*33.+time*.7)-time*1.72)*.23+sin(p.x*35.-p.y*38.+sin(p.y*45.)+time*2.35)*.13;
      float crest=pow(max(0.,sin(31.*p.y-17.*p.x+r*4.+time)),18.);
      vec3 eye=normalize(cameraPosition-surface);
      float fresnel=.14+.72*pow(1.-clamp(eye.y,0.,1.),2.);
      uv+=vec2(.004*sin(p.x*29.+r),.019*r);
      vec4 base=texture2D(tDiffuse,clamp(uv,.001,.999));`).replace("blendOverlay( base.rgb, color )","mix(color*(1.+r*.24),base.rgb,fresnel)+vec3(.17,.18,.16)*crest*smoothstep(.35,.68,r)");let e=new lr(new Co(1,112),{textureWidth:768,textureHeight:512,multisample:0,clipBias:.001,color:3301729,shader:r});return e.rotation.x=-Math.PI/2,e.scale.set(qt[2],qt[3],1),e.position.set(qt[0],.062,qt[1]),e.name="Pond",e}function fM(r){let e=cM(),t=[e],n={...lr.ReflectorShader};n.fragmentShader=n.fragmentShader.replace("blendOverlay( base.rgb, color )","mix(color,base.rgb,.27)");let i=new k,s=new k;for(let{id:o,rect:[a,l,,c]}of Dr){let u=r.getObjectByName(o+"_tint");if(!u)continue;let f=l+c/2+(o==="Workshop"?.216:.136),h=new lr(u.geometry.clone().translate(-a,-1.2,-f),{shader:n,textureWidth:512,textureHeight:320,multisample:0,color:2503476});h.position.set(a,1.2,f+.002),h.name=o+"Reflection",u.visible=!1,t.push(h)}for(let o of t){let a=o.onBeforeRender;o.onBeforeRender=function(l,c,u){l.getRenderTarget()||r.userData.still||(o===e&&(e.userData.seen=!0),s.setFromMatrixPosition(u.matrixWorld),i.setFromMatrixPosition(o.matrixWorld),!(o!==e&&s.distanceToSquared(i)>18**2)&&a.call(o,l,c,u))},r.add(o)}return{pool:e,dispose:()=>t.forEach(o=>o.dispose())}}function uM(r){let e=eo*10,t=500,n=new Uint8Array(e*t),i=new Uint8Array(e*t).fill(255),s=(p,y)=>Math.floor((p+dn)*10)+e*Math.floor((y+25)*10);function o(p,y,v,_,M,w){let T=v/2,P=_/2;for(let S=Math.max(0,Math.floor((p-T-M+dn)*10));S<Math.min(e,(p+T+M+dn)*10);S++)for(let b=Math.max(0,Math.floor((y-P-M+25)*10));b<Math.min(t,(y+P+M+25)*10);b++){let D=Math.hypot(Math.max(0,Math.abs(S/10-dn+.05-p)-T),Math.max(0,Math.abs(b/10-24.95-y)-P)),L=S+b*e;D<.08&&(n[L]=1),i[L]=Math.min(i[L],255-w*Math.max(0,1-D/M)**2)}}for(let p of[Rc,Pc,ma,...Dr.map(({rect:[y,v,_,M]})=>[y,v+.8,_,M+1.6])])o(...p,1.35,170);for(let p of[to,...no])o(...p,.52,136);for(let[p,y]of Si)o(p,y,.1,.1,.32,168);for(let[p,y]of ns)o(p,y,.13,.13,1.2,170);for(let{x:p,z:y,size:v}of r.userData.plants)o(p,y,.22,.22,v*.88,150);Cm(r,o);for(let p of wi){let y=new rn(p.map(([v,_])=>new k(v,0,_)));for(let{x:v,z:_}of y.getSpacedPoints(Math.ceil(y.getLength()*6)))for(let M=-6;M<=6;M++)for(let w=-6;w<=6;w++)M*M+w*w<=25&&Math.abs(_+w*.1)<25&&(n[s(v+M*.1,_+w*.1)]=1)}let a=new vr(i,e,t,ui);a.magFilter=a.minFilter=Nt,a.needsUpdate=!0;for(let[p,y]of xa)o(p,y,.38,.38,.57,136);o(...dr,.68,.68,.67,194);for(let[p,y]of ga)o(p,y,1.3,3.54,.8,222);a.channel=1;for(let p of["Field_grass","Field_gravel","Fire_gravel"]){let y=r.getObjectByName(p),v=y.geometry,_=v.attributes.position,M=[];for(let w=0;w<_.count;w++)M.push(_.getX(w)/eo+.5,_.getZ(w)/50+.5);v.setAttribute("uv1",new Ve(M,2)),y.material.aoMap=a}let l=814,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,u=new rt,f=[],h=[];for(let p=0;p<6;p++){let y=2.4*p,v=Math.cos(y)*.024,_=Math.sin(y)*.024,M=.04+.048*c();f.push(v-_*.32,0,_+v*.32,v+_*.32,0,_-v*.32,v*2.35,M,_*2.35),h.push(.34,.34,.27,.39,.39,.3,1.4,1.39,1)}u.setAttribute("position",new Ve(f,3)),u.setAttribute("color",new Ve(h,3));let d=Array.from({length:f.length},(p,y)=>+(y%3===1));u.setAttribute("normal",new Ve(d,3));let g=new Mr({vertexColors:!0,side:vt});g.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));`)};let x=new ht,m=new Fe;for(let p=-dn;p<dn;p+=10)for(let y=-25;y<25;y+=10){let v=new nn(u,g,6400),_=0;for(let M=0;M<6400;M++){let w=p+10*c(),T=y+10*c(),P=s(w,T);if(w>=dn||n[P]||Dc(w,T,Mi,.05)||Math.hypot(w-dr[0],T-dr[1])<3.54||((w-qt[0])/6.35)**2+((T-qt[1])/5.55)**2<1)continue;let S=.5+.24*Math.cos(w*1.6+T)+.26*Math.sin(T*1.7+w*.61);x.position.set(w,-.003,T),x.rotation.y=c()*6.28,x.scale.set(1,.44+c()*.63+S*.41,1),x.updateMatrix(),v.setMatrixAt(_,x.matrix),m.setHSL(.183+.056*c(),.43+c()*.3,.08+.083*c()+.04*S).multiplyScalar(i[P]/255),v.setColorAt(_++,m)}v.count=_,v.receiveShadow=!0,v.name="Grass",r.add(v)}return a}function Im(r,e,t,n=!1){let i=lM(t),{load:s}=i,o=s("sky.jpg");o.mapping=Us,r.environment=r.background=o,r.backgroundIntensity=1.5,r.environmentIntensity=.58,r.fog=new To(13359327,n?.009:.004),r.add(new Is(16775935,16772832,1.32));let a=new Ls(16770242,4.85);a.castShadow=!0,a.shadow.mapSize.set(3072,3072),a.shadow.normalBias=.012,a.shadow.bias=-47e-6,r.add(a,a.target);let l=n?[8.8,11.2,-20]:[-20,11.2,-8.8];function c(g){let x=g?12:36;a.target.position.set(...!g&&n?e.position.toArray():[0,0,0]),a.position.fromArray(l).multiplyScalar(g?1:2.5).add(a.target.position),Object.assign(a.shadow.camera,{left:-x,right:x,top:x,bottom:-x,near:.1,far:g?65:130}),a.shadow.camera.updateProjectionMatrix()}c(n),Rm(e),Pm(e);for(let g of e.children){let x=g.material,m=x.name;m==="grass"&&(x.map=s("grass.jpg"),x.roughness=1,x.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec2 pos=vMapUv*5.;
          float v=.5+.22*sin(pos.x*.6+pos.y*.39)+.18*cos(pos.y*1.3-pos.x*.25)+.1*sin(pos.x*3.+pos.y*3.4);
          diffuseColor.rgb*=mix(vec3(.64,.76,.60),vec3(1.16,1.08,.96),v);
        `)},x.color.setRGB(1.65,2.38,2.75)),m==="gravel"&&(x.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.30,.59,.11))),.42);
        `)});let p={gravel:["gravelly_sand",1.8,.75,[1.18,1.73,2.4]],bark:["bark_brown_01",1,.76,[3.2,3.3,3.5]],timber:["oak_veneer_01",1,.54,[1.36,1.97,3.2]],fabric:["rough_linen",1,.5,[1.45,1.2,.92]],stone:["rock_face_03",1,.88,[1.39,1.92,2.64]]}[m];if(p){let[y,v,_,M]=p;x.map=s(y+"_diff_1k.jpg"),x.normalMap=s(y+"_nor_gl_1k.jpg",!1),v!==1&&(x.map.repeat.setScalar(v),x.normalMap.repeat.setScalar(v)),x.normalScale.setScalar(_),x.color.fromArray(M)}n&&(g.renderOrder=g.name==="Foliage"?4:2)}let u=uM(e),f=fM(e);r.add(e);let h=matchMedia("(prefers-reduced-motion: reduce)");function d(g,x,m=!1){let{pool:p}=f;return m||(p.userData.seen=!1),e.userData.still=m,p.material.uniforms.time.value=h.matches?0:performance.now()*.001,g.render(r,x),p.userData.seen&&!h.matches&&x.position.distanceToSquared(p.getWorldPosition(new k))<125}return{load:s,shadows:c,renderWalk:d,dispose(){i.dispose(),u.dispose(),e.getObjectByName("Fence_wire")?.material.map.dispose(),f.dispose()}}}function Lm(r){let e=document.createElement("canvas"),t=1024;e.width=e.height=t;let n=e.getContext("2d"),i=1273,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;if(n.fillStyle=r?"#ba9166":"#c6c5ba",n.fillRect(0,0,t,t),r){let l=["#ddb37e","#e7c194","#c89c68","#d8b27f","#e6bf88","#b78758","#a87845","#f2d4a3"];for(let c=0;c<16500;c++){let u=s()*t,f=s()*t,h=7+s()*36,d=1+s()*7,g=s()*Math.PI,x=l[Math.floor(s()*l.length)],m=u<50?[u,u+t]:u>t-50?[u,u-t]:[u],p=f<50?[f,f+t]:f>t-50?[f,f-t]:[f];for(let y of m)for(let v of p)n.setTransform(1,0,0,1,y,v),n.rotate(g),n.beginPath(),n.moveTo(-h*.48,-d*.5),n.lineTo(h*.35,-d*.44),n.lineTo(h*.5,d*.14),n.lineTo(h*.31,d*.46),n.lineTo(-h*.55,d*.29),n.closePath(),n.fillStyle=x,n.fill(),n.strokeStyle="#5e351b50",n.lineWidth=.85,n.stroke(),n.fillStyle="#77462050",n.fillRect(-h*.4,0,h*.76,.7),n.fillStyle="#fff5cb85",n.fillRect(-h*.43,-d*.29,h*.63,.65)}n.resetTransform()}for(let l=0;l<=t;l+=t/2){if(!r){let c=n.createLinearGradient(l-32,0,l+32,0);for(let u of[0,.28,.72,1])c.addColorStop(u,u===0||u===1?"#e7e5df00":"#e7e5dfef");n.fillStyle=c,n.fillRect(l-32,0,64,t)}n.fillStyle=r?"#755637":"#a2a094",n.fillRect(l-1,0,2,t);for(let c of[-1,1])for(let u=24;u<t;u+=t/10)n.fillStyle=r?"#654e37":"#7a7772",n.beginPath(),n.arc(l+c*9,u,1.6,0,Math.PI*2),n.fill()}n.fillStyle=r?"#896546":"#dfddd6",n.fillRect(0,0,t,r?2:12);let o=n.getImageData(0,0,t,t);for(let l=0;l<o.data.length;l+=4){let c=(s()-.5)*(r?34:10);for(let u=0;u<3;u++)o.data[l+u]+=c}n.putImageData(o,0,0);let a=new _n(e);return a.wrapS=a.wrapT=Xn,a.colorSpace=yt,a.anisotropy=8,a}function Dm(r){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=640;let n=r?813:613,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=r?["#ead9bd","#c66e41","#d5986c","#b47550","#8d583f","#574735","#30362e"]:["#e5e3d8","#dfae77","#bdc6b8","#96a59c","#6d857e","#49635e","#263f3b"];t.fillStyle=s[0],t.fillRect(0,0,640,640),t.fillStyle=s[1],t.beginPath(),t.arc(r?406:222,202,r?93:64,0,Math.PI*2),t.fill();for(let a=0;a<5;a++){t.fillStyle=s[a+2];let l=0;for(let c=0;c<640;c++){l=l*.97+i()*3-1.5;let u=275+61*a+Math.sin(c*.012+a*2.7)*54+Math.cos(c*.033+a*.82)*15+l;if(t.fillRect(c,u,1,640-u),!r&&a>1&&i()<.15){let f=a*a*(.9+i()*3);t.beginPath(),t.moveTo(c,u-f),t.lineTo(c-f*.14,u+7),t.lineTo(c+f*.14,u+7),t.fill()}}}for(let a=0;a<54e3;a++)t.fillStyle=i()>.5?"#ffffff20":"#48352617",t.fillRect(i()*640,i()*640,1.3,1.3);let o=new _n(e);return o.colorSpace=yt,o}function Um(r){function e(s,o,a,l,c,u,f,h){let d={...lr.ReflectorShader},g=f===0;g?(d.vertexShader=`varying vec3 eye;
`+d.vertexShader.replace("void main() {",`void main() {
        eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      `),d.fragmentShader=`varying vec3 eye;
`+d.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0",`
        base.rgb*vec3(.91,.97,1.)+vec3(.024,.031,.038),
        .084+.67*pow(1.-abs(normalize(eye).${Math.abs(u)===Math.PI/2?"x":"z"}),4.)
      `)):d.fragmentShader=d.fragmentShader.replace("blendOverlay( base.rgb, color )",`mix(color,base.rgb,${f})`);let x=new it(l/100,c/100),m=new lr(x,{textureWidth:g?448:768,textureHeight:g?288:480,multisample:0,color:1053721,shader:d,clipBias:.001});m.layers.set(1),g&&Object.assign(m.material,{transparent:!0,depthWrite:!1}),m.position.set((s-900)/100,a/100,(o-300)/100),m.rotation.y=u;let p=m.onBeforeRender;return m.onBeforeRender=function(y,v,_){y.getRenderTarget()&&!y.getRenderTarget().walkPrimary||p.call(this,y,v,_)},m.userData={room:h,amount:f},r.add(m),{surface:m,room:h}}function t(s,o){let[a,l,c,u]=bc(Xt,s);return e(a+l/2,11,c+u/2,l-10,u-10,0,0,o)}function n(){let[s,o,a,l]=bc(Xt,"win.suite");return e(1788,s+o/2,a+l/2,o-10,l-10,-Math.PI/2,0,8)}let i=[e(623.1,503,145,86,106,Math.PI/2,.87,6),Ze?e(1395,576.85,166,57,91,Math.PI,.91,10):e(936.9,450,166,56,91,-Math.PI/2,.91,10),e(630.15,141+(Xt.tv?.[1]||0),110,142,80,Math.PI/2,.095,5),t("win.lounge",5),...Ze?[e(1501.1,175,120,122,69,Math.PI/2,.095,8),e(1776.5,463,125.5,81,208,-Math.PI/2,.87,11),t("win.office",9),n()]:[],...wt?[t("win.garden",0),t("win.study",0)]:[]];return{dispose(){for(let s of i)s.surface.dispose()},show(s){for(let o of i)o.surface.visible=o.room===s}}}function hM(r){let e=document.createElement("canvas"),t=e.getContext("2d"),n=512;e.width=e.height=n;let i=217,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;function o(y,v,_,M,w){t.fillStyle=w,t.fillRect(y,v,_,M)}function a(y,v,_,M,w,T){t.beginPath(),t.ellipse(y,v,_,M,w,0,Math.PI*2),t.fillStyle=T,t.fill()}function l(y,v){t.beginPath(),t.moveTo(...y[0]);for(let _ of y.slice(1))t.lineTo(..._);t.closePath(),t.fillStyle=v,t.fill()}let c="#fff7e2",u="#566c58",f="#2f4846",h="#ce9552",d="#b65d40",g="#8e9c83",x=r==="loom"||r==="weave";if(o(0,0,n,n,x?"#f5e7cc":c),r==="loom"){for(let[y,v,_]of[[4,4,f],[13,1,d],[22,3,g],[34,1,f]])t.lineWidth=v,t.strokeStyle=_,t.strokeRect(y,y,n-2*y,n-2*y);for(let y=0;y<5;y++)for(let v=0;v<4;v++){let _=86+y*85,M=97+v*106;for(let[w,T]of[[38,(y+v)%2?g:d],[31,c],[21,(y+v)%2?f:h],[8,c]])l([[_-w,M],[_,M-w*1.27],[_+w,M],[_,M+w*1.27]],T)}for(let y=45;y<495;y+=85)for(let v=150;v<470;v+=106)o(y-1,v-6,2,12,f),o(y-6,v-1,12,2,f)}else if(r==="weave"){for(let y of[1,-1]){t.save(),y<0&&(t.translate(n,0),t.scale(-1,1));for(let[v,_,M]of[[8,3,u],[18,10,u],[32,4,h],[45,1,f],[64,2,u]])o(v,0,_,n,M);for(let v=0;v<n;v+=14)o(50,v,9,6,g);t.restore()}for(let y=0;y<32;y++)o(0,8+16*y,n,3,"#b49a7830")}else if(r==="herbarium"){a(344,170,116,124,0,"#e1a564"),a(167,300,111,179,.26,"#d7dbc5");for(let y=0;y<4;y++){let v=[-.48,-.19,.33,.62][y],_=[350,430,418,290][y];t.save(),t.translate(231+y*16,527),t.rotate(v),t.strokeStyle=f,t.lineWidth=2.1,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(-26,-_*.53,0,-_),t.stroke();for(let M=1;M<=13;M++){let w=M/14,T=-52*w*(1-w),P=-_*w,S=M%2?1:-1,b=24+14*s();a(T+S*b*.7,P-b*.66,b,8+s()*5,S*-.78,[u,f,g,f][y])}t.restore()}}else{a(135,127,81,104,0,h),o(94,206,176,226,d),a(182,206,88,123,0,d),o(287,148,118,123,f),a(346,270,59,81,0,f),o(269,372,163,61,g);for(let y=0;y<8;y++)t.strokeStyle=c,t.lineWidth=3.1,t.beginPath(),t.arc(235,349,56+10*y,Math.PI,Math.PI*2),t.stroke()}if(x)for(let y=0;y<n;y+=3)o(0,y,n,1,"#371d1225"),o(y,0,1,n,"#ffffff3b");let m=t.getImageData(0,0,n,n);for(let y=0;y<m.data.length;y+=4){let v=(s()-.5)*(x?32:19);for(let _=0;_<3;_++)m.data[y+_]+=v}t.putImageData(m,0,0);let p=new _n(e);return p.colorSpace=yt,p.anisotropy=4,p}function Fm(r){if(typeof document>"u"||!document.createElement)return;let e=new Map;for(let{material:t}of r.children){if(t.name==="osb"||t.name==="drywall"){e.has(t.name)||e.set(t.name,Lm(t.name==="osb")),t.map=e.get(t.name);continue}["hills","dunes","herbarium","abstract","loom","weave"].includes(t.name)&&(e.has(t.name)||e.set(t.name,["hills","dunes"].includes(t.name)?Dm(t.name==="dunes"):hM(t.name)),t.map=e.get(t.name),t.color.set(16777215))}}function Nm(){let r=document.createElement("canvas"),e=r.getContext("2d");r.width=r.height=384;let t=68,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.globalCompositeOperation="lighter";for(let o=0;o<30;o++){let a=38+n()*304,l=38+Math.pow(n(),2)*(300-1.08*Math.abs(185-a)),c=12+n()*43,u=346-33*n(),f=(n()-.55)*80,h=e.createLinearGradient(0,u,0,u-l);h.addColorStop(0,"#ffec92c2"),h.addColorStop(.24,"#ff9912a2"),h.addColorStop(.66,"#ff48006b"),h.addColorStop(1,"#e5550700"),e.fillStyle=h,e.beginPath(),e.moveTo(a-c,u),e.bezierCurveTo(a-c*.8,u-l*.39,a+f*1.6,u-l*.56,a+f*.7,u-l),e.bezierCurveTo(a+c*.6+f*2,u-l*.63,a,u-l*.45,a+c,u),e.fill()}e.globalCompositeOperation="source-over";for(let o=0;o<440;o++)e.fillStyle=["#641800","#f36207","#ffab27","#30180e"][o%4],e.fillRect(n()*382,334+n()*50,2+n()*12,2+n()*5);let i=new _n(r);i.colorSpace=yt;let s=new et(new it(.31,.31),new er({map:i,transparent:!0,opacity:.94,color:new Fe(4,2.1,1.7),depthWrite:!1,blending:ki}));return s.position.set(-.76,.42,-2.249),s}var dM={screed:["white_plaster_02",1.22,.55],moss:["white_plaster_02",1.18,.16],plasterRose:["white_plaster_02",1.14,.18],travertine:["marble_01",1.47,.22],pineFabric:["rough_linen",1.44,.58],honey:["poly_wool_herringbone",2.24,.49],parchment:["rough_linen",1.36,.27],deck:["oak_veneer_01",1.34,.66],oak:["oak_veneer_01",1.47,.42],walnut:["oak_veneer_01",1.4,.51],exterior:["oak_veneer_01",1.32,.68],shade:["oak_veneer_01",1.5,.7],floor:["wood_floor",2.55,.46],stone:["marble_01",1.27,.45],tile:["marble_01",1.62,.23],basket:["rough_linen",1.48,.9],paint:["white_plaster_02",1,.23],linen:["rough_linen",1.59,.41],clay:["poly_wool_herringbone",2.45,.64],sage:["poly_wool_herringbone",2.45,.63],rug:["poly_wool_herringbone",2.38,.88],mat:["poly_wool_herringbone",1.9,.88],upholstery:["poly_wool_herringbone",2.6,.59]},pM=Qe.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 stepUV=1./shadowMapSize;
    float phase=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec2 dir=vec2(cos(phase),sin(phase));
    mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
    float gap=0.;
    float blockers=0.;
    for(int i=0;i<7;i++){
      vec2 uv=shadowCoord.xy+dir*stepUV*(float(i)+.25);
      float delta=shadowCoord.z-unpackRGBAToDepth(texture2D(shadowMap,uv));
      if(delta>.0015){gap+=delta;blockers++;}
      dir=rot*dir;
    }
    float radius=clamp(.98+gap/max(1.,blockers)*108.,1.,7.);
    shadow=0.;
    for(int i=0;i<20;i++){
      float r=radius*sqrt((float(i)+.5)/20.);
      shadow+=texture2DCompare(shadowMap,shadowCoord.xy+stepUV*dir*r,shadowCoord.z-r*.000095);
      dir=rot*dir;
    }
    shadow*=.05;
  `);function mM(r,e,t){let{position:n,normal:i}=r.attributes;for(let s=0;s<n.count;s++){let o=n.getX(s)+900,a=n.getY(s),l=n.getZ(s)+300,c=o>=20&&o<=1780&&l>=20&&l<=580&&a>=0&&a<=270,u=.77;if(c){let h=Math.abs(i.getY(s))>.7,d=h?50:Math.min(a,270-a,50);for(let[g,x,m,p]of t){let y=Math.max(0,g-o,o-g-m),v=Math.max(0,x-l,l-x-p);!h&&y+v<.01||(d=Math.min(d,y+v))}u=(.47+.075*i.getY(s)+.13*Math.exp(-l/170))*(1-.41*Math.exp(-d/13))}let f=Math.round(153*Math.sqrt(u));e[s*3]=f,e[s*3+1]=f*.98,e[s*3+2]=f*.94}}function Bm(r,e){Fm(r);let t={value:new k(1,1,1)};r.userData.bounceTint=t;let{light:n,shell:i}=Ki,s={},o={},a=wn.furnished?null:Js(yi(),!1);if(!a&&Object.keys(Xt).length)for(let[c,u]of Object.entries(i))s[c]=u,o[c]=0;let l=0;for(let{geometry:c,material:u}of r.children){if(u.transparent)continue;let f=new Uint8Array(c.attributes.position.count*3),h=s[u.name]||n,d=o[u.name]??l,g=c.userData.lightMapIndex,x=g?c.userData.originalCount*3:f.length;if(a)mM(c,f,a);else if(g){for(let w=0;w<g.length;w++)for(let T=0;T<3;T++)f[w*3+T]=h[d+g[w]*3+T];u.name==="paint"&&Gp(c,f)}else f.set(h.subarray(d,d+f.length));s[u.name]&&(o[u.name]+=x),l+=x,c.setAttribute("bounce",new lt(f,3,!0));let m=dM[u.name];if(m){let[w,T,P]=m;u.map=e(w+"_diff_1k.jpg"),u.normalMap=e(w+"_nor_gl_1k.jpg",!1),u.normalScale.setScalar(P),u.color.multiplyScalar(T),(w==="oak_veneer_01"||w==="wood_floor")&&u.color.multiply(new Fe(.74,1.07,1.62)),w==="marble_01"&&u.color.multiply(new Fe(.83,1.21,1.88)),w==="rough_linen"&&u.color.multiply(new Fe(1.36,1.05,.78))}let p=u.name==="paint",y=u.name==="tile"||u.name==="stone",v=u.name==="foliage"||u.name==="olive",_=["weave","loom","pineFabric","honey","linen","upholstery","sage","clay","rug"].includes(u.name),M=["pool","seaGlass","floor","oak","walnut","metal","steel","brass","ceramic","sageGlaze","stone","tile","ivory","coffee","device"].includes(u.name);u.customProgramCacheKey=()=>[v,p,y,_,M,u.name==="rug"].join(","),v&&(u.defines={USE_UV:1}),u.onBeforeCompile=w=>{w.uniforms.bounceTint=t,w.vertexShader=`uniform vec3 bounceTint; attribute vec3 bounce; varying vec3 vBounce;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vBounce = bounce*bounce*2.777778*bounceTint;`),w.fragmentShader=`varying vec3 vBounce;
`+w.fragmentShader.replace("#include <shadowmap_pars_fragment>",pM).replace("#include <lights_fragment_maps>",`
          irradiance = PI*vBounce;
          #include <lights_fragment_maps>
          iblIrradiance *= 0.045;
          radiance *= 0.33;
        `),y&&(w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float l=dot(diffuseColor.rgb,vec3(.27,.58,.15));
        diffuseColor.rgb=mix(vec3(l*.98,l,l*1.04),diffuseColor.rgb,.24);
      `)),v&&(w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
        float u=abs(vUv.x-.5);
        float vein=sin((vUv.y-u*.41)*71.);
        outgoingLight*=.95+.13*vein+.48*(1.-smoothstep(.004,.038,u));
        outgoingLight+=diffuseColor.rgb*(.18+.15*vUv.y);
        #include <opaque_fragment>
      `)),_&&(w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
        float fuzz=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=fuzz*(.19+vBounce*.24)*sqrt(diffuseColor.rgb);
        ${u.name==="rug"?`
          float thread=vMapUv.x*61.+.11*sin(vMapUv.y*165.);
          outgoingLight*=1.+.17*cos(thread*6.283)*(1.-smoothstep(.2,.8,fwidth(thread)));
        `:""}
        #include <opaque_fragment>
      `)),M&&(w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 orig=cameraPosition-inverseTransformDirection(normalize(vViewPosition),viewMatrix)*length(vViewPosition);
        vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float gloss=1.-roughnessFactor;
        float windowLight=0.;
        if(orig.z<1.6){
          float center=orig.x<-3.?-6.44:orig.x<3.?1.22:6.2225;
          windowLight=opening(vec3(orig.xy,-orig.z),vec3(ray.xy,-ray.z),2.90,vec2(center,1.17),vec2(orig.x>=3.?.46:1.,1.1),roughnessFactor);
        }else{
          float center=orig.x<-3.?-5.7:orig.x<3.?1.7:4.2;
          windowLight=opening(orig,ray,2.9,vec2(center,1.54),vec2(.72,.62),roughnessFactor);
        }
        float grazing=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);
        outgoingLight+=windowLight*gloss*gloss*vec3(.87,.94,1.)*(.105+.56*grazing+.29*metalnessFactor);
        #include <opaque_fragment>
      `).replace("void main() {",`
        float opening(vec3 p,vec3 r,float plane,vec2 center,vec2 extent,float rough){
          if(r.z<.01 || p.z>plane) return 0.;
          float t=(plane-p.z)/r.z;
          vec2 d=abs(p.xy+t*r.xy-center)-extent;
          float width=.04+rough*rough*t*1.6;
          vec2 v=1.-smoothstep(vec2(-width),vec2(width),d);
          return v.x*v.y/(1.+width*.58);
        }
        void main() {
      `)),p&&(w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`
        vec3 plaster = texture2D(map,vMapUv).rgb;
        diffuseColor.rgb *= 0.78 + plaster * .48;
      `))}}if(!a&&l!==n.length)throw Error("Rebuild indirect lighting with node house108/lighting/build.mjs")}var gM=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Om=`
varying vec2 coord;
uniform sampler2D depthMap;
uniform mat4 invP;
uniform vec2 pixel;
vec3 positionAt(vec2 uv){
  vec4 p=invP*vec4(uv*2.-1.,texture2D(depthMap,uv).r*2.-1.,1.);
  return p.xyz/p.w;
}`,xM=Om+`
vec3 slope(vec2 axis,vec3 p){
  vec3 a=p-positionAt(coord-axis), b=positionAt(coord+axis)-p;
  return abs(a.z)<abs(b.z)?a:b;
}
void main(){
  vec3 p=positionAt(coord);
  if(p.z < -11.){gl_FragColor=vec4(0.);return;}
  vec3 n=normalize(cross(slope(vec2(pixel.x,0.),p),slope(vec2(0.,pixel.y),p)));
  vec2 radius=min(vec2(.26),.125/(-p.z*vec2(invP[0].x,invP[1].y)));
  float theta=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  vec2 dir=vec2(cos(theta),sin(theta));
  float blocked=0.;
  for(int j=0;j<20;j++){
    float s=(float(j)+1.)*.05;
    vec2 uv=coord+floor(dir*radius*s*s/pixel+.5)*pixel;
    vec3 dp=positionAt(uv)-p;
    float d2=dot(dp,dp)+.000004;
    float cosA=max(0.,(dot(n,dp)-.0012)*inversesqrt(d2)-.075);
    blocked+=cosA*max(0.,1.-d2*15.);
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  gl_FragColor=vec4(min(.84,.152*blocked)*(1.-smoothstep(6.,11.,-p.z)),0.,0.,1.);
}`,_M=Om+`
uniform sampler2D imageMap;
uniform sampler2D contactMap;
void main(){
  float z=positionAt(coord).z;
  float weight=0.,occ=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 tap=vec2(x,y);
    vec2 uv=coord+tap*pixel*1.35;
    float w=(1.-.24*dot(tap,tap))/(1.+125.*abs(positionAt(uv).z-z));
    occ+=w*texture2D(contactMap,uv).r;
    weight+=w;
  }
  vec3 c=texture2D(imageMap,coord).rgb;
  float l=dot(c,vec3(.21,.72,.07));
  c*=1.-occ/weight*(.97-.54*smoothstep(.35,1.9,l));
  vec3 haze=.42*textureLod(imageMap,coord,3.).rgb+.58*textureLod(imageMap,coord,5.).rgb;
  c+=.068*max(vec3(0.),haze-.91);
  vec2 edge=coord-.5;
  c*=1.08-.42*dot(edge,edge);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function km(){let r=new we,e=new gn(1,1,{type:Tr,depthTexture:new Ni(1,1,br),minFilter:Tn,generateMipmaps:!0,samples:4});e.walkPrimary=!0;let t=new gn(1,1,{depthBuffer:!1,format:ui}),n={depthMap:{value:e.depthTexture},imageMap:{value:e.texture},contactMap:{value:t.texture},invP:{value:new je},pixel:{value:new we}},i=new li(-1,1,1,-1,0,1),s=new it(2,2);function o(c,u){let f=new xn({vertexShader:gM,fragmentShader:c,uniforms:n,toneMapped:u,depthTest:!1,depthWrite:!1});return new et(s,f)}let a=o(xM,!1),l=o(_M,!0);return{prepare(c,u,f){if(c.compile(u,f),!c.extensions.has("EXT_color_buffer_float"))return;let h=c.getRenderTarget();try{c.setRenderTarget(e),c.compile(u,f),c.compile(a,i)}finally{c.setRenderTarget(h)}c.compile(l,i)},render(c,u,f,h){if(!c.extensions.has("EXT_color_buffer_float"))return f(c,u,h);if(c.getDrawingBufferSize(r),!r.x||!r.y)return!1;e.setSize(r.x,r.y),t.setSize(r.x,r.y),n.pixel.value.set(1/r.x,1/r.y),n.invP.value.copy(u.projectionMatrixInverse),c.setRenderTarget(e);let d=f(c,u,h);return c.setRenderTarget(t),c.render(a,i),c.setRenderTarget(null),c.render(l,i),d},dispose(){s.dispose(),a.material.dispose(),l.material.dispose(),t.dispose(),e.dispose()}}}function yM(r,e=!1){let t=$p(e);return Bm(t,r),t}function vM(r){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#ffb963"),n.addColorStop(.55,"#ffb9634d"),n.addColorStop(1,"#ffb96300"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new er({map:new _n(e),transparent:!0,blending:ki,depthWrite:!1}),s=new nn(new it(2.6,2.6),i,Si.length);for(let[o,[a,l]]of Si.entries())s.setMatrixAt(o,new je().makeRotationX(-Math.PI/2).setPosition(a,.033,l));return r.add(s),i}function AE(r,e=!1){let t=new Hr,n=Em(!0,!0);n.rotation.y=0,n.position.set(-Ft[0],-.29,-Ft[1]);let i=Im(t,n,r,!0),s=yM(i.load);t.add(s),wn.furnished&&t.add(Nm()),t.add(pm()),hm(n,i.load);let o=wn.furnished?Um(t):null,a=km();if(t.userData.cleanup=()=>{a.dispose(),o?.dispose(),i.dispose()},t.userData.shadows=i.shadows,e)return t;t.userData.prepare=a.prepare;let l=vM(n),c=!0,u=0,f=t.children.find(m=>m.isDirectionalLight),h=t.children.find(m=>m.isHemisphereLight),d=s.children.find(m=>m.material.name==="led")?.material,g=n.children.filter(m=>m.material?.name==="light");function x(m){u=m;let p=lp[m];i.shadows(c),f.position.fromArray(p.sun).normalize().multiplyScalar(c?32:67).add(f.target.position),f.color.setHex(p.tone),f.intensity=p.power,h.color.setHex(13229311),h.intensity=p.ambient,l.opacity=p.lamp**2*.46,t.backgroundIntensity=[1.5,.84,.15][m],t.environmentIntensity=p.env,t.fog.color.setHex(p.haze),s.userData.bounceTint.value.fromArray(m===2?[.48,.37,.29]:p.bounce),d&&(d.emissiveIntensity=p.lamp*2.3+.21);for(let y of g)y.material.emissiveIntensity=p.lamp*6}return t.userData.illuminate=x,t.userData.showRoom=o?.show??(()=>{}),t.userData.shadows=m=>{c=m,x(u)},t.userData.renderWalk=(m,p,y)=>c?a.render(m,p,i.renderWalk,y):i.renderWalk(m,p,y),t}export{fr as a,MM as b,wt as c,Ze as d,Rt as e,In as f,Wt as g,js as h,oa as i,un as j,_i as k,ur as l,es as m,dh as n,hn as o,aa as p,la as q,bM as r,ca as s,Lr as t,wc as u,bc as v,RM as w,PM as x,fa as y,IM as z,ua as A,Ym as B,mh as C,FM as D,hr as E,Qs as F,da as G,Zm as H,VM as I,Xt as J,HM as K,Ac as L,Mh as M,GM as N,Sh as O,Km as P,$m as Q,wh as R,wn as S,Qm as T,jM as U,yi as V,Cc as W,JM as X,eo as Y,e0 as Z,dn as _,QM as $,Dr as aa,Ft as ba,Rc as ca,Pc as da,ma as ea,vi as fa,Mi as ga,ga as ha,eS as ia,to as ja,no as ka,qt as la,ts as ma,dr as na,xa as oa,ns as pa,Si as qa,wi as ra,n0 as sa,tS as ta,Ph as ua,Dc as va,r0 as wa,rS as xa,sd as ya,Nf as za,od as Aa,o0 as Ba,Bf as Ca,Of as Da,wr as Ea,Vr as Fa,yn as Ga,vt as Ha,Wr as Ia,Pi as Ja,ki as Ka,kf as La,zf as Ma,ad as Na,ti as Oa,ld as Pa,cd as Qa,fd as Ra,ud as Sa,hd as Ta,dd as Ua,pd as Va,md as Wa,Ga as Xa,Wa as Ya,gd as Za,xd as _a,_d as $a,yd as ab,vd as bb,_l as cb,yl as db,vl as eb,Ii as fb,Ml as gb,Sl as hb,wl as ib,bl as jb,Wo as kb,Td as lb,Ad as mb,Xr as nb,Ed as ob,Cd as pb,Rd as qb,Pd as rb,Ld as sb,Dd as tb,Vf as ub,zi as vb,Vi as wb,Us as xb,Tl as yb,Xo as zb,Xn as Ab,gr as Bb,_s as Cb,jt as Db,Al as Eb,Hi as Fb,Nt as Gb,Fs as Hb,Tn as Ib,a0 as Jb,nr as Kb,Hf as Lb,Gf as Mb,Ns as Nb,El as Ob,br as Pb,rr as Qb,Tr as Rb,Cl as Sb,Rl as Tb,Bs as Ub,Wf as Vb,Xf as Wb,qf as Xb,Yf as Yb,An as Zb,ys as _b,Os as $b,ui as ac,Pl as bc,Zf as cc,Il as dc,l0 as ec,Ll as fc,qo as gc,Yo as hc,Zo as ic,jo as jc,Dl as kc,Ul as lc,Fl as mc,Nl as nc,Bl as oc,Ol as pc,kl as qc,zl as rc,Vl as sc,Hl as tc,Gl as uc,Wl as vc,Xl as wc,ql as xc,Yl as yc,Zl as zc,jl as Ac,Jl as Bc,Kl as Cc,$l as Dc,Ql as Ec,ec as Fc,rc as Gc,ic as Hc,sc as Ic,oc as Jc,hi as Kc,Nd as Lc,ir as Mc,yt as Nc,Di as Oc,xo as Pc,mt as Qc,c0 as Rc,Ci as Sc,f0 as Tc,u0 as Uc,h0 as Vc,d0 as Wc,p0 as Xc,m0 as Yc,g0 as Zc,x0 as _c,_0 as $c,y0 as ad,v0 as bd,M0 as cd,S0 as dd,uf as ed,Bd as fd,Od as gd,kd as hd,jf as id,zd as jd,Vd as kd,Hd as ld,Gd as md,Xa as nd,w0 as od,Wn as pd,_o as qd,b0 as rd,_r as sd,Ui as td,sn as ud,we as vd,Pt as wd,k as xd,Ye as yd,$f as zd,Wd as Ad,Ss as Bd,st as Cd,Jt as Dd,at as Ed,qa as Fd,yo as Gd,qn as Hd,yr as Id,je as Jd,Fn as Kd,ht as Ld,Fe as Md,$t as Nd,er as Od,lt as Pd,Mo as Qd,So as Rd,hf as Sd,Ve as Td,rt as Ud,et as Vd,It as Wd,wo as Xd,Zt as Yd,Za as Zd,bo as _d,ja as $d,Et as ae,Ts as be,Hr as ce,Ao as de,Ja as ee,df as fe,vr as ge,As as he,nn as ie,bn as je,Gr as ke,pf as le,Ka as me,mf as ne,gf as oe,Ni as pe,Mt as qe,it as re,ii as se,il as te,Dt as ue,vf as ve,Mf as we,Sf as xe,wf as ye,Mr as ze,bf as Ae,Tf as Be,Sr as Ce,Is as De,Ef as Ee,Ho as Fe,li as Ge,Ls as He,Pf as Ie,If as Je,Lf as Ke,xl as Le,Uf as Me,Ff as Ne,ru as Oe,wu as Pe,Sv as Qe,Iu as Re,$p as Se,Zn as Te,Qt as Ue,mc as Ve,GT as We,WT as Xe,Qp as Ye,XT as Ze,Tv as _e,JT as $e,KT as af,eA as bf,fA as cf,xA as df,hm as ef,pm as ff,wA as gf,Jo as hf,qg as if,Yg as jf,Zg as kf,jg as lf,Jg as mf,Kg as nf,$g as of,Qg as pf,ex as qf,tx as rf,nx as sf,rx as tf,ix as uf,sx as vf,ox as wf,Qd as xf,ax as yf,ep as zf,lx as Af,cx as Bf,fx as Cf,ux as Df,tp as Ef,hx as Ff,np as Gf,dx as Hf,px as If,mx as Jf,gx as Kf,xx as Lf,_x as Mf,yx as Nf,vx as Of,Mx as Pf,Sx as Qf,rp as Rf,wx as Sf,bx as Tf,Tx as Uf,Ax as Vf,Ex as Wf,Rx as Xf,lp as Yf,cb as Zf,kp as _f,ra as $f,Em as ag,Im as bg,Fm as cg,Nm as dg,yM as eg,AE as fg,dT as gg,pT as hg};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/icons/armchair.mjs:
lucide/dist/esm/icons/baby.mjs:
lucide/dist/esm/icons/bath.mjs:
lucide/dist/esm/icons/bed-double.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/camera.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/door-open.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/droplets.mjs:
lucide/dist/esm/icons/eye.mjs:
lucide/dist/esm/icons/file-text.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/house.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/maximize-2.mjs:
lucide/dist/esm/icons/minimize-2.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/monitor.mjs:
lucide/dist/esm/icons/move-3d.mjs:
lucide/dist/esm/icons/package.mjs:
lucide/dist/esm/icons/panels-top-left.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/printer.mjs:
lucide/dist/esm/icons/redo-2.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/rotate-cw.mjs:
lucide/dist/esm/icons/ruler.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/icons/shirt.mjs:
lucide/dist/esm/icons/shower-head.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/square-dashed.mjs:
lucide/dist/esm/icons/toilet.mjs:
lucide/dist/esm/icons/trees.mjs:
lucide/dist/esm/icons/undo-2.mjs:
lucide/dist/esm/icons/washing-machine.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide/dist/esm/replaceElement.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/sunset.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
