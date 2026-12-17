var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};function n(e,t){return e?`<p>가장 높은 점수가 승리합니다. 3m 지점의 빨간 K라인에서 60점을 받고, cm당 0.3점씩 가감됩니다. 선 채로 착지한 점프만 인정됩니다.</p>
    <ol>
      <li><b>출발대 선택.</b> 숫자가 클수록 속도가 빨라집니다. 스페이스 바로 출발하세요.</li>
      <li><b>도약.</b> 점프 가장자리를 보고 스페이스 바나 도약 버튼을 한 번 누르세요. 이후 얼마나 잘 눌렀는지 확인할 수 있습니다.</li>
      <li><b>균형 비행.</b> ↓로 스키 끝을 올리고 ↑로 내리세요. ←와 →도 됩니다. 진행 방향 기준 15°를 겨냥하고 키에서 손을 떼세요. 각도가 너무 높으면 공기저항이 커집니다. 착지 전에 필요할 때만 조정하세요.</li>
    </ol>
    <p>R은 다시 시작, Esc는 점프를 일시정지합니다.</p>`:t?`<p>정상에서 계곡까지 내려가세요. 도중에 점수를 모으고 무사히 도착해야 점수를 지킬 수 있습니다.</p>
    <ol>
      <li><b>라인 찾기.</b> 안전하게 가려면 가운데에서 출발하세요. 한쪽을 선택해 산을 탐험할 수도 있습니다. 스페이스 바로 출발하세요.</li>
      <li><b>모험하기.</b> ←와 →로 기울이며 턴을 번갈아 하세요. 바위와 나무 가까이를 지나가 보세요. 공중에서는 ↑가 스키 끝을 내리고 ↓가 올립니다. 눈에 평평하게 착지하세요.</li>
      <li><b>콤보 쌓기.</b> 보너스가 사라지기 전에 다음 동작을 이어가면 최대 두 배 점수입니다. 계곡에 도착하면 100점을 추가로 받습니다.</li>
    </ol>
    <p>매일 새로운 산 코드가 생성됩니다. 새로운 산은 다른 코스를 제공합니다.</p>`:`<p>나무 한계선 위 고산 지대에서 10분이 주어집니다. 눈 더미 위로 가파른 라인을 타거나 절벽을 돌아가세요.</p>
    <ol>
      <li><b>라인 선택.</b> ←와 →로 턴하세요. 스키가 눈에 닿아 있을 때 스페이스 바를 누르면 작은 점프를 합니다.</li>
      <li><b>점수 모으기.</b> 턴을 번갈아 하고, 바위 가까이를 지나고, 부드럽게 착지하세요. ↑는 스키 끝을 내리고 ↓는 올립니다. 동작을 조합하면 최대 두 배 점수입니다.</li>
      <li><b>점수 지키기.</b> 넘어지거나, 시간이 끝나거나, 일시정지 메뉴에서 주행 종료를 선택하면 주행이 끝납니다.</li>
    </ol>
    <p>매일 새로운 산 코드가 생성됩니다. 새로운 산은 다른 코스를 제공합니다.</p>`}var r=e=>Math.max(0,Math.min(1,e));function i(e,t){if(e.jump||e.air||e.v<6||e.deep<.14||e.hard>.51||!e.support||e.tick-(e.slide?.tick??-999)<380)return;let n=Math.hypot(e.support.hs,e.support.hx),i=Math.abs(e.lean)*Math.min(1.3,e.load),a=t>2.2;if(n<.29||!a&&i<.55)return;let o=r((.4+e.deep)*(.52+n)*(.41+i*.51+(a?.38:0)));e.snowTrail=null,e.slide={depth:e.deep,edge:r(i),yaw:e.yaw,tick:e.tick,x:e.x,s:e.s,v:e.v,vx:e.vx,side:e.lean>0?-1:1,power:o}}function a(e,t,n=140){let{x:r,s:i,v:a,vx:s,side:c,power:l}=e,u=e.tick,d=()=>(u=Math.imul(u,1664525)+0x3c6ef35f>>>0)/4294967296,f=Array.from({length:n},()=>{let t=d(),n=d()-.5,o=d()<.78*e.edge,u=o?d()*1.51-.36:-1.1-d()*.71,f=o?-c*(.17+t*.42):n*.54+c*t*.2,p=Math.cos(e.yaw),m=Math.sin(e.yaw),h=o?.64+d()*.34:.23+d()*.43;return{x:r+p*f+m*u,s:i+p*u-m*f,vx:h*s+l*(o?n*1.42+c*.58:n*4.6+c*t*2.4),v:a*h,size:.028+d()**2*.064*l,mass:1,delay:Math.floor(d()*(o?3:10)),phase:d()*7}}),p=26*l*l*e.depth,m=f.reduce((e,t)=>e+t.size**3,0);for(let e of f)e.weight=p*e.size**3/m;let h=e.walls??t.obstacles.filter(e=>Math.abs(e[0]-r)<18&&Math.abs(e[1]-i)<32),g=new Map,_=0;function v(){_++;for(let e of f){if(e.delay>=_||e.rest)continue;let n=Math.round((e.x-r)*5),a=Math.round((e.s-i)*5),o=n+a*1024,s=g.get(o);if(!s){let e=r+n*.2,c=i+a*.2,[l,u]=t.slope(e,c),d=t.powder(e,c);s={hx:l,hs:u,mu:.29+.126*d-.134*t.ice(e,c),supply:d*2.4},g.set(o,s)}let{hx:c,hs:l,mu:u}=s,d=Math.hypot(1,c,l),f=9.81/(60*d*d),p=Math.hypot(e.v,e.vx);if(p<.12&&Math.hypot(c,l)<u+.19){e.rest=!0;continue}let m=Math.min(s.supply,p*39e-5,2-e.mass);s.supply-=m;let v=e.mass/(e.mass+m)*(1-(.001+19e-5*p));e.mass+=m,e.vx=(e.vx-c*f)*v,e.v=(e.v-l*f)*v;let y=Math.max(0,1-u*f*d/Math.max(.001,Math.hypot(e.vx,e.v)));e.v*=y,e.vx*=y,e.x+=e.vx/60,e.s+=e.v/60;for(let[t,n,,r]of h){let i=e.x-t,a=e.s-n,o=Math.hypot(i,a);if(o>=r||!o)continue;let s=1.17*Math.min(0,e.vx*i+e.v*a)/(o*o);e.x=t+i*r/o,e.s=n+a*r/o,e.vx-=s*i,e.v-=s*a}}}return{snow:f,event:e,get step(){return _},seek(e,t){let n=[];for(let r=t;r&&r.step>_;r=r.previous)r.step<=e&&n.push(r);for(;_<e;)v(),n.at(-1)?.step===_&&o(this,n.pop())}}}function o(e,t){let{x:n,s:i,vx:a,v:o,yaw:s}=t,c=Math.cos(s),l=Math.sin(s),u=0,d=0,f=0,p=0,m=t.fallen?.76:.48,h=[];for(let t of e.snow){if(t.delay>=e.step||t.rest)continue;let s=t.x-n,g=t.s-i,_=c*g+l*s,v=c*s-l*g,y=r((m+t.size-Math.abs(v))/.31)*r((1.14+t.size-Math.abs(_))/.38);if(!y)continue;let b=y*t.mass*t.weight;u+=b,d+=b*(t.vx-a),f+=b*(t.v-o),p+=b*v,h.push([t,y])}if(!u)return;let g=(t.fallen?.19:.115)/(1+u),_=d*g,v=f*g;for(let[e,t]of h)e.vx-=t*_/u,e.v-=t*v/u;return{ux:_,us:v,mass:u,offset:p/u}}var s=new WeakMap;function c(e,t,n){i(e,n);let c=e.slide;if(c?.tick===e.tick&&(c.walls=t.obstacles.filter(t=>Math.abs(t[0]-e.x)<24&&Math.abs(t[1]-e.s)<44)),!c)return;let l=e.tick-c.tick;if(l>=372){e.snowLoad=e.snowRoll=e.snowSpin=e.burial=0,e.slide=e.snowTrail=null,s.delete(e);return}if(l%2||!l)return;let u=s.get(e);(u?.event!==c||u.step>=l/2)&&(u=a(c,t),s.set(e,u)),u.seek(l/2,e.snowTrail);let d=0,f=0;if(!e.air){let{x:t,s:n,vx:i,v:a,yaw:s}=e,c={x:t,s:n,vx:i,v:a,yaw:s,step:u.step,previous:e.snowTrail},l=o(u,c);if(l){e.snowTrail=c;let{ux:t,us:n,mass:i,offset:a}=l,{hx:o,hs:u}=e.support;e.vx+=t,e.v+=n,e.vy+=o*t+u*n,f=r(i/4.2),d=(t*Math.cos(s)-n*Math.sin(s))*1.65+f*a*1.34}}e.snowLoad=(e.snowLoad||0)*.76+f*.24;let p=e.snowRoll||0;e.burial=r((e.burial||0)+(f>.6?(f-.6)*.015:-.044)),e.snowSpin=((e.snowSpin||0)+d-p*(.97-.54*e.burial)-e.lean*e.snowLoad*(.36+.33*e.burial))*.89,e.snowRoll=p+e.snowSpin/60,!e.air&&f>.15&&Math.abs(e.snowRoll)>.51&&(e.swept=!0,e.reason=`눈사태에 휩쓸렸습니다`)}function l(e,t,n,r,i,a){let[o,s,c,l,u]=e,d=n-o,f=i+s;if(Math.abs(d)>l+a||Math.abs(f)>l+a)return;let p=c===`rock`,m=p?.92*u:u,h=p?r-t+.16:Math.max(0,r-t-u),g=l+a,_=p?m+a:a,v=(d*d+f*f)/(g*g)+h*h/(_*_);if(v>1)return;let y=d/(g*g),b=h/(_*_),x=f/(g*g),S=Math.hypot(y,b,x);return S<1e-8?{nx:0,ny:1,nz:0,depth:_}:{nx:y/S,ny:b/S,nz:x/S,depth:(1-v)/(2*S)}}function u(e,t){let n;for(let r of t.obstacles){if(Math.abs(r[1]-e.s)>r[3]+1.6||Math.abs(r[0]-e.x)>r[3]+1.6)continue;let i=t.height(r[0],r[1]),a=Math.sin(e.yaw),o=Math.cos(e.yaw),s=Math.sin(e.pitch),c=Math.cos(e.pitch),u=Math.sin(e.roll),d=Math.cos(e.roll);for(let t=0;t<=12;t++)for(let f of[-.16,.16]){let p=1.36-t*.196,m=p*c-f*u*s,h=e.x+a*m+f*o*d,g=e.y+p*s+f*u*c+(t===0?.092:.049),_=-e.s-o*m+f*a*d,v=l(r,i,h,g,_,.066);v&&(!n||n.depth<v.depth)&&(n={...v,x:h,y:g,z:_,hit:r,side:f})}}return n}var d=t({DT:()=>h,HZ:()=>120,KPH:()=>m,LENGTH:()=>420,METRE:()=>f,SECOND:()=>p,brush:()=>re,center:()=>E,clamp:()=>C,controls:()=>ae,createRun:()=>oe,exposure:()=>D,gate:()=>k,height:()=>N,ice:()=>j,iceSpots:()=>A,makeShoots:()=>ne,obstacles:()=>ee,powder:()=>M,shoots:()=>te,skiBase:()=>ie,slope:()=>P,snowContact:()=>ce,step:()=>se,width:()=>O}),f=.08,p=Math.sqrt(f),m=3.6*f/p,h=1/120,{sin:g,cos:_,hypot:v,exp:y,abs:b,min:x,max:S}=Math,C=(e,t=0,n=1)=>x(n,S(t,e)),w=e=>y(-e*e),T=e=>(e=C(e),e*e*(3-2*e)),E=e=>5.4*g(e*.03)*T(e/50)+2.1*g(.053*e)*T(e/100),D=e=>Math.min(1,.97*w((e-97)/56)+w((e-256)/58)+.55*w((e-359)/27)),O=e=>13.8+14.5*D(e)+2.3*g(.046*e),k=E(420),A=[[-5.5,29,2.3,16],[-5,49,4,16],[5,111,5,12],[-5,196,5,22],[4,265,5,17],[4.5,207,2.5,29],[-4.8,355,2.4,29],[-4,350,5,22]];function j(e,t){let n=0;for(let[r,i,a,o]of A)b(t-i)<2*o&&(n+=w((e-r)/a)*w((t-i)/o));return T((n-.18)*2.3)}function M(e,t){let n=b(e-E(t)),r=T((n-O(t)+5)/6),i=.92*w((e+2.6)/2.48)*w((t-165)/40)+.72*w((e+1)/2.38)*w((t-307)/33)+.79*w((e-8.45)/2.55)*w((t-69)/38)+.58*w((e+6.25)/2.7)*w((t-74)/19)+.51*w((e-8+.24*(t-93))/5)*w((t-93)/26)+.52*w((e+6-.16*(t-151))/5)*w((t-151)/17)+.54*w((e-6-.18*(t-233))/7)*w((t-233)/32)+.43*w((e+3+.33*(t-315))/6)*w((t-315)/17);return C(r+(.22+.15*g(.48*e+.23*t))*T((n-6)/6)+i)}function N(e,t){let n=e-E(t),r=b(n),i=S(0,r-O(t)+4),a=-10.8*Math.tanh(t/18)-.36*t+3.05*g(t*.064)+1.2*g(t*.118)*T(t/32),o=T(t/24)*(.85*g(.12*e+.049*t)+.48*_(.28*e-.085*t)+.44*g(.31*e+.054*t)),s=2.75*w((t-85)/6.7)*w((e+1)/9)+2.5*w((t-243)/8)*w((e-2)/9)+.8*w((t-322)/9)*w((e+5)/6),c=x(7,i*i*.042)+x(1.2,.0035*n*n)*T(t/32),l=T((r-9)/26)*(2*g(.31*e+.17*t)+3*g(.18*e-.09*t)+.7*g(.85*e+.26*t)),u=.22*g(.77*e+.32*t)*g(.53*t-.29*e)*T((r-5)/7)+.54*w((e-3)/3)*w((t-14)/5),d=1.9*w((e+13+.24*(t-67))/5)*w((t-67)/12)+2.1*w((e-15-.17*(t-118))/6)*w((t-118)/13)+2.8*w((e+12-.18*(t-222))/5)*w((t-222)/10)+1.8*w((e-16+.19*(t-277))/6)*w((t-277)/9)+1.62*w((e+9-.27*(t-347))/4)*w((t-347)/8),f=T(t/12)*(1.74*w((t-25)/12)*w((e-3.8)/2.7)-1.02*w((t-32)/18)*w((e+5.5)/3.4)+1.03*w((t-53)/8)*w((e+6)/4.8)),p=1.78*w((t-137)/11)*w((e+3.9)/4)+2.2*w((t-185)/7)*w((e-5)/4.8)-1.9*w((t-218)/19)*w((e+3)/4.5)+1.2*w((t-304)/12)*w((e-4)/4)+1.23*w((t-369)/9)*w((e+2.8)/4.9),m=1.14*w((t-272)/16)*w((e+5.3)/2.6)+1.54*w((t-329)/14)*w((e-3.65)/2.9)-.98*w((t-363)/18)*w((e+5.7)/3.1);return a+o+s+c+l+u+d+f+p+m}function P(e,t){let n=.05;return[(N(e+n,t)-N(e-n,t))/(2*n),(N(e,t+n)-N(e,t-n))/(2*n)]}var ee=[[-6.94,54,`pine`,.51,7.4],[-3.52,162,`rock`,.94,1.26],[8.43,192,`pine`,.48,6.7],[3.65,211,`rock`,1.28,1.86],[-3.92,317,`pine`,.45,7.6],[-2.2,397,`rock`,1.12,1.4],[6.15,24,`pine`,.4,5.4],[10.65,27,`pine`,.5,8.4],[4.3,27,`rock`,1,1.05],[-7.4,30,`pine`,.48,6.6],[10.6,42,`rock`,1.15,2.4],[11.8,46,`pine`,.55,8],[2.9,63,`pine`,.48,6.5],[-10.4,75,`rock`,1.46,1.7],[12,91,`pine`,.53,7],[-4.12,122,`pine`,.46,7],[-6.1,123,`rock`,1.35,1.7],[1.75,144,`rock`,1.55,2],[-11,153,`pine`,.5,6],[1.61,170,`rock`,1.22,1.8],[3,172,`pine`,.51,7],[-10,207,`rock`,2,2.3],[4.1,220,`pine`,.49,6.6],[-6.5,234,`pine`,.46,7],[8.2,279,`pine`,.5,7],[9.5,280,`rock`,1.4,2],[-4.92,293,`rock`,1.65,1.85],[2.6,314,`pine`,.47,6.6],[-9,336,`pine`,.47,6],[2.25,351,`rock`,1.65,1.8],[-6.5,375,`pine`,.5,7],[5.8,392,`pine`,.42,6.3],[-13,39,`pine`,.39,5],[-15,42,`pine`,.42,7.2],[-11.5,42,`rock`,.88,1.12],[-17,64,`rock`,2.15,2.3],[14,58,`pine`,.4,4],[15,61,`pine`,.44,6],[14,117,`rock`,2.8,3.21],[16,121,`pine`,.54,7.3],[-12,149,`pine`,.42,5.7],[-10,155,`rock`,.81,.85],[-9,160,`pine`,.33,4],[11.7,177,`pine`,.51,7],[3.95,174,`pine`,.4,4.9],[11.7,180,`rock`,1.46,1.8],[-14,214,`pine`,.57,8.6],[-15,219,`rock`,2,2.8],[-17,222,`rock`,1.15,1.29],[16,249,`pine`,.42,5.75],[14.8,251,`pine`,.37,4.2],[-12,287,`rock`,1.72,2.2],[-14,288,`pine`,.4,5.5],[9,314,`pine`,.36,5.4],[11,316,`rock`,1.86,1.7],[13,321,`pine`,.51,7],[-13,346,`rock`,1.65,1.82],[11.2,361,`pine`,.33,4.1],[10,364,`pine`,.53,7.7]],te=ne(ee,N);function ne(e,t,n=!1){return e.filter(([e,t,r])=>r===`pine`&&(n||Math.abs(e)<12.5)).map(([e,n,,r],i)=>{let a=e<0?1:-1,o={24:1.86,30:2.25,54:2.88,122:2.15,314:3.12,317:2.94,392:1.72}[n]??1.46+.66*(.5+.5*_(i*7.3)),s=e+a*o;return{x:e,s:n,side:a,y:t(e,n)+(n===54?1.55:1.14)+.22*g(2.36*i),ty:t(s,n)+(n===54?1.15:.73)+.16*_(i*4.1),length:o,id:i,root:r*.77,strength:9.4+4.6*_(i*3.7)}})}function re(e,t,n=te){for(let r of n){if(r.s<t+.4||r.s>=e.s+.4)continue;let n=((e.x+.34*e.lean-r.x)*r.side-r.root)/(r.length-r.root),i=C(1-(n-1)*(r.length-r.root)/.28);if(n<0||!i)continue;let a=r.y+(r.ty-r.y)*C(n),o=i*C((e.y+1.58-a)/.36)*C((a-e.y+.14)/.34);if(!o)continue;let s=v(e.v,e.vy,e.vx),c=o*s*(.42+.83*C(n)),l=c>r.strength,u=x(.065,o*(l?.029:.013)*(1.3-.55*C(n)));e.v*=1-u,e.vx*=1-u,e.vy*=1-u;let d={branch:r,id:r.id,tick:e.tick,broken:l,force:C(c/18),side:-r.side,speed:s};e.brushes=[...e.brushes,d]}}function ie(e,t,n,r,i=N){let a=g(n),o=_(n),s=.79*S(.48,_(r)),c=[];for(let n=1;n>=-1;n--)for(let r=-1;r<=1;r+=2)c.push(i(e+a*n*s+r*.134*o,t+o*n*s-r*.134*a));let l=(c[0]+c[1])*.5,u=(c[2]+c[3])*.5,d=(c[4]+c[5])*.5,f=(l-d)/2,p=(c[1]-c[0]+2*(c[3]-c[2])+c[5]-c[4])/8,m=S(u,(l+d)*.5),h=a*f/s+o*p/.134,v=o*f/s-a*p/.134;for(let e=0;e<6;e++)c[e]=m+(1-(e>>1))*f+(e%2?p:-p)-c[e];return{base:m,hx:h,hs:v,gaps:c}}function ae(e,t=0,n=!1){return e+t*4+(n?16:0)}function oe(e=0,t=F){let{height:n,slope:r}=t,i=Math.round(C(e,-9,9)*100)/100;return{x:i,s:0,y:n(i,0)+.48,vx:0,v:0,vy:0,tick:0,ms:0,stalled:0,status:`running`,brushes:[],air:.48,sink:0,load:0,resistance:0,throwL:0,throwR:0,bed:null,edgeDepth:0,hard:0,deep:0,lean:0,shock:0,top:0,flight:0,longest:0,reason:``,yaw:0,pitch:Math.atan(r(i,0)[1]),roll:0,trim:0,bank:0,trimRate:0,bankRate:0,support:null,touchdown:0}}function se(e,t=0,n=F){let{height:r,ice:i,powder:a,obstacles:o,width:s,center:l,gate:d,LENGTH:f,shoots:m}=n;if(e.status!==`running`)return;let y=h,w=9.81,E=e.flight,D=e.s;if(e.tick++,e.ms=Math.round(e.tick*y*p*1e3),t>=11&&(t-=16,e.air===0&&e.support&&e.tick-(e.hopTick??-200)>=134)){let{hx:t,hs:n}=e.support,r=1.56/v(1,t,n);e.vx-=t*r,e.v-=n*r,e.vy+=r,e.hopTick=e.tick,e.air=.003}let O=Math.round(t/4);e.lean+=(t-O*4-e.lean)*.062;let k=e.air>0&&e.s>1;if(e.touchdown*=.91,k){e.trimRate+=(O*3.25-e.trim*3.6-e.trimRate*3.1)*y,e.trim=C(e.trim+e.trimRate*y,-.34,.34),e.bankRate+=(-e.lean*5-e.bank*9-e.bankRate*4.5)*y,e.bank=C(e.bank+e.bankRate*y,-.46,.46);let t=v(e.v,e.vy),n=C(.1+e.trim,-.21,.33),r=.009*t*t*n*S(.35,1-1.8*b(n));e.vx-=r*g(e.bank)*y;let i=r*_(e.bank)*y/S(.1,t);e.v-=e.vy*i,e.vy+=e.v*i}else e.trim*=.78,e.bank*=.76,e.trimRate=e.bankRate=0;e.shock*=.91;let{hx:A,hs:j}=e.support??ie(e.x,e.s,e.yaw,e.pitch,r),M=v(A,1,j),N=v(e.vx,e.v,e.vy),P=i(e.x,e.s),ee=a(e.x,e.s);e.hard=P,e.deep=ee,e.load=0;let te=(.0033+(k?.004*e.trim*e.trim+.001*e.bank*e.bank:0))*N;if(e.vy-=w*y,e.air===0){let t=S(0,((ie(e.x+e.vx*y,e.s+e.v*y,e.yaw,e.pitch,r).base-e.y)/y-e.vy)/M);e.vx-=A*t/M,e.v-=j*t/M,e.vy+=t/M,e.load=t/(w*y);let i=e.resistance,a=b(e.lean),o=x(1,(.042+.14*ee-.027*P+.032*(n.alpine?a*a:a)+i)*t/S(N,.05));e.vx*=1-o,e.v*=1-o,e.vy*=1-o;let s=(1-.85*(e.snowLoad||0))*(1-P*.66)*x(1,t/(w*y)*1.6),c=(1+x(.18,b(e.edgeDepth)*6))*C(15.6/S(8,N),0,1.25)*e.lean*y*s*x(1,N*.4),l=e.v,u=e.vx;if(e.v=l*_(c)-e.vx*g(c),e.vx=(e.vx*_(c)+l*g(c))*(1-y*((1.02-.32*b(e.lean))*s+.26)),t>0){let t=A*e.vx+j*e.v;if(n.alpine&&a>.01&&a<.82){let n=v(l,e.vy,u),r=v(e.v,e.vx,t),i=1+T(a/.16)*(1-T((a-.4)/.42))*C(n/S(.1,r)-1,0,.003);e.v*=i,e.vx*=i}e.vy=A*e.vx+j*e.v}}e.vx*=1-te*y,e.v*=1-te*y,e.vy*=1-te*y,e.top=S(e.top,N,v(e.vx,e.v,e.vy)),e.x+=e.vx*y,e.s+=e.v*y,e.y+=e.vy*y,e.support=ie(e.x,e.s,e.yaw,e.pitch,r);let ne=e.support.base;if(e.air=S(0,e.y-ne),e.air<.002&&e.vy<=A*e.vx+j*e.v+.08){let t=S(0,(A*e.vx+j*e.v-e.vy)/M);if(t>.45&&(e.shock=x(1,t/6),e.load+=x(6,t/(.09*w))),e.vx-=A*t/M,e.v-=j*t/M,e.vy+=t/M,k&&e.flight>.4){let n=Math.atan(j*_(e.yaw)+A*g(e.yaw)),r=e.pitch-n,i=e.roll-Math.atan(A);e.touchdown=C(1.6*b(r)+1.22*b(i));let a=C(t*.018+.042,0,.19)*e.touchdown*e.touchdown;e.vx*=1-a,e.v*=1-a,e.vy*=1-a,e.shock=S(e.shock,.67*e.touchdown)}e.y=ne,e.air=0,e.flight=0}else e.s>1&&(e.flight+=e.s-D,n.alpine||(e.longest=S(e.longest,e.flight)));re(e,D,m),ce(e,N),e.yaw+=(Math.atan2(e.vx,S(3,e.v))-e.yaw)*.15;let ae=e.air>.03&&e.s>1?Math.atan2(e.vy,S(e.v,3))+.095+e.trim:Math.atan(j*_(e.yaw)+A*g(e.yaw));if(e.pitch+=(ae-e.pitch)*.16,e.roll+=((e.air>.05?e.bank:Math.atan(A)-.065*e.lean)-e.roll)*.12,n.free&&!n.endless)for(let[t,n,r,i,a]of o)b(n-e.s)<i+.23&&v(e.x-t,n-e.s)<i+.22&&e.air<a&&(e.reason=r===`pine`?`나무와 충돌했습니다`:`바위와 충돌했습니다`);else{let t=u(e,n);t&&(e.contact=t,e.reason=t.hit[2]===`pine`?`나무와 충돌했습니다`:`바위와 충돌했습니다`)}b(e.x-l(e.s))>s(e.s)+1&&(e.reason=`눈사태에 갇혔습니다`),e.stalled=e.tick>240&&N<.32?e.stalled+1:0,e.stalled>215&&(e.reason=`점퍼가 눈 속에서 멈췄습니다`),!n.endless&&e.tick>=(n.free?12e3:7200)&&(e.reason=`시간이 끝났습니다`),e.s>=f&&(!n.free&&b(e.x-d)>10?e.reason=`결승 게이트를 놓쳤습니다`:(e.status=`finished`,e.ms=Math.round((e.tick-(e.s-f)/(e.s-D))*p*1e3/120))),e.reason||e.status!==`running`||n.free&&!n.endless||c(e,n,E),e.reason&&(e.status=`crash`)}function ce(e,t){if(e.air>0){e.bed=null,e.sink=e.edgeDepth=e.throwL=e.throwR=e.resistance=0;return}let n=e.bed,r=[0,0,0,0,0,0],i=C(t*h/.6),a=e.lean,o=e.shock,s=1-.958*e.hard,c=.029+.092*e.deep,l=(e.load+o*2.3)*(1+.36*b(a)),u=1/(1+.015*t),d=0;for(let t=0;t<6;t++){let f=t%2==0?-1:1,p=t>>1,m=.6*(1-p),h=e.x+g(e.yaw)*m+f*.125,v=e.s+_(e.yaw)*m,b=c*(1+.18*g(.58*v+.94*h)+.14*g(.92*h-.24*v)*_(.48*v)+.055*_(3.7*v+2.6*h))*s,w=l*C(1-((e.support?.gaps[t]??0)+(1-p)*.79*e.trim+f*.134*e.bank)/S(.012,b),0,1.85)*(1+f*.85*a)*(p===1?1.25:p===0?.75:.94),T=n?n[t]*(1-i)+(p?n[t-2]*i:0):0,E=S(0,b*(1-y(-1.68*w))*u-T)*(o>.35?.72:.37);r[t]=x(b,T+E),d+=E}e.bed=r;let f=(r[0]+2*r[2]+r[4])*.25,p=(r[1]+2*r[3]+r[5])*.25;e.edgeDepth=p-f,e.sink=(f+p)*.5;let m=C(.4+.2*e.deep+.14*o+.11*b(a)-.25*e.hard),v=C(a*.62+(e.vx*_(e.yaw)-e.v*g(e.yaw))*.07,-.86,.86);e.throwL=m*(f*.65+e.sink*.35)*(1+v),e.throwR=m*(p*.65+e.sink*.35)*(1-v),e.resistance=e.sink*(.3+.28*C(t/25))+.25*d+.36*b(e.edgeDepth)}var F={height:N,slope:P,ice:j,powder:M,obstacles:ee,width:O,center:E,gate:k,LENGTH:420,shoots:te},le=.4,ue=66*le,de=Math.sqrt(le),{min:fe,max:pe,hypot:me,atan:he,atan2:ge,cos:_e,sin:ve,abs:ye,exp:be}=Math,xe=e=>e*e;function Se(e,t){return e<=0?0:e<t?e*e/(2*t):e-t*.5}function I(e){return le*L(e/le)}function L(e){let t=e-66;return e<=66?-.7*e+.56*Se(e-36,24):-39.32-.46*t-.24*Se(t,29)+.68*Se(t-77,65)}function Ce(e){e/=le;let t=e-66;return t<=0?-.7+.56*C((e-36)/24):-.46-.24*C(t/29)+.68*C((t-77)/65)}function we(e,t){let n=ye(e),r=C((n-8)/13),i=C((t-ue)/.65);return(t>26.400000000000002?I(t)+3.2*le*(1-i):I(t))+r*(3*ve(e*.26+t*.1)+2*ve(e*.42-t*.2)+.22*ve(t*1.3+e)+fe(15,.19*(n-8)))-C((n-2.5)/5)*C((30.400000000000002-t)/7)*pe(0,5.8-.14*t)+.25*be(-xe((n-1.23)/.47))*(.87+.13*ve(t*2.6+e))*C((ue-t)/2)+C((n-4.4)/2)*(.066*_e(3.8*e+t*1.3)+.074*ve(e*.54+2*t))}function R(e){let t=Math.max(0,e-ue)*f;return{along:-.48*Math.cos(1.07*t)-.09,cross:-.24*Math.cos(1.64*t)+.05}}function Te(e=0){let t=le*(10-Math.round(C(e,-9,9)));return{...oe(),jump:!0,s:t,y:I(t)+.48,pitch:he(Ce(t)),cm:0,gate:e+10,took:!1,trigger:null,kick:0,rise:0,quality:0,angle:0,trimLoss:0,airSteps:0,headwind:0,tailwind:0,impact:0,error:0}}function z(e,t=0){if(e.status!==`running`)return;let n=h;if(e.tick++,e.ms=Math.round(e.tick*p*1e3*n),e.shock*=.91,!e.took){t===2&&e.trigger===null&&(e.trigger=e.s,e.quality=be(-xe(((ue-e.trigger)/le-3.1)/4.15)));let r=he(Ce(e.s)),i=me(e.vy-e.kick,e.v);if(e.air>0&&!e.rise){if(e.vy-=9.81*n,e.y+=e.vy*n,e.air=pe(0,e.y-I(e.s)),e.air)return;i=e.vy*ve(r),e.shock=.5}e.hard=.68,e.load=_e(r)+(e.s>14.4&&e.s<24?xe(i)*.56/(24*le*9.81):0),i+=n*(-9.81*ve(r)-.2943*e.load-.0018/le*xe(i)),e.v=i*_e(r),e.vy=i*ve(r),e.s+=n*e.v;let a=pe(0,e.s-ue);if(e.trigger!==null){let t=pe(e.trigger,24.78),r=C((fe(ue,e.s)-t)/pe(.56,ue-t-.18)),i=3.71*de*e.quality*r*r*(3-2*r);e.rise+=.5*(i+e.kick)*(n-a/e.v),e.kick=i,e.vy+=i,e.load*=1-r}e.y=I(fe(ue,e.s))+e.rise,e.pitch=he(Ce(fe(ue,e.s)))+he(e.rise*.93),e.sink=.008,e.throwL=e.throwR=.0025,e.top=pe(me(e.v,e.vy,e.vx),e.top),e.s>=26.400000000000002&&(e.took=!0,e.sink=e.throwL=e.throwR=0,e.load=0,e.trigger!==null&&(e.quality=e.kick/(3.71*de)),e.y+=(e.s-ue)*e.vy/e.v,e.air=e.y-I(e.s));return}e.angle=C(e.angle+(t===2?0:t)*n*1.13/de,-1,1);let r=R(e.s),i=e.v-r.along*p/f,a=e.vx-r.cross*p/f,o=me(i,e.vy,a),s=ge(e.vy,i),c=.14-.32*e.angle;e.airSteps++,e.headwind+=fe(0,r.along),e.tailwind+=pe(0,r.along);let l=ye(c-Math.PI/12);e.trimLoss+=C((l-.025)/.23+(t?.14:0));let u=xe(o)/le*.006*C(c/.255,-.35,1)*be(-xe(pe(0,c-.26)/.135)),d=xe(o)/le*(.0025+.021*xe(c));e.v-=n*(d*_e(s)+u*ve(s)),e.vy+=n*(u*_e(s)-d*ve(s)-9.81),e.vx-=n*(d*a/o+.35*a),e.x+=n*e.vx,e.pitch+=(s+c-e.pitch)*.071/de;let m=e.air;if(e.s+=e.v*n,e.y+=e.vy*n,e.air=pe(0,e.y-I(e.s)),e.flight=e.s-ue,e.longest=e.flight,e.top=pe(e.top,me(e.v,e.vy,e.vx)),!e.air){e.s-=e.v*n*(1-m/(m+I(e.s)-e.y||1)),e.cm=Math.round((e.s-ue)*f*100),e.y=I(e.s);let t=he(Ce(e.s));e.impact=e.v*ve(t)-e.vy*_e(t),e.error=e.pitch-t,e.shock=C(e.impact/(7*de)),e.hard=0,e.sink=.021+.037*C(e.impact/(12*de)),e.throwL=e.throwR=e.sink*.56,e.load=3,e.error>.245?e.reason=`스키 끝이 너무 높음`:e.error<-.245?e.reason=`스키 끝이 눈에 박힘`:e.impact>15.25*de&&(e.reason=`착지가 너무 강함`),e.status=e.reason?`crash`:`finished`,e.reason||(e.pitch=t,e.vy=e.v*Ce(e.s))}}var B={jump:!0,height:we,ice:(e,t)=>t<26.400000000000002&&Math.abs(e)<.68?.68:0,powder:(e,t)=>C((Math.abs(e)-8)/11),width:()=>14,center:()=>0,obstacles:[],slope:(e,t)=>[(we(e+.05,t)-we(e-.05,t))*10,(we(e,t+.05)-we(e,t-.05))*10]};function Ee(e){if(e.status!==`finished`)return null;let t=e=>Math.round(2*e)/2,n=t(5*C(e.quality)),r=t(5*C(1-e.trimLoss/Math.max(1,e.airSteps))),i=C((ye(e.error)-.04)/.205),a=C((e.impact-4*de)/(11.25*de)),o=t(10-6*i-4*a);return{takeoff:n,flight:r,landing:o,total:n+r+o}}var De=e=>(ue-e)*f*100,Oe=e=>e>16?`early`:e<5?`late`:`hit`;function ke(e){if(e===null)return`도약 없음`;let t=De(e);return{early:`너무 이름`,hit:Math.abs(t-10)<=1.5?`완벽한 도약`:`좋은 도약`,late:`너무 늦음`}[Oe(t)]+` · `+Math.round(t)+` cm`}var Ae=new Map,je={getItem(e){if(Ae.has(e))return Ae.get(e);try{return localStorage.getItem(e)}catch{return null}},setItem(e,t){try{localStorage.setItem(e,t),Ae.delete(e)}catch{Ae.set(e,String(t))}}};function Me(e){return Ae.has(e)}var Ne={auto:`자동`,drone:`드론`,action:`액션`,follow:`추적`};function V(e,t,n,r,i){if(t.status!==`running`||e===`follow`)return``;if(e!==`auto`)return e;if(i)return``;let a=n.length-t.tick;if(t.jump)return t.s<14.400000000000002?`drone`:t.took?``:`action`;if(a<120||n.at(-1).s-t.s<17)return``;if(r.some(e=>e.shot===`macro`&&t.tick>e.from&&t.tick<=e.to+1))return`macro`;let o=t.tick/120%11;return o<3.6?`drone`:o<6.7?`action`:``}function Pe(e,t,n,r,i,a,o){let{x:s,s:c,y:l,tick:u,jump:d}=t,f=e.aspect<.85,p=u/120,m=r===`drone`,h=e.position;if(m){let t=o?.5:Math.cos(p*.69),r=t*(d?7:10),a=(d?7:10)+(f?2:0),u=(d?9:13)+2*t;h.set(s+r,l+u,-c+a);for(let e=1;e<=8;e++){let t=e/8;h.y=Math.max(h.y,l+(n(s+r*t,c-a*t)-l-.18)/t+2.1)}e.lookAt(s+1.8*Math.sin(i),l-.3,-c-(d?1.1:2.2)),e.fov=f?56:46}else{let r=f?.38:.75,u=f?1.6:1.18,d=Math.sin(i),p=Math.cos(i),m=s+r*p-u*d,g=c-r*d-u*p,_=o?0:C(t.shock)*.055;h.set(m,Math.max(l+.94,n(m,g)+.77)-_,-g);let v=n(s+d*6,c+p*6);e.lookAt(s+d*6,l+C(v-l,-2.25,.55)+.62,-c-p*6),o||e.rotateZ(C(a,-1,1)*.115+_*.26),e.fov=f?95:82}e.updateProjectionMatrix()}function Fe(e){let t=e.length-1,n=e.findIndex(e=>e.took);if(n<0||e[t]?.status!==`finished`)return null;let r=Math.max(0,n-96),i=0;return a=>{let o=r;if(r>=t&&(i+=a,i>1.55))return null;let s=t-r,c=r<n+24?.24:s>45?.21:.09;return r=Math.min(t,r+a*c/(p*h)),{frame:e[Math.floor(r)],release:o<n&&r>=n,post:i,shot:r>=t-37?`snowcam`:`jumpcam`}}}function Ie(){let e=null,t=0,n=1,r=!1,i=0,a=0;function o(){e=null,r=!1,a=0}function s(o,s,c){return e===null&&(e=o,t=s,n=1,r=!c.air,i=c.tick+(r?10:0),a=r?0:c.tick+9,!0)}function c(r,i){r===e&&(t-i>16?n=-1:t-i<7&&(n=1))}function l(t,n){t===e&&(n?o():e=null)}return{down:s,move:c,release:l,clear:o,takeImpulse(){let e=r;return r=!1,e},pitch(t){return!t.air||t.s<=1?0:e===null?t.tick<a?n:0:n<0||t.tick>=i?n:0}}}var Le=e=>600+(e-300)*3,Re=e=>(e/10).toFixed(1).replace(`.`,`,`),ze=[[5,5,10],[4,6,10],[6,4,10],[5,6,9],[5,4,11]];function Be({takeoff:e,flight:t,landing:n}){let r=ze.map(([r,i,a])=>5*Math.round(2*(r*e/5+i*t/5+a*n/10))),i=r.map((e,t)=>t).sort((e,t)=>r[e]-r[t]);return{marks:r,dropped:[i[0],i[4]],style:r[i[1]]+r[i[2]]+r[i[3]]}}var Ve=e=>e*(e<0?18:24);function He(e){if(e.status!==`finished`)return null;let{marks:t,dropped:n,style:r}=Be(Ee(e)),i=Le(e.cm),a=Math.round((Ve(e.headwind)+Ve(e.tailwind))/e.airSteps)||0;return{cm:e.cm,distance:i,style:r,wind:a,total:i+r+a,marks:t,dropped:n}}var Ue=e=>document.getElementById(e),We=e=>(e/100).toFixed(2).replace(`.`,`,`)+` m`,Ge=e=>(e>0?`+`:``)+Re(e).replace(`-`,`−`),Ke=(e,t)=>{let n=document.createElement(`div`);n.textContent=e;let r=document.createElement(`b`);return r.textContent=t,n.append(r),n},qe=940,Je=650,Ye;function Xe(e,t){if(!Ye)return;let n=Ue(`resultTitle`);Ye.start??=e;let r=(e-Ye.start-qe)/Je;if(t||r>=1)return n.removeAttribute(`data-count`),n.removeAttribute(`aria-label`),Ye=null,!0;if(r>=0){let e=Math.floor(Ye.total*(1-(1-r)**2));n.dataset.count=Re(e)+` p`}}function Ze(e,t){if(Xe(0,!0),Ue(`marks`).hidden=!e,!e)return;if(!t){let t=Ue(`resultTitle`);t.setAttribute(`aria-label`,t.textContent),t.dataset.count=`– p`,Ue(`results`).style.setProperty(`--total-at`,`1590ms`),Ye={total:e.total}}Ue(`pointsSplit`).replaceChildren(Ke(`거리`,Re(e.distance)),Ke(`스타일`,Re(e.style)),Ke(`바람`,Ge(e.wind)));let n=e.marks.map((t,n)=>{let r=e.dropped.includes(n),i=document.createElement(r?`s`:`b`);return i.textContent=Re(t),i.setAttribute(`aria-label`,`심판 `+(n+1)+`, `+i.textContent+(r?`, 제외`:``)),i.style.setProperty(`--i`,n),i});Ue(`judges`).replaceChildren(...n)}function Qe(e,t){Ue(`fallAir`).hidden=e?.airBonus==null,Ue(`headBonus`).hidden=!e?.headFirst,e?(t||(Ue(`resultTitle`).textContent=e.total+` fallpoeng`),Ue(`fallTitle`).textContent=t?e.total+` fallpoeng`:e.headFirst?e.base+` grunnpoeng`:e.degrees>=360?`공중제비!`:`넘어짐 분석`,e.airBonus!=null&&Ue(`fallAir`).replaceChildren(Ke(`최고 높이`,e.heightCm+` cm`),Ke(`공중 체공`,e.airCm+` cm`),Ke(`공중 보너스`,`+`+e.airBonus+` p`)),Ue(`fallData`).replaceChildren(Ke(`구른 거리`,We(e.cm)),Ke(`충격`,(e.speed/10).toFixed(1).replace(`.`,`,`)+` km/t`),Ke(`회전`,e.degrees+`°`))):(Ue(`fallTitle`).textContent=`넘어짐 점수`,Ue(`fallData`).replaceChildren())}function $e(e,t){let n=e.length-1,r=e[n];if(!r)return[];let i,a,o,s,c=0;for(let r=0;r<n;r++){let l=e[r];if(l.air>0)c=0,l.flight>1&&(!a||a.score<l.air)&&(a={i:r,score:l.air});else if(c++,c>54&&l.v>4&&!l.took){let e=l.v*.04+l.deep+Math.abs(l.lean)*.42+Math.min(1.4,l.load)*.22;(!i||e>i.score)&&(i={i:r-26,score:e})}if(l.slide?.tick===l.tick&&(!s||s.score<l.slide.power)&&(s={i:r,score:l.slide.power}),!(r%5||l.jump||l.v<6||r>n-92)){t?.focus?.(l.x,l.s);for(let[e,n,,i,a]of t?.obstacles??ee){if(l.air>a||Math.abs(n-l.s)>.55)continue;let t=Math.abs(e-l.x)-i-.22;t>0&&t<1.35&&(!o||t<o.gap)&&(o={i:r,gap:t})}}}t?.focus?.(r.x,r.s);let l=[],u=(e,t,r,i,a,o=0)=>{let s=Math.min(n,Math.round(r+i/2)),c=Math.max(0,s-i);l.push({shot:e,title:t,from:c,to:s,seconds:a,post:o})};n>180&&u(`drone`,`출발부터`,70,140,1.12);let d=r.jump?e.findIndex(e=>e.took):-1;d>105?u(`action`,`가장자리에서`,d-24,110,1.24):!r.jump&&n>320&&u(`action`,`스키 위`,Math.min(350,Math.floor(n/2)),148,1.25),i&&u(`macro`,`강철 엣지`,i.i,48,1.65),a&&u(`flight`,r.jump?`활공`:`스키 아래 공기`,a.i,Math.min(152,n),1.85),o&&Math.abs(o.i-(a?.i??-300))>95&&u(`close`,`아슬아슬한 차이`,o.i,120,1.15),s&&u(`sluff`,`눈사태`,s.i+44,98,1.72),l.sort((e,t)=>e.from-t.from);let f=r.status===`crash`,p=f?3.2:t?.endless?0:r.jump?1.2:2.3;return u(`end`,f?`넘어짐`:t?.endless?`마지막 턴`:r.jump?`착지`:`결승 통과`,n,Math.min(n,105),p?1.23:1.75,p),l}function et(e,t){let n=Math.cos(t),r=Math.sin(t),i=[-1,1].map(e=>({side:e,power:0,x:0,y:0,z:0,near:0,speed:0}));return{add(t,a){let o=t.v*t.v+t.vx*t.vx;if(t.rest||!o)return;let s=t.x-e.x,c=a-e.y,l=t.s+e.z,u=n*s-r*l,d=-n*l-r*s,f=1/(1+(u*u+c*c+d*d)/10),p=t.mass*t.weight*o*f,m=Math.tanh(u*1.7),h=Math.sqrt(o);for(let e of i){let t=p*.5*(1+e.side*m);e.power+=t,e.x+=t*u,e.y+=t*c,e.z+=t*d,e.near+=t*f,e.speed+=t*h}},mix(e=1){return i.map(t=>{if(!t.power)return null;let n=1/t.power;return{x:t.x*n+t.side*.24,y:t.y*n,z:t.z*n,presence:t.near*n,speed:Math.min(1,t.speed*n/10),level:e*Math.sqrt(t.power/(180+t.power))}})}}}function tt(e){let t=0;if(e)for(let n of e)n&&(t+=n.level**2*(.25+.75*n.presence));let n=Math.min(1,Math.max(0,(t-.018)/.64));return 10**(-(15*n*n*(3-2*n))/20)}function nt(e,t,n,r,i){let a=[],o;function s(a){let o=e.createPanner();o.panningModel=`HRTF`,o.rolloffFactor=0;let s=e.createGain();s.gain.value=0,s.connect(o).connect(t);let c=[];function l(t,n,r=0){let i=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();if(i.buffer=t,i.loop=!0,a.type=`lowpass`,a.Q.value=-1,o.gain.value=0,c.push(i),r){let t=e.createBiquadFilter();t.type=`highpass`,t.frequency.value=r,i.connect(t).connect(a)}else i.connect(a);return a.connect(o).connect(s),i.start(0,n*t.duration),(e,t,n,r)=>{o.gain.setTargetAtTime(e,r,.055),a.frequency.setTargetAtTime(t,r,.06),i.playbackRate.setTargetAtTime(n,r,.09)}}let u=l(n,a?.63:.14),d=l(r,a?.23:.78,460),f=l(n,a?.32:.89,185),p,m=!1;function h(t,n,r){let c=e.currentTime;if(!t){m&&s.gain.setTargetAtTime(0,c,r?.012:.085),m=!1;return}!p&&i()&&(p=l(i(),a?.54:.07,210));let{x:h,y:g,z:_,speed:v,presence:y,level:b}=t,x=m?.045:.004;o.positionX.setTargetAtTime(h,c,x),o.positionY.setTargetAtTime(g,c,x),o.positionZ.setTargetAtTime(_,c,x);let S=(.53+.45*v)*(n?.78:1);u(.57,100+95*v+52*y,S,c),f(.1+.055*y,410+1100*y,S*.83,c),p?.(.24+.41*y,480+3200*y,S*.87,c),d((p?.2:.46)+.85*y,700+5900*y**2,S*1.12,c),s.gain.setTargetAtTime(b,c,m?.16:.2),m=!0}function g(){for(let e of c)e.stop();o.disconnect()}return{play:h,close:g}}return(e,t=!1,n=!1)=>{if(e?.some(Boolean))o&&=(clearTimeout(o),null),a.length||a.push(s(0),s(1));else{if(!a.length||o)return;o=setTimeout(()=>{for(let e of a)e.close();a.length=0,o=null},n?120:650)}for(let r=0;r<2;r++)a[r].play(e?.[r],t,n)}}var rt=new URLSearchParams(location.search),it=!rt.has(`hopp`)&&rt.has(`fri`),at=je.getItem(`music`)!==`off`,ot={file:`egga`,level:.12},st=[{file:`ryggvind`,title:`Ryggvind`,trim:.813},{file:`nordlys`,title:`Nordlys`,trim:.841},{file:`puls`,title:`Puls`,trim:1.318}],ct,lt,ut=st.find(e=>e.file===je.getItem(`ride-music`));function dt(){let e=(je.getItem(`ride-history`)||``).split(`,`).slice(-2),t=st.filter(t=>!e.includes(t.file)),n=ut||t[Math.floor(Math.random()*t.length)];return je.setItem(`ride-history`,[e.at(-1),n.file].join(`,`)),n}var ft=C(Number(je.getItem(`ride-volume`)??70)||0,0,100),pt=e=>.576*e.trim*(ft/100)**2;function mt(e,t,n){function r(){t.value=ft,t.setAttribute(`aria-valuetext`,ft+` 퍼센트`),n.value=ft+` %`}r(),t.oninput=()=>{ft=t.valueAsNumber,r(),je.setItem(`ride-volume`,ft),!gt&&ct?.track&&!ct.track.paused&&ct.fader.gain.setTargetAtTime(pt(ct),ht.context.currentTime,.05)};for(let t of st)e.add(new Option(t.title,t.file));e.value=ut?.file??`auto`,e.onchange=()=>{ut=st.find(t=>t.file===e.value),je.setItem(`ride-music`,e.value),ut&&ut!==ct&&(ct=null),wt()}}var ht,gt=!0,_t=1,vt=!1,yt=!1;function bt(e){ht=e,yt=!1,wt()}function xt(e){let t=ht.context,n=e.track=new Audio;n.loop=!0,e.fader=t.createGain(),e.fader.gain.value=0,t.createMediaElementSource(n).connect(e.fader),e===ot?e.fader.connect(ht):(lt||(lt=t.createGain(),lt.gain.value=_t,lt.connect(ht)),e.fader.connect(lt)),n.src=`music/`+e.file+`.mp3`}function St(e){e.track||xt(e);let{track:t,fader:n}=e;clearTimeout(e.stop);let r=ht.context;t.paused&&(r.state!==`running`&&r.resume().catch(()=>{}),t.play().catch(()=>{})),n.gain.setTargetAtTime(e===ot?ot.level:pt(e),r.currentTime,.22)}function Ct(e,t){e.track&&!e.track.paused&&(clearTimeout(e.stop),e.fader.gain.setTargetAtTime(0,ht.context.currentTime,t?.015:.06),t?e.track.pause():e.stop=setTimeout(()=>e.track.pause(),380))}function wt(){if(!ht)return;let e=!at||yt||vt||document.hidden,t=e?null:gt?ot:it?ct??=dt():null;for(let n of[ot,...st])n===t?St(n):Ct(n,e)}function Tt(e,t=!1){t&&(ct=null),gt!==e&&(gt=e,wt())}function Et(e){vt=e,wt()}function Dt(){yt=!0,wt()}function Ot(e){if(!it)return;let t=tt(e);if(t===_t||(_t=t,!lt))return;let n=lt.gain;n.setTargetAtTime(t,ht.context.currentTime,t<n.value?.14:.7)}function kt(){at=!at,je.setItem(`music`,at?`on`:`off`),wt()}document.addEventListener(`visibilitychange`,wt);function At(e,t){if(!t)return null;let n=Math.max(0,t.impact),r=t.speed,i=e.jump?n+Math.min(6,Math.abs(e.error)*8):n+.12*r,a=i<6?0:i<14?1:2,o=(e.tick+Math.round(Math.abs(e.x)*8))%2+1;return{level:a,voice:[`puff`,`cry`,`yell`][a]+o,force:Math.min(1,.18+i/22),pan:Math.max(-.66,Math.min(.66,-t.normal.x*.61)),surface:t.hit?.[2]??`snow`,separate:t.separate}}var{sin:jt,min:Mt,abs:Nt,max:Pt,hypot:Ft,sqrt:It,random:Lt}=Math,Rt=ee.filter(e=>e[2]===`pine`),zt=[],Bt,Vt,Ht,Ut,Wt;function Gt(e,t){hn&&(Ot(e),Wt?.(e,t))}var Kt={},qt=je.getItem(`voices`)!==`off`;function Jt(){if(!Ht)return;let{src:e,gain:t}=Ht;t.gain.setTargetAtTime(0,H.currentTime,.009),e.stop(H.currentTime+.05),Ht=null}function Yt(){qt=!qt,qt||Jt(),je.setItem(`voices`,qt?`on`:`off`)}if(typeof location<`u`&&/^https?:/.test(location.protocol)){let e=new OfflineAudioContext(1,1,44100);fetch(`fall/contacts.mp3`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>Kt.contacts=e).catch(()=>{});for(let t of[`puff`,`cry`,`yell`])for(let n of[1,2]){let r=t+n;fetch(`fall/`+r+`.mp3`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>{Kt[r]=e}).catch(()=>{})}fetch(`voss.mp3`).then(e=>e.arrayBuffer()).then(e=>new OfflineAudioContext(2,1,44100).decodeAudioData(e)).then(e=>{Bt=e,H&&Xt()}).catch(()=>{})}function Xt(){let e=Math.floor(Bt.sampleRate*8.45),t=Math.floor(Bt.sampleRate*.37),n=H.createBuffer(2,e,Bt.sampleRate);for(let r=0;r<2;r++){let i=n.getChannelData(r),a=Bt.getChannelData(r),o=Math.floor(2.84*Bt.sampleRate);i.set(a.subarray(o,o+e));for(let n=0;n<t;n++){let r=1.5708*n/t;i[n]=Math.cos(r)*a[o+e+n]+jt(r)*i[n]}}Ut=n,yn(n,-.55,`lowpass`),Vt=zt.at(-1)}function Zt(e,t,n,r,i){if(!Bt)return;let a=H.createBufferSource(),o=H.createGain(),s=H.createStereoPanner(),c=H.currentTime;a.buffer=Bt,a.playbackRate.value=r,s.pan.value=i,a.connect(o).connect(s).connect($t),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(n,c+.006),o.gain.setTargetAtTime(1e-4,c+t*.32,t*.148),a.start(c,e),a.stop(c+t)}var H,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn=-1,fn=-1,pn,mn=!1,hn=je.getItem(`sound`)!==`off`;function gn(e){let t=H.createBuffer(2,Math.floor(H.sampleRate*3.7),H.sampleRate),n=48e3/H.sampleRate,r=Math.exp(-.014*n);for(let i=0;i<2;i++){let a=t.getChannelData(i),o=0,s=0;for(let t=0;t<a.length;t++)e&&(Lt()<68e-5*n&&(s=.25+Lt()*.75),Lt()<.009*n&&(o=(.15+s)*Lt()),s*=1-.0017*n,o*=r),a[t]=(2*Lt()-1)*(e?.035+o:1)}return t}function _n(e,t){let n=H.createBuffer(1,Math.ceil(e*H.sampleRate),H.sampleRate),r=n.getChannelData(0);for(let[e,n,i]of t){let t=2*Math.PI*e/H.sampleRate,a=Math.exp(-1/(i*H.sampleRate)),o=n;for(let e=0;e<r.length&&o>1e-4;e++)r[e]+=o*jt(e*t),o*=a}return n}function vn(e,t,n){let r=H.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}function yn(e,t,n=`bandpass`){let r=H.createBufferSource(),i=H.createStereoPanner(),a=H.createGain(),o=vn(n,500,t);r.buffer=e,r.loop=!0,a.gain.value=0,r.connect(o).connect(i).connect(a).connect($t),r.start(0,Lt()*e.duration),zt.push((e,t,n,s,c=.036)=>{let l=H.currentTime;a.gain.setTargetAtTime(e,l,c),e&&(i.pan.setTargetAtTime(C(s,-.92,.92),l,.046),o.frequency.setTargetAtTime(t,l,.045),r.playbackRate.setTargetAtTime(n,l,.065))})}function bn(e=!0){if(!hn||!window.AudioContext)return;if(H){H.state!==`running`&&H.resume().catch(()=>{}),e&&bt(en);return}H=new AudioContext,Qt=H.createGain(),$t=H.createGain();let t=H.createDynamicsCompressor();t.threshold.value=-15,t.knee.value=10,t.ratio.value=5,t.attack.value=.003,t.release.value=.15,en=H.createWaveShaper(),en.curve=Float32Array.from({length:1025},(e,t)=>.91*Math.tanh((t-512)/468)),Qt.gain.value=.78,$t.connect(vn(`highpass`,42,-.5)).connect(t).connect(en).connect(Qt).connect(H.destination);let n=vn(`lowpass`,2630,-.4);$t.connect(n);for(let[e,r,i]of[[.026,-.67,.092],[.043,.72,.073],[.124,-.25,.041]]){let a=H.createDelay(.2),o=H.createStereoPanner(),s=H.createGain();a.delayTime.value=e,o.pan.value=r,s.gain.value=i,n.connect(a).connect(o).connect(s).connect(t)}nn=gn(!1),tn=gn(!0),an=_n(.32,[[83,.58,.05],[127,.32,.038],[204,.23,.023],[492,.2,.011]]),on=_n(.24,[[151,.5,.05],[429,.34,.033],[605,.21,.018],[1140,.12,.016]]),sn=_n(.12,[[568,.38,.022],[1530,.27,.013],[2492,.2,.014],[4091,.22,.006]]),rn=_n(.42,[[213,.32,.041],[615,.23,.048],[1289,.21,.064],[2215,.14,.033],[3921,.07,.029]]),cn=_n(.8,[[685,.19,.15],[1025,.22,.102],[1440,.18,.094],[2134,.21,.106],[3426,.1,.054]]),ln=_n(1.4,[[523.25,.53,.26],[1047,.16,.14],[1566,.06,.052],[2248,.035,.022]]),yn(nn,-.5,`lowpass`),yn(nn,.96),yn(tn,.78),yn(nn,.78),yn(tn,1.3),yn(nn,5.4),yn(tn,9.1),yn(nn,1.24),Wt=nt(H,$t,nn,tn,()=>Ut),yn(tn,1.62),yn(nn,.88),yn(nn,1.06),Bt&&Xt(),e&&bt(en)}function xn(e=!0){hn=!hn,e&&je.setItem(`sound`,hn?`on`:`off`),hn?bn():(Dt(),Jt(),Vn()),H&&Qt.gain.setTargetAtTime(hn?.78:0,H.currentTime,.009),hn&&wn(640)}function Sn(e,t,n,r,i=0,a=0,o=.2){let s=H.currentTime+i,c=H.createBufferSource(),l=H.createGain(),u=H.createStereoPanner();if(c.buffer=e,c.playbackRate.value=n,u.pan.value=C(r,-.95,.95),l.connect(u).connect($t),!a)return l.gain.value=t,c.connect(l),c.start(s),{src:c,gain:l};let d=vn(`bandpass`,a,.82);d.frequency.setValueAtTime(a,s),d.frequency.exponentialRampToValueAtTime(a*.29,s+o),c.connect(d).connect(l),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(t,s+Mt(.004,o*.06)),l.gain.exponentialRampToValueAtTime(t*.002,s+o),c.start(s,Lt()*1.5),c.stop(s+o)}function Cn(e=!1){if(!hn||!H)return;if(!un){let e=H.sampleRate;un=H.createBuffer(1,Math.round(.28*e),e);let t=un.getChannelData(0);for(let n=0;n<t.length;n++){let r=2*Math.PI*1e3*n/e,i=Mt(1,n/(.004*e),(t.length-1-n)/(.012*e));t[n]=i*(jt(r)+.09*jt(3*r))}}if(Sn(un,.15,1,0),!e)return;let t=.94+.12*Lt();Sn(sn,.105,t*1.14,-.15,.012),Sn(on,.23,t,.12,.245),Sn(on,.078,t*1.28,-.09,.278),Sn(tn,.41,t,.05,.25,3400,.18)}function wn(e,t=.17,n=0){hn&&H&&(e===425?(Sn(on,.27,1.28,-.15),Sn(sn,.31,.96,.12,.013),Sn(rn,.19,1.15,.21,.043),Sn(nn,.49,1,-.21,.015,3600,.074)):e===640?Sn(sn,.23,1.13,.04):e===523&&(Sn(nn,.48,.8,-.55,n,1120,t),Sn(cn,.28,.91,.49,n+.092),Sn(cn,.17,.905,.53,n+.23),Sn(cn,.081,.91,.61,n+.47)))}function Tn(e){if(!hn||!H||document.hidden)return;let t={line:[-5,0],score:[0,4,7],3:[-5,2,7],2:[0,7,9,12],1:[0,4,7,12,16]}[e];if(!t)return;let n=e===`line`?.105:e===`score`?.069:.117,r=e===`line`?.095:e===`score`?.13:.16;for(let[e,i]of t.entries()){let a=(e/(t.length-1)-.5)*.38;Sn(ln,r*(e===t.length-1?1:.77),2**(i/12),a,e*n)}e===1&&Sn(ln,.078,1,0,4*n)}function En(e){if(!hn||!H)return;let t=C(Ft(e.v,e.vy)/15,.45,1.15),n=t*(.62+.38*C(e.quality)),r=.73+.28*t;Zt(3.34,.18,1.24*n,1.21*r,-.08),Sn(tn,(Bt?.37:.77)*n,r,.09,0,3850,.13),Sn(an,.15*n,r*1.26,0,.009),Sn(nn,.67*t,r,-.23,.018,1160,.26),Sn(nn,.52*t,r,.27,.047,620,.38)}function Dn(e,t=!1){if(!hn||!H||H.currentTime-dn<.085)return;let n=C(Pt((e.impact||0)/11,e.shock||0));if(n<.095)return;dn=H.currentTime;let r=.13+.87*n,i=(e.lean||0)*.35,a=e.jump&&e.took?0:e.hard||0,o=(t?.76:1)*(.945+.11*Lt()),s=e.deep||0,c=r*(e.s<1?.54:.92);Nn(7+ ++An*3%7,.54*c,o*(1.14+.14*a),i,5700-2200*s),Zt(1.32,.51,1.15*c,o,i),Zt(3.34,.56,.47*c,o*.92,-i),a>.15&&Nn(14+An%2,.32*c*a,o,i,9400,.012),Sn(rn,(.04+.09*a)*c,o,i,.009),Sn(tn,.36*c,o,-.44+i,.015,2230,.32),Sn(tn,.28*c,o*.89,.48+i,.04,1530,.37)}function On({force:e,side:t,broken:n}){if(!hn||!H)return;let r=t*.67;Sn(tn,1.7*e,1.15,r,.037,3470,.33),Sn(nn,.62*e,1.23,r,.01,4900,.11),n&&(Sn(on,.48*e,1.92,r,.024),Sn(nn,.84*e,1.52,r,.028,2580,.041),Sn(on,.19*e,1.56,r,.056))}function kn(e,t){if(!H||!hn)return;let n=At(e,t);if(!n)return;let{voice:r,level:i,force:a,pan:o,surface:s,separate:c}=n,l=a*(H.currentTime-dn<.09?.48:1);s===`pine`?(Sn(on,.59*l,1.07,o),Sn(nn,.72*l,1,o,.005,560,.14),Sn(on,.29*l,1.69,o,.034)):s===`rock`&&(Sn(rn,.54*l,1.34,o),Sn(nn,.58*l,1,o,0,2910,.095)),s!==`snow`&&Sn(an,.18*l,.97,o,.009),c&&(Sn(sn,.42*l,1.34,-o,.024),Sn(rn,.21*l,1.45,-o,.072)),s!==`snow`&&c||(Pn(l,o,!1,e.hard||0,e.deep||0,t.speed),fn=H.currentTime),qt&&Kt[r]&&(Jt(),Ht=Sn(Kt[r],[.49,.62,.42][i],[1.12,1.16,1.2][i],o*.62,.044))}var An=0,jn=-1,Mn=0;function Nn(e,t,n,r,i,a=0){if(!Kt.contacts)return;let o=H.createBufferSource(),s=H.createGain(),c=H.createStereoPanner(),l=H.currentTime+a;o.buffer=Kt.contacts,o.playbackRate.value=n,c.pan.value=C(r,-.95,.95),s.gain.value=t,o.connect(vn(`lowpass`,i,-.6)).connect(s).connect(c).connect($t),o.start(l,e,.92)}function Pn(e,t,n,r,i,a){if(!Kt.contacts){Zt(1.3,.48,1.5*e,.88,t);return}let o=(n?1.26:1.07)+.1*r-.16*i-.14*e+.035*jt(++An*4),s=6200+7400*r-3500*i,c=C(a/9);Nn(!n&&e>.42?An%4:7+An*3%7,e*(n?.47:.86),o,t,s),c>.08&&Nn(4+An%3,e*.37*c,.79+.24*c,t*.6,s,.039),(r>.14||n)&&Nn(14+An%2,(.13+.3*r)*e,o*.89,t,11e3,.013)}function Fn(e,t,n){H&&hn&&n&&(H.currentTime-fn<.26&&e<4.5||(fn=H.currentTime,Pn(C((e-1)/7)**.69,C(n.dx*.55,-.76,.76),n.metal,n.hard,n.deep,n.speed)))}function In(e,t,n,r,i,a,o,s,c=i*.55,l=.5){let u=C(e/28,0,1.28),d=Nt(i),f=It(u)*t,p=(.48+.82*u)*a,m=.93+.12*jt(o*.12)+.061*jt(o*.32),h=C((H.currentTime-dn)*5,.46,1),g=(s?.6:1)*u**1.67*m*h*(.68+.57*l),_=(1-.86*r)*f*h,v=Vt?.39:.75,y=C(n*1.3);Vt?.(f*(.65+.46*d+.19*r)*h,(5800+4300*r-3900*y)*a,(.62+.55*u+.08*d)*a,c*.76,.028);let b=.22*jt(o*.081)-.19*i,x=.9+.094*jt(1.65*o)+.08*jt(7.31*o);zt[0](g*.5,(185+u*193)*a,p,b,.073),zt[1](g*.075,(580+u*675)*a*m,p,-b*.81,.059),zt[2](_*v*(1.45+2.1*n),(360+350*u)*a,p*.82,c*.71),zt[3](f*v*(1-.34*y)*(.18+.198*d+.072*n)*h*x,(550+920*u+430*r)*a,p,c*.65),zt[4](_*v*(.78+1.07*d-.35*y),(2440+1350*u)*a,p*1.13,c),zt[5](f*(.021+r*.21+.16*d)*x*h,(1470+1120*u+790*d)*a*x,p,c),zt[6](f*(.086+.61*r+.81*d)*h,(3510+1190*u+270*d)*a,p*.83,c),mn=!0}var Ln=0;function Rn(e,t,n){if(!hn||!H||document.hidden||H.state!==`running`)return;let r=H.currentTime;if(r<Ln)return;Ln=r+.12;let i=.77+.19*jt(r*.89)+.1*jt(r*2.3+n*.09),a=.46*jt(r*.42)+.13*jt(r*1.31),o=t?1.25:e?.76:1;zt[9](.22*o*i,290+124*i,.63+.15*i,a,.32),zt[10]((t?.032:.052)*i,1040+430*i,.74+.13*i,-a,.29),mn=!0}function zn(){H&&(zt[9](0,0,1,0,.32),zt[10](0,0,1,0,.22),Ln=0)}function Bn(){if(H){if(mn)for(let e of zt)e(0);mn=!1,pn=null}}function Vn(e,t=!1,n){if(!H)return;if(!e||!hn){Ot(null),Wt?.(null,!1,!0),Bn();return}let r=Ft(e.v,e.vx,e.vy),i=t?e.jump?.69:.54:1,a=e.air>0;In(r,a?0:Mt(1.26,It(e.load)+e.shock*.21),Pt(e.deep,C(e.sink*8)),e.jump&&e.took?0:e.hard,e.lean,i,e.s,a,void 0,e.jump?.54:(n?.exposure??D)(e.s,e.x)),!e.jump&&pn===!1&&e.air>0&&r>6&&Sn(tn,.32,i,e.lean*.6,0,3100*i,.19),pn=a;let o=0,s=0,c=0;if(!e.jump)for(let[t,r]of n?.trees??Rt){let n=t-e.x,i=r-e.s;if(Nt(n)>7||Nt(i)>9)continue;let a=(1-Nt(n)/7)**2/(1+(i/2.6)**2);a>o&&(o=a,s=Math.sign(n)*.81,c=550+180*Math.tanh(i*.56))}let l=!n&&!e.jump;if(zt[7](o*C(r/18)*(l?1.32:.86),c*i,1,s,.028),l){let t=H.currentTime,n=D(e.s),c=.75+.19*jt(t*1.72+e.s*.073)+.11*jt(t*.61-e.s*.14),l=.51*jt(t*.85+e.s*.029),u=C(r/28),d=c*(.45+.55*u)*(a?1.26:1);zt[9]((.19+.37*n)*d,(330+175*u+95*c)*i,.82+.21*c,l,.16),zt[10]((.048+.101*(1-n)+.16*o)*d,(1230+360*c)*i,1.03+.08*c,s*.5-l,.1)}}function Hn(e,t,n){if(!hn||!H)return;if(e.skid!==void 0){let t=Ft(e.v,e.vx,e.vy);In(t,C(t/3)*(1+1.45*e.skid),.23+.57*e.skid,.12,e.lean,.62+.24*e.skid,e.s,!1,e.side*e.skid*.48),zt[8](1.68*e.skid,850+1260*e.skid,.72,e.side*.55);return}let r=e.status===`finished`,i=t?+!t.settled:C(1-n/(r?1.46:.88)),a=(t?t.skiSpeed:Ft(e.v,e.vy,e.vx))*i,o=t?.by?.belly,s=t?.by?.mountL,c=s&&o?C((s.pos.x-o.pos.x)/5,-.79,.79):0,l=i*(t?s?.contact?.89:0:1);if(t){let e=Object.values(t.by).filter(e=>!e.metal&&e.contact),n=e.reduce((e,t)=>Math.max(e,t.v.length()),0),r=i*C(n/8)*C(e.length/3);zt[8](r*.28,430+25*n,.6,-.62*c),r>.05&&H.currentTime-jn>.48&&(jn=H.currentTime,Nn(4+ ++Mn%3,.34*r,.84+.14*r,-.62*c,2600+180*n))}In(a,l,r?.28:.72,e.jump?0:e.hard,e.lean,t?.58:.65,e.s+n*a*.28,!1,c),t||zt[8](0)}function Un(){if(!hn||!H?.createMediaStreamDestination)return;let e=H.createMediaStreamDestination();return Qt.connect(e),{track:e.stream.getAudioTracks()[0],close(){Qt.disconnect(e)}}}var Wn=`attached`,Gn=1e3,Kn=1001,qn=1002,Jn=1003,Yn=1004,Xn=1005,Zn=1006,Qn=1007,$n=1008,er=1009,tr=1010,nr=1011,rr=1012,ir=1013,ar=1014,or=1015,sr=1016,cr=1017,lr=1018,ur=1020,dr=35902,fr=35899,pr=1021,mr=1022,hr=1023,gr=1026,_r=1027,vr=1028,yr=1029,br=1030,xr=1031,Sr=1033,Cr=33776,wr=33777,Tr=33778,Er=33779,Dr=35840,Or=35841,kr=35842,Ar=35843,jr=36196,Mr=37492,Nr=37496,Pr=37488,Fr=37489,Ir=37490,Lr=37491,Rr=37808,zr=37809,Br=37810,Vr=37811,Hr=37812,Ur=37813,Wr=37814,Gr=37815,Kr=37816,qr=37817,Jr=37818,Yr=37819,Xr=37820,Zr=37821,Qr=36492,$r=36494,ei=36495,ti=36283,ni=36284,ri=36285,ii=36286,ai=2300,oi=2301,si=2302,ci=2303,li=2400,ui=2401,di=2402,fi=2500,pi=3200,mi=3201,hi=`srgb`,gi=`srgb-linear`,_i=`linear`,vi=`srgb`,yi=7680,bi=35044,xi=35048,Si=2e3;function Ci(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ti(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ei(){let e=Ti(`canvas`);return e.style.display=`block`,e}var Di={};function Oi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ki(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=ki(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=ki(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ai(...e){let t=e.join(` `);t in Di||(Di[t]=!0,U(...e))}function ji(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Mi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Pi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Fi=1234567,Ii=Math.PI/180,Li=180/Math.PI;function Ri(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Pi[e&255]+Pi[e>>8&255]+Pi[e>>16&255]+Pi[e>>24&255]+`-`+Pi[t&255]+Pi[t>>8&255]+`-`+Pi[t>>16&15|64]+Pi[t>>24&255]+`-`+Pi[n&63|128]+Pi[n>>8&255]+`-`+Pi[n>>16&255]+Pi[n>>24&255]+Pi[r&255]+Pi[r>>8&255]+Pi[r>>16&255]+Pi[r>>24&255]).toLowerCase()}function zi(e,t,n){return Math.max(t,Math.min(n,e))}function Bi(e,t){return(e%t+t)%t}function Vi(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Hi(e,t,n){return e===t?0:(n-e)/(t-e)}function Ui(e,t,n){return(1-n)*e+n*t}function Wi(e,t,n,r){return Ui(e,t,1-Math.exp(-n*r))}function Gi(e,t=1){return t-Math.abs(Bi(e,t*2)-t)}function Ki(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function qi(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ji(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Yi(e,t){return e+Math.random()*(t-e)}function Xi(e){return e*(.5-Math.random())}function Zi(e){e!==void 0&&(Fi=e);let t=Fi+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qi(e){return e*Ii}function $i(e){return e*Li}function ea(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function ta(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function na(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ra(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ia(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aa(e,t){if(t.constructor===Float32Array)return e;let n=ia(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function oa(e,t){if(t.constructor===Float32Array)return e;let n=ia(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var sa={DEG2RAD:Ii,RAD2DEG:Li,generateUUID:Ri,clamp:zi,euclideanModulo:Bi,mapLinear:Vi,inverseLerp:Hi,lerp:Ui,damp:Wi,pingpong:Gi,smoothstep:Ki,smootherstep:qi,randInt:Ji,randFloat:Yi,randFloatSpread:Xi,seededRandom:Zi,degToRad:Qi,radToDeg:$i,isPowerOfTwo:ea,ceilPowerOfTwo:ta,floorPowerOfTwo:na,setQuaternionFromProperEuler:ra,normalize:oa,denormalize:aa},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zi(this.x,e.x,t.x),this.y=zi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zi(this.x,e,t),this.y=zi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ca=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ua.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ua.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zi(this.x,e.x,t.x),this.y=zi(this.y,e.y,t.y),this.z=zi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zi(this.x,e,t),this.y=zi(this.y,e,t),this.z=zi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new K,ua=new ca,da=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ai(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fa.makeScale(e,t)),this}rotate(e){return Ai(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return Ai(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fa=new da,pa=new da().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ma=new da().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ha(){let e={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_a(e.r),e.g=_a(e.g),e.b=_a(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=va(e.r),e.g=va(e.g),e.b=va(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_i:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gi]:{primaries:t,whitePoint:r,transfer:_i,toXYZ:pa,fromXYZ:ma,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:r,transfer:vi,toXYZ:pa,fromXYZ:ma,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),e}var ga=ha();function _a(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function va(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ya,ba=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ya===void 0&&(ya=Ti(`canvas`)),ya.width=e.width,ya.height=e.height;let t=ya.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ya}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ti(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_a(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_a(t[e]/255)*255):t[e]=_a(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xa=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ca(r[t].image)):e.push(Ca(r[t]))}else e=Ca(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ca(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ba.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var wa=0,Ta=new K,Ea=class e extends Ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Kn,i=Kn,a=Zn,o=$n,s=hr,c=er,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wa++}),this.uuid=Ri(),this.name=``,this.source=new Sa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new da,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x-=Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case qn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y-=Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case qn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ea.DEFAULT_IMAGE=null,Ea.DEFAULT_MAPPING=300,Ea.DEFAULT_ANISOTROPY=1;var Da=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zi(this.x,e.x,t.x),this.y=zi(this.y,e.y,t.y),this.z=zi(this.z,e.z,t.z),this.w=zi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zi(this.x,e,t),this.y=zi(this.y,e,t),this.z=zi(this.z,e,t),this.w=zi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Da(0,0,e,t),this.scissorTest=!1,this.viewport=new Da(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ea({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ka=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Aa=class extends Ea{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ja=class extends Ea{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ma.setFromMatrixColumn(e,0).length(),i=1/Ma.setFromMatrixColumn(e,1).length(),a=1/Ma.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pa,e,Fa)}lookAt(e,t,n){let r=this.elements;return Ra.subVectors(e,t),Ra.lengthSq()===0&&(Ra.z=1),Ra.normalize(),Ia.crossVectors(n,Ra),Ia.lengthSq()===0&&(Math.abs(n.z)===1?Ra.x+=1e-4:Ra.z+=1e-4,Ra.normalize(),Ia.crossVectors(n,Ra)),Ia.normalize(),La.crossVectors(Ra,Ia),r[0]=Ia.x,r[4]=La.x,r[8]=Ra.x,r[1]=Ia.y,r[5]=La.y,r[9]=Ra.y,r[2]=Ia.z,r[6]=La.z,r[10]=Ra.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ma.set(r[0],r[1],r[2]).length(),o=Ma.set(r[4],r[5],r[6]).length(),s=Ma.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Na.copy(this);let c=1/a,l=1/o,u=1/s;return Na.elements[0]*=c,Na.elements[1]*=c,Na.elements[2]*=c,Na.elements[4]*=l,Na.elements[5]*=l,Na.elements[6]*=l,Na.elements[8]*=u,Na.elements[9]*=u,Na.elements[10]*=u,t.setFromRotationMatrix(Na),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Si,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Si,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ma=new K,Na=new q,Pa=new K(0,0,0),Fa=new K(1,1,1),Ia=new K,La=new K,Ra=new K,za=new q,Ba=new ca,Va=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(zi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-zi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(zi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-zi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(zi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-zi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return za.makeRotationFromQuaternion(e),this.setFromRotationMatrix(za,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ba.setFromEuler(this),this.setFromQuaternion(Ba,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Va.DEFAULT_ORDER=`XYZ`;var Ha=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ua=0,Wa=new K,Ga=new ca,Ka=new q,qa=new K,Ja=new K,Ya=new K,Xa=new ca,Za=new K(1,0,0),Qa=new K(0,1,0),$a=new K(0,0,1),eo={type:`added`},to={type:`removed`},no={type:`childadded`,child:null},ro={type:`childremoved`,child:null},io=class e extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ua++}),this.uuid=Ri(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Va,r=new ca,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new da}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(Za,e)}rotateY(e){return this.rotateOnAxis(Qa,e)}rotateZ(e){return this.rotateOnAxis($a,e)}translateOnAxis(e,t){return Wa.copy(e).applyQuaternion(this.quaternion),this.position.add(Wa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Za,e)}translateY(e){return this.translateOnAxis(Qa,e)}translateZ(e){return this.translateOnAxis($a,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ka.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ka.lookAt(Ja,qa,this.up):Ka.lookAt(qa,Ja,this.up),this.quaternion.setFromRotationMatrix(Ka),r&&(Ka.extractRotation(r.matrixWorld),Ga.setFromRotationMatrix(Ka),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eo),no.child=e,this.dispatchEvent(no),no.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ka.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ka.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ka),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eo),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,Ya),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,Xa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};io.DEFAULT_UP=new K(0,1,0),io.DEFAULT_MATRIX_AUTO_UPDATE=!0,io.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ao=class extends io{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oo={type:`move`},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ao;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},co={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},lo={h:0,s:0,l:0},uo={h:0,s:0,l:0};function fo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ga.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ga.workingColorSpace){return this.r=e,this.g=t,this.b=n,ga.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ga.workingColorSpace){if(e=Bi(e,1),t=zi(t,0,1),n=zi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fo(i,r,e+1/3),this.g=fo(i,r,e),this.b=fo(i,r,e-1/3)}return ga.colorSpaceToWorking(this,r),this}setStyle(e,t=hi){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){let n=co[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return ga.workingToColorSpace(po.copy(this),e),Math.round(zi(po.r*255,0,255))*65536+Math.round(zi(po.g*255,0,255))*256+Math.round(zi(po.b*255,0,255))}getHexString(e=hi){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ga.workingColorSpace){ga.workingToColorSpace(po.copy(this),t);let n=po.r,r=po.g,i=po.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ga.workingColorSpace){return ga.workingToColorSpace(po.copy(this),t),e.r=po.r,e.g=po.g,e.b=po.b,e}getStyle(e=hi){ga.workingToColorSpace(po.copy(this),e);let t=po.r,n=po.g,r=po.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(lo),this.setHSL(lo.h+e,lo.s+t,lo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(lo),e.getHSL(uo);let n=Ui(lo.h,uo.h,t),r=Ui(lo.s,uo.s,t),i=Ui(lo.l,uo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},po=new J;J.NAMES=co;var mo=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ho=class extends io{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Va,this.environmentIntensity=1,this.environmentRotation=new Va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},go=new K,_o=new K,vo=new K,yo=new K,bo=new K,xo=new K,So=new K,Co=new K,wo=new K,To=new K,Eo=new Da,Do=new Da,Oo=new Da,ko=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),go.subVectors(e,t),r.cross(go);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){go.subVectors(r,t),_o.subVectors(n,t),vo.subVectors(e,t);let a=go.dot(go),o=go.dot(_o),s=go.dot(vo),c=_o.dot(_o),l=_o.dot(vo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yo)!==null&&yo.x>=0&&yo.y>=0&&yo.x+yo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yo.x),s.addScaledVector(a,yo.y),s.addScaledVector(o,yo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Eo.setScalar(0),Do.setScalar(0),Oo.setScalar(0),Eo.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Eo,i.x),a.addScaledVector(Do,i.y),a.addScaledVector(Oo,i.z),a}static isFrontFacing(e,t,n,r){return go.subVectors(n,t),_o.subVectors(e,t),go.cross(_o).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return go.subVectors(this.c,this.b),_o.subVectors(this.a,this.b),go.cross(_o).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bo.subVectors(r,n),xo.subVectors(i,n),Co.subVectors(e,n);let s=bo.dot(Co),c=xo.dot(Co);if(s<=0&&c<=0)return t.copy(n);wo.subVectors(e,r);let l=bo.dot(wo),u=xo.dot(wo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bo,a);To.subVectors(e,i);let f=bo.dot(To),p=xo.dot(To);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return So.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(So,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bo,a).addScaledVector(xo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ao=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Mo):Mo.fromBufferAttribute(r,t),Mo.applyMatrix4(e.matrixWorld),this.expandByPoint(Mo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mo),Mo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),Vo.subVectors(this.max,Bo),Po.subVectors(e.a,Bo),Fo.subVectors(e.b,Bo),Io.subVectors(e.c,Bo),Lo.subVectors(Fo,Po),Ro.subVectors(Io,Fo),zo.subVectors(Po,Io);let t=[0,-Lo.z,Lo.y,0,-Ro.z,Ro.y,0,-zo.z,zo.y,Lo.z,0,-Lo.x,Ro.z,0,-Ro.x,zo.z,0,-zo.x,-Lo.y,Lo.x,0,-Ro.y,Ro.x,0,-zo.y,zo.x,0];return!Wo(t,Po,Fo,Io,Vo)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,Po,Fo,Io,Vo))?!1:(Ho.crossVectors(Lo,Ro),t=[Ho.x,Ho.y,Ho.z],Wo(t,Po,Fo,Io,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jo=[new K,new K,new K,new K,new K,new K,new K,new K],Mo=new K,No=new Ao,Po=new K,Fo=new K,Io=new K,Lo=new K,Ro=new K,zo=new K,Bo=new K,Vo=new K,Ho=new K,Uo=new K;function Wo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Uo.fromArray(e,a);let o=i.x*Math.abs(Uo.x)+i.y*Math.abs(Uo.y)+i.z*Math.abs(Uo.z),s=t.dot(Uo),c=n.dot(Uo),l=r.dot(Uo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Go=new K,Ko=new G,qo=0,Jo=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bi,this.updateRanges=[],this.gpuType=or,this.version=0,this._normalizationScale=e===void 0?void 0:ia(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXYZ(t,Go.x,Go.y,Go.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix4(e),this.setXYZ(t,Go.x,Go.y,Go.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyNormalMatrix(e),this.setXYZ(t,Go.x,Go.y,Go.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.transformDirection(e),this.setXYZ(t,Go.x,Go.y,Go.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?aa(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?oa(e,this.array):Math.round(e*t)}},Yo=class extends Jo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xo=class extends Jo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Zo=class extends Jo{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qo=new Ao,$o=new K,es=new K,ts=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Qo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);let t=$o.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector($o,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(es.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(es)),this.expandByPoint($o.copy(e.center).sub(es))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ns=0,rs=new q,is=new io,as=new K,os=new Ao,ss=new Ao,cs=new K,ls=class e extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=Ri(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ci(e)?Xo:Yo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new da().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rs.makeRotationFromQuaternion(e),this.applyMatrix4(rs),this}rotateX(e){return rs.makeRotationX(e),this.applyMatrix4(rs),this}rotateY(e){return rs.makeRotationY(e),this.applyMatrix4(rs),this}rotateZ(e){return rs.makeRotationZ(e),this.applyMatrix4(rs),this}translate(e,t,n){return rs.makeTranslation(e,t,n),this.applyMatrix4(rs),this}scale(e,t,n){return rs.makeScale(e,t,n),this.applyMatrix4(rs),this}lookAt(e){return is.lookAt(e),is.updateMatrix(),this.applyMatrix4(is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Zo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];os.setFromBufferAttribute(n),this.morphTargetsRelative?(cs.addVectors(this.boundingBox.min,os.min),this.boundingBox.expandByPoint(cs),cs.addVectors(this.boundingBox.max,os.max),this.boundingBox.expandByPoint(cs)):(this.boundingBox.expandByPoint(os.min),this.boundingBox.expandByPoint(os.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(os.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ss.setFromBufferAttribute(n),this.morphTargetsRelative?(cs.addVectors(os.min,ss.min),os.expandByPoint(cs),cs.addVectors(os.max,ss.max),os.expandByPoint(cs)):(os.expandByPoint(ss.min),os.expandByPoint(ss.max))}os.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cs.fromBufferAttribute(a,t),o&&(as.fromBufferAttribute(e,t),cs.add(as)),r=Math.max(r,n.distanceToSquared(cs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Jo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Jo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cs.fromBufferAttribute(e,t),cs.normalize(),e.setXYZ(t,cs.x,cs.y,cs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Jo(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bi,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ds(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ds(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ds(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ri()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fs=new K,ps=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ia(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix4(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyNormalMatrix(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.transformDirection(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Oi(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Jo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oi(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?aa(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?oa(e,this.data.array):Math.round(e*t)}},ms=new K,hs=new K,gs=new da,_s=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ms.subVectors(n,t).cross(hs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ms),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gs.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vs=0,ys=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=Ri(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _s().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bs=new K,xs=new K,Ss=new K,Cs=new K,ws=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,oe=j-P*N,se=M-ee*N,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=te*(ce*D+F*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Va,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Es=new q,Ds=new ws,Os=new ts,ks=new K,As=new K,js=new K,Ms=new K,Ns=new K,Ps=new K,Fs=new K,Is=new K,Ls=class extends io{constructor(e=new ls,t=new Ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ps.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ns.fromBufferAttribute(s,e),a?Ps.addScaledVector(Ns,r):Ps.addScaledVector(Ns.sub(t),r))}t.add(Ps)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(i),Ds.copy(e.ray).recast(e.near),Os.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Os,ks)===null||Ds.origin.distanceToSquared(ks)>(e.far-e.near)**2)||(Es.copy(i).invert(),Ds.copy(e.ray).applyMatrix4(Es),(n.boundingBox===null||Ds.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=zs(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=zs(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=zs(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=zs(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Rs(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Is.copy(s),Is.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Is);return l<n.near||l>n.far?null:{distance:l,point:Is.clone(),object:e}}function zs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,As),e.getVertexPosition(c,js),e.getVertexPosition(l,Ms);let u=Rs(e,t,n,r,As,js,Ms,Fs);if(u){let e=new K;ko.getBarycoord(Fs,As,js,Ms,e),i&&(u.uv=ko.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=ko.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=ko.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};ko.getNormal(As,js,Ms,t.normal),u.face=t,u.barycoord=e}return u}var Bs=new Da,Vs=new Da,Hs=new Da,Us=new Da,Ws=new q,Gs=new K,Ks=new ts,qs=new q,Js=new ws,Ys=class extends Ls{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Wn,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ao),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Gs),this.boundingBox.expandByPoint(Gs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ts),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Gs),this.boundingSphere.expandByPoint(Gs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(r),e.ray.intersectsSphere(Ks)!==!1&&(qs.copy(r).invert(),Js.copy(e.ray).applyMatrix4(qs),(this.boundingBox===null||Js.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Js)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Da,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():U(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Vs.fromBufferAttribute(r.attributes.skinIndex,e),Hs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Bs.copy(t),t.set(0,0,0,0)):(Bs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Bs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Hs.getComponent(e);if(r!==0){let i=Vs.getComponent(e);Ws.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Us.copy(Bs).applyMatrix4(Ws),r)}}return t.isVector4&&(t.w=Bs.w),t.applyMatrix4(this.bindMatrixInverse)}},Xs=class extends io{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Zs=class extends Ea{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Jn,l=Jn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qs=new q,$s=new q,ec=class e{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){U(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:$s;Qs.multiplyMatrices(i,t[r]),Qs.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zs(t,e,e,hr,or);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(U(`Skeleton: No bone found with UUID:`,r),i=new Xs),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},tc=class extends Jo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nc=new q,rc=new q,ic=[],ac=new Ao,oc=new q,sc=new Ls,cc=new ts,lc=class extends Ls{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,oc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ao),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nc),ac.copy(e.boundingBox).applyMatrix4(nc),this.boundingBox.union(ac)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nc),cc.copy(e.boundingSphere).applyMatrix4(nc),this.boundingSphere.union(cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(n),e.ray.intersectsSphere(cc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nc),rc.multiplyMatrices(n,nc),sc.matrixWorld=rc,sc.raycast(e,ic);for(let e=0,n=ic.length;e<n;e++){let n=ic[e];n.instanceId=i,n.object=this,t.push(n)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(r*this.count),r,this.count,vr,or));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uc=new ts,dc=new G(.5,.5),fc=new K,pc=class{constructor(e=new _s,t=new _s,n=new _s,r=new _s,i=new _s,a=new _s){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uc)}intersectsSprite(e){return uc.center.set(0,0,0),uc.radius=.7071067811865476+dc.distanceTo(e.center),uc.applyMatrix4(e.matrixWorld),this.intersectsSphere(uc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new q,hc=class e{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pc),n[e].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gc=class extends ys{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_c=new K,vc=new K,yc=new q,bc=new ws,xc=new ts,Sc=new K,Cc=new K,wc=class extends io{constructor(e=new ls,t=new gc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_c.fromBufferAttribute(t,e-1),vc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_c.distanceTo(vc);e.setAttribute(`lineDistance`,new Zo(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=i,e.ray.intersectsSphere(xc)===!1)return;yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Tc(this,e,bc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Tc(this,e,bc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Tc(this,e,bc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Tc(this,e,bc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_c.fromBufferAttribute(s,i),vc.fromBufferAttribute(s,a),n.distanceSqToSegment(_c,vc,Sc,Cc)>r)return;Sc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sc);if(!(c<t.near||c>t.far))return{distance:c,point:Cc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ec=new K,Dc=new K,Oc=class extends wc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ec.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ec.distanceTo(Dc);e.setAttribute(`lineDistance`,new Zo(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},kc=class extends wc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ac=class extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jc=new q,Mc=new ws,Nc=new ts,Pc=new K,Fc=class extends io{constructor(e=new ls,t=new Ac){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),Nc.radius+=i,e.ray.intersectsSphere(Nc)===!1)return;jc.copy(r).invert(),Mc.copy(e.ray).applyMatrix4(jc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Pc.fromBufferAttribute(l,n),Ic(Pc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Pc.fromBufferAttribute(l,a),Ic(Pc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ic(e,t,n,r,i,a,o){let s=Mc.distanceSqToPoint(e);if(s<n){let n=new K;Mc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Lc=class extends Ea{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rc=class extends Ea{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zc=class extends Ea{constructor(e,t,n=ar,r,i,a,o=Jn,s=Jn,c,l=gr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bc=class extends zc{constructor(e,t=ar,n=301,r,i,a=Jn,o=Jn,s,c=gr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vc=class extends Ea{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hc=class e extends ls{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Zo(c,3)),this.setAttribute(`normal`,new Zo(l,3)),this.setAttribute(`uv`,new Zo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Uc=class e extends ls{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Zo(u,3)),this.setAttribute(`normal`,new Zo(d,3)),this.setAttribute(`uv`,new Zo(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wc=class e extends ls{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Zo(i,3)),this.setAttribute(`normal`,new Zo(i.slice(),3)),this.setAttribute(`uv`,new Zo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Gc=class e extends Wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Kc=class e extends Wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},qc=class e extends ls{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=zi(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Zo(a,3)),this.setAttribute(`uv`,new Zo(o,2)),this.setAttribute(`normal`,new Zo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Jc=class e extends ls{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Zo(p,3)),this.setAttribute(`normal`,new Zo(m,3)),this.setAttribute(`uv`,new Zo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Yc=class e extends ls{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Zo(p,3)),this.setAttribute(`normal`,new Zo(m,3)),this.setAttribute(`uv`,new Zo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Xc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Qc(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Qc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Zc(e){let t={};for(let n=0;n<e.length;n++){let r=Xc(e[n]);for(let e in r)t[e]=r[e]}return t}function Qc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function $c(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function el(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ga.workingColorSpace}var tl={clone:Xc,merge:Zc},nl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,il=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nl,this.fragmentShader=rl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xc(e.uniforms),this.uniformsGroups=$c(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Da().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new da().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends il{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ol=class extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Va,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends ol{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zi(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},cl=class extends ys{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Va,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function pl(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function ml(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function hl(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var gl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_l=class extends gl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:li,endingEnd:li}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ui:i=e,o=2*t-n;break;case di:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ui:a=e,s=2*n-t;break;case di:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends gl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cl(n,t,g,y,r);i[p]=xl(x,o,_,b,m)}return i}};function xl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fl(e.settings)&&(n.settings={inTangents:dl(e.settings.inTangents,Array),outTangents:dl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ai:t=this.InterpolantFactoryMethodDiscrete;break;case oi:t=this.InterpolantFactoryMethodLinear;break;case si:t=this.InterpolantFactoryMethodSmooth;break;case ci:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ai;case this.InterpolantFactoryMethodLinear:return oi;case this.InterpolantFactoryMethodSmooth:return si;case this.InterpolantFactoryMethodBezier:return ci}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fl(this.settings)&&(Tl(this.settings.inTangents,e),Tl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fl(this.settings)&&(El(this.settings.inTangents,e),El(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===si,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function El(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wl.prototype.ValueTypeName=``,wl.prototype.TimeBufferType=Float32Array,wl.prototype.ValueBufferType=Float32Array,wl.prototype.DefaultInterpolation=oi;var Dl=class extends wl{constructor(e,t,n){super(e,t,n)}};Dl.prototype.ValueTypeName=`bool`,Dl.prototype.ValueBufferType=Array,Dl.prototype.DefaultInterpolation=ai,Dl.prototype.InterpolantFactoryMethodLinear=void 0,Dl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}};Ol.prototype.ValueTypeName=`color`;var kl=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}};kl.prototype.ValueTypeName=`number`;var Al=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ca.slerpFlat(i,0,a,c-o,a,c,s);return i}},jl=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};jl.prototype.ValueTypeName=`quaternion`,jl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends wl{constructor(e,t,n){super(e,t,n)}};Ml.prototype.ValueTypeName=`string`,Ml.prototype.ValueBufferType=Array,Ml.prototype.DefaultInterpolation=ai,Ml.prototype.InterpolantFactoryMethodLinear=void 0,Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}};Nl.prototype.ValueTypeName=`vector`;var Pl=class{constructor(e=``,t=-1,n=[],r=fi){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Il(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(wl.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=pl(o);o=ml(o,1,c),s=ml(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new kl(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Fl(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return kl;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Nl;case`color`:return Ol;case`quaternion`:return jl;case`bool`:case`boolean`:return Dl;case`string`:return Ml}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Il(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Fl(e.type);if(e.times===void 0){let t=[],n=[];hl(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),fl(e.settings)&&(n.settings={inTangents:dl(e.settings.inTangents,Float32Array),outTangents:dl(e.settings.outTangents,Float32Array)}),n}var Ll={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Rl(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Rl(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Rl(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var zl=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Bl=class{constructor(e){this.manager=e===void 0?zl:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bl.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Vl={},Hl=class extends Error{constructor(e,t){super(e),this.response=t}},Ul=class extends Bl{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ll.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Vl[e]!==void 0){Vl[e].push({onLoad:t,onProgress:n,onError:r});return}Vl[e]=[],Vl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&U(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Vl[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Hl(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ll.add(`file:${e}`,t);let n=Vl[e];delete Vl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Vl[e];if(n===void 0)throw this.manager.itemError(e),t;delete Vl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wl=new WeakMap,Gl=class extends Bl{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ll.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Wl.get(a);e===void 0&&(e=[],Wl.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ti(`img`);function s(){l(),t&&t(this);let n=Wl.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Wl.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ll.remove(`image:${e}`);let n=Wl.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Wl.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ll.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Kl=class extends Bl{constructor(e){super(e)}load(e,t,n,r){let i=new Ea,a=new Gl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ql=class extends io{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jl=class extends ql{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yl=new q,Xl=new K,Zl=new K,Ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=er,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Da(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xl),Zl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$l=new K,eu=new ca,tu=new K,nu=class extends io{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,eu,tu),tu.x===1&&tu.y===1&&tu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,eu,tu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose($l,eu,tu),tu.x===1&&tu.y===1&&tu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,eu,tu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ru=new K,iu=new G,au=new G,ou=class extends nu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Li*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ii*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Li*2*Math.atan(Math.tan(Ii*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ru.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ru.x,ru.y).multiplyScalar(-e/ru.z),ru.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ru.x,ru.y).multiplyScalar(-e/ru.z)}getViewSize(e,t){return this.getViewBounds(e,iu,au),t.subVectors(au,iu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ii*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends Ql{constructor(){super(new ou(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Li*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cu=class extends ql{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.target=new io,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lu=class extends Ql{constructor(){super(new ou(90,1,.5,500)),this.isPointLightShadow=!0}},uu=class extends ql{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},du=class extends nu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fu=class extends Ql{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pu=class extends ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(io.DEFAULT_UP),this.updateMatrix(),this.target=new io,this.shadow=new fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mu=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hu=new WeakMap,gu=class extends Bl{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&U(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&U(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ll.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{hu.has(a)===!0?(r&&r(hu.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ll.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),hu.set(s,t),Ll.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ll.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_u=-90,vu=1,yu=class extends io{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ou(_u,vu,e,t);r.layers=this.layers,this.add(r);let i=new ou(_u,vu,e,t);i.layers=this.layers,this.add(i);let a=new ou(_u,vu,e,t);a.layers=this.layers,this.add(a);let o=new ou(_u,vu,e,t);o.layers=this.layers,this.add(o);let s=new ou(_u,vu,e,t);s.layers=this.layers,this.add(s);let c=new ou(_u,vu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bu=class extends ou{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xu=`\\[\\]\\.:\\/`,Su=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cu=`[^\\[\\]\\.:\\/]`,wu=`[^`+xu.replace(`\\.`,``)+`]`,Tu=`((?:WC+[\\/:])*)`.replace(`WC`,Cu),Eu=`(WCOD+)?`.replace(`WCOD`,wu),Du=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cu),Ou=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cu),ku=RegExp(`^`+Tu+Eu+Du+Ou+`$`),Au=[`material`,`materials`,`bones`,`map`],ju=class{constructor(e,t,n){let r=n||Mu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Su,``)}static parseTrackName(e){let t=ku.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Au.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mu.Composite=ju,Mu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mu.prototype.GetterByBindingType=[Mu.prototype._getValue_direct,Mu.prototype._getValue_array,Mu.prototype._getValue_arrayElement,Mu.prototype._getValue_toArray],Mu.prototype.SetterByBindingTypeAndVersioning=[[Mu.prototype._setValue_direct,Mu.prototype._setValue_direct_setNeedsUpdate,Mu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mu.prototype._setValue_array,Mu.prototype._setValue_array_setNeedsUpdate,Mu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mu.prototype._setValue_arrayElement,Mu.prototype._setValue_arrayElement_setNeedsUpdate,Mu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mu.prototype._setValue_fromArray,Mu.prototype._setValue_fromArray_setNeedsUpdate,Mu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Nu(e,t,n,r){let i=Pu(r);switch(n){case pr:return e*t;case vr:case yr:return e*t/i.components*i.byteLength;case br:case xr:return e*t*2/i.components*i.byteLength;case mr:return e*t*3/i.components*i.byteLength;case hr:case Sr:return e*t*4/i.components*i.byteLength;case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Or:case Ar:return Math.max(e,16)*Math.max(t,8)/4;case Dr:case kr:return Math.max(e,8)*Math.max(t,8)/2;case jr:case Mr:case Pr:case Fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ir:case Lr:case Rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Br:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Gr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Kr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Zr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qr:case $r:case ei:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ti:case ni:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ri:case ii:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Pu(e){switch(e){case er:case tr:return{byteLength:1,components:1};case rr:case nr:case sr:return{byteLength:2,components:1};case cr:case lr:return{byteLength:2,components:4};case ar:case ir:case or:return{byteLength:4,components:1};case dr:case fr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Fu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Iu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Lu={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new da},alphaMap:{value:null},alphaMapTransform:{value:new da},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new da}},envmap:{envMap:{value:null},envMapRotation:{value:new da},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new da}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new da}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new da},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new da},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new da},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new da}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new da}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new da}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new da},alphaTest:{value:0},uvTransform:{value:new da}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new da},alphaMap:{value:null},alphaMapTransform:{value:new da},alphaTest:{value:0}}},Ru={basic:{uniforms:Zc([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Lu.meshbasic_vert,fragmentShader:Lu.meshbasic_frag},lambert:{uniforms:Zc([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Lu.meshlambert_vert,fragmentShader:Lu.meshlambert_frag},phong:{uniforms:Zc([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lu.meshphong_vert,fragmentShader:Lu.meshphong_frag},standard:{uniforms:Zc([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lu.meshphysical_vert,fragmentShader:Lu.meshphysical_frag},toon:{uniforms:Zc([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new J(0)}}]),vertexShader:Lu.meshtoon_vert,fragmentShader:Lu.meshtoon_frag},matcap:{uniforms:Zc([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Lu.meshmatcap_vert,fragmentShader:Lu.meshmatcap_frag},points:{uniforms:Zc([Y.points,Y.fog]),vertexShader:Lu.points_vert,fragmentShader:Lu.points_frag},dashed:{uniforms:Zc([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lu.linedashed_vert,fragmentShader:Lu.linedashed_frag},depth:{uniforms:Zc([Y.common,Y.displacementmap]),vertexShader:Lu.depth_vert,fragmentShader:Lu.depth_frag},normal:{uniforms:Zc([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Lu.meshnormal_vert,fragmentShader:Lu.meshnormal_frag},sprite:{uniforms:Zc([Y.sprite,Y.fog]),vertexShader:Lu.sprite_vert,fragmentShader:Lu.sprite_frag},background:{uniforms:{uvTransform:{value:new da},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lu.background_vert,fragmentShader:Lu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new da}},vertexShader:Lu.backgroundCube_vert,fragmentShader:Lu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lu.cube_vert,fragmentShader:Lu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lu.equirect_vert,fragmentShader:Lu.equirect_frag},distance:{uniforms:Zc([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lu.distance_vert,fragmentShader:Lu.distance_frag},shadow:{uniforms:Zc([Y.lights,Y.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Lu.shadow_vert,fragmentShader:Lu.shadow_frag}};Ru.physical={uniforms:Zc([Ru.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new da},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new da},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new da},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new da},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new da},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new da},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new da},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new da},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new da},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new da},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new da},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new da},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new da}}]),vertexShader:Lu.meshphysical_vert,fragmentShader:Lu.meshphysical_frag};var zu={r:0,b:0,g:0},Bu=new q,Vu=new da;Vu.set(-1,0,0,0,1,0,0,0,1);function Hu(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ls(new Hc(1,1,1),new il({name:`BackgroundCubeMaterial`,uniforms:Xc(Ru.backgroundCube.uniforms),vertexShader:Ru.backgroundCube.vertexShader,fragmentShader:Ru.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vu),l.material.toneMapped=ga.getTransfer(i.colorSpace)!==vi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ls(new Jc(2,2),new il({name:`BackgroundMaterial`,uniforms:Xc(Ru.background.uniforms),vertexShader:Ru.background.vertexShader,fragmentShader:Ru.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ga.getTransfer(i.colorSpace)!==vi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(zu,el(e)),n.buffers.color.setClear(zu.r,zu.g,zu.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Uu(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Wu(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Gu(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ku(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _s,s=new da,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var qu=class extends ka{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Lc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hc(5,5,5),i=new il({name:`CubemapFromEquirect`,uniforms:Xc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ls(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Zn),new yu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ju=256,Yu=3,Xu=20,Zu=256,Qu=16,$u=3,ed=new K,td=new J,nd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yu(1,10,null),this._boxMesh=new Ls(new Hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ed}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(td));let h=new yu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ju,na(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rd(e,!1,!1),n=Math.log2(e)-Yu;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ad(),this._integrationMaterial=od());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Qu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-$u)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Zu*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sd());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function rd(e,t,n){return new qu(e,{minFilter:$n,generateMipmaps:t,type:sr,colorSpace:gi,depthBuffer:n})}function id(e,t,n){return new il({name:e,uniforms:t,vertexShader:Lu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ad(){return id(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function od(){return id(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sd(){return id(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xu}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cd(){return id(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ld(){return id(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ud(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new qu(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new nd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new nd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function dd(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ai(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fd(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Xo:Yo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function pd(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function md(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function hd(e,t,n){let r=new WeakMap,i=new Da;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Aa(h,p,m,u);g.type=or,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function gd(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var _d={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vd(e,t,n,r,i,a){let o=new ka(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ls;u.setAttribute(`position`,new Zo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Zo([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ls(u,d),p=new du(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ka(t,n,{type:sr,depthBuffer:!1,stencilBuffer:!1}),c=new ka(t,n,{type:sr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new zc(t,n),a===!0&&(l.format=_r,l.type=ur)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ga.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_d[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yd=new Ea,bd=new zc(1,1),xd=new Bc(1),Sd=new Aa,Cd=new ja,wd=new Lc,Td=[],Ed=[],Dd=new Float32Array(16),Od=new Float32Array(9),kd=new Float32Array(4);function Ad(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Td[i];if(a===void 0&&(a=new Float32Array(i),Td[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function jd(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Md(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Nd(e,t){let n=Ed[t];n===void 0&&(n=new Int32Array(t),Ed[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Pd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Fd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jd(n,t))return;e.uniform2fv(this.addr,t),Md(n,t)}}function Id(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(jd(n,t))return;e.uniform3fv(this.addr,t),Md(n,t)}}function Ld(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jd(n,t))return;e.uniform4fv(this.addr,t),Md(n,t)}}function Rd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jd(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Md(n,t)}else{if(jd(n,r))return;kd.set(r),e.uniformMatrix2fv(this.addr,!1,kd),Md(n,r)}}function zd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jd(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Md(n,t)}else{if(jd(n,r))return;Od.set(r),e.uniformMatrix3fv(this.addr,!1,Od),Md(n,r)}}function Bd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jd(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Md(n,t)}else{if(jd(n,r))return;Dd.set(r),e.uniformMatrix4fv(this.addr,!1,Dd),Md(n,r)}}function Vd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Hd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jd(n,t))return;e.uniform2iv(this.addr,t),Md(n,t)}}function Ud(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jd(n,t))return;e.uniform3iv(this.addr,t),Md(n,t)}}function Wd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jd(n,t))return;e.uniform4iv(this.addr,t),Md(n,t)}}function Gd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Kd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jd(n,t))return;e.uniform2uiv(this.addr,t),Md(n,t)}}function qd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jd(n,t))return;e.uniform3uiv(this.addr,t),Md(n,t)}}function Jd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jd(n,t))return;e.uniform4uiv(this.addr,t),Md(n,t)}}function Yd(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Xd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Yd(bd):yd,n.setTexture2D(t||a,i)}function Zd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cd,i)}function Qd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Yd(xd):wd,n.setTextureCube(t||a,i)}function $d(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sd,i)}function ef(e){switch(e){case 5126:return Pd;case 35664:return Fd;case 35665:return Id;case 35666:return Ld;case 35674:return Rd;case 35675:return zd;case 35676:return Bd;case 5124:case 35670:return Vd;case 35667:case 35671:return Hd;case 35668:case 35672:return Ud;case 35669:case 35673:return Wd;case 5125:return Gd;case 36294:return Kd;case 36295:return qd;case 36296:return Jd;case 35678:case 36198:case 36298:case 36306:case 35682:return Xd;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return Qd;case 36289:case 36303:case 36311:case 36292:return $d}}function tf(e,t){e.uniform1fv(this.addr,t)}function nf(e,t){let n=Ad(t,this.size,2);e.uniform2fv(this.addr,n)}function rf(e,t){let n=Ad(t,this.size,3);e.uniform3fv(this.addr,n)}function af(e,t){let n=Ad(t,this.size,4);e.uniform4fv(this.addr,n)}function of(e,t){let n=Ad(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sf(e,t){let n=Ad(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cf(e,t){let n=Ad(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lf(e,t){e.uniform1iv(this.addr,t)}function uf(e,t){e.uniform2iv(this.addr,t)}function df(e,t){e.uniform3iv(this.addr,t)}function ff(e,t){e.uniform4iv(this.addr,t)}function pf(e,t){e.uniform1uiv(this.addr,t)}function mf(e,t){e.uniform2uiv(this.addr,t)}function hf(e,t){e.uniform3uiv(this.addr,t)}function gf(e,t){e.uniform4uiv(this.addr,t)}function _f(e,t,n){let r=this.cache,i=t.length,a=Nd(n,i);jd(r,a)||(e.uniform1iv(this.addr,a),Md(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Yd(bd):yd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vf(e,t,n){let r=this.cache,i=t.length,a=Nd(n,i);jd(r,a)||(e.uniform1iv(this.addr,a),Md(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cd,a[e])}function yf(e,t,n){let r=this.cache,i=t.length,a=Nd(n,i);jd(r,a)||(e.uniform1iv(this.addr,a),Md(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Yd(xd):wd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bf(e,t,n){let r=this.cache,i=t.length,a=Nd(n,i);jd(r,a)||(e.uniform1iv(this.addr,a),Md(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sd,a[e])}function xf(e){switch(e){case 5126:return tf;case 35664:return nf;case 35665:return rf;case 35666:return af;case 35674:return of;case 35675:return sf;case 35676:return cf;case 5124:case 35670:return lf;case 35667:case 35671:return uf;case 35668:case 35672:return df;case 35669:case 35673:return ff;case 5125:return pf;case 36294:return mf;case 36295:return hf;case 36296:return gf;case 35678:case 36198:case 36298:case 36306:case 35682:return _f;case 35679:case 36299:case 36307:return vf;case 35680:case 36300:case 36308:case 36293:return yf;case 36289:case 36303:case 36311:case 36292:return bf}}var Sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ef(t.type)}},Cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xf(t.type)}},wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function Ef(e,t){e.seq.push(t),e.map[t.id]=t}function Df(e,t,n){let r=e.name,i=r.length;for(Tf.lastIndex=0;;){let a=Tf.exec(r),o=Tf.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ef(n,l===void 0?new Sf(s,e,t):new Cf(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wf(s),Ef(n,e)),n=e}}}var Of=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Df(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function kf(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Af=37297,jf=0;function Mf(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Nf=new da;function Pf(e){ga._getMatrix(Nf,ga.workingColorSpace,e);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(ga.getTransfer(e)){case _i:return[t,`LinearTransferOETF`];case vi:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ff(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Mf(e.getShaderSource(t),r)}return i}function If(e,t){let n=Pf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Lf={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Rf(e,t){let n=Lf[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zf=new K;function Bf(){return ga.getLuminanceCoefficients(zf),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zf.x.toFixed(4)}, ${zf.y.toFixed(4)}, ${zf.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vf(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wf).join(`
`)}function Hf(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Uf(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wf(e){return e!==``}function Gf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jf(e){return e.replace(qf,Yf)}function Yf(e,t){let n=Lu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Jf(n)}var Xf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(e){return e.replace(Xf,Qf)}function Qf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $f(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ep={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function tp(e){return ep[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var np={302:`ENVMAP_MODE_REFRACTION`};function rp(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:np[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ip={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ap(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ip[e.combine]||`ENVMAP_BLENDING_NONE`}function op(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=tp(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=rp(n),d=ap(n),f=Vf(n),p=Hf(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wf).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wf).join(`
`),g.length>0&&(g+=`
`)):(h=[$f(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wf).join(`
`),g=[$f(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Lu.tonemapping_pars_fragment,n.toneMapping===0?``:Rf(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Lu.colorspace_pars_fragment,If(`linearToOutputTexel`,n.outputColorSpace),Bf(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wf).join(`
`)),o=Jf(o),o=Gf(o,n),o=Kf(o,n),s=Jf(s),s=Gf(s,n),s=Kf(s,n),o=Zf(o),s=Zf(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=kf(i,i.VERTEX_SHADER,v),x=kf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ff(i,b,`vertex`),n=Ff(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Of(i,m),w=Uf(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Af)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jf++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sp=0,cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lp(e),t.set(e,n)),n}},lp=class{constructor(e){this.id=sp++,this.code=e,this.usedTimes=0}};function up(e){return e===1030||e===37490||e===36285}function dp(e,t,n,r,i,a){let o=new Ha,s=new cp,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ru[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,I=he&&!!i.iridescenceMap,L=he&&!!i.iridescenceThicknessMap,Ce=ge&&!!i.sheenColorMap,we=ge&&!!i.sheenRoughnessMap,R=!!i.specularMap,Te=!!i.specularColorMap,z=!!i.specularIntensityMap,B=_e&&!!i.transmissionMap,Ee=_e&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,V={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ga.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Ne.length-1:null,envMapSize:ne?Ne[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&up(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:I,iridescenceThicknessMap:L,sheen:ge,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:R,specularColorMap:Te,specularIntensityMap:z,transmission:_e,transmissionMap:B,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:I&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:L&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:R&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:B&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ga.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&ga.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ru[t];n=tl.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new op(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fp(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function mp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hp(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pp),r.length>1&&r.sort(t||mp),i.length>1&&i.sort(t||mp)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function gp(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new hp,e.set(t,[i])):n>=r.length?(i=new hp,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _p(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function vp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yp=0;function bp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xp(e){let t=new _p,n=vp(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new q,o=new q;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(bp);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=yp++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Sp(e){let t=new xp(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Cp(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sp(e),t.set(n,[a])):r>=i.length?(a=new Sp(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ep=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Dp=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Op=new q,kp=new K,Ap=new K;function jp(e,t,n){let r=new pc,i=new G,a=new G,o=new Da,s=new ll,c=new ul,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new il({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:wp,fragmentShader:Tp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ls;m.setAttribute(`position`,new Jo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ls(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ka(i.x,i.y,{format:br,type:sr,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new zc(i.x,i.y,or),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Jn,d.map.depthTexture.magFilter=Jn}else l.isPointLight?(d.map=new qu(i.x),d.map.depthTexture=new Bc(i.x,ar)):(d.map=new ka(i.x,i.y),d.map.depthTexture=new zc(i.x,i.y,ar)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Zn,d.map.depthTexture.magFilter=Zn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Jn,d.map.depthTexture.magFilter=Jn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),kp.setFromMatrixPosition(l.matrixWorld),e.position.copy(kp),Ap.copy(e.position),Ap.add(Ep[t]),e.up.copy(Dp[t]),e.lookAt(Ap),e.updateMatrixWorld(),n.makeTranslation(-kp.x,-kp.y,-kp.z),Op.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Op,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ka(i.x,i.y,{format:br,type:sr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Mp(e,t){function n(){let t=!1,n=new Da,r=null,i=new Da(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Mi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Da().fromArray(re),oe=new Da().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(N&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function I(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function L(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function R(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Ne(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function V(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:I,unbindTexture:L,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:V,uniformBlockBinding:Pe,texStorage2D:Ee,texStorage3D:De,texSubImage2D:R,texSubImage3D:Te,compressedTexSubImage2D:z,compressedTexSubImage3D:B,scissor:Me,viewport:Ne,reset:Fe}}function Np(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ti(`canvas`)}function v(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_i:ga.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[Gn]:e.REPEAT,[Kn]:e.CLAMP_TO_EDGE,[qn]:e.MIRRORED_REPEAT},ie={[Jn]:e.NEAREST,[Yn]:e.NEAREST_MIPMAP_NEAREST,[Xn]:e.NEAREST_MIPMAP_LINEAR,[Zn]:e.LINEAR,[Qn]:e.LINEAR_MIPMAP_NEAREST,[$n]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ga.getPrimaries(ga.workingColorSpace),r=o.colorSpace===``?null:ga.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===_r,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&F(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Nu(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Nu(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=be(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=be(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ga.getPrimaries(ga.workingColorSpace),r=o.colorSpace===``?null:ga.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);oe(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===_r,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ga.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Pp(e,t){function n(n,r=``){let i,a=ga.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ip=`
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

}`,Lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new il({vertexShader:Fp,fragmentShader:Ip,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ls(new Jc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rp=class extends Ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Lp,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new ou;T.viewport=new Da;let E=new ou;E.viewport=new Da;let D=[T,E],O=new bu,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new so,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new so,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new so,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_r:gr,a=_.stencil?ur:ar);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ka(d.textureWidth,d.textureHeight,{format:hr,type:er,depthTexture:new zc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ka(f.framebufferWidth,f.framebufferHeight,{format:hr,type:er,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Li*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ou,o.layers.enable(n),o.viewport=new Da,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Vc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new Fu;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},zp=new q,Bp=new da;Bp.set(-1,0,0,0,1,0,0,0,1);function Vp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,el(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(zp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Bp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Hp(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Up=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wp=null;function Gp(){return Wp===null&&(Wp=new Zs(Up,16,16,br,sr),Wp.name=`DFG_LUT`,Wp.minFilter=Zn,Wp.magFilter=Zn,Wp.wrapS=Kn,Wp.wrapT=Kn,Wp.generateMipmaps=!1,Wp.needsUpdate=!0),Wp}var Kp=class{constructor(e={}){let{canvas:t=Ei(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=er}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Sr,xr,yr]),g=new Set([er,ar,rr,ur,cr,lr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hi;let j=0,M=0,N=null,P=-1,ee=null,te=new Da,ne=new Da,re=null,ie=new J(0),ae=0,oe=t.width,se=t.height,ce=1,F=null,le=null,ue=new Da(0,0,oe,se),de=new Da(0,0,oe,se),fe=!1,pe=new pc,me=new hc,he=!1,ge=!1,_e=new q,ve=new K,ye=new Da,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?ce:1}let I=n;function L(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,De,Oe,ke,Ae,je,Me,Ne,V,Pe,Fe,Ie,Le,Re,ze,Be,Ve;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,We,!1),t.addEventListener(`webglcontextrestored`,Ge,!1),t.addEventListener(`webglcontextcreationerror`,Ke,!1),I===null){let t=`webgl2`;if(I=L(t,e),I===null)throw L(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}He()}catch(e){throw t.removeEventListener(`webglcontextlost`,We,!1),t.removeEventListener(`webglcontextrestored`,Ge,!1),t.removeEventListener(`webglcontextcreationerror`,Ke,!1),W(`WebGLRenderer: `+e.message),e}function He(){Ce=new dd(I),Ce.init(),ze=new Pp(I,Ce),we=new Gu(I,Ce,e,ze),R=new Mp(I,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Te=new md(I),z=new fp,B=new Np(I,Ce,R,z,we,ze,Te),Ee=new ud(T),De=new Iu(I),Be=new Uu(I,De),Oe=new fd(I,De,Te,Be),ke=new gd(I,Oe,De,Be,Te),Ie=new hd(I,we,B),V=new Ku(z),Ae=new dp(T,Ee,Ce,we,Be,V),je=new Vp(T,z),Me=new gp,Ne=new Cp(Ce),Fe=new Hu(T,Ee,R,ke,p,s),Pe=new jp(T,ke,we),Ve=new Hp(I,Te,we,R),Le=new Wu(I,Ce,Te),Re=new pd(I,Ce,Te),Te.programs=Ae.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=Me,T.shadowMap=Pe,T.state=R,T.info=Te}m!==1009&&(w=new vd(m,t.width,t.height,o,r,i));let Ue=new Rp(T,I);this.xr=Ue,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){Ue.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.viewport(te.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),R.scissor(ne.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){R.setScissorTest(fe=e)},this.setOpaqueSort=function(e){F=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Fe.getClearColor(),r=Fe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,We,!1),t.removeEventListener(`webglcontextrestored`,Ge,!1),t.removeEventListener(`webglcontextcreationerror`,Ke,!1),Fe.dispose(),Me.dispose(),Ne.dispose(),B.dispose(),z.dispose(),Ee.dispose(),ke.dispose(),Oe.dispose(),Be.dispose(),Ve.dispose(),Ae.dispose(),Ue.dispose(),Ue.removeEventListener(`sessionstart`,$e),Ue.removeEventListener(`sessionend`,et),tt.stop()};function We(e){e.preventDefault(),Oi(`WebGLRenderer: Context Lost.`),E=!0}function Ge(){Oi(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=Pe.enabled,n=Pe.autoUpdate,r=Pe.needsUpdate,i=Pe.type;He(),Te.autoReset=e,Pe.enabled=t,Pe.autoUpdate=n,Pe.needsUpdate=r,Pe.type=i}function Ke(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function qe(e){let t=e.target;t.removeEventListener(`dispose`,qe),Je(t)}function Je(e){Ye(e),z.remove(e)}function Ye(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Ae.releaseProgram(e)}),e.isShaderMaterial&&Ae.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ft(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Oe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Be.setup(i,r,s,n,c);let h,g=Le;if(c!==null&&(h=De.get(c),g=Re,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?De.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Xe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&V.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ct(e,t,r),e.side=0,e.needsUpdate=!0,ct(e,t,r),e.side=2):ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ne.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,he=V.init(this.clippingPlanes,ge),he===!0&&V.setGlobalState(this.clippingPlanes,t),D!==null&&Pe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Xe(o,n,t,e),r.add(o)}else Xe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ze=null;function Qe(e){Ze&&Ze(e)}function $e(){tt.stop()}function et(){tt.start()}let tt=new Fu;tt.setAnimationLoop(Qe),typeof self<`u`&&tt.setContext(self),this.setAnimationLoop=function(e){Ze=e,Ue.setAnimationLoop(e),e===null?tt.stop():tt.start()},Ue.addEventListener(`sessionstart`,$e),Ue.addEventListener(`sessionend`,et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ue.enabled===!0&&Ue.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(t),t=Ue.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ne.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,Si,t.reversedDepth),ge=this.localClippingEnabled,he=V.init(this.clippingPlanes,ge),b=Me.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ue.enabled===!0&&Ue.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&nt(e,t,-1/0,T.sortObjects)}nt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(F,le),xe=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,xe&&Fe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&V.beginShadows();let i=x.state.shadowsArray;if(Pe.render(i,e,t),he===!0&&V.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)it(n,r,e,i[t]);xe&&Fe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];rt(b,e,n,n.viewport)}}else r.length>0&&it(n,r,e,t),xe&&Fe.render(e),rt(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Be.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),he===!0&&V.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function nt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=ke.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nt(i[e],t,n,r)}function rt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&V.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&at(i,t,n),a.length>0&&at(a,t,n),o.length>0&&at(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function it(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ka(1,1,{generateMipmaps:!0,type:e?sr:er,minFilter:$n,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ga.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&Fe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&V.setGlobalState(T.clippingPlanes,r),at(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function at(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ot(o,t,n,s,l,c)}}function ot(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function st(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ct(e,t,n){t.isScene!==!0&&(t=be);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ae.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ae.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,qe),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dt(e,s),d}else s.uniforms=Ae.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ae.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=V.uniform),dt(e,s),r.needsLights=mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=st(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function lt(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ut(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Of.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ft(e,t,n,r,i){t.isScene!==!0&&(t=be),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ga.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ee)){let t=e===ee&&r.id===P;V.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==V.numPlanes||v.numIntersection!==V.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===st(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?lt(r,t,i,s,h):ct(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,B),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ie.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Gp()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&pt(j,k),a&&r.fog===!0&&je.refreshFogUniforms(j,a),je.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Of.upload(I,ut(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Of.upload(I,ut(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ve.update(n,w),Ve.bind(n,w)}}return w}function pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(ue).multiplyScalar(ce).floor(),ne.copy(de).multiplyScalar(ce).floor(),re=fe;if(n!==0&&(r=O),R.bindFramebuffer(I.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ht(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=ht(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,ze.convert(c),ze.convert(l),a)}finally{let e=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=ht(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,ze.convert(l),ze.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=N===null?null:z.get(N).__webglFramebuffer;R.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ji(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ze.convert(t.format),_=ze.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=I.TEXTURE_2D),R.activeTexture(I.TEXTURE0),R.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(I.UNPACK_ROW_LENGTH),b=R.getParameter(I.UNPACK_IMAGE_HEIGHT),x=R.getParameter(I.UNPACK_SKIP_PIXELS),S=R.getParameter(I.UNPACK_SKIP_ROWS),C=R.getParameter(I.UNPACK_SKIP_IMAGES);R.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(I.UNPACK_SKIP_PIXELS,l),R.pixelStorei(I.UNPACK_SKIP_ROWS,u),R.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(I.READ_FRAMEBUFFER,k),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);R.bindFramebuffer(I.READ_FRAMEBUFFER,null),R.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(I.UNPACK_ROW_LENGTH,y),R.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(I.UNPACK_SKIP_PIXELS,x),R.pixelStorei(I.UNPACK_SKIP_ROWS,S),R.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ga._getDrawingBufferColorSpace(e),t.unpackColorSpace=ga._getUnpackColorSpace()}},qp=(...e)=>new K(...e),Jp=(e,t)=>e.clone().sub(t),Yp=(e,t)=>e.clone().lerp(t,.5),Xp=1/120,Zp={head:[`neck`,`head`],armL:[`shoulderL`,`elbowL`],armR:[`shoulderR`,`elbowR`],forearmL:[`elbowL`,`wristL`],forearmR:[`elbowR`,`wristR`],thighL:[`hipL`,`kneeL`],thighR:[`hipR`,`kneeR`],shinL:[`kneeL`,`ankleL`],shinR:[`kneeR`,`ankleR`]},Qp=[`hipL`,`hipR`,`shoulderL`,`shoulderR`,`neck`,`belly`],$p=[`tipL`,`tipR`,`heelL`,`heelR`,`mountL`,`mountR`];function em(e,t=d){if(e.status!==`crash`)return null;if(e.jump)return{speed:Math.hypot(e.v,e.vy),impact:e.impact,normal:qp(0,1,0),separate:!0,dynamic:!0};if(e.swept)return{dynamic:!0,swept:!0,separate:!1,speed:Math.hypot(e.v,e.vx,e.vy),impact:Math.abs(e.snowSpin)+2*e.snowLoad,normal:qp(-Math.sign(e.snowRoll),1,0).normalize()};let n=e.contact,r=n?.hit??t.obstacles.find(([t,n,r,i,a])=>Math.hypot(t-e.x,n-e.s)<=i+.22&&e.air<a);if(!r)return null;let i=n?qp(n.nx,n.ny,n.nz):qp(e.x-r[0],0,r[1]-e.s).normalize(),a=Math.hypot(e.v,e.vy,e.vx),o=Math.max(0,-i.dot(qp(e.vx,e.vy,-e.v)));return{hit:r,speed:a,normal:i,impact:o,dynamic:!0,point:n?qp(n.x,n.y,n.z):null,separate:o+.24*a>4.55}}function tm(e,t,n,r=d,i){let{height:s,slope:c,powder:u,ice:f,obstacles:p}=r,m=[],h={},g=[],_=[],{normal:v,speed:y,impact:b}=t,x=v.x>=0?1:-1,S=qp(n.vx,n.vy,-n.v),w=S.clone().addScaledVector(v,b),T=Yp(e.hipL,e.hipR),E=Math.min(y,16),D=qp(-1,x*.45,.52*x).normalize(),O=(t.point&&Jp(t.point,T))?.clone().cross(v),k=O?.multiplyScalar(b*.88/(.55+O.lengthSq())).clampLength(0,8);function A(r,i,a,o=!1){let s=e[r].clone(),c=Jp(s,T),l;if(t.swept){let e=n.snowSpin+Math.sign(n.snowRoll)*1.85;l=S.clone().add(qp(Math.sin(n.yaw),0,-Math.cos(n.yaw)).multiplyScalar(-e).cross(c))}else if(k){let e=Math.max(.58,1-.32*b/Math.max(.1,y)),n=o?.74:t.separate?.54:.78;l=w.clone().multiplyScalar(e*(o?.84:.98)),l.addScaledVector(v,b*(o?.21:.085)),l.addScaledVector(k.clone().cross(c),n)}else{l=o?w.clone().multiplyScalar(.41).addScaledVector(v,Math.min(4,.43*b)):w.clone().multiplyScalar(n.jump?.37:.5).addScaledVector(v,.21*b);let e=o?qp(1.8,-x*.43*E,3.4):D.clone().multiplyScalar(2+E*.29);l.add(e.cross(c)),l.x+=x*(o?-1.9:1.45)*C(E/6),l.y+=o?1.15:Math.min(3.6,E*.29)}let u={pos:s,prev:s.clone(),v:l,radius:i,inv:1/a,metal:o,contact:!1,n:qp(),ground:0,mu:0};h[r]=u,m.push(u)}A(`head`,.19,1.6),A(`neck`,.102,1),A(`belly`,.145,2.1);for(let e of[`L`,`R`]){for(let[t,n,r]of[[`shoulder`,.11,1.25],[`elbow`,.075,.63],[`wrist`,.069,.47],[`hip`,.113,1.5],[`knee`,.094,.93],[`ankle`,.113,.79]])A(t+e,n,r);for(let t of[`tip`,`mount`,`heel`])A(t+e,.039,.32,!0)}function j(t,n,r=1,i=1,a=1){let o=e[t].distanceTo(e[n]);g.push([h[t],h[n],r*o,i*o,a])}function M(e){e.forEach((t,n)=>e.slice(n+1).forEach(e=>j(t,e)))}if(M(Qp),M($p),!t.separate)for(let e of[`L`,`R`])j(`ankle`+e,`mount`+e),j(`ankle`+e,`heel`+e),j(`ankle`+e,`tip`+e);for(let[e,t]of Object.values(Zp))j(e,t);for(let e of[`L`,`R`])j(`head`,`shoulder`+e,.8,1.13,.62),j(`hip`+e,`ankle`+e,.48,1,.78),j(`shoulder`+e,`wrist`+e,.36,1,.78),j(`belly`,`knee`+e,.6,1.08,.69),j(`belly`,`elbow`+e,.52,1.88,.4),j(`shoulder`+e,`knee`+e,.6,1.05,.6),j(`neck`,`elbow`+e,.61,1.5,.62);j(`belly`,`head`,.91,1.08),j(`kneeL`,`kneeR`,.65,4.4);let N=new Set(g.map(([e,t])=>m.indexOf(e)*100+m.indexOf(t)));for(let[e,t]of m.entries())for(let n=0;n<e;n++){let r=m[n];N.has(e*100+n)||N.has(n*100+e)||_.push([t,r,.84*(t.radius+r.radius),1e6,.67])}let P=qp();function ee([e,t,n,r,i]){P.subVectors(t.pos,e.pos);let a=P.lengthSq();if(a>=n*n&&a<=r*r||a<1e-10)return;let o=Math.sqrt(a),s=i*(1-C(o,n,r)/o)/(e.inv+t.inv);e.pos.addScaledVector(P,s*e.inv),t.pos.addScaledVector(P,-s*t.inv)}function te(e){let t=e.pos,n=t.y-e.ground+(t.x-e.probeX)*e.n.x/e.n.y+(t.z-e.probeZ)*e.n.z/e.n.y,r=e.radius-n*e.n.y;r>0&&(t.addScaledVector(e.n,r),e.contact=!0);for(let[n,r]of e.near){let i=l(n,r,t.x,t.y,t.z,e.radius);if(!i)continue;let a=Math.min(i.depth,.19);t.x+=i.nx*a,t.y+=i.ny*a,t.z+=i.nz*a,i.hit=n,e.wall=i}}let ne=p.filter(e=>Math.abs(e[0]-n.x)<60&&Math.abs(e[1]-n.s)<110).map(e=>[e,s(e[0],e[1])]),re=0,ie=0,ae=!1,oe=0,se=0,ce=0,F=t.swept?a(n.slide,r):null,le=F?n.tick-n.slide.tick:0;F&&F.seek(Math.floor(le/2),n.snowTrail);let ue=0;function de(){if(!F||le+re>=372){ue=0;return}if((le+re)%2)return;F.seek((le+re)/2);let e=Yp(h.mountL.pos,h.mountR.pos),t=Yp(h.mountL.v,h.mountR.v),r=e.y-s(e.x,-e.z)<.28,i=r?e:h.belly.pos,a=r?t:h.belly.v,{x:l,y:u,z:d}=i;if(u-s(l,-d)>.38){ue=0;return}let f=o(F,{x:l,s:-d,vx:a.x,v:-a.z,yaw:n.yaw,fallen:!0});if(ue=f?C(f.mass/4):0,!f)return;let[p,g]=c(l,-d),_=qp(f.ux,p*f.ux+g*f.us,-f.us);for(let e of m)e.v.add(_)}let fe=om(h,t,r);function pe(e){if(ae)return;re++,de();let t=0;for(let e of m){e.prev.copy(e.pos),e.contact=!1,e.v.y-=9.81*Xp,e.v.multiplyScalar(1-Xp*(.06+.015*e.v.length())),e.pos.addScaledVector(e.v,Xp);let{x:t,z:n}=e.pos;e.probeX=t,e.probeZ=n;let r=Math.min(0,i?.level(t,n)??0);e.ground=s(t,-n)+r;let[a,o]=c(t,-n);e.n.set(-a,1,o).normalize(),e.mu=(1-.82*ue)*((e.metal?.23:.88)+.32*u(t,-n)-.15*f(t,-n)-1.2*r),e.wall=null,e.near=ne.filter(([e])=>Math.abs(e[1]+n)<e[3]+.66&&Math.abs(e[0]-t)<e[3]+.66)}for(let e=0;e<7;e++){for(let e of g)ee(e);if(e%2==0)for(let e of _)ee(e);for(let e of m)te(e)}oe=0,se=0,ce=0;for(let n of m){let r=n.v.length(),i=-n.v.dot(n.n);if(n.impact=n.contact?Math.max(0,i):0,e&&n.wall?.hit[2]===`rock`){let{hit:t,nx:r,ny:i,nz:a}=n.wall;e(t,n.pos,qp(r,i,a),n.v,n.radius,n.metal)}if(n.v.subVectors(n.pos,n.prev).divideScalar(Xp),n.v.clampLength(0,Math.min(27,r+.36)),n.contact){let e=n.v.dot(n.n),r=Math.max(0,i+e);n.metal||t++,n.v.addScaledVector(n.n,-e);let a=n.mu*(r+.025),o=Math.max(0,1-a/Math.max(1e-5,n.v.length()));n.v.multiplyScalar(o*(1-Xp*(n.metal?.27:1.56))),i>1&&(n.v.addScaledVector(n.n,i*(n.metal?.26:.135)),ce=Math.max(ce,i))}if(n.wall){let{nx:e,ny:r,nz:i}=n.wall,a=P.set(e,r,i),o=n.v.dot(a);o<0&&n.v.addScaledVector(a,-1.12*o),n.v.multiplyScalar(n.metal?.975:.926),!n.contact&&!n.metal&&t++}n.metal?se+=n.v.lengthSq()/6:oe+=n.v.lengthSq()/15}oe=Math.sqrt(oe),se=Math.sqrt(se),ie=t>=3&&oe<.14?ie+1:0,fe.sample(),ae=ie>=30}return{by:h,score:fe.score,flow:F,get carried(){return ue},step:pe,get time(){return re*Xp},get speed(){return oe},get skiSpeed(){return se},get settled(){return ae},get knock(){return ce}}}function nm(e,t,n){let r=Jp(t,e).normalize(),i=Jp(n,Yp(e,t)),a=qp().crossVectors(r,i).normalize();return i.crossVectors(a,r),new ca().setFromRotationMatrix(new q().makeBasis(r,i,a))}function rm(e,t){return e===`torso`?nm(Yp(t.hipL,t.shoulderL),Yp(t.hipR,t.shoulderR),t.neck):e===`ski`?nm(t.heelL,t.heelR,Yp(t.tipL,t.tipR)):null}function im({root:e,joints:t}){e.updateMatrixWorld(!0);let n=Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t.getWorldPosition(qp())]));n.belly=Yp(Yp(n.shoulderL,n.shoulderR),Yp(n.hipL,n.hipR));for(let t of[`L`,`R`]){let r=t===`L`?-.16:.16;for(let[i,a,o]of[[`tip`,-1.37,.07],[`heel`,1,.035],[`mount`,0,.04]])n[i+t]=e.localToWorld(qp(r,o,a))}return n}function am(e,t,n,r,i){let{root:a,parts:o}=e,s=im(e),c=tm(s,t,n,r,i),l=Object.fromEntries(Object.entries(c.by).map(([e,t])=>[e,t.pos])),u=a.matrixWorld.clone().invert(),d=Object.entries(o).map(([e,t])=>{let[n,r]=Zp[e]||[e===`ski`?`mountL`:`belly`];return{id:e,obj:t,a:n,b:r,restQ:rm(e,s)?.invert(),local:t.matrix.clone(),matrix:t.matrixWorld.clone(),dir:r?Jp(s[r],s[n]).normalize():null}});function f(){for(let{id:e,obj:t,a:n,b:r,restQ:i,matrix:a,dir:o}of d){let c=i?rm(e,l).multiply(i):new ca().setFromUnitVectors(o,Jp(l[r],l[n]).normalize()),d=Jp(l[n],s[n].clone().applyQuaternion(c));new q().makeRotationFromQuaternion(c).setPosition(d).multiply(a).premultiply(u).decompose(t.position,t.quaternion,t.scale)}return Yp(l.belly,Yp(l.hipL,l.hipR))}return{physics:c,draw:f,restore:()=>{for(let{local:e,obj:t}of d)e.decompose(t.position,t.quaternion,t.scale)}}}function om(e,t,n){let r=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.pos])),i=r.belly.clone(),a=rm(`torso`,r),o=0,s=0,c=!1,l=!1,u=0,d=0,p=0,h=0,g=0,_=0,v=Object.values(e),y=t.swept?0:Math.max(0,t.impact);function b(){if(++u>1200)return;let f=rm(`torso`,r);e.belly.v.length()>.14&&(o+=i.distanceTo(r.belly)),(e.belly.v.length()>.14||e.neck.v.length()>.2)&&(s+=a.angleTo(f)),a=f;let m=!1,b=1/0;for(let e of v){if(!e.metal||!t.separate){if(e.contact||e.wall)b=0;else if(b>0){let{pos:t,n}=e,r=t.y-e.ground+((t.x-e.probeX)*n.x+(t.z-e.probeZ)*n.z-e.radius)/n.y;b=Math.min(b,r)}}e.metal||(y=Math.max(y,e.impact),e.contact&&e.impact>.65&&(m=!0))}if(b>0?(h++,g=Math.max(g,b),_+=Math.hypot(r.belly.x-i.x,r.belly.z-i.z),h>=3&&g*.08>=.005&&(d=Math.max(d,g),p+=_,_=0)):h=g=_=0,i.copy(r.belly),!c&&m){let{head:t,belly:r}=e,[i,a]=n.slope(t.pos.x,-t.pos.z),o=qp(-i,1,a).normalize();l=t.contact&&t.impact>.65&&Jp(r.pos,t.pos).dot(o)>.1,c=!0}}function x(){let e=Math.round(o*f*100),t=Math.round(s*180/Math.PI),n=Math.round(y*m*10),r=Math.round(d*f*100),i=Math.round(p*f*100),a=r+Math.round(i/2),c=Math.round(e*.5+t/6+.3*(n/10)**2)+a;return{cm:e,degrees:t,speed:n,heightCm:r,airCm:i,airBonus:a,headFirst:l,base:c,total:Math.round(c*(l?1.5:1))}}return{sample:b,score:x}}var{LENGTH:sm,HZ:cm,clamp:lm,gate:um}=d,{cos:dm,sin:fm,hypot:pm,atan2:mm,abs:hm,max:gm,min:_m}=Math,vm=e=>lm(e)**2*(3-2*lm(e)),ym=sm-11,bm=e=>vm((e-ym)/(sm-ym)),xm=N(um,sm+12);function Sm(e,t){let n=t-sm-1.6;if(n<=0)return N(e,t);let r=vm(n/23);return N(e,sm+1.6+10*Math.tanh(n/10))*(1-r)+xm*r}function Cm(e,t){if(t<=sm+1.5)return P(e,t);let n=.05;return[(Sm(e+n,t)-Sm(e-n,t))/(2*n),(Sm(e,t+n)-Sm(e,t-n))/(2*n)]}var wm={...d,height:Sm,slope:Cm};function Tm(e){let t=1.14-.125/p;return e*1.14-t*.64*(1-Math.exp(-e/.64))}function Em(e){let t=.5/p;return e*t-(t-.25)*.52*(1-Math.exp(-e/.52))}var Dm=new WeakMap;function Om(e,{height:t,slope:n,gate:r}){let i=e.x>(r??0)?-1:1,a=e.x,o=e.s,s=pm(e.v,e.vx),c=mm(e.vx,e.v),l=[e],u,d=e.jump?1/0:0;for(let r=1;r<=(e.jump?10:4)*cm;r++){let f=r/cm;o>=80.80000000000001&&d===1/0&&(d=f);let p=vm((f-d-.075)/.88),m=e.yaw+(i*1.5-e.yaw)*p,[h,g]=n(a,o),_=hm(fm(m-c)),v=9.81/Math.hypot(1,h,g),y=h*fm(c)+g*dm(c),b=v*(.095+2.36*_+y)+(e.jump?.006*s*s:0),x=gm(0,s-b/cm);c+=i*_*_m(1,s/8)*.335/cm,a+=.5*(s+x)*fm(c)/cm,o+=.5*(s+x)*dm(c)/cm,s=x,s===0&&(u??=f);let S=s?s*fm(c):0,C=s*dm(c),w=_*lm(s/12),T=u===void 0?0:vm((f-u)/.29),E=e.lean*(1-p)+i*(.64*w+.11*p*(1-T)),D=Math.atan(h*fm(m)+g*dm(m)),O=Math.atan(h*dm(m)-g*fm(m)),k=(1-p)*(e.jump?.012+(e.sink-.012)*Math.exp(-3*f):e.sink)+p*.022+.046*w,A=k*(.44+1.26*w);if(l.push({...e,x:a,s:o,y:t(a,o),v:C,vx:S,vy:s?h*S+g*C:0,air:0,trim:0,heading:c,yaw:m,pitch:D,lean:E,roll:e.roll*(1-p)+O*p-i*.17*w,shock:e.shock*Math.exp(-9*f)+.31*w,bed:null,edgeDepth:-i*.043*w,throwL:A*(1+i*.83),throwR:A*(1-i*.83),sink:k,skid:w,spread:_,side:i,stoppedFor:u===void 0?0:f-u}),u!==void 0&&f-u>.63)break}return l}function km(e,t,n=wm){let r=Dm.get(e);return r||(r=Om(e,n),Dm.set(e,r)),r[_m(r.length-1,Math.round(t*cm))]}function Am(e,t){let n,r;function i(){r?.close(),n?.getTracks().forEach(e=>e.stop())}try{n=e.captureStream(30),r=Un(),r&&n.addTrack(r.track);let a=[`video/mp4;codecs=avc1.42E01F,mp4a.40.2`,`video/mp4`,`video/webm;codecs=vp8,opus`,`video/webm`].find(e=>MediaRecorder.isTypeSupported(e)),o=[],s=new MediaRecorder(n,{mimeType:a,videoBitsPerSecond:65e5}),c=!1;return s.ondataavailable=e=>{e.data.size&&o.push(e.data)},s.onstop=()=>{i(),c&&t(o.length?new Blob(o,{type:o[0].type.split(`;`)[0]}):null)},s.start(),e=>{c=e,s.state===`inactive`?c&&t(null):s.stop()}}catch{return i(),e=>{e&&t(null)}}}function jm(e,t,n,r,i,a){let{width:o,height:s}=e.canvas,c=Math.min(o,s)/560,l=c*29;e.save();let u=e.createLinearGradient(0,s*.68,0,s);u.addColorStop(0,`#06193200`),u.addColorStop(1,`#031f40d4`),e.fillStyle=u,e.fillRect(0,0,o,s),e.shadowColor=`#102d52`,e.shadowBlur=6*c,e.fillStyle=`#fff`,e.font=`italic 800 `+Math.round(24*c)+`px "Barlow Condensed", sans-serif`,e.fillText(`LOMMEHOPP`,l,l+16*c),e.font=`700 `+Math.round(14*c)+`px Barlow,sans-serif`,e.fillText(i.toLocaleUpperCase(`ko`),l,s-69*c),e.font=`italic 800 `+Math.round((r?46:35)*c)+`px "Barlow Condensed",sans-serif`,e.fillText((r?a:t.title).toLocaleUpperCase(`ko`),l,s-l),e.fillStyle=`#ff422a`,e.fillRect(0,s-c*4,o*n,4*c),e.restore()}function Mm({scene:e,frames:t,cuts:n,mountain:r,canvas:i,caption:a,score:o,done:s}){let c=e.renderer.domElement,l=Math.min(1280/Math.max(c.width,c.height),720/Math.min(c.width,c.height));i.width=2*Math.round(c.width*l/2),i.height=2*Math.round(c.height*l/2);let u=i.getContext(`2d`,{alpha:!1}),d=n.reduce((e,t)=>e+t.seconds+t.post,0);bn();let f=Am(i,s),p=0,m=-1,h=-1,g=0,_=0,v=0,y,b=-1;function x(e){cancelAnimationFrame(y),Jt(),Vn(),f(e)}function S(s){let l=v?Math.min(.12,(s-v)*.001):0;v=s,_+=l,g+=l;let f=n[p];if(g>=f.seconds+f.post){if(g-=f.seconds+f.post,++p===n.length){x(!0);return}f=n[p]}let w=Math.max(0,g-f.seconds),T=Math.round(f.from+(f.to-f.from)*C(g/f.seconds)),E=t[T];r?.focus?.(E.x,E.s),p!==m&&(h=T-1,m=p);for(let e=h+1;e<=T;e++){let n=t[e];n.took&&t[e-1]&&!t[e-1].took&&En(n),n.status===`crash`?kn(n,em(n,r)):!n.air&&t[e-1]?.air>0&&Dn(n,!0);for(let e of n.brushes)e.tick===n.tick&&On(e)}h=T,Gt(e.draw(E,w?`coast`:`run`,_,w,!0,t,f.shot),f.shot!==`drone`),w?(Hn(E.status===`finished`&&!E.jump&&!r?.endless?km(E,Tm(w),r):E,e.fall,w),e.fall&&e.impact>1.25&&w-b>.19&&(Fn(e.impact,e.fall,e.impactPoint),b=w)):Vn(E,f.shot!==`drone`,r),u.drawImage(c,0,0,i.width,i.height),jm(u,f,C(_/d),d-_<1.24,a,o),y=requestAnimationFrame(S)}return y=requestAnimationFrame(S),()=>x(!1)}var{abs:Nm,sin:Pm,cos:Fm,tanh:Im,min:Lm,max:Rm,round:zm,exp:Bm}=Math,Vm=e=>Bm(-e*e),Hm=e=>C(e)**2*(3-2*C(e)),Um=840,Wm=e=>Number.isInteger(e)&&e>=1e5&&e<=999999;function Gm(e=new Date){let t=new Intl.DateTimeFormat(`sv-SE`,{timeZone:`Europe/Oslo`}).format(e);return 1e5+(Math.imul(Number(t.replaceAll(`-`,``)),0x9e3779b1)>>>0)%9e5}function Km(e){let t=[`까마귀`,`서리`,`Is`,`칼바람`,`폭풍`,`곰`,`번개`,`달`,`눈`,`골짜기`,`해`,`트롤`,`늑대`,`독수리`,`바람`,`매`],n=[`능선`,`뾰족봉`,`등봉`,`뿔봉`,`고개`,`언덕`,`산`,`구릉`,`정상`,`봉우리`,`빙하`];return t[e%t.length]+n[Math.floor(e/t.length)%n.length]}function qm(e,t=0){if(!Wm(e))throw RangeError(`유효하지 않은 산 코드`);let n=e+t*131071,r=()=>(n=Math.imul(1664525,n)+0x3c6ef35f>>>0)/4294967296,i=r()*6.28,a=r()*6.28,o=r()*6.28,s=305+r()*112,c=.31+.085*r(),l=e=>Hm(e/100)*(6.8*Pm(.016*e+i)+3.6*Fm(.031*e+a)),u=e=>1-Hm((e-s+24)/88)*(.68+.26*Fm(.044*e+o)),d=e=>18+10*u(e)+4*Pm(e*.031+i)+7*Hm((e-764)/64),f=Array.from({length:10},(e,t)=>{let n=t*84+34+r()*18;return{s:n,x:l(n)+(t%2?1:-1)*(r()*12-2),h:1.4+r()*1.5,w:6+r()*7,angle:r()*.5-.25}}),p=e=>f[C(Math.floor(e/84),0,9)],m=(e,t)=>{let n=p(t);return .93*Vm((t-n.s+16)/16)*Vm((e+n.x*.7+2*Pm(t*.09))/4)},h=(e,t)=>{let n=Nm(e-l(t)),r=p(t);return C(.07+.74*Vm((t-r.s-15)/19)*Vm((e-r.x-3)/5)+.16*Hm((n-5)/12)+.91*Hm((n-d(t)+6)/6))},g=(e,t)=>{let n=Lm(t,Um),r=Hm(n/28),s=Hm((Um-n)/66),u=-c*(n-Rm(0,n-Um+60)**2/120)-22*Im(n/41)*Hm((n+9)/12),f=e-l(n),m=Rm(0,Nm(f)-d(n)+6),h=p(n),g=n-h.s,_=h.h*Vm((g+h.angle*(e-h.x))/7)*Vm((e-h.x)/h.w)*Hm((32-Nm(g))/8),v=2.75*Pm(.047*n+a)+1.12*Pm(.091*n+o)+.71*Pm(.14*e+.078*n+i)+.39*Fm(.23*e-.093*n+a),y=Lm(9,m*m*.054)+Lm(3,.005*f*f),b=Hm((Nm(f)-13)/27)*(4*Pm(.27*e+.061*n+a)+2*Fm(.47*e-.19*n)+1.3*Pm(.89*e+.22*n+o));return u+s*(r*(v+_+y)+b)},_=(e,t)=>[(g(e+.05,t)-g(e-.05,t))*10,(g(e,t+.05)-g(e,t-.05))*10],v=[],y={free:!0,seed:e,name:Km(e),LENGTH:Um,treeline:s,gate:l(Um),center:l,width:d,exposure:u,height:g,slope:_,ice:m,powder:h,obstacles:v,shoots:[]},b=oe(0,y),x=[];for(;b.status===`running`;)se(b,0,y),x[zm(b.s)]=b.x;if(b.status!==`finished`&&t<4)return qm(e,t+1);for(let e=26;e<804;e+=9+r()*12){let t=r()<.5?-1:1;for(let n=0,i=1+Math.floor(r()*3);n<i;n++){let i=e+r()*6,a=i>s&&r()<.77,o=a?.38+r()*.61:.64+r()*1.72,c=C(l(i)+(n===1?-t:t)*(1+r()*(d(i)-1)),-37,37);Nm(c-(x[zm(i)]??0))<(a?3.3:o+1.48)||v.some(e=>Math.hypot(e[0]-c,e[1]-i)<o+e[3]+1.1)||v.push([c,i,a?`pine`:`rock`,o,a?5+r()*6:o*(.69+r()*.81)])}}for(let e=4;e<s;e+=5+r()*6)for(let t of[-1,1]){let n=2+r()*4;v.push([l(e)+t*(d(e)+n+r()*6),e,`rock`,n,n*(.6+r()*1.5)])}return y.shoots=ne(v,g),y.trees=v.filter(e=>e[2]===`pine`),y}function Jm(e,t){return{...oe(e,t),points:0,chain:0,lastMove:-1e3,trick:``,award:0,turn:0,prevSide:0,turnX:0,turnS:0}}function Ym(e,t,n){if(e.status!==`running`)return;let r=e.s,i=e.flight;if(n.focus?.(e.x,e.s),se(e,t,n),e.status===`crash`)return;n.alpine&&i&&e.air===0&&(e.longest=Math.max(e.longest,i)),e.tick-e.lastMove>325&&(e.chain=0);function a(t,n){e.chain=Lm(5,e.chain+1),e.award=zm(n*(1+.25*(e.chain-1))),e.points+=e.award,e.trick=t,e.lastMove=e.tick}if(i>=3&&e.air===0&&e.touchdown<.83&&a(e.touchdown<.32?`부드러운 착지`:`착지`,i*6*(1-.7*e.touchdown)),e.v>8)for(let[t,i,o,s,c]of n.obstacles){if(i<=r||i>e.s||e.air>c)continue;let n=Nm(e.x-t)-s-.22;n>0&&n<1.1&&a(o===`rock`?`암벽 옆`:`나무 사이`,35+60*(1-n/1.1))}let o=Math.sign(e.lean);e.air===0&&Nm(e.lean)>.42&&e.v>6&&e.load>.1&&(Math.sign(e.turn)!==o&&(e.turn=0,e.turnX=e.x,e.turnS=e.s),e.turn+=e.lean*(e.s-r),o!==e.prevSide&&Nm(e.turn)>2.6&&(e.x-e.turnX)*o>1.15&&e.s-e.turnS>4&&(a(e.prevSide?`S자 턴`:`카빙`,50),e.prevSide=o)),n.endless?e.tick>=n.limit&&(e.status=`finished`):e.status===`finished`&&(e.points+=100)}var Xm=Math.ceil(36e3/p),Zm=168,{sin:Qm,cos:$m,abs:eh,tanh:th,hypot:nh,floor:rh,imul:ih}=Math,ah=e=>C(e)**2*(3-2*C(e));function oh(e,t,n){let r=e^ih(t,0x5f356495)^ih(n,0xe336beb9);return r=ih(r^r>>>16,0x7feb352d),r=ih(r^r>>>15,0x846ca68b),(r^r>>>16)>>>0}function sh(e){if(!Wm(e))throw RangeError(`유효하지 않은 산 코드`);let t=oh(e,1,1)*1.46e-9,n=oh(e,2,1)*1.46e-9,r=oh(e,3,1)*1.46e-9,i=280+Qm(t)*75,a=.27*Qm(t)+.16;function o(e,i){let o=i+e*a+5*Qm(e*.069+n+i*.012)+2*Qm(e*.19+.043*i+r),s=rh((o+12)/126),c=o-126*s-69-11*Qm(s*3.41+r),l=ah((Qm(.059*e+3.9*s+n)+.43*Qm(.115*e+1.85*s+r)+.55)/1.38);return(1.65+(5.3+2.2*Qm(s*4.31+t))*l)*(.5-.5*th((c+.42*l*Qm(1.1*e+r))/(6.4-5.33*l)))*ah((c+54)/49)}let s=(e,i)=>{let a=ah((i+3)/38),s=3.9*Qm(.022*e+.015*i+t)+2.44*$m(.036*e-.023*i+r),c=1.4*Qm(.065*i+n+.81*Qm(.063*e))+.79*Qm(.11*e+.047*i+t)+.34*$m(.187*e-.13*i+r);return-.363*i-21*th(i/43)*ah((i+8)/9)+a*(s+c+o(e,i)+.084*Qm(.45*e+.26*i)*$m(.32*e-.18*i))},c=(e,t)=>[(s(e+.05,t)-s(e-.05,t))*10,(s(e,t+.05)-s(e,t-.05))*10],l=(e,n=0)=>1-ah((e-i)/135)*ah(.62+.58*Qm(.0091*e+t+.76*Qm(n*.024))+.27*$m(n*.057+.017*e+r)),u=(e,n)=>ah(($m(.087*e-.029*n+t)+.54*Qm(.13*e+.06*n+r)-.97)*2)*ah(n/32),d=(e,i)=>C(.29+.22*$m(.045*e+.04*i+r)+.21*Qm(.096*e-.014*i+n)+.12*Qm(.19*e+.074*i+t),.06,.88)*(1-.89*u(e,i)),f=new Map;function p(t,n){let r=t+`/`+n;if(f.has(r))return f.get(r);let a=oh(e,t,n),o=()=>(a=ih(a,1664525)+0x3c6ef35f>>>0)/4294967296,u=[];for(let e=0;e<28;e++){let e=t*Zm+o()*Zm,r=n*Zm+o()*Zm;if(r<15)continue;let a=r>i&&o()>.18+l(r,e)*.82;if(!a&&o()>.43)continue;let s=a?2+rh(o()*7):1+rh(o()*3);for(let t=0;t<s;t++){let t=e+(o()-.5)*(a?25:13),n=r+(o()-.5)*19,i=a?.32+o()*.78:.64+o()**2*3.35;n<38||n<105&&eh(t)<9||u.some(e=>nh(t-e[0],n-e[1])<e[3]+i+.86)||a&&c(t,n)[1]<-.91||u.push([t,n,a?`pine`:`rock`,i,a?4.7+i*6.6:i*(.54+o()*.63)])}}let d=ne(u,s,!0);for(let e of d)e.id=(n*65536+t+32768)*512+e.id;let p={key:r,i:t,j:n,obstacles:u,shoots:d,rand:a};return f.size>=32&&f.delete(f.keys().next().value),f.set(r,p),p}let m,h,g={free:!0,endless:!0,limit:Xm,LENGTH:1/0,seed:e,treeline:i,name:Km(e),height:s,slope:c,powder:d,ice:u,exposure:l,center:()=>0,width:()=>1/0,gate:0,chunk:p,obstacles:[],trees:[],shoots:[],focus:_};function _(e,t){let n=rh(e/42),r=rh(t/42);if(m===n&&h===r)return;m=n,h=r;let i=[],a=[];for(let e=rh((42*n-70)/Zm);e<=rh((42*n+112)/Zm);e++)for(let t=rh((42*r-48)/Zm);t<=rh((42*r+120)/Zm);t++){let o=p(e,t);for(let e of o.obstacles)eh(e[0]-42*n-21)<80&&eh(e[1]-42*r-21)<85&&i.push(e);for(let e of o.shoots)eh(e.x-42*n-21)<66&&eh(e.s-42*r-21)<80&&a.push(e)}g.obstacles=i,g.shoots=a,g.trees=i.filter(e=>e[2]===`pine`)}return _(0,0),g}var ch=Math.ceil(36e3/p),lh=e=>Math.max(0,Math.ceil(600-e*2*p/120)),{sin:uh,cos:dh,abs:fh,tanh:ph,hypot:mh,floor:hh,imul:gh}=Math,_h=e=>C(e)**2*(3-2*C(e));function vh(e,t,n){let r=e^gh(t,0x5f356495)^gh(n,0xe336beb9);return r=gh(r^r>>>16,0x7feb352d),r=gh(r^r>>>15,0x846ca68b),(r^r>>>16)>>>0}function yh(e,t=3){let n=t>=3;if(!Wm(e))throw RangeError(`유효하지 않은 산 코드`);let r=vh(e,1,1)*1.46e-9,i=vh(e,2,1)*1.46e-9,a=vh(e,3,1)*1.46e-9,o=.655+.036*uh(r+a),s=.27*uh(r)+.16;function c(e,t){let o=t+e*s+5*uh(e*.069+i+t*.012)+2*uh(e*.19+.043*t+a),c=n?101:126,l=hh((o+(n?0:12))/c),u=o-c*l-69-17*uh(l*3.41+a),d=_h((uh(.059*e+3.9*l+i)+.43*uh(.115*e+1.85*l+a)+.55)/1.38),f=1.72+(6.5+2.8*uh(l*4.31+r))*d,p=u+.42*d*uh(1.1*e+a);return(n?_h((c*(l+1)-o)/6):1)*f*(.5-.5*ph(p/(6.4-5.33*d)))*_h((u+(n?49:61))/(n?44:56))}let l=(e,t)=>_h((uh(.074*e-.031*t+i+.65*uh(.057*t+r))+.53)*.7),u=(e,t)=>{let n=_h((t+3)/38),s=3.9*uh(.022*e+.015*t+r)+2.44*dh(.036*e-.023*t+a),u=1.4*uh(.065*t+i+.81*uh(.063*e))+.79*uh(.11*e+.047*t+r)+.34*dh(.187*e-.13*t+a),d=-.363*t-21*ph(t/43)*_h((t+8)/9),f=Math.max(0,t-18),p=f-25*ph(f/25),m=(o-.363)*p+6.2*(uh(.015*p+r)-uh(r)),h=3.3*uh(.038*e+.014*t+i+.51*dh(.023*t+r))+1.32*dh(.079*e-.018*t+a)+.74*l(e,t);return d-m+_h(f/65)*h+n*(s+u+c(e,t)+.084*uh(.45*e+.26*t)*dh(.32*e-.18*t))},d=(e,t)=>[(u(e+.05,t)-u(e-.05,t))*10,(u(e,t+.05)-u(e,t-.05))*10],f=(e,t=0)=>1-.27*l(t,e),p=(e,t)=>_h((dh(.087*e-.029*t+r)+.54*uh(.13*e+.06*t+a)-.97)*2)*_h(t/32),m=(e,t)=>C(.29+.22*dh(.045*e+.04*t+a)+.21*uh(.096*e-.014*t+i)+.12*uh(.19*e+.074*t+r)+_h((t-18)/48)*(.31*l(e,t)-.045),.06,.88)*(1-.89*p(e,t)),h=new Map;function g(t,a){let o=t+`/`+a;if(h.has(o))return h.get(o);let c=vh(e,t,a),u=()=>(c=gh(c,1664525)+0x3c6ef35f>>>0)/4294967296,d=[];for(let e=0;e<13;e++){let e=(t+u())*168,n=(a+u())*168;if(n<18)continue;let r=u()>.56+.28*l(e,n),i=r?4+hh(u()*3):1+hh(u()*3),o=r?2.4+1.95*u():.77+1.32*u();for(let t=0;t<i;t++){let a=(u()-.5)*(r?27:10),c=e+a,l=n-a*s+(u()-.5)*8+1.4*t,f=o*(1-.54*t/i)*(.76+.44*u());l<32||l<104&&fh(c)<10+f||d.some(e=>mh(c-e[0],l-e[1])<(e[3]+f)*.87)||d.push([c,l,`rock`,f,f*(r?1.1+u()*.63:.63+u()*.43)])}}let f={key:o,i:t,j:a,obstacles:n?d.filter(([e,t,,n])=>n>1.24&&uh(.048*e+.09*t+r)+.6*dh(.035*t+i)>-.71):d,shoots:[]};return h.size>=32&&h.delete(h.keys().next().value),h.set(o,f),f}let _,v,y={free:!0,alpine:n,endless:!0,limit:ch,LENGTH:1/0,seed:e,treeline:1/0,name:Km(e),height:u,slope:d,powder:m,ice:p,exposure:f,center:()=>0,width:()=>1/0,gate:0,chunk:g,obstacles:[],trees:[],shoots:[],focus:b};function b(e,t){let n=hh(e/42),r=hh(t/42);if(_===n&&v===r)return;_=n,v=r;let i=[];for(let e=hh((42*n-70)/168);e<=hh((42*n+112)/168);e++)for(let t=hh((42*r-48)/168);t<=hh((42*r+120)/168);t++){let a=g(e,t);for(let e of a.obstacles)fh(e[0]-42*n-21)<80&&fh(e[1]-42*r-21)<85&&i.push(e)}y.obstacles=i}return b(0,0),y}function bh(){let e=matchMedia(`(prefers-reduced-motion: reduce)`),t,n,r,i,a,o,s,c=0,l=0,u=[],d=0,f=()=>Math.random()-.5,p=e=>{n=e.querySelector(`.rime`),n||(n=document.createElement(`canvas`),n.className=`rime`,n.setAttribute(`aria-hidden`,`true`),e.prepend(n)),t=e,l=0,n.style.height=`0px`,o=e.clientWidth,s=Math.max(e.scrollHeight,e.clientHeight);let c=Math.min(2,devicePixelRatio);n.width=o*c,n.height=s*c,n.style.height=s+`px`,r=n.getContext(`2d`),r.scale(c,c),a=Array.from({length:o},(e,t)=>5+3*Math.sin(t*.064)+2*Math.cos(t*.083)+1.85*f()+9*Math.exp(-Math.min(t,o-t)/25)),i=Array.from({length:Math.round(o*.27)},()=>({x:Math.random()*o,y:Math.random()*s,phase:f()*7,r:.54+Math.random()**2*1.67,vy:22+44*Math.random()}))};function m(t){r.clearRect(0,0,o,s);for(let e of[!0,!1]){let t=e?0:s,n=e?1:-1,i=r.createLinearGradient(0,t,0,t+n*17);i.addColorStop(0,e?`#fcffff`:`#aed2ed`),i.addColorStop(.62,e?`#e4f5ff`:`#f8fdff`),i.addColorStop(1,e?`#b1d4ee`:`#ffffff`),r.beginPath(),r.moveTo(0,t);for(let i=0;i<o;i++){let s=e?8+3.8*Math.sin(i*.036)+2.4*Math.cos(i*.091)+.19*a[o-1-i]+6*Math.exp(-Math.min(i,o-i)/33):a[i];r.lineTo(i,t+n*s)}r.lineTo(o,t),r.closePath(),r.shadowColor=`#54779752`,r.shadowBlur=6,r.shadowOffsetY=n*2,r.fillStyle=i,r.fill(),r.shadowColor=`transparent`,r.strokeStyle=e?`#ffffffa8`:`white`,r.stroke()}if(u.length&&!e.matches){let e=(performance.now()-d)/1e3;e>1.15&&(u=[]),r.save();for(let t of u){let n=e-t.delay;if(n<0||n>.94)continue;let i=(t.side<0?o:0)+t.side*(7+n*t.speed),a=10+n*(n*320-t.lift);r.globalAlpha=(1-n/.94)**1.4,r.fillStyle=t.color,r.beginPath(),r.ellipse(i,a,t.size,t.size*.6,n*7+t.delay*25,0,Math.PI*2),r.fill()}r.restore()}for(let e of i){let n=e,i=Math.min(n.x,o-n.x)<17;r.fillStyle=i?`#fff`:`#ffffff88`,r.beginPath(),r.arc(n.x,n.y,n.r*(i?1:.76),0,Math.PI*2),r.fill(),n.x=(o+n.x+t*(8+Math.sin(l*1.7+n.phase)*12))%o,n.vy=Math.min(n.vy+19*t,50+n.r*26),n.y+=t*n.vy;let c=Math.floor(n.x);if(n.y>=s-a[c]){for(let e=Math.max(0,c-5);e<Math.min(o,c+6);e++){let t=13+7*Math.exp(-Math.min(e,o-e)/36);a[e]=Math.min(t,a[e]+n.r*.75*Math.exp(-((e-c)**2)/9))}n.y=-3,n.vy=25,n.x=Math.random()*o}}}return n=>{let r=document.querySelector(`dialog[open]`);if(!r){t=null;return}let i=document.activeElement?.closest(`dialog[open]`)||r;if(i.hasAttribute(`data-burst`)){i.removeAttribute(`data-burst`);let t=i.classList.contains(`record-run`);d=performance.now(),u=e.matches?[]:Array.from({length:t?62:38},(e,n)=>({side:n%2?1:-1,delay:Math.random()*.15,speed:Math.random()*105+12,lift:Math.random()*150-98,size:Math.random()*3+1.5,color:n%3==0?`#fff`:t?`#ffb526`:`#61b2ef`}))}else i.id!==`results`&&(u=[]);if(i!==t||i.clientWidth!==o||i.scrollHeight!==s)p(i),m(0),c=n;else if(!e.matches&&n-c>32){let e=Math.min(.08,(n-c)/1e3);l+=e,m(e),c=n}}}var xh={morgen:[2,0xffa276,4.35,0xaab8f2,0xe1c7e8,1.86,0xf3bca7,.012,0,1,0],sol:[0,0xffe4c6,4.05,0xa7caff,0xd7e4ff,1.94,0xb5cee8,.0098,0,0,0],skyet:[0,0xf7faff,.54,0xdbe6f5,0xaec8db,2.63,0xc7d2dc,.016,.88,0,0],sno:[0,0xffffff,.28,0xd3e3f4,0xb4c7db,2.52,0xc4d6e7,.029,1,0,1],blaatime:[3,0xffad96,.11,8821482,0xa48ab1,1.32,9344710,.013,.16,-1,0],natt:[1,0xb3d2ff,.78,7705819,8429004,.62,2901362,.0098,0,0,0]},Sh=[`ytelse`,`kvalitet`,`ultra`];function Ch(e){let t=e=>document.getElementById(e),n=t(`graphics`),r=t(`skySwitch`),i=new URLSearchParams(location.search),a=n.querySelectorAll(`[data-sky],[data-tier]`),o=je.getItem(`light`),s=`sol`,c=i.has(`natt`)?`natt`:i.has(`dag`)?`sol`:i.get(`vaer`)||(o===`night`?`natt`:o);Object.hasOwn(xh,c)||(c=`sol`);let l=i.get(`grafikk`)||je.getItem(`graphics`);Sh.includes(l)||(l=e.defaultTier);function u(i){let o=c===`natt`;e.environment(c,l),document.body.classList.toggle(`night`,o||c===`blaatime`),r.setAttribute(`aria-pressed`,String(o)),r.title=o?`주간으로 돌아가기`:`달빛 주행`,o||(s=c);for(let e of a)e.setAttribute(`aria-pressed`,String(e.dataset.sky===c||e.dataset.tier===l));if(t(`qualityHint`).textContent=[`낮은 해상도와 단순한 조명으로 부드럽게 주행합니다.`,`부드러운 그림자, 빛줄기, 가벼운 배경 흐림.`,`더 선명한 디테일, 더 많은 광원 샘플링, 풍부한 보케.`][Sh.indexOf(l)],je.setItem(`graphics`,l),je.setItem(`light`,o?`night`:c),i){n.dispatchEvent(new Event(`graphicschange`));let e=new URL(location.href);for(let t of[`dag`,`natt`,`vaer`])e.searchParams.delete(t);o?e.searchParams.set(`natt`,`1`):e.searchParams.set(`vaer`,c),e.searchParams.set(`grafikk`,l),history.replaceState(null,``,e)}}r.onclick=()=>{c=c===`natt`?s:`natt`,u(!0)};for(let e of a)e.onclick=()=>{c=e.dataset.sky||c,l=e.dataset.tier||l,u(!0)};t(`visual`).onclick=t(`pauseVisual`).onclick=()=>n.showModal(),u(!1)}function wh(e,t){let n=new lc(new Uc(.93,1,.48,6),new ol({color:0xeaf6ff,roughness:.36}),384);n.frustumCulled=!1,n.receiveShadow=!0;let r=new io;return e.add(n),(e,i,a,o)=>{if(n.visible=a,a){n.count=0;for(let a=0;a<32;a++){let s=e[i.tick-a-1];if(!s||s.air||!s.sink)continue;let c=s.tick*1307,l=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296,u=C(7*(o>0?s.throwR:s.throwL)+.31*s.load+.23*s.shock),d=Math.min(s.v,23);for(let e=0;e<12;e++){let e=l()*1.34-.82,i=Math.cos(s.yaw),c=Math.sin(s.yaw),f=s.x+o*.19*i+e*c,p=s.s-o*.19*c+e*i,m=a/120,h=.002+l()**2*(.009+.008*u),g=f+(.63*s.vx+o*(.12+l()*1.16*u))*m,_=p+d*(.18+.76*l())*m,v=t.height(g,_),y=t.height(f,p)+(.11+l()*1.5*u+.52*s.vy)*m-4.905*m*m;y<v-.012||(r.position.set(g,Math.max(v,y)+h*.4,-_),r.rotation.set(23*m+l(),l()*6.28,11*m+l()*4),r.scale.setScalar(h*(1-a/36)),r.updateMatrix(),n.setMatrixAt(n.count++,r.matrix))}}n.instanceMatrix.needsUpdate=!0}}}var{sin:Th,abs:Eh,max:Dh}=Math;function Oh(e){let t=Th(e*13.178)*41732.4;return t-Math.floor(t)}function kh(e,t,n){let r=new ls,i=new Jo(new Float32Array(1350),3),o=new Jo(new Float32Array(1350),3);r.setAttribute(`position`,i),r.setAttribute(`shape`,o);let s=new il({transparent:!0,depthWrite:!1,uniforms:{night:n.night,weather:n.weather,pixels:{value:1}},vertexShader:`attribute vec3 shape;
 uniform float pixels;
 varying vec3 v;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(pixels*projectionMatrix[1][1]*shape.x/max(.1,-p.z),1.,320.);
  v=vec3(shape.y*smoothstep(.24,1.8,-p.z)*(1.-smoothstep(35.,78.,-p.z)),shape.z,-p.z);
 }`,fragmentShader:`uniform float night;
 uniform vec3 weather;
 varying vec3 v;
 void main(){
 vec2 p=gl_PointCoord*2.-1.;
 vec2 q=p+.081*sin(p.yx*7.+v.y)+.042*cos(14.*p+v.y*5.);
 float a=max(0.,1.-dot(q,q));
 vec3 c=mix(vec3(.78,.88,1.),vec3(.09,.16,.34),max(night,-weather.y*.56));
 gl_FragColor=vec4(c,a*a*v.x);
 #include <colorspace_fragment>
 }`}),c=new Fc(r,s);c.frustumCulled=!1,e.add(c);let l=new lc(new Kc(1,0),new ol({color:0xeef7ff,roughness:.8}),160);l.frustumCulled=!1,l.receiveShadow=!0,e.add(l);let u=new io,d,f=[],p;return(e,n,c,m,h,g,_)=>{let v,y=0;l.count=0;function b(e,t,n,r,a,s){i.setXYZ(y,e,t,-n),o.setXYZ(y++,r,a,s)}if(!t.jump){let r=Math.round(e.x/16),i=Math.round(e.s/16);if(p!==r+`/`+i){p=r+`/`+i,f=[];for(let e=r-3;e<=r+3;e++)for(let n=i-2;n<=i+5;n++)for(let r=0;r<5;r++){let i=e*41+n*173+r*1231,a=16*e+Oh(i)*16,o=16*n+Oh(i+1)*16;if(!t.endless&&(o<1||o>t.LENGTH||Eh(a)>26))continue;let s=t.height(a,o),c=s-.5*(t.height(a,o-3)+t.height(a,o+3));c>.085&&t.powder(a,o)>.09&&f.push({x:a,s:o,y:s,phase:Oh(i+3),curve:c})}}for(let r of f){if(y>270||Eh(r.x-e.x)>41||Eh(r.s-e.s)>73)continue;let i=.52+.48*Th(n*.82+r.x*.036+r.s*.013),a=C(r.curve*2.8)*(.35+.65*i);for(let e=0;e<3+m;e++){let i=(n*(.31+r.phase*.09)+r.phase+e*.245)%1,o=r.x-7*i,s=r.s+1.8*i;b(o,Dh(t.height(o,s),r.y-1.6*i)+(.2+a)*Th(i*Math.PI),s,.94+i*2.1,a*.18*Th(i*Math.PI),r.phase*14+i*2)}}}let x=e.slide,S=x?(e.tick-x.tick)/120+c:1/0;if(S>=0&&S<3.1){let n=Math.floor(S*60+1e-7);(d?.event!==x||d.step>n)&&(d=a(x,t));let r=g||d;g||r.seek(n,e.snowTrail);let i=C((3.1-S)*1.8),o=_&&et(_,e.yaw);for(let n of r.snow){if(n.delay>=r.step)continue;let a=t.height(n.x,n.s),s=n.size*Math.cbrt(n.mass)*i*(1+.65*(e.snowLoad||0));if(u.position.set(n.x,a+.24*s,-n.s),u.rotation.set(n.phase,n.x,n.s),u.scale.set(1.4*s,s,s*.72),u.updateMatrix(),l.setMatrixAt(l.count++,u.matrix),!n.rest){o?.add(n,a+.24*s);let t=C(Math.hypot(n.v,n.vx)/6);b(n.x,a+.28*t,n.s,.19+.34*t+S*.12,(.094+.078*(e.snowLoad||0))*t*i,n.phase+S*3)}}v=o?.mix(i),l.instanceMatrix.needsUpdate=!0}else d=null;return s.uniforms.pixels.value=h,r.setDrawRange(0,y),o.needsUpdate=i.needsUpdate=!0,v}}var{abs:Ah,sign:jh,min:Mh,max:Nh}=Math,Ph=.055,Fh=1/30,Ih=9.81;function Lh(){return new Float32Array(27)}function Rh(e,t,n,r,i=0,a=0){return{id:e,x:t,angle:n,bed:r,dxSlope:i,dsSlope:a,m:Lh(),u:Lh(),v:Lh(),solid:Lh(),dm:Lh(),du:Lh(),dv:Lh(),age:0}}function zh(e,t,n,r,i){let a=13+t*4,o=n/Ph;e.m[a]+=o,e.u[a]=t*(.35+.027*r+.6*i),e.v[a]=Mh(2.8,r*.115+.82*i)}var Bh=(e,t)=>e.bed[t]+e.solid[t]+e.m[t];function Vh(e,t,n,r,i){let a=i*e.u[t],o=i*e.v[t];e.dm[t]-=i,e.du[t]-=a,e.dv[t]-=o,n.dm[r]+=i,n.du[r]+=a,n.dv[r]+=o}function Hh(e,t){for(let n=0;n<e.length;n++){let r=e[n],i=e[n+1]?.id===r.id+1?e[n+1]:null,a=e[n-1]?.id===r.id-1?e[n-1]:null;r.age++;for(let e=1;e<26;e++){if(r.m[e]<1e-7)continue;let n=r.dxSlope+(Bh(r,e+1)-Bh(r,e-1))/(2*Ph),o=r.dsSlope+(Bh(i||r,e)-Bh(a||r,e))/(2*t),s=r.u[e]-Ih*Fh*n,c=r.v[e]-Ih*Fh*o,l=Math.hypot(s,c),u=Nh(0,1-Ih*Fh*(l<.26?.72:.46)/Nh(l,1e-6))*.87;r.u[e]=s*u,r.v[e]=c*u}}for(let n=0;n<e.length;n++){let r=e[n];for(let i=1;i<26;i++){if(r.m[i]<1e-7)continue;let a=r.u[i],o=r.v[i],s=i+jh(a),c=e[n+jh(o)],l=Ah(a)*Fh/Ph,u=Ah(o)*Fh/t,d=r.m[i]*Mh(1,.87/(l+u+1e-8));s>0&&s<26&&Vh(r,i,r,s,d*l),c&&Ah(r.id-c.id)===1&&Vh(r,i,c,i,d*u)}}for(let t of e)for(let e=1;e<26;e++){let n=t.m[e]+t.dm[e];if(n<=0)continue;let r=(t.m[e]*t.u[e]+t.du[e])/n,i=(t.m[e]*t.v[e]+t.dv[e])/n,a=t.age>=36||n<1e-6?1:.085+.32*Nh(0,1-1.9*Math.hypot(r,i));t.solid[e]+=n*a,t.m[e]=n*(1-a),t.u[e]=r,t.v[e]=i,t.dm[e]=t.du[e]=t.dv[e]=0}}var Uh=24;function Wh(e,t,n){let r=e-t/2,i=Math.sign(r),a=Math.abs(r);if(a<=13)return r*Ph;let o=t-Uh,s=(n?52:84)/(o-16);if(a<16)return i*(13*Ph+(4*s-13*Ph)*(a-13)/3);let c=a-Uh*.5;return i*(c*s+Math.max(0,c-o*.5+8)**2*1.5)}function Gh(e,t,n){let r=e.attributes.position,i=e.index,a=n*(t+1),o=a+t+1,s=n*t*6,c=a+t,l=o+t,u=e.userData.trackRows,d=u?.get(n),f=u?.get(n+1),p=d!=null&&f!=null,m=a+d-13,h=o+f-13;for(;a<c||o<l;){let e=o===l||a<c&&Math.abs(r.getX(a+1)-r.getX(o))<=Math.abs(r.getX(o+1)-r.getX(a));p&&a<=m+26&&o<=h+26&&(a===m&&o<h?e=!1:o===h&&a<m?e=!0:a>=m&&o>=h&&(a<m+26||o<h+26)&&(e=a-m<=o-h)),i.array[s++]=a,i.array[s++]=e?++a:o+1,i.array[s++]=o,e||o++}i.addUpdateRange(n*t*6,t*6),i.needsUpdate=!0}var Kh=`// shader-skills, MIT. See NOTICE.txt
vec3 sunDisk(vec3 rd, vec3 sunDir, float angularRadius, float pixelAngle) {
    float ang = acos(clamp(dot(rd, sunDir), -1.0, 1.0));
    float edge = 1.0 - smoothstep(angularRadius - pixelAngle, angularRadius + pixelAngle, ang);
    float r = clamp(ang / angularRadius, 0.0, 1.0);
    float muLimb = sqrt(max(1.0 - r * r, 0.0));
    vec3 limb = pow(vec3(muLimb), vec3(0.397, 0.503, 0.652));
    return edge * limb;
}
float lunarDiskLight(vec2 xy, vec3 lightDirection) {
    float r2 = dot(xy, xy);
    if (r2 > 1.0) return 0.0;
    vec3 normal = vec3(xy, sqrt(max(1.0-r2, 0.0)));
    return max(dot(normal, lightDirection), 0.0);
}
`,qh=`varying vec3 p;
uniform float seconds;
uniform vec3 solar,lunar;
uniform vec2 radii;
uniform sampler2D scatterMap;
void main(){
 vec3 d=normalize(p);
 float px=max(length(dFdx(d)),length(dFdy(d)));
 float theta=acos(clamp(dot(normalize(d.xz),normalize(daylight.xz)),-1.,1.));
 float mu=clamp(dot(d,daylight),-1.,1.);
 vec2 point=vec2(theta/3.14159265,sqrt(max(0.,d.y)));
 vec3 enc=texture2D(scatterMap,point).rgb;
 vec3 energy=enc*enc/max(vec3(.001),1.-enc*enc);
 vec2 uv=d.xz/max(d.y+.145,.01)+vec2(-.0031*seconds,0.);
 float f=fb(uv*vec2(1.19,3.63)+fb3(uv*2.11)*.67);
 float wisps=smoothstep(.5,.86,f)*smoothstep(-.04,.13,d.y);
 vec3 c;
 if(night<.5){
   vec3 exposed=energy*vec3(.74,1.01,1.66)+vec3(.008,.036,.085);
   c=exposed/(1.+exposed);
   c=mix(c,vec3(.945,.832,.72),.44*(1.-smoothstep(-.02,.19,d.y)));
   c=mix(c,vec3(1.,.959,.929),wisps*.73);
   c=skyGrade(c,d,f);
   c+=(1.-weather.x)*vec3(1.,.758,.41)*(.005*phaseHG(mu,.8)+.00043*phaseHG(mu,.955)+.00018*phaseHG(mu,.985));
   c+=pow(1.-weather.x,3.)*vec3(25.,22.,18.)*sunDisk(d,solar,radii.x,px)*(1.-.82*wisps);
 }else{
   // Moonlight illuminates the same aerosol column. Camera exposure is
   // raised for playability. The sky is dark outside the lunar aureole.
   c=vec3(.0018,.004,.014)+vec3(.024,.073,.194)*(1.-exp(-energy*.61));
   c+=vec3(.008,.023,.042)*exp(-max(0.,d.y)*8.);
   vec2 sp=d.xz/(1.+d.y)*310.;
   float star=hash12(sp);
   float blur=max(.1,px*146.);
   vec2 q=fract(sp)-.5;
   c+=smoothstep(.971,.999,star)*exp(-dot(q,q)/(blur*blur*.39))*(1.-wisps)*smoothstep(.02,.19,d.y)
       *vec3(.63,.78,1.)*min(1.,.185/blur);
   c=mix(c,vec3(.057,.102,.192),wisps*.47);
   c+=curtain(d,seconds)*(1.-.7*wisps);
   float dist=length(d-lunar);
   vec3 u=normalize(cross(lunar,vec3(0.,1.,0.))),v=cross(u,lunar);
   vec2 xy=vec2(dot(d,u),dot(d,v))/radii.y;
   vec3 incident=vec3(dot(solar,u),dot(solar,v),-dot(solar,lunar));
   float disk=1.-smoothstep(radii.y-px*.69,radii.y+px*.69,dist);
   float phase=lunarDiskLight(xy/max(1.,length(xy)),incident);
   float rock=.79+.47*fb3(xy*3.7);
   c+=vec3(.49,.68,1.)*(.37*exp(-dist*95.)+.104*exp(-dist*17.));
   c=mix(c,vec3(.056,.072,.11)+vec3(2.96,2.87,2.6)*sqrt(phase)*rock,disk*(1.-.56*wisps));
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}
`,Jh=`// Scattering phase and integrated height fog adapted from shader-skills
// volume.glsl, MIT. Sun direction is shared by the sky and alpine rock faces.
uniform vec3 daylight;
uniform float night;
float phaseHG(float mu,float g){
 float g2=g*g;
 return (1.-g2)/(12.5663706*pow(max(1.+g2-2.*g*mu,1e-6),1.5));
}
float heightFog(vec3 rd,float t,float a,float b){
 float rise=t*rd.y*b,x=abs(rise);
 float mean=x<.01?1.-x*(.5-x/6.):(1.-exp(-x))/x;
 return 1.-exp(-a*exp(-min(rise,0.))*t*mean);
}
vec3 airColor(vec3 rd){
 float mu=dot(rd,daylight);
 if(night>.5)return vec3(.166,.269,.452)+vec3(.062,.113,.157)*min(1.,phaseHG(mu,.72));
 return vec3(.70,.829,.97)+vec3(.34,.181,.046)*min(1.5,1.62*phaseHG(mu,.61));
}
// cloud optical cover, twilight (+1 sunrise, -1 dusk), snowfall
uniform vec3 weather;
vec3 skyGrade(vec3 c,vec3 d,float cloud){
  float edge=exp(-max(d.y,0.)*5.);
  vec3 pink=mix(vec3(.23,.37,.74),vec3(1.,.47,.28),edge);
  vec3 blue=mix(vec3(.026,.053,.214),vec3(.66,.30,.32),edge*edge);
  vec3 grey=mix(vec3(.31,.388,.492),vec3(.737,.801,.86),edge*.58+cloud*.54);
  vec3 base=mix(c,pink,.6*max(0.,weather.y));
  base=mix(base,grey,weather.x);
  return mix(base,blue*(.85+.35*cloud),max(0.,-weather.y));
}
// Folded emitting sheets after glsl-studies volumes/13_auroral_curtain.
// Project two folds at different angular depths and feather the lower rim.
vec3 curtain(vec3 d,float t){
  vec3 sum=vec3(0.);
  float x=atan(d.x,-d.z);
  for(int i=0;i<2;i++){
    float a=x*2.7+float(i)*.54;
    float bend=.48*sin(2.9*a+.52*sin(.36*t))+.18*sin(6.*a-.2*t);
    float h=(d.y-.131-.068*bend-.046*float(i))*(7.+1.6*sin(a));
    float striae=.5+.5*sin(54.*a+3.4*valueNoise(vec2(9.*a,.22*t+.55*h))+5.*sin(6.3*a)+t);
    float band=smoothstep(-.05,.08,h)*exp(-3.4*max(h,0.));
    sum+=mix(vec3(.018,.29,.19),vec3(.216,.055,.22),smoothstep(.26,.8,h))
         *band*(.27+.73*striae*striae)*(1.-.53*float(i))*(.6+.4*cos(3.*a));
  }
  return sum;
}
`,Yh=`// Air/water Fresnel and wave filtering after shader-skills glsl/water.
// Moving slope fields after glsl-studies example-alpine-valley (MIT).
varying vec3 p;
uniform float seconds;
uniform sampler2D mirrored;

float waterReflectance(float ci) {
  const float eta = 1.333;
  float ct = sqrt(1. - (1. - ci*ci)/(eta*eta));
  float rs = (ci - eta*ct)/(ci + eta*ct);
  float rp = (eta*ci - ct)/(eta*ci + ct);
  return .5*(rs*rs + rp*rp);
}

float azimuth(vec3 ray,float width) {
  float a = atan(ray.x,-ray.z)/3.6 + .5;
  return (a*(width-1.)+.5)/width;
}

void main() {
  vec3 ray = normalize(p);
  vec2 size = vec2(textureSize(mirrored,0));
  vec2 coast = textureLod(mirrored,vec2(azimuth(ray,size.x),.5/size.y),0.).rg;
  float shore = dot(coast,vec2(256.,1.))*(255./16.) - length(p.xz);
  float openWater = shore < 0. ? 1. : smoothstep(0.,77.,shore);
  vec2 footprint = max(abs(dFdx(p.xz)),abs(dFdy(p.xz)));
  // Long gusts crossing the inlet break up the shorter waves.
  float gust = valueNoise(p.xz*vec2(.007,.016) - seconds*vec2(.023,.034));
  // Wind streaks remain visible beyond the individual ripples. Fade the
  // short waves out before their crests shrink below a pixel.
  vec2 wind = vec2(.027,.076);
  vec3 streak = valueNoiseD(p.xz*wind + vec2(gust,.5*gust-seconds*.083));
  float resolved = 1.-smoothstep(.25,.85,length(footprint*wind));
  vec2 chop = vec2(.071,.17), swell = vec2(.019,.036);
  vec2 tilt = vec2(.007,.016)*valueNoiseD(p.xz*chop + seconds*vec2(.13,-.27) + gust).yz
                * (1.-smoothstep(.18,.65,length(footprint*chop)));
  tilt += vec2(.006,.007)*valueNoiseD(p.xz*swell + seconds*vec2(-.058,.086)).yz
                * (1.-smoothstep(.14,.59,length(footprint*swell)));
  tilt += vec2(.003,.007)*streak.yz*resolved;
  tilt *= (.6+1.35*gust)*(.36+.64*openWater);
  vec3 normal = normalize(vec3(tilt.x,1.,tilt.y));
  vec3 r = reflect(ray,normal);

  // Only the reflected direction moves. The preprojected faces receive
  // the same sun or moon as the actual ridges without a second render.
  float elevation = asin(clamp(r.y,0.,1.));
  vec2 uv = vec2(azimuth(r,size.x), (max(1.,elevation*(size.y-1.)+1.)+.5)/size.y);
  // Spread the reflected silhouette vertically on rough water. Keep
  // the angular footprint consistent across desktop and phone maps.
  float blur = (.006+.017*gust+.031*(1.-resolved))*(.45+.55*openWater);
  float lod = max(0.,log2(blur*size.y));
  vec2 side = vec2(0.,blur);
  vec4 hit = .5*textureLod(mirrored,uv,lod)
           + .25*(textureLod(mirrored,uv-side,lod)+textureLod(mirrored,uv+side,lod));
  vec3 terrain = hit.rgb/max(hit.a,.001);
  vec2 xz = terrain.rg*2.-1.;
  vec3 face = vec3(xz.x,sqrt(max(0.,1.-dot(xz,xz))),xz.y);
  float light = smoothstep(-.08,.44,dot(face,daylight));
  vec3 rock = mix(vec3(.12,.19,.25),vec3(.46,.46,.45),light);
  vec3 snow = mix(vec3(.42,.54,.74),vec3(1.,.97,.92),light);
  vec3 land = mix(rock,snow,terrain.b)*mix(vec3(1.),vec3(.24,.35,.54),night);
  land *= mix(vec3(1.),vec3(1.26,.79,.66),max(weather.y,0.)*light);
  vec3 sky = skyGrade(airColor(r),r,weather.x);
  land = mix(land,airColor(r),.32*(1.-resolved));
  vec3 reflection = mix(sky,land,hit.a);
  // Keep a cool sky tint between the reflections of the banks.
  reflection *= mix(vec3(.75,.84,.98),vec3(1.),hit.a);
  float sun = pow(max(dot(r,daylight),0.),690.);
  reflection += mix(vec3(1.,.86,.63),vec3(.24,.34,.52),night)*sun*(1.-weather.x)*(1.-hit.a);
  vec3 deep = mix(vec3(.014,.155,.253),vec3(.012,.054,.092),night);
  deep *= (.57+.43*openWater)*(.81+.38*gust+.18*(streak.x-.5)*resolved);
  float f = waterReflectance(clamp(-dot(ray,normal),0.,1.));
  vec3 col = sqrt(mix(deep*deep,reflection*reflection,f));
  col *= .82+.18*smoothstep(0.,12.,abs(shore));
  // Winter shoreline only. Broken teal ice and a dusty windward lip
  // after glsl-studies terrain 29 Spruce Ice Lake and 30 Pressure Ice.
  float cold = max(night,weather.x);
  if (cold > 0. && shore >= 0. && shore < 72.) {
    vec2 iceUV = R*p.xz*.036;
    float raft = fb3(iceUV*.55);
    float rime = valueNoise(iceUV*2.7);
    float rim = 1.-smoothstep(.12,.62,shore/66. + .39 - raft);
    float frost = smoothstep(.49,.72,.7*raft+.3*rime);
    vec3 ice = mix(vec3(.17,.40,.49),vec3(.80,.88,.95),frost);
    ice *= mix(vec3(1.),vec3(.16,.25,.38),night);
    col = mix(col,ice,.8*rim*cold);
  }
  float fog = heightFog(ray,length(p),.00011,.0036);
  col = mix(col,airColor(ray),min(.94,fog));
  col = valleyMist(col,p,seconds);
  col = mix(col,vec3(.771,.829,.895),weather.x*(.49+.46*weather.z));
  col *= mix(vec3(1.),vec3(.56,.55,.8),max(-weather.y,0.));
  gl_FragColor = sRGBTransferEOTF(vec4(col,1.));
  #include <colorspace_fragment>
}
`,Xh=`// Height-bounded inversion after glsl-studies terrain 51 (MIT).
// Intersect a thin layer along the sightline, truncating the column at
// the visible surface. Identical coordinates keep mist continuous over water.
vec3 valleyMist(vec3 color, vec3 p, float time) {
  if (p.y > -118.) return color;
  float t = min(1., -211./p.y);
  vec2 point = p.xz*t;
  vec2 q = point + vec2(-1.3,.25)*time;
  float shear = valueNoise(q*.004);
  q.y += 144.*(shear-.5) + .18*q.x;
  float bank = fb3(q*vec2(.0048,.0026));
  float ripple = fb3(q*vec2(.024,.015));
  float lid = -209. + 100.*(bank-.5) + 32.*(ripple-.5);
  float contact = smoothstep(-33.,54.,lid-p.y);
  float pooling = smoothstep(490.,1480.,length(point));
  float coverage = smoothstep(.38,.86,bank+.21*(ripple-.5)+weather.x*.12);
  float alpha = contact*coverage*pooling*(.42+.31*weather.x);
  vec3 light = mix(vec3(.76,.85,.96),vec3(.15,.22,.36),night);
  light += vec3(.19,.058,-.03)*max(weather.y,0.);
  return mix(color,light*(.92+.16*ripple),alpha);
}
`,Zh=`// Alpine Valley / Glacial Trough (glsl-studies), with footprint filtering
// adapted from shader-skills noise.glsl. MIT, see NOTICE.txt.
varying vec3 p;
varying vec3 nv;
varying vec2 relief;
uniform float seconds;
uniform sampler2D strata;

void main() {
  vec3 view = normalize(p);
  vec3 normal = normalize(nv) * sign(nv.y);
  // The ridges are fixed to the sky. Parameterize their faces by azimuth
  // and elevation so even near-vertical walls retain both texture axes.
  vec2 wall = vec2(atan(p.x,-p.z),atan(p.y,length(p.xz))) + 2.7;
  vec2 fold = wall * vec2(22.,13.);
  float warp = fb3(fold*.39);
  fold += vec2(1.5,-.9)*(warp-.5);
  float seam = valueNoise(fold);
  vec2 fault = wall + vec2(.014,.007)*(warp-.5)+vec2(.003,-.002)*(seam-.5);
  vec4 shelf = texture2D(strata,mat2(2.7,-3.6,1.1,7.4)*fault);
  vec4 cleft = texture2D(strata,mat2(8.,2.4,-3.,4.)*fault);
  // Broken strata cut across the folds. Tilt their strike between massifs.
  vec2 strataUV = mat2(6.,-3.,1.1,11.) * fault;
  strataUV.y += .24 * sin(7. * wall.x) + .025 * (shelf.x-.5) + .056*(seam-.5);
  vec4 beds = texture2D(strata,strataUV);
  float fine = shelf.x;
  float crag = cleft.x;
  float grit = .17*seam + .32*fine + .29*crag + .22*beds.x;
  float basin = relief.x-.5;
  float height = p.y + 394.;
  float line = smoothstep(8.,298.,height + 118.*basin + 158.*(warp-.52));
  float hold = .69*normal.y + .38*line + .36*basin + .72*(grit-.48)+.08*normal.x-.19*(shelf.z-.5)-.26*(beds.z-.5);
  // Keep fractured faces on the flanks below the smoother summit caps.
  float chute = texture2D(strata,mat2(4.6,1.5,-.73,1.5)*fault).x;
  hold -= smoothstep(110.,245.,height) * (1.-smoothstep(330.,470.,height))
          * (.067+.16*smoothstep(.4,.69,chute));
  float snow = smoothstep(.61,.685,hold) * smoothstep(26.,134.,height+52.*basin+145.*(grit-.48));
  // Wind-packed crest and shadowed ice lip (terrain 28). Only the
  // exposed high divide carries a continuous cap, never the shoreline.
  float cap = (1.-smoothstep(.008,.054,relief.y+.019*(warp-.5)))*smoothstep(195.,370.,height);
  snow = max(snow,cap);
  vec2 reliefSlope = shelf.yz + cleft.yz + .8*beds.yz - 1.4;
  vec3 tangent = normalize(vec3(-view.z,0.,view.x));
  vec3 facets = (tangent*reliefSlope.x+vec3(0.,reliefSlope.y,0.))*(1.48-1.07*snow);
  vec3 n = normalize(normal + facets);
  float sun = smoothstep(-.08,.44,dot(n,daylight)-.52*basin+.12*(fine-.5));
  float face = clamp(.50+.43*n.y-.37*basin+.39*(grit-.5),.15,1.);
  vec3 shade = mix(vec3(.088,.154,.222),vec3(.29,.37,.46),face);
  vec3 stone = mix(shade,vec3(.59,.55,.52),sun*.59)*(.73+.5*grit);
  vec3 frost = mix(vec3(.40,.57,.78)*(.81+.33*face),vec3(1.09,1.035,.96),sun);
  frost += vec3(-.035,.05,.09)*cap*(1.-sun);
  // Patchy boreal belt below the snowline, scaled to the distant spurs.
  float tree = smoothstep(.57,.82,normal.y+.27*grit) * (1.-line);
  tree *= smoothstep(.32,.63,warp+.29*(fine-.5)+.35*(crag-.5))*smoothstep(1.,13.,height);
  stone = mix(stone,vec3(.044,.097,.111)*(.54+.9*crag),tree);
  vec3 col = mix(stone,frost,snow)*(.86+.18*face);
  float ledge = .34*crag+.24*fine+.26*beds.x+.16*shelf.w;
  float occlusion = smoothstep(.14,.50,beds.x+.23*(shelf.x-.5));
  col *= mix(.77+.23*occlusion,1.,snow*.9);
  col *= 1.+(1.04-.68*snow)*(ledge-.48);
  col *= .69+.31*smoothstep(0.,18.,height);
  col *= mix(vec3(1.),vec3(1.26,.79,.66),max(weather.y,0.)*sun);
  if(night>.5) col *= mix(vec3(.12,.19,.34),vec3(.36,.51,.75),sun);
  // Light over the fjord gets progressively cooler through each layer.
  float fog = heightFog(view,length(p),.000149,.0028);
  col = mix(col,airColor(view),min(.94,fog + .014));
  col = valleyMist(col,p,seconds);
  col = mix(col,vec3(.771,.829,.895),weather.x*(.49+.46*weather.z));
  col *= mix(vec3(1.),vec3(.56,.55,.8),max(-weather.y,0.));
  gl_FragColor = sRGBTransferEOTF(vec4(col,1.));
  #include <colorspace_fragment>
}
`,Qh=`varying vec3 p;
varying vec3 nv;
uniform float layer;
uniform float seconds;
void main(){
  vec3 view=normalize(p);
  vec3 face=normalize(cross(dFdx(p),dFdy(p)));
  vec3 normal=normalize(mix(face*sign(face.y),nv*sign(nv.y),.76));
  vec2 uv=(p.xz+vec2(.41,1.1)*p.y)*.064;
  // Alpine Valley's folded sedimentary bedding, exposed on steeper faces.
  float grit=fb(uv*vec2(.86,.36));
  float cut=ridge(uv*.4+grit*.5);
  float bedding=p.y+.22*p.x+.11*p.z+grit*6.;
  vec2 planes=vec2(.10*(p.x+p.z),bedding*.58);
  vec3 n=valueNoiseD(R*planes+cut);
  float seams=smoothstep(.22,.73,n.x*.71+valueNoise(uv*5.)*.29);
  float slope=normal.y+(grit-.5)*.58+(cut-.69)*.34+seams*.17;
  float snow=smoothstep(.48,.67,slope+clamp(p.y*.00051,-.19,.09));
  normal=normalize(normal+(.22-.13*snow)*vec3(n.y,n.z,-.45*n.y));
  float beam=dot(normal,daylight);
  float side=smoothstep(-.18,.35,beam+grit*.36-.16);
  float sky=clamp(.39+.55*normal.y+.68*(grit-.47),.21,1.);
  vec3 stone=mix(vec3(.06,.126,.211),vec3(.572,.51,.46),.11+side*.63+seams*.26);
  vec3 frost=mix(vec3(.39,.542,.746)+grit*.12,vec3(1.08,1.006,.91),side);
  vec3 col=mix(stone,frost,snow)*(.78+.22*sky);
  if(layer>1.5)col=mix(vec3(.037,.113,.177)*(.66+grit),frost*.83,smoothstep(.67,.99,slope)*.77+grit*.19);
  if(night>.5)col*=mix(vec3(.125,.186,.305),vec3(.348,.499,.708),.74*side);
  float fog=heightFog(view,length(p),.000122,.0061);
  float inversion=smoothstep(.03,.29,-view.y+(.54-fb3(vec2(uv.x*.15-seconds*.024,p.y*.036)))*.17);
  col=mix(col,airColor(view),min(.93,fog+.36*inversion));
  col*=mix(vec3(1.),vec3(1.25,.87,.81),max(weather.y,0.)*side);
  col=mix(col,vec3(.771,.829,.895),weather.x*(.49+.46*weather.z));
  col*=mix(vec3(1.),vec3(.56,.55,.8),max(-weather.y,0.));
  gl_FragColor=vec4(col,1.);
 gl_FragColor=sRGBTransferEOTF(gl_FragColor);
 #include <colorspace_fragment>

}
`,$h=`// Wind crust, microrelief and scattered ice, in world coordinates. Filter
// slope details when a pixel covers several grains so motion stays quiet.
vec2 p=wp.xz; float dist=length(cameraPosition-wp);
float glass=vColor.r,fluff=vColor.g;
float footprint=max(length(dFdx(p)),length(dFdy(p)));
float wind=fb3(p*vec2(1.4,3.8)+vec2(.25,.6)*valueNoise(p*.7));
float drift=fb3(p*vec2(1.3,3.7)+wind*.81);
float detail=1.-smoothstep(.01,.085,footprint);
vec2 warped=p*vec2(.79,1.72)+.14*wind;
vec3 ripples=valueNoiseD(warped*vec2(1.6,5.3));
vec3 lumps=valueNoiseD(R*p*16.+wind);
vec3 grain=valueNoiseD(R*p*50.);
float fine=1.-smoothstep(.006,.024,footprint);
float blades=fb3(p*vec2(5.,.38));
float rough=1.-.76*glass;
vec2 gradient=(.032*ripples.yz+.054*lumps.yz*detail+.117*grain.yz*fine)*rough;
float dust=1.002-.16*wind-.095*blades+.108*(drift-.5)+
  detail*(.065*(lumps.x-.5)+.078*(ripples.x-.5))+.207*(grain.x-.5)*fine;
float swept=smoothstep(.28,.81,glass+(.46-drift)*.47);
float faces=valueNoise(R*p*vec2(22.,.94)+2.73*wind);
vec3 iceBed=mix(vec3(.402,.685,.851),vec3(.721,.85,.955),.32*faces+.68*blades);
vec3 albedo=mix(vec3(.94,.976,1.),iceBed,swept);
albedo*=1.-fluff*.15;
float rut=max(0.,vColor.b);
albedo*=1.-vColor.b*vec3(.88,.716,.54);
vec2 ski=p-contactPoint.xy;
float across=dot(ski,vec2(cos(contactPoint.z),sin(contactPoint.z)));
float along=dot(ski,vec2(-sin(contactPoint.z),cos(contactPoint.z)));
float occlusion=1.-.42*exp(-across*across*18.-along*along*1.9)*contactPoint.w;
dust*=occlusion;

float compact=0.,rim=0.,wall=0.;
if(bedOrigin.z>0.){
  vec2 h=imprintAt(p);
  vec2 e=vec2(.046875,0.);
  vec2 gradientBed=vec2(bedRise(p+e.xy)-bedRise(p-e.xy),bedRise(p+e.yx)-bedRise(p-e.yx))/(2.*e.x);
  compact=1.-exp(-58.*h.x);
  rim=1.-exp(-78.*h.y);
  wall=clamp(dot(gradientBed,daylight.xz),-.5,.5);
  gradient=gradient*(1.-.68*compact+.67*rim)+gradientBed*1.3;
  albedo*=1.-vec3(.27,.20,.15)*compact+.15*rim;
  dust*=1.+.29*rim*(grain.x-.5);
}

// Sastrugi: wind packs the gentle face, leaving a steeper lee lip.
// Resolve the slopes only while the ripples span several pixels.
float crust=smoothstep(.28,.71,.45*blades+.37*wind+.45*glass-.15*fluff);
float wet=smoothstep(.46,.86,swept*.63+crust*.39+rut*.74)*(.47+.53*faces);
float bankLight=0.;
if(quality>.5 && footprint<.16){
  vec2 q=vec2(p.x*.38,p.y*1.7)+vec2(.1,.82)*wind+vec2(0.,.29*blades);
  vec3 wave=valueNoiseD(q);
  float edge=smoothstep(.51,.95,wave.x);
  float nearMask=(1.-smoothstep(.038,.16,footprint))*(1.-swept);
  vec2 tilt=wave.yz*vec2(.023,.056)*(.43+1.62*edge);
  gradient+=nearMask*tilt;
  bankLight=nearMask*length(tilt);
  dust*=1.+nearMask*(.115*(edge-.36)-.049*wave.z);
  // Rounded granules in the frost and the shattered lip of a crust.
  vec2 id=R*p*24.;
  vec2 chip=fract(id)-.5;
  float depth=hash12(id);
  float r2=dot(chip,chip);
  float pearl=fine*smoothstep(.41,.93,depth)*(1.-smoothstep(.015,.205,r2));
  gradient+=chip*pearl*(.86+.74*crust);
  dust+=pearl*(.24-.74*r2);
  // Paired hare prints crossing the lower slope, with offset hind paws.
  vec2 trail=vec2(p.x,p.y+.31*p.x);
  float row=floor((trail.y+75.5)/79.);
  trail.y-=row*79.-36.;
  if(abs(trail.y)<1.8 && abs(p.x)<11. && isWild>.5){
    float hop=floor((trail.x+.31)/3.26);
    vec2 pair=vec2(mod(trail.x+.31,3.26)-1.15,trail.y-.59*sin(hop+row));
    vec2 pad=vec2(pair.x,abs(pair.y)-.29);
    vec2 toe=vec2(pair.x+.76+.22*sign(pair.y),abs(pair.y)-.126);
    vec2 uv=length(pad)<length(toe)?pad*vec2(2.8,6.8):toe*vec2(5.8,8.);
    float rad=length(uv)+.14*(wind-.5);
    float foot=1.-smoothstep(.51,1.1,rad);
    float rim=exp(-33.*(rad-1.13)*(rad-1.13));
    gradient+=.41*uv*vec2(1.,sign(pair.y))*(foot-.3*rim);
    albedo*=1.-vec3(.46,.33,.23)*foot+.14*rim;
  }
}
albedo*=1.-wet*vec3(.12,.076,.047);
`,eg=`uniform vec3 bedOrigin;
uniform highp sampler2D bedMap;
vec2 imprintAt(vec2 xz){
  vec2 uv=(xz-bedOrigin.xy)*bedOrigin.z+vec2(.5/512.);
  // A scrolled edge can contain marks. Never stretch its final texel
  // across the rest of the slope through clamp-to-edge sampling.
  float border=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
  if(border<=0.) return vec2(0.);
  return texture2D(bedMap,uv).rg*(.1275*smoothstep(0.,.025,border));
}
float bedRise(vec2 p){
  vec2 h=imprintAt(p);
  return h.y-h.x;
}
`,tg=512,ng=24/tg,{min:rg,max:ig,abs:ag,hypot:og,floor:sg,ceil:cg}=Math;function lg(e,t,n,r){let i=r*tg;if(ag(t)>=tg||ag(n)>=tg)return e.fill(0);if(n>0&&e.copyWithin(0,n*i).fill(0,(tg-n)*i),n<0&&e.copyWithin(-n*i,0).fill(0,0,-n*i),!t)return;let a=t*r;for(let n=0;n<e.length;n+=i){let r=n+i;t>0?e.copyWithin(n,n+a,r).fill(0,r-a,r):e.copyWithin(n-a,n,r+a).fill(0,n,n-a)}}function ug(e,t){let n=t?.bed??new Float32Array(tg*tg),r=t?.loose??new Float32Array(tg*tg),i=t?null:new Uint8Array(tg*tg*2),a=null,o=t?.x0??0,s=t?.z0??0,c=!1,l=!!t;function u(e,t){l&&(n.fill(0),r.fill(0),i?.fill(0)),a=null,l=e!==void 0,c=l,l&&(o=e-12,s=t-18)}function d({x:t,z:u}){let d=e=>ag(e)>8?Math.round(e/ng):0,f=d(t-o-12),p=d(u-s-12);l&&i&&(f||p)&&(a??=ug(e,{bed:n.slice(),loose:r.slice(),x0:o,z0:s}),lg(n,f,p,1),lg(r,f,p,1),lg(i,f,p,2),o+=f*ng,s+=p*ng,c=!0)}function f(e,t){if(a)return a.level(e,t);let i=(e-o)/ng,c=(t-s)/ng;if(!l||i<1||i>510||c<1||c>510)return 0;let u=sg(c)*tg+sg(i),d=i-sg(i),f=c-sg(c),p=e=>r[e]-n[e];return(1-f)*((1-d)*p(u)+d*p(u+1))+f*((1-d)*p(u+tg)+d*p(u+tg+1))}function p(e){i&&(i[e*2]=Math.round(rg(255,n[e]*2e3)),i[e*2+1]=Math.round(rg(255,r[e]*2e3)),c=!0)}function m(e,t,i,a,c,u,d){let f=(e-o)/ng,m=(t-s)/ng,h=i/ng;if(!l||rg(f,m,tg-f,tg-m)<h*1.7+2)return 0;let g=0,_=0,v=.68/ig(.5,og(c,u)),y=cg(f-h*1.65),b=sg(f+h*1.65),x=cg(m-h*1.65),S=sg(m+h*1.65),C=(e,t,n)=>ig(0,1-ag(n-1.25)*2.5)*(1+v*(c*e+u*t)/n);for(let e=x;e<=S;e++)for(let t=y;t<=b;t++){let i=(t-f)/h,o=(e-m)/h,s=Math.sqrt(i*i+o*o);if(s>.85&&(_+=C(i,o,s)),s>=1)continue;let c=e*tg+t,l=1-s*s,u=ig(0,a*l-n[c]),v=r[c]*l;u+v<1e-5||(g+=u*d+v,n[c]+=u,r[c]-=v,p(c))}if(g>0&&_>0)for(let e=x;e<=S;e++)for(let t=y;t<=b;t++){let n=(t-f)/h,i=(e-m)/h,a=Math.sqrt(n*n+i*i);if(a<=.85||a>=1.65)continue;let o=e*tg+t;r[o]=rg(.093,r[o]+g*C(n,i,a)/_),p(o)}return g*ng*ng}function h(e,t){return e<o||t<s||e>=o+tg*ng||t>=s+tg*ng}function g(t){let{pos:n,n:r,metal:i,v:a,impact:o,radius:s,inv:c}=t,l=n.x-r.x*s,u=n.z-r.z*s;if(h(l,u))return 0;let d=e.powder(l,-u),f=e.ice(l,-u),p=og(a.x,a.z),g=C(o/6+.038*p+.115/c),_=(.029+.092*d)*(1-.85*f)*(.32+.65*g)*(i?.72:1);return m(l,u,(i?.09:s*1.15)*(.92+.43*g),_,a.x,a.z,.24+.32*g)}function _(t,n){a?.step(t);for(let e of Object.values(t)){if(!e.contact)continue;let t=g(e);t>0&&n?.(e,t)}for(let[n,r,i]of[[`tipL`,`mountL`,10],[`mountL`,`heelL`,8],[`tipR`,`mountR`,10],[`mountR`,`heelR`,8],[`tipL`,`tipR`,3],[`mountL`,`mountR`,3],[`heelL`,`heelR`,3],[`shoulderL`,`hipL`,4],[`shoulderR`,`hipR`,4],[`hipL`,`hipR`,2],[`shoulderL`,`shoulderR`,3],[`kneeL`,`hipL`,3],[`kneeR`,`hipR`,3],[`ankleL`,`kneeL`,3],[`ankleR`,`kneeR`,3]]){let a=t[n],o=t[r];if(a?.contact&&o?.contact)for(let t=1;t<i;t++){let n=t/i,r=a.pos.x+(o.pos.x-a.pos.x)*n,s=a.pos.z+(o.pos.z-a.pos.z)*n;if(h(r,s)||a.pos.y+(o.pos.y-a.pos.y)*n-e.height(r,-s)>ig(a.radius,o.radius)*1.5+.035)continue;let c=(.029+.092*e.powder(r,-s))*(1-.85*e.ice(r,-s));m(r,s,a.metal?.095:.12,c*(a.metal?.23:.42),a.v.x,a.v.z,.28)}}}return{pixels:i,N:tg,cell:ng,level:f,follow:d,reset:u,step:_,get active(){return l},get x0(){return o},get z0(){return s},flush(){let e=c;return c=!1,e}}}var dg=`// Multiple scattered light in powder. The glaze returns a much tighter
// reflected lobe. Suppress sun flashes in the shadow of the ski or trees.
vec3 V=normalize(cameraPosition-wp);
vec3 N=inverseTransformDirection(normal,viewMatrix);
float sunlit=smoothstep(.015,.27,reflectedLight.directDiffuse.g);
vec3 reflected=reflect(-V,N);
float glint=max(.0,dot(reflected,daylight));
float grazing=pow(1.-clamp(dot(N,V),0.,1.),3.);
outgoingLight+=vec3(.13,.237,.31)*swept*(grazing+faces*.16)*(1.-night*.72);
outgoingLight+=sunlit*vec3(1.,.91,.748)*(.08+.48*swept)*pow(glint,26.+swept*63.);
outgoingLight+=vec3(.038,.060,.112)*(1.-sunlit)*(.53+.52*wind);
if(night>.5)outgoingLight-=vec3(.038,.060,.112)*(1.-sunlit)*(.53+.52*wind)*.83;
vec3 high=max(outgoingLight-.69,vec3(0.));
outgoingLight=min(outgoingLight,vec3(.69))+.289*(1.-exp(-high/.32));
// Crystals are fixed to the bed. Individual facets brighten as the
// reflection direction changes, with an antialiased halo in closeup.
vec2 cell=R*p*54.;
float facet=hash12(cell);
vec2 spot=fract(cell)-.5;
float glitter=smoothstep(.934,.999,facet)*max(0.,1.-5.*dot(spot,spot));
glitter*=smoothstep(.4,1.,sin(facet*1023.+dot(V,vec3(29.,73.,46.))));
outgoingLight+=glitter*(.25+sunlit*.97)*(1.-night*.59)*fine*vec3(1.,.97,.87);
// Short-range diffusion in the porous bed, bluer through raised lips.
// Contact tint is modulated by actual ski pressure and the chosen rubber.
float spill=exp(-across*across*2.72-along*along*1.12)*contactPoint.w;
outgoingLight+=bounceTint*spill*(.034+.063*sunlit)*(1.-.78*night);
outgoingLight+=vec3(.042,.125,.22)*(bankLight+grazing*.25+rut*.09)*(1.-.8*night)*(1.-swept);
outgoingLight+=wet*sunlit*vec3(.73,.86,1.)*(.31*pow(glint,113.)+.08*grazing);
if(quality>1.5&&detail>.01){
  vec2 c=R*p*19.+vec2(.3,.8);
  float fleck=hash12(c);
  vec2 q=fract(c)-.5;
  float spark=smoothstep(.953,.998,fleck)*exp(-dot(q,q)*28.);
  spark*=pow(abs(sin(fleck*138.+dot(V,vec3(12.,23.,17.)))),16.);
  outgoingLight+=vec3(.85,.96,1.)*spark*detail*(.28+sunlit*1.7)*(1.-.48*night);
}

// The sunlit snow is almost white after the highlight rolloff. Apply the
// cavity shadow here so packed snow retains its relief even in full sun.
outgoingLight*=1.-vec3(.56,.42,.28)*compact-.48*wall*sunlit+.12*rim;
`,fg=`// shader-skills by gokayfem, MIT. See NOTICE.txt
uint pcgHash(uint v) {
    uint state = v * 747796405u + 2891336453u;
    uint word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
    return (word >> 22u) ^ word;
}
float uintToUnit(uint h) { return float(h >> 8u) * (1.0 / 16777216.0); }
float hash12(vec2 p) {
    uvec2 q = uvec2(ivec2(floor(p)));
    return uintToUnit(pcgHash(q.x + pcgHash(q.y)));
}
vec2 quinticFade(vec2 f) { return f * f * f * (f * (f * 6.0 - 15.0) + 10.0); }
vec2 quinticFadeDeriv(vec2 f) { return 30.0 * f * f * (f * (f - 2.0) + 1.0); }
vec3 valueNoiseD(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = quinticFade(f), du = quinticFadeDeriv(f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    float k1 = b - a, k2 = c - a, k3 = a - b - c + d;
    return vec3(a + k1 * u.x + k2 * u.y + k3 * u.x * u.y,
                du * vec2(k1 + k3 * u.y, k2 + k3 * u.x));
}
float valueNoise(vec2 p) { return valueNoiseD(p).x; }
// Adapted from glsl-studies terrain/lib/01_glacial_trough.glsl (MIT)
const mat2 R = mat2(.8, .6, -.6, .8);
float fb(vec2 p) {
  return .54 * valueNoise(p) + .27 * valueNoise(R * p * 2.03 + 17.) + .13 * valueNoise(p * 4.19 - 8.) +
         .06 * valueNoise(R * p * 8.37);
}
float fb3(vec2 p) {
  return .58 * valueNoise(p) + .28 * valueNoise(R * p * 2.05 + 13.) + .14 * valueNoise(p * 4.13 - 7.);
}
float ridge(vec2 p) { return 1. - abs(2. * fb(p) - 1.); }
`;function pg(e=77){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}var{sin:mg,cos:hg,floor:gg,abs:_g,max:vg,min:yg}=Math;function bg(e,t,n,r=-1/0){let i=[],a=[],o=[];for(let s=0;s<=t;s++)for(let c=0;c<=e;c++){let l=i.length/3,[u,d,f,...p]=n(c/e,s/t);if(i.push(u,d,f),p.length&&o.push(...p),c&&s){let t=l-e-1;(r===-1/0||Math.max(d,i[3*l-2],i[3*t+1],i[3*t-2])>=r)&&a.push(t-1,t,l,t-1,l,l-1)}}let s=new ls;return s.setAttribute(`position`,new Zo(i,3)),o.length&&s.setAttribute(`color`,new Zo(o,3)),s.setIndex(a),s.computeVertexNormals(),s}function xg(e,t){return Math.sqrt(e*e+t*t)-t}function Sg(e,t,n,r){let i=(e-.5)*3.6,a=200+4840*t*(.39+.61*t),o=mg(i)*a,s=hg(i)*a,c=n(o/410,s/500)-.5,l=s+.26*o+105*c,u=C((s-290)/510),d=u*u*(3-2*u)*(64-.06*s-292*hg((s-1450)*.0035)),f=311+86*hg((s-890)*.0045),p=yg(vg(_g(o-d)-f,(s-3160)*.86)+168*c+59*(n(o/99,s/108)-.5),.8*(a-435)+112*c)+17*(n(o/45,s/39)-.5);if(p<-65)return[o,r+.4*p,-s];let m=o/415+.4*c,h=l/230,g=0,_=1,v=113;for(let e=0;e<4;e++){let e=(1-xg(2*n(m,h)-1,.128))**2;g+=v*(e-.56)*_,_=.28+.72*yg(1,2*e),v*=.394;let t=m*1.98+h*.65;h=h*1.98-m*.65,m=t}let y=l-(o<0?1450:1220),b=C((d-o)/140)*C((1460-s)/460),x=(.38+.42*b)*p,S=yg((.85+1.34*b)*p,108+.15*p+86e-5*y**2),w=49+241*n(o/885,l/975)+.014*s,T=yg(vg(vg(457-.49*xg(o+920,122)-.31*xg(s-1160,197),496-.48*xg(o-944,133)-.24*xg(s-1890,171),498-.63*xg(o+1340,141)-.15*xg(s-2630,270),478-.59*xg(o+242,218)-.32*xg(s-3890,225)),w,b*(284+.065*p)),S,145+.26*a);return[o,r+(x+C(p/(155-57*b))*(T-x+g*(.49+95e-5*T))),-s]}function Cg(e,t){let n=e.attributes.position,r=new Float32Array(n.count*2),i=Math.round(t/112),a=t+1;for(let e=a;e<n.count-a;e++){let o=e%a;if(o<i||o>t-i)continue;let s=(n.getY(e-i)+n.getY(e+i)+n.getY(e-a)+n.getY(e+a))*.25-n.getY(e),c=Math.hypot(n.getX(e+i)-n.getX(e-i),n.getZ(e+i)-n.getZ(e-i));r[2*e]=C(.5+2.6*s/c),r[2*e+1]=C(.084+.4*s/c)}e.setAttribute(`shelter`,new Jo(r,2))}function wg(e,t,n){let{position:r,normal:i,shelter:a}=e.attributes,{width:o,height:s,data:c}=t.image;for(let e=0;e<o;e++){let t=0,l=!0;for(let u=e+o;u<r.count;u+=o){let d=r.getY(u);if(d<=n){t=0;continue}let f=Math.sqrt(r.getX(u)**2+r.getZ(u)**2);if(!t){let i=u-o,a=f+(Math.hypot(r.getX(i),r.getZ(i))-f)*(d-n)/(d-r.getY(i));if(l){let t=Math.round(16*a);c[4*e]=t>>8,c[4*e+1]=t&255,l=!1}t=1+Math.round((s-1)*Math.atan(-n/a))}let p=yg(s,1+Math.round((s-1)*Math.atan((d-2*n)/f)));if(p<=t)continue;let m=i.getY(u),h=a.getX(u)-.5,g=C((d-n+118*h)/290),_=C((.69*m+.38*g+.36*h-.57)*6)*C((d-n-19)/110);for(let n=t;n<p;n++){let t=4*(e+o*n);c[t+3]||(c[t]=128+127*i.getX(u),c[t+1]=128+127*i.getZ(u),c[t+2]=255*_,c[t+3]=255)}t=p}}}function Tg(e){let t=new Uint8Array(262144),n=new Float32Array(65536);function r(t,n,r){let i=gg(t),a=gg(n),o=r-1,s=t-i,c=n-a,l=(a&o)*256,u=(a+1&o)*256,d=i&o,f=i+1&o;return(e[l+d]*(1-s)+e[l+f]*s)*(1-c)+(e[u+d]*(1-s)+e[u+f]*s)*c}for(let e=0;e<256;e++)for(let t=0;t<256;t++){let i=t/256,a=e/256;i+=.08*r(i*8,a*8,8),a+=.04*r(i*16,a*16,16);let o=0,s=.48;for(let e=8;e<=128;e*=2){let t=_g(r((i+a)*e,(a-i)*e,e)*2-1);o+=s*(1-t)**3,s*=.58}n[e*256+t]=o}for(let r=0;r<n.length;r++){let i=r&255,a=r-i,o=n[a+(i+1&255)]-n[a+(i-1&255)],s=n[r+256&65535]-n[r-256&65535];t[4*r]=C(n[r])*255,t[4*r+1]=C(.5+o)*255,t[4*r+2]=C(.5+s)*255,t[4*r+3]=e[r]*255}let i=new Zs(t,256,256);return i.wrapS=i.wrapT=Gn,i.minFilter=$n,i.magFilter=Zn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Eg(e,t,n,r=!1){let i=new ao;e.add(i);let a={value:0};i.userData.seconds=a;let o=`varying vec3 p;varying vec3 nv;
 void main(){p=position;nv=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,s=new Ls(new Yc(5350,48,24),new il({side:1,depthWrite:!1,vertexShader:o,uniforms:{...n,seconds:a},fragmentShader:fg+Jh+Kh+qh}));s.renderOrder=-3,i.add(s);let c=pg(141),l=Float32Array.from({length:65536},c);function u(e,t){let n=gg(e),r=gg(t),i=(r<<8)+n,a=e-n,o=t-r;return a*=a*(3-2*a),o*=o*(3-2*o),(l[i&65535]*(1-a)+l[i+1&65535]*a)*(1-o)+(l[i+256&65535]*(1-a)+l[i+257&65535]*a)*o}if(r){let[e,r,s]=t?[520,64,112]:[1e3,126,224],c=-394,d=bg(e,r,(e,t)=>Sg(e,t,u,c),c);Cg(d,e);let f=new Ls(d,new il({vertexShader:`attribute vec2 shelter; varying vec2 relief; varying vec3 p; varying vec3 nv;
        void main(){relief=shelter;p=position;nv=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,uniforms:{...n,seconds:a,strata:{value:Tg(l)}},fragmentShader:fg+Jh+Xh+Zh}));f.renderOrder=3,i.add(f);let p=new Zs(new Uint8Array((e+1)*s*4),e+1,s);wg(d,p,c),p.magFilter=Zn,p.minFilter=$n,p.generateMipmaps=!0,p.needsUpdate=!0;let m=new Ls(bg(1,1,(e,t)=>[(e-.5)*8300,c,-60-t*3900]),new il({vertexShader:o,fragmentShader:fg+Jh+Xh+Yh,uniforms:{...n,seconds:a,mirrored:{value:p}}}));return m.renderOrder=5,i.add(m),i}let d=[[-1.06,.12],[-.82,.075],[-.57,.093],[-.42,.09],[-.23,-.03],[.075,.124],[.24,.105],[.54,.164],[.93,.09]],[f,p]=t?[410,27]:[770,51];for(let e=0;e<3;e++){let t=bg(f,p,(t,n)=>{let r=(t-.5)*3.6,i=r+.08*mg(r*11+2*e)*n,a=-.05;for(let[t,n]of d)a=vg(a,n-_g(t-i+e*.115)*.82);e===1&&(a=.14*yg(1,_g(r+.18)*1.55)-.135+.035*hg(13*i)),e===2&&(a=.24*yg(1,_g(r+.15)*1.1)-.225+.034*mg(i*8));let o=0,s=i*11+e*67,c=n*3.6;for(let e=0;e<6;e++){o+=(.42-_g(u(s,c)-.5)*1.55)*.058*.52**e;let t=s;s=s*1.93+c*.63,c=c*1.93-t*.63}let l=[3440,1940,1020][e],f=l*(a+o-n*.4),p=l*(1-n*.55+.035*mg(13*i+e));return[mg(r)*p,f,-hg(r)*p]}),r=new il({side:2,vertexShader:o,uniforms:{...n,layer:{value:e},seconds:a},fragmentShader:fg+Jh+Qh});i.add(new Ls(t,r))}return i}function Dg(e,t,n=d,r){let{height:i,ice:a,powder:o,center:s,width:c,jump:l}=n,u=ug(n),f=new Zs(u.pixels,u.N,u.N,br);f.magFilter=f.minFilter=Zn,f.needsUpdate=!0;let p=new K;function m(){p.set(u.x0,u.z0,u.active?1/(u.N*u.cell):0),u.flush()&&(f.needsUpdate=!0)}let h=new cl({vertexColors:!0}),g={value:new Da};h.onBeforeCompile=e=>{e.uniforms.contactPoint=g,e.uniforms.bedOrigin={value:p},e.uniforms.bedMap={value:f},e.fragmentShader=e.fragmentShader.replace(`#include <lights_lambert_pars_fragment>`,Lu.lights_lambert_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`
        vec3 irradiance=dotNL*directLight.color;
        float smoothIce=1.-smoothstep(.54,.94,material.diffuseColor.r);
        vec3 halfway=normalize(directLight.direction+geometryViewDir);
        float nh=saturate(dot(geometryNormal,halfway));
        float power=mix(14.,94.,smoothIce);
        float fresnel=.018+.982*pow(1.-saturate(dot(geometryViewDir,halfway)),5.);
        irradiance+=irradiance*fresnel*(power+2.)*.072*pow(nh,power);
      `)),e.uniforms.quality=r.quality,e.uniforms.bounceTint=r.bounceTint,e.uniforms.isWild={value:+!l},e.uniforms.night=r.night,e.uniforms.daylight=r.daylight,e.vertexShader=eg+`varying vec3 wp;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 if(bedOrigin.z>0.)transformed.y+=bedRise(position.xz); wp=transformed;`),e.fragmentShader=fg+eg+`
uniform float night,quality,isWild; uniform vec3 daylight,bounceTint; uniform vec4 contactPoint; varying vec3 wp;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
     ${$h}
     if(${!n.free} && abs(p.y+420.)<.52&&abs(p.x-(${k.toFixed(4)}))<10.15)albedo=mix(vec3(.05,.09,.135),vec3(1.),mod(floor(p.x*2.)+floor(p.y*2.),2.));
     ${l?`
        float s=-p.y;
        float x=abs(p.x);
        if(s<26.4 && x<2.2){
          float pressed=1.-smoothstep(.5,.91,x+.15*(wind-.5));
          float cut=1.-smoothstep(.009,.051,abs(x-.163));
          albedo*=1.-(.052+.16*cut+.04*faces)*pressed;
          float scrape=abs(fract(.37*s+.12*p.x+.04*wind)-.5);
          albedo*=1.-.06*smoothstep(.63,.96,x)*(1.-smoothstep(.01,.045,scrape));
        }
        if(x<4.3&&s>26.4&&s<79.){
          float mark=1.-smoothstep(.02,.093,abs(s-63.9+.086*(wind-.5)));
          albedo=mix(albedo,vec3(.81,.035,.014),mark*.85);
        }
        // Offset boot impressions from the person who built the jump.
        if(p.x>4.8&&p.x<10.&&s<88.){
          float n=floor((s+1.)/5.7);
          vec2 boot=vec2(p.x-7.-.71*sin(2.84*n),mod(s+1.,5.7)-2.85);
          boot.x+=.14*boot.y*cos(n*2.6);
          float deep=length(boot*vec2(1.57,.58))+.12*(wind-.5);
          float tread=step(.47,fract(boot.y*3.7+abs(boot.x)*1.7));
          albedo*=1.-(.12+.12*tread)*(1.-smoothstep(.75,1.,deep));
        }
      `:``}
     if(${!!n.endless}){
       vec3 outcrop=normalize(cross(dFdx(wp),dFdy(wp)));
       float faceRock=1.-smoothstep(.50,.69,abs(outcrop.y)+.13*(wind-.5));
       vec2 folds=vec2(.6*p.x+.23*p.y,wp.y*2.4+.42*p.x+.36*p.y);
       float joint=fb3(folds+vec2(wind*1.4,drift));
       vec3 gneiss=mix(vec3(.043,.058,.077),vec3(.31,.293,.275),joint*joint+.17*drift);
       albedo=mix(albedo,gneiss,faceRock);
       gradient+=faceRock*lumps.yz*.22;
     }
     diffuseColor.rgb=albedo*dust;
    `).replace(`#include <normal_fragment_maps>`,`
          vec3 g=mat3(viewMatrix)*vec3(gradient.x,0.,gradient.y);
          normal=normalize(normal-g+normal*dot(g,normal));
        `).replace(`#include <opaque_fragment>`,dg+`
#include <opaque_fragment>`)};let _=[],v=Uh+(t?l?80:90:138),y=l?140:t?75:105;function b(t,n=0){let r=bg(v,y,(e,r)=>{let u=(t+r)*42,d=n+Wh(Math.round(e*v),v,l);return[d,i(d,u),-u,a(d,u),o(d,u),C((_g(d-s(u))-c(u)-1)*.12)*.5]}),u=new Ls(r,h);u.receiveShadow=!0,e.add(u),r.userData.origin=n,_[t+1]=u}let x=0;function S(t,r){if(!n.endless)return;n.focus(t,r);let i=Math.floor(r/42),a=_g(t-x)>21;a&&(x=Math.round(t/16)*16);for(let t of Object.keys(_)){let n=Number(t)-1;if(!a&&n>=i-2&&n<=i+5)continue;let r=_[t];e.remove(r),r.geometry.userData.retired=!0,r.geometry.dispose(),delete _[t]}for(let e=vg(-1,i-2);e<=i+5;e++)_[e+1]||b(e,x)}if(n.endless)S(0,0);else for(let e=-1;e<=(n.free?n.LENGTH/42+1:11);e++)b(e);return{parts:_,nx:v,ny:y,contactPoint:g,bed:u,syncBed:m,stream:S}}function Og(e){let t=new ao;e.add(t);let n=document.createElement(`canvas`);n.width=3072,n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#fcbd34`,r.fillRect(0,0,n.width,n.height);let i=pg(123);for(let e=0;e<7800;e++)r.fillStyle=i()<.5?`#d8881940`:`#fff6c537`,r.fillRect(i()*n.width,i()*256,31*i(),i()*4);for(let e=0;e<=300;e++){let t=36+10*e,n=e/10;r.fillStyle=e%100==0?`#b3120c`:`#342318`,r.fillRect(t-1,0,e%10==0?5:2,e%10==0?94:e%5==0?61:36),r.fillRect(t-1,256,2,e%5==0?-47:-24),e%10==0&&(r.font=`bold 69px sans-serif`,r.textAlign=`center`,r.fillText(n,t,177,72))}let a=new Rc(n);a.colorSpace=hi,a.anisotropy=8;let o=new Ls(new Hc(3.072*.1/f,.052,.32),new ol({map:a,roughness:.59}));o.castShadow=o.receiveShadow=!0,t.add(o);let s=new lc(new Yc(1,7,4),new cl({color:0xffffff}),144),c=new io;for(let e=0;e<144;e++){let t=e/144,n=e*2.39996,r=.22*Math.sqrt(4*t*(1-t))*(1.23-t*.62);c.position.set(-1.8+(t-.5)*1.11,.164+Math.sin(n)*r,-3.2+Math.cos(n)*r+t*.43),c.scale.set(.118,.037,.073),c.rotation.set(-n+1.57,.12,.53),c.updateMatrix(),s.setMatrixAt(e,c.matrix),s.setColorAt(e,new J().setHSL(.067,.44,.25+i()*.27))}s.castShadow=s.receiveShadow=!0,t.add(s);let l=null;return(e,n)=>{if(n&&l===null){l=e.x;let t=-8.87,n=-1.21,r=N(-10.77,-1.05),i=N(-6.969999999999999,-1.3699999999999999);o.position.set(t,(r+i)*.5+.04,1.21),o.rotation.set(Math.atan(P(t,n)[1]),0,Math.atan(P(t,n)[0]),`ZXY`),s.position.set(-8.15,N(-9.95,.085)+.048,2.9)}t.visible=e.s<6}}var kg=[{utc:`2026-02-08T09:31:00Z`,sun:{az:146.56090747561285,alt:9.577987427085745,radius:.004714354238481179,dir:[-.5994433705857216,.1663899227521796,-.7829316950202955]},moon:{az:247.7933232048857,alt:-8.799421337867074,radius:.004321007773228026,dir:[.8866467226611696,-.1529758556049214,-.4364126221778526]},phase:.6084976018637756},{utc:`2026-02-08T04:25:00Z`,sun:{az:79.21085810114425,alt:-22.63944448678552,radius:.0047144183969335274,dir:[-.8923698967415957,-.38493080284473896,.23559338787559053]},moon:{az:180.24077742935083,alt:11.239468019178133,radius:.004352764976062099,dir:[-.06430630903507249,.1949100329854666,-.9787107732419676]},phase:.6283476001901421},{utc:`2026-02-08T08:18:00Z`,sun:{az:129.8465329846857,alt:3.751940843496456,radius:.004714375780271261,dir:[-.8088511475107633,.06543693077482392,-.5843610435863196]},moon:{az:232.75744957862116,alt:-1.0651957542227564,radius:.004331834456361863,dir:[.7517955881391778,-.018590102158113447,-.6591341303226671]},phase:.6132442291144379},{utc:`2026-02-08T16:40:00Z`,sun:{az:248.11385547226485,alt:-4.306179305442583,radius:.004714051837052056,dir:[.8971236690922652,-.07508627203435375,-.43535178201819164]},moon:{az:357.87833230773487,alt:-48.93499396878647,radius:.004271548980247144,dir:[.07005346491795886,-.7539647502144625,.6531689425309746]},phase:.5804875884099113}],Ag=`// Adapted from shader-skills atmosphere, intersect and volume. MIT, see NOTICE.txt.
// Once per light setting. Integrate light over a hemisphere with denser
// sampling at the horizon. The sky shader adds angularly resolved disks.
uniform vec3 lightDir;
varying vec2 xy;
vec2 iSphere(vec3 ro, vec3 rd, vec3 c, float r) {
    vec3 oc = ro - c;
    float b = dot(oc, rd);
    vec3 qc = oc - b * rd;
    float h = r * r - dot(qc, qc);
    if (h < 0.0) return vec2(-1.0);
    h = sqrt(h);
    return vec2(-b - h, -b + h);
}
float phaseRayleigh(float mu) { return 3.0 / (16.0 * 3.14159265) * (1.0 + mu * mu); }
float phaseCornetteShanks(float mu, float g) {
    float g2 = g * g;
    return 3.0 / (8.0 * 3.14159265) * (1.0 - g2) * (1.0 + mu * mu)
         / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-6), 1.5));
}
void volumeStep(inout vec3 radiance, inout vec3 transmittance, vec3 sigmaT, vec3 inScatter, float ds) {
    vec3 tau = sigmaT * ds;
    vec3 stepT = exp(-tau);
    // (1 - exp(-x)) / x loses precision near zero. Use its Taylor limit per channel.
    vec3 x = min(tau, vec3(0.05));
    vec3 thin = 1.0 + x * (x * (1.0 / 6.0 - x / 24.0) - 0.5);
    vec3 weight = mix(thin, (1.0 - stepT) / max(tau, vec3(0.05)), step(vec3(0.05), tau));
    radiance += transmittance * inScatter * (ds * weight);
    transmittance *= stepT;
}
const float ATMOSPHERE_GROUND_KM = 6360.0;
const float ATMOSPHERE_TOP_KM = 6460.0;

/// Densities (rayleigh, mie, ozone) at altitude h km above the ground.
/// @use custom atmosphere marches (aerial perspective, planet views)
vec3 atmosphereDensity(float h) {
    return vec3(exp(-h / 8.0), exp(-h / 1.2), max(0.0, 1.0 - abs(h - 25.0) / 15.0));
}

/// Extinction per km for the given densities.
/// @use transmittance through air for sun color and aerial perspective
vec3 atmosphereExtinction(vec3 density) {
    const vec3 rayleigh = vec3(5.802, 13.558, 33.1) * 1e-3;
    const float mie = (3.996 + 4.40) * 1e-3;
    const vec3 ozone = vec3(0.650, 1.881, 0.085) * 1e-3;
    return rayleigh * density.x + mie * density.y + ozone * density.z;
}

/// Physically based sky radiance along rd for a viewer viewHeightKm above the ground, with single scattering
/// (16 view steps x 8 light steps). sunIntensity about 20. Sunsets come out somewhat dark because multiple
/// scattering is ignored; add a small ambient term if needed.
/// @use realistic skies, sunsets, aerial perspective colors, planet-from-space views
/// @see https://sebh.github.io/publications/egsr2020.pdf
vec3 atmosphereSky(vec3 rd, vec3 sunDir, float viewHeightKm, float sunIntensity) {
    const vec3 rayleighScatter = vec3(5.802, 13.558, 33.1) * 1e-3;
    const float mieScatter = 3.996e-3;
    vec3 ro = vec3(0.0, ATMOSPHERE_GROUND_KM + max(viewHeightKm, 0.001), 0.0);
    vec2 top = iSphere(ro, rd, vec3(0.0), ATMOSPHERE_TOP_KM);
    if (top.y <= 0.0) return vec3(0.0);
    vec2 ground = iSphere(ro, rd, vec3(0.0), ATMOSPHERE_GROUND_KM);
    float tStart = max(top.x, 0.0);
    float tEnd = (ground.x > 0.0) ? ground.x : top.y;
    float mu = dot(rd, sunDir);
    float pR = phaseRayleigh(mu);
    float pM = phaseCornetteShanks(mu, 0.8);
    const int VIEW_STEPS = 16;
    const int LIGHT_STEPS = 8;
    float dt = (tEnd - tStart) / float(VIEW_STEPS);
    vec3 radiance = vec3(0.0), transmittance = vec3(1.0);
    for (int i = 0; i < VIEW_STEPS; i++) {
        vec3 p = ro + rd * (tStart + (float(i) + 0.5) * dt);
        vec3 dens = atmosphereDensity(length(p) - ATMOSPHERE_GROUND_KM);
        vec3 sunT = vec3(0.0);
        if (iSphere(p, sunDir, vec3(0.0), ATMOSPHERE_GROUND_KM).x < 0.0) {
            float tl = iSphere(p, sunDir, vec3(0.0), ATMOSPHERE_TOP_KM).y;
            float dl = tl / float(LIGHT_STEPS);
            vec3 depth = vec3(0.0);
            for (int j = 0; j < LIGHT_STEPS; j++) {
                vec3 q = p + sunDir * ((float(j) + 0.5) * dl);
                depth += atmosphereExtinction(atmosphereDensity(length(q) - ATMOSPHERE_GROUND_KM)) * dl;
            }
            sunT = exp(-depth);
        }
        vec3 scatter = sunT * (rayleighScatter * dens.x * pR + mieScatter * dens.y * pM) * sunIntensity;
        volumeStep(radiance, transmittance, atmosphereExtinction(dens), scatter, dt);
    }
    return radiance;
}


void main(){
 float y=xy.y*xy.y;
 float side=sqrt(max(0.,1.-y*y));
 vec2 heading=normalize(lightDir.xz);
 float theta=3.14159265*xy.x;
 vec2 xz=side*(heading*cos(theta)+vec2(-heading.y,heading.x)*sin(theta));
 vec3 radiance=atmosphereSky(vec3(xz.x,y,xz.y),lightDir,1.12,20.);
 gl_FragColor=vec4(sqrt(radiance/(1.+radiance)),1.);
}
`;function jg(e){let t={night:{value:0},weather:{value:new K},quality:{value:1},bounceTint:{value:new J},daylight:{value:new K},solar:{value:new K},lunar:{value:new K},radii:{value:new G},scatterMap:{value:null}},n=[];function r(r,i=+r){let{sun:a,moon:o}=kg[i];if(t.solar.value.fromArray(a.dir),t.lunar.value.fromArray(o.dir),t.radii.value.set(a.radius,o.radius),t.daylight.value.fromArray((r?o:a).dir),t.night.value=+r,!n[i]){let r=new ka(192,96,{depthBuffer:!1}),a=new Ls(new Jc(2,2),new il({uniforms:{lightDir:t.daylight},fragmentShader:Ag,vertexShader:`varying vec2 xy;void main(){xy=uv;gl_Position=vec4(position.xy,0.,1.);}`})),o=e.getRenderTarget();e.setRenderTarget(r),e.render(a,new du(-1,1,1,-1,0,2)),e.setRenderTarget(o),a.material.dispose(),a.geometry.dispose(),n[i]=r}t.scatterMap.value=n[i].texture}return r(!1),{uniforms:t,setNight:r}}var Mg=`// Thin lens and cos^4 falloff adapted from shader-skills camera/post.
// View reprojection after GPU Gems 3 ch.27, with a separate subject velocity.
uniform sampler2D frame,deviceDepth,mist,gain;
uniform mat4 backProject;
uniform vec2 resolution,subject,movement;
uniform vec3 sunUV,weather;
uniform float exposure,aspect,quality,aperture,focal,focusDepth,splash,clock,night;
varying vec2 tex;
float linearDepth(float z){return .08/(1.-z*(1.-.08/5700.));}
float getD(vec2 uv){return linearDepth(texture2D(deviceDepth,uv).x);}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float aoPair(vec2 uv,vec2 delta,float d,float r){
  vec2 h=d-vec2(getD(uv+delta),getD(uv-delta));
  vec2 w=1.-smoothstep(vec2(r*.72),vec2(r*2.2),abs(h));
  // Opposing taps cancel a continuous slope, retaining concave edges.
  float curvature=dot(w,h)-.08*r;
  return smoothstep(.0,r*.67,curvature);
}
void main(){
  vec2 clip=tex*2.-1.,ratio=vec2(aspect,1.);
  vec3 col=texture2D(frame,tex).rgb;
  float z=texture2D(deviceDepth,tex).x;
  float d=linearDepth(z);
  float seed=hash(gl_FragCoord.xy);
  float a=6.28318*seed;
  vec2 disk=vec2(cos(a),sin(a));
  const mat2 spin=mat2(-.737369,.67549,-.67549,-.737369);
  vec4 then=backProject*vec4(clip,z*2.-1.,1.);
  vec2 travel=(then.xy/max(then.w,.001)-clip)*.5;
  vec2 dist=(tex-subject)*ratio;
  float mask=(1.-smoothstep(.052,.153,length(dist*vec2(1.44,.61))))*
             (1.-smoothstep(.57,1.76,abs(d-focusDepth)));
  float feather=smoothstep(.07,1.,length(clip));
  vec2 path=mix(travel*feather,movement*.57,mask)*resolution*exposure;
  float pixels=length(path);
  // CoC radius = projected lens radius * disparity, simulation units.
  float coc=min(.009*resolution.y,aperture*focal*resolution.y*abs(1./d-1./focusDepth));
  coc*=1.-mask*.72;
  if(pixels>.46||coc>.47){
    int count=quality>1.5?14:(aperture>0.?8:4);
    vec2 motion=path*min(1.,min(15.,resolution.y*.016)/max(.01,pixels));
    float total=1.;
    for(int i=1;i<=14;i++){
      if(i>count)break;
      float u=float(i)/float(count);
      disk=spin*disk;
      vec2 p=tex+(disk*(sqrt(u)*coc)+motion*(mod(float(i),2.)==0.?-.82:1.)*u)/resolution;
      float sampleD=getD(p);
      float reject=mix(abs(d-sampleD),max(0.,d-sampleD),smoothstep(.5,1.5,coc));
      float w=(1.-.29*u)*(1.-smoothstep(.04,.28,reject/d));
      vec3 tap=texture2D(frame,p).rgb;
      w*=1.+.75*smoothstep(.76,1.,tap.g)*smoothstep(1.,4.,coc);
      col+=tap*w;
      total+=w;
    }
    col/=total;
  }
  if(quality>.5){
    if(d<36.){
      float ao=0.;
      int n=quality>1.5?6:3;
      for(int i=0;i<6;i++){
        if(i>=n)break;
        float radius=.047+.37*(float(i)+seed)/float(n);
        disk=spin*disk;
        ao+=aoPair(tex,disk*radius*focal/ratio/d,d,radius);
      }
      col*=1.-vec3(.31,.285,.23)*(ao/float(n))*(1.-smoothstep(17.,36.,d));
    }
    vec2 e=1./vec2(textureSize(mist,0));
    vec4 air=.4*texture2D(mist,tex);
    air+=.15*(texture2D(mist,tex+e.xy)+texture2D(mist,tex-e.xy)+
      texture2D(mist,tex+vec2(-e.x,e.y))+texture2D(mist,tex+vec2(e.x,-e.y)));
    col=col*air.a+air.rgb;
    if(night<.5&&sunUV.z<1.&&all(lessThan(abs(sunUV.xy-.5),vec2(.5)))){
      float sun=step(.999998,texture2D(deviceDepth,sunUV.xy).x)*(1.-weather.x);
      vec2 xy=(tex-sunUV.xy)*ratio;
      vec2 ghost=(tex-.5+.64*(sunUV.xy-.5))*ratio;
      col+=sun*(vec3(.33,.213,.09)*exp(-19.*length(xy))+vec3(.014,.052,.042)*exp(-310.*dot(ghost,ghost)));
    }
    col*=texture2D(gain,vec2(.5)).r*2.;
    if(splash>.005 && length(clip)>.68){
      vec2 uv=tex*ratio*13.;
      vec2 id=floor(uv);
      float rand=hash(id);
      vec2 q=fract(uv)-.5;
      q.y+=.07*sin(clock*1.2+rand*36.);
      float bead=1.-smoothstep(.024,.165,length(q)*(.89+.16*sin(q.x*24.)));
      float alpha=smoothstep(.82,.998,rand)*bead*splash*smoothstep(.68,1.18,length(clip));
      col=mix(col,texture2D(frame,tex-q*.044).rgb+.27*(1.-q.y*4.),alpha);
    }
    col=min(col,.84)+.16*(1.-exp(-max(vec3(0.),col-.84)*6.25));
  }
  float k=5.4/(5.4+dot(clip,clip));
  col*=mix(1.,k*k,.21);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}
`,Ng=`// Single scattering along the view ray, after shader-skills volume.glsl.
// Integrate only to the first visible surface. Sample the actual shadow
// frustum so both tree silhouettes and the lamp's occluders affect the beam.
varying vec2 tex;
uniform sampler2D frame,deviceDepth,hollows;
uniform highp sampler2DShadow shadowDepth;
uniform mat4 inverseVP, shadowVP;
uniform vec3 origin,source,axis,weather,sunTint;
uniform vec2 resolution;
uniform float night,quality,windTime;
uniform vec3 bedCentre;
float phase(float mu,float g){
  float x=max(.001,1.+g*g-2.*g*mu);
  return (1.-g*g)*inversesqrt(x)/(12.56637*x);
}
void main(){
  float depth=texture2D(deviceDepth,tex).x;
  vec4 hit=inverseVP*vec4(tex*2.-1.,depth*2.-1.,1.);
  vec3 ray=hit.xyz/hit.w-origin;
  float farD=min(length(ray),night>.5?21.:38.);
  ray=normalize(ray);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  int count=quality>1.5?18:9;
  float stride=farD/float(count);
  vec3 fog=vec3(0.);
  float tr=1.;
  float scatter=.0024+.002*weather.x;
  float alignment=phase(dot(ray,axis),.71);
  for(int i=0;i<18;i++){
    if(i==count)break;
    vec3 p=origin+ray*(float(i)+jitter)*stride;
    vec4 v=shadowVP*vec4(p,1.);
    vec3 uv=v.xyz/v.w;
    float lit=night>.5?0.:.68;
    if(v.w>.056&&all(lessThan(abs(uv-.5),vec3(.5))))lit=texture(shadowDepth,vec3(uv.xy,uv.z-.00005));
    float extinction=scatter;
    vec3 light=sunTint*(.32+3.7*alignment)*lit;
    if(night>.5){
      vec3 beamRay=p-source;
      float d2=max(.055,dot(beamRay,beamRay));
      beamRay*=inversesqrt(d2);
      float cone=smoothstep(.834,.988,dot(beamRay,axis));
      float mu=-dot(ray,beamRay);
      float hg=mix(phase(mu,-.44),phase(mu,.66),.73);
      light=vec3(1.,.902,.716)*min(8.,lit*cone*100.*hg/d2);
      extinction=.014;
    }
    // Wind advects two scales at different heights. Terrain hollows
    // hold dense cold air and turbulence strips powder off convex lips.
    vec4 bed=texture2D(hollows,(vec2(p.x,-p.z)-bedCentre.xz)/128.+.5);
    float gap=max(0.,p.y-(bedCentre.y+dot(bed.rg,vec2(256.,1.))-128.));
    vec2 adv=p.xz+windTime*vec2(2.6,-.77);
    float bank=valueNoise(.064*adv+.01*gap);
    float gust=.5+.5*sin(.82*windTime+dot(p.xz,vec2(.036,-.013)));
    float wisps=valueNoise(.21*adv+vec2(.32*windTime,.34*gap));
    float density=smoothstep(.37,.76,.71*bank+.29*wisps);
    float pool=(.12+.88*bed.b)*exp(-gap*.46)*(.016+.037*weather.x)*density;
    pool+=bed.a*exp(-gap*1.4)*gust*wisps*.023;
    pool+=.003*density*weather.x;
    vec3 fill=mix(vec3(.51,.68,.91),vec3(.038,.08,.17),max(night,-weather.y*.63));
    light=(light*extinction+pool*fill*(.74+.36*lit))/(extinction+pool);
    extinction+=pool;
    float stepT=exp(-stride*extinction);
    fog+=tr*(1.-stepT)*light;
    tr*=stepT;
  }
  vec3 bloom=vec3(0.);
  vec2 a=vec2(1.,0.);
  for(int i=0;i<10;i++){
    a=mat2(-.737,.676,-.676,-.737)*a;
    vec3 v=texture2D(frame,tex+a*(1.8+float(i)*1.37)/resolution).rgb;
    bloom+=min(vec3(2.),max(v-.81,vec3(0.)))*.018;
  }
  gl_FragColor=vec4(fog+bloom,tr);
}
`,Pg=`uniform sampler2D frame,history;
uniform float adapt,night;
void main(){
  // Log-average centre-weighted luminance. The previous 1x1 exposure stays on the GPU.
  float l=0.;
  for(int j=0;j<5;j++)for(int i=0;i<7;i++){
    vec2 uv=vec2(.14,.14)+vec2(float(i)*.12,float(j)*.18);
    l+=log(.024+dot(texture2D(frame,uv).rgb,vec3(.2126,.7152,.0722)));
  }
  float gain=clamp(pow(mix(.495,.113,night)/exp(l/35.),.27),.86,1.22);
  gl_FragColor=vec4(mix(texture2D(history,vec2(.5)).r,gain*.5,adapt),0.,0.,1.);
}
`;function Fg(e){let t=new Uint8Array(16384),n=new Zs(t,64,64);n.magFilter=n.minFilter=Zn;let r=new K(1/0,0,0);function i(i,a){if(i=32*Math.round(i/32),a=32*Math.round(a/32),r.x===i&&r.z===a)return;let o=e.height;r.set(i,o(i,a),a);for(let e=0;e<64;e++)for(let n=0;n<64;n++){let s=i+n*2-63,c=a+e*2-63,l=o(s,c),u=(e*64+n)*4,d=sa.clamp(Math.round((l-r.y+128)*255),0,65535);t[u]=d>>8,t[u+1]=d&255;let f=(o(s,c-7)+o(s,c+7)+o(s-7,c)+o(s+7,c))*.25-l;t[u+2]=Math.round(255*sa.smoothstep(f,.025,.72)),t[u+3]=Math.round(255*sa.smoothstep(-f,.055,.84))}n.needsUpdate=!0}return{tex:n,origin:r,sample:i}}function Ig(e,t,n){let r=new G,i=new ka(1,1,{colorSpace:hi,depthTexture:new zc(1,1,ar)}),a=new ka(1,1,{depthBuffer:!1}),o=[0,1].map(()=>new ka(1,1,{depthBuffer:!1})),s=new q,c=new q,l=new K,u=Fg(n),d={hollows:{value:u.tex},bedCentre:{value:u.origin},windTime:{value:0}};for(let e of`frame.deviceDepth.resolution.subject.backProject.exposure.aspect.inverseVP.shadowVP.shadowDepth.origin.source.axis.weather.night.quality.sunTint.mist.history.adapt.gain.focal.aperture.focusDepth.sunUV.movement.splash.clock`.split(`.`))d[e]={value:null};d.resolution.value=r,d.frame.value=i.texture,d.deviceDepth.value=i.depthTexture,d.mist.value=a.texture;for(let e of[`subject`,`movement`])d[e].value=new G;for(let e of[`axis`,`sunUV`,`sunTint`])d[e].value=new K;for(let e of[`backProject`,`inverseVP`])d[e].value=new q;let f=new Jc(2,2),p=e=>new Ls(f,new il({uniforms:d,depthTest:!1,depthWrite:!1,fragmentShader:e,vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}`})),m=p(Mg),h=p(fg+Ng),g=p(Pg),_=new du(-1,1,1,-1,0,2),v=-1,y=-1,b,x=0;return e.info.autoReset=!1,(n,f,p,S,C,w)=>{let{tier:T,lamp:E,sun:D,sky:O,macro:k,splash:A,clock:j}=w;e.info.reset();let M=S-v;if(T===0&&C===0&&!w.paused)v=-1,e.render(n,f);else{if(T!==y&&(y=T,i.dispose(),i.samples=Math.min(e.capabilities.maxSamples,T===2?4:T===1&&!t?2:0),v=-1),e.getDrawingBufferSize(r),i.setSize(r.x,r.y),e.setRenderTarget(i),e.render(n,f),s.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),l.copy(p),l.y+=.58,l.applyMatrix4(f.matrixWorldInverse),d.focusDepth.value=Math.max(1,-l.z),l.applyMatrix4(f.projectionMatrix),d.movement.value.copy(d.subject.value),d.subject.value.set(l.x*.5+.5,l.y*.5+.5),d.movement.value.sub(d.subject.value),d.aspect.value=f.aspect,d.focal.value=f.projectionMatrix.elements[5]*.5,d.aperture.value=T||w.paused?k:0,d.quality.value=T,d.splash.value=A,d.clock.value=j,d.exposure.value=v>=0&&M>0&&M<.09?C*Math.min(.76,.009/M):0,d.inverseVP.value.copy(s).invert(),d.backProject.value.copy(d.inverseVP.value).premultiply(c),c.copy(s),d.weather.value=O.weather.value,d.night.value=O.night.value,T){u.sample(f.position.x,-f.position.z),d.windTime.value=w.windTime;let t=E.visible?E:D;d.shadowVP.value=t.shadow.matrix,d.shadowDepth.value=t.shadow.map.depthTexture,d.origin.value=f.position,d.source.value=t.position,E.visible?d.axis.value.subVectors(E.target.position,E.position).normalize():d.axis.value.copy(O.daylight.value),d.sunTint.value.copy(D.color).multiplyScalar(D.intensity*.24),d.sunUV.value.copy(f.position).addScaledVector(O.solar.value,3e3).project(f),d.sunUV.value.multiplyScalar(.5).addScalar(.5);let n=T===2?3:5;a.setSize(Math.ceil(r.x/n),Math.ceil(r.y/n)),e.setRenderTarget(a),e.render(h,_),d.adapt.value=v<0||b!==t||M<=0?1:1-Math.exp(-Math.min(M,.1)*3.4),b=t,d.history.value=o[x].texture,x=1-x,e.setRenderTarget(o[x]),e.render(g,_),d.gain.value=o[x].texture}v=w.paused?-1:S,e.setRenderTarget(null),e.render(m,_)}}}function Lg(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ls;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Rg(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Rg(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Rg(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Jo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function zg(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Bg(e,t){let n=[],r=pg(197),i=(e,t,n)=>new K(e,t,n);function a(e,t){let r=new J(t),i=e.attributes.position,a=new Float32Array(i.count*3);for(let e=0;e<i.count;e++)r.toArray(a,e*3);e.setAttribute(`color`,new Jo(a,3)),n.push(e)}function o(e,n,r,o,s){let c=n.clone().sub(e),l=new Uc(o,r,c.length(),t?4:6,1);l.applyQuaternion(new ca().setFromUnitVectors(i(0,1,0),c.normalize()));let u=e.clone().lerp(n,.5);a(l.translate(u.x,u.y,u.z),s)}if(e===`base`)o(i(-.22,0,0),i(.19,0,0),.044,.029,5714973),o(i(.18,0,0),i(.209,.012,.009),.029,.007,0xdca56d);else if(e===`cap`)for(let e=0;e<6;e++){let n=.26+.128*e;a(new Yc(1,t?5:8,t?3:5).scale(.161,.064+.064*r(),.21-.092*n).translate(n,.052-.04*n*n,(r()-.5)*.077),0xeff7ff)}else{o(i(.185,0,0),i(1,-.036,0),.03,.009,6701874);let e=[],a=[];for(let n=0;n<14;n++){let s=.215+n*.049,c=n%2?1:-1,l=i(s,-.04*s,0),u=i(s+.152,.028*r(),c*(.36-.23*s));o(l,u,.012,.005,2440488);let d=t?9:18;for(let t=0;t<d;t++){let n=l.clone().lerp(u,t/d),i=new J([2246964,3297340,1256741,5072720,8822423][Math.floor(r()*5)]);e.push(n.x,n.y,n.z,n.x+.008,n.y+.014,n.z+.021*c,n.x+.035+.06*r(),n.y-.034+.084*r(),n.z+c*(r()-.33)*.22);for(let e=0;e<3;e++)a.push(...i.toArray())}}let s=new ls;s.setAttribute(`position`,new Zo(e,3)),s.setAttribute(`color`,new Zo(a,3)),s.setAttribute(`uv`,new Zo(new Float32Array(e.length*2/3),2)),s.setIndex(Array.from({length:e.length/3},(e,t)=>t)),s.computeVertexNormals(),n.push(s)}let s=Lg(n);return n.forEach(e=>e.dispose()),s}function Vg(e,t,n){let{height:r}=n,i=new cl({vertexColors:!0,side:2}),a=[`base`,`sprig`,`cap`].map(r=>{let a=new lc(Bg(r,t),i,n.endless?128:n.shoots.length);return a.frustumCulled=!1,a.receiveShadow=a.castShadow=!0,e.add(a),a}),o=new io,s=new K;return(e,t)=>{let i=e.tick/120+t;for(let e of a)e.count=0;function c(e){o.updateMatrix(),e.count<e.instanceMatrix.count&&e.setMatrixAt(e.count++,o.matrix)}for(let t of n.shoots){if(t.s-e.s>43||t.s-e.s<-10)continue;let n=e.brushes.find(e=>e.id===t.id),l=n?Math.max(0,i-n.tick/120):0,u=C(l/.076),d=n?.force??0,f=t.length-t.root,p=t.ty-t.y,m=t.side>0?0:Math.PI,h=Math.atan2(p,f),g=Math.exp(-4.5*l)*Math.sin(l*18),_=t.x+t.side*t.root;o.position.set(_,t.y,-t.s),o.scale.set(Math.hypot(f,p),1,1),o.rotation.set(0,m+t.side*.19*d*g,h+.09*d*g,`YXZ`),c(a[0]),s.set(.19,0,0).applyMatrix4(o.matrix);let v=n?.broken&&l>.076,y=Math.max(0,l-.076),b=v?(1-Math.exp(-y*2.6))*n.speed*.119:0,x=s.x+t.side*b*.29,S=s.z-b,w=r(x,-S)+.058,T=v?Math.max(w,s.y+y*(.62+d)-4.905*y*y):s.y,E=v?Math.min(y,.72)*4:0,D=m+t.side*(E+d*(n?.broken?.69*u:.65*g)),O=v?h+Math.sin(E)*.46:.012*Math.sin(i*3.4+t.id)+h+.27*d*(1-Math.exp(-l*9))-.11*d*g,k=Math.atan2(r(x+Math.cos(D)*f*.75,-S+Math.sin(D)*f*.75)-w+.1,f*.75),A=v?C(1-(T-w)*3):0;o.rotation.set(0,D,O+(k-O)*A,`YXZ`);let j=s.set(-.19*o.scale.x,0,0).applyQuaternion(o.quaternion);o.position.set(x,T,S).add(j),c(a[1]),(!n||l<.115)&&(o.scale.y=n?C(1-l/.115):1,c(a[2]))}for(let e of a)e.instanceMatrix.needsUpdate=!0}}function Hg(e,t,n,r,i,a){let o=null,s,c,l=[],u=42/r;function d(e){let i=1+Math.floor(e/r);return[t[i].geometry,(e-(i-1)*r)*(n+1)]}function f(){if(o){e.remove(o),o.geometry.dispose(),o=null;for(let[e,t,n]of l)e.array.set(n,t),e.addUpdateRange(t,n.length),e.needsUpdate=!0;l.length=0}}function p(f,p){let m=Math.floor((p-5)/u),h=Math.ceil((p+11)/u),g=a?120:202,_=new Jc(1,1,n,g);_.index.array.reverse();let{position:v,normal:y}=_.attributes,b=new Jo(new Float32Array(v.count*3),3);_.setAttribute(`color`,b);let x=[];for(let e=m;e<=h;e++){let[t,r]=d(e),{position:a,color:o}=t.attributes,s=[];for(let t=r;t<=r+n;t++){let c=a.getX(t);(t>r&&c-a.getX(t-1)<.14||t<r+n&&a.getX(t+1)-c<.14)&&s.push([c,a.getY(t)-i.height(c,e*u),o.getZ(t)])}if(x.push(s),e===h)break;let c=r/(n+1)*n*6;l.push([t.index,c,t.index.array.slice(c,c+n*6)]),t.index.array.fill(0,c,c+n*6),t.index.addUpdateRange(c,n*6),t.index.needsUpdate=!0}let S=(e,t,n)=>{if(!(!e.length||t<e[0][0]||t>e.at(-1)[0]))for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r];if(t>a[0])continue;let o=(t-i[0])/(a[0]-i[0]);w+=n*(i[1]+(a[1]-i[1])*o),T+=n*(i[2]+(a[2]-i[2])*o);break}},w,T;for(let e=0;e<=g;e++){let t=(h-m)*e/g,r=(m+t)*u,a=Math.floor(t),o=t-a,[s,c]=d(e<g/2?m:h),l=C(Math.min(e,g-e)/(g*.115));for(let t=0;t<=n;t++){let u=e*(n+1)+t;if(e===0||e===g){v.copyAt(u,s.attributes.position,c+t),b.copyAt(u,s.attributes.color,c+t);continue}let d=t*2/n-1,p=Math.abs(d),m=(f+6.1*d+Math.sign(d)*(34*p**10+120*p**60))*l+s.attributes.position.getX(c+t)*(1-l);w=T=0,S(x[a],m,1-o),S(x[a+1],m,o),v.setXYZ(u,m,i.height(m,r)+w,-r),b.setXYZ(u,i.ice(m,r),i.powder(m,r),T)}}_.computeVertexNormals();for(let e of[0,g]){let[t,r]=d(e?h:m);for(let i=0;i<=n;i++)y.copyAt(e*(n+1)+i,t.attributes.normal,r+i)}o=new Ls(_,t[1+Math.floor(m/r)].material),o.receiveShadow=!0,e.add(o),s=f,c=p}return(e,t)=>{t?(!o||Math.abs(e.x-s)>3.5||e.s-c>8||e.s-c<-2)&&(f(),p(e.x,e.s)):f()}}function Ug(e,t,n,r){let{height:i,slope:a,ice:o,powder:s}=r,c=42/n,l=new Map,u=[],d=0,f=0,p=0,m=null;function h(c,u,d){let p=c.heading??c.yaw,m=Rh(f,u,p,new Float32Array(27),...a(u,d)),h=Math.max(.66,Math.cos(p))/(1+4.25*(c.spread||0));m.base=new Float32Array(27),m.normal=new Float32Array(54),m.tint=new Float32Array(54),m.bindings=[],m.scale=1/h,m.strength=C(c.sink*47+.08,0,1.3);let g=c.sink,_=c.edgeDepth||0;for(let e=0;e<27;e++){let t=(e-13)*Ph,n=u+t/h,r=C((.213-Math.abs(t))/.057);m.bed[e]=-r*Math.max(0,g+_*t/.38),m.base[e]=i(n,d);let[c,l]=a(n,d);m.normal[e*2]=c,m.normal[e*2+1]=l,m.tint[e*2]=o(n,d),m.tint[e*2+1]=s(n,d)}for(let e of[-1,1])zh(m,e,.19*((e<0?c.throwL:c.throwR)??g*.45)*(.91+.09*Math.sin(d*5.78+e)),c.v,c.shock);function v(c,f){if(!e[c])return;let p=e[c].geometry,{position:g,normal:_,color:v}=p.attributes;l.has(p)||l.set(p,[g,_,v,p.index].map(e=>e.array.slice()));let y=Math.round(t/2+(u-(p.userData.origin||0))*(t-Uh-16)/(r.jump?52:84)),b=f*(t+1)+y-13;if(y<=15||y>=t-13-2)return;let x=f*(t+1),S=l.get(p);for(let[e,n]of[g,_,v].entries())n.array.set(S[e].subarray(x*3,(x+t+1)*3),x*3),n.addUpdateRange(x*3,(t+1)*3),n.needsUpdate=!0;m.bindings.push({p:g,n:_,c:v,offset:b});let C=p.userData.origin||0,w=84/(t-Uh-16);if(!r.jump)for(let e=Math.min(y,t/2)-13-2;e<=Math.max(y,t/2)+13+2;e++){if(Math.abs(e-y)<=15)continue;let n=C+(e-t/2-Math.sign(e-y)*Uh/2)*w,r=x+e,[c,l]=a(n,d),u=Math.hypot(c,l,1);g.setXYZ(r,n,i(n,d),-d),_.setXYZ(r,-c/u,1/u,l/u),v.setXYZ(r,o(n,d),s(n,d),0)}for(let e=0;e<27;e++)g.setX(b+e,u+(e-13)*Ph/h);(p.userData.trackRows??=new Map).set(f,y);for(let e of[-1,1]){let n=e<0?b:b+27-1,r=u+e*13*Ph/h,c=3,l=(e<0?y:t-y)-13;for(;c<l&&e*(g.getX(n+c*e)-r)<.27*c;)c++;let f=g.getX(n+c*e);for(let t=1;t<c;t++){let l=r+(f-r)*t/c,u=n+t*e,[p,m]=a(l,d),h=Math.hypot(p,1,m);g.setXYZ(u,l,i(l,d),-d),_.setXYZ(u,-p/h,1/h,m/h),v.setXYZ(u,o(l,d),s(l,d),0)}}f>0&&Gh(p,t,f-1),f<n&&Gh(p,t,f)}let y=1+Math.floor(f/n),b=f%n;return v(y,b),b||v(y-1,n),m}function g(e){let t=e.bed.map((t,n)=>t+e.solid[n]+e.m[n]);for(let{p:n,n:r,c:i,offset:a}of e.bindings){for(let o=0;o<27;o++){let s=o===0||o===26?0:(t[o+1]-t[o-1])/(2*Ph*e.scale),l=e.normal[o*2]+s,u=e.normal[o*2+1]-s*Math.tan(e.angle),d=Math.hypot(l,1,u),f=C(-e.bed[o]*15)*.85,p=C((e.solid[o]+e.m[o])*35),m=f+.27*e.strength*(Math.abs(o-13)===3)-.17*p;n.setXYZ(a+o,e.x+(o-13)*Ph*e.scale,e.base[o]+t[o],-e.id*c),r.setXYZ(a+o,-l/d,1/d,u/d),i.setXYZ(a+o,e.tint[2*o],e.tint[2*o+1],m)}for(let e of[n,r,i])e.addUpdateRange((a-2)*3,93),e.needsUpdate=!0}}function _(){if(u.length)for(Hh(u,c);u[0]?.age>=36;)g(u.shift())}function v(e){if(e.air===0&&e.sink>0){let t=.95*Math.cos(e.pitch)*(1-(e.spread||0));e={...e,x:e.x+Math.sin(e.yaw)*t,s:e.s+Math.cos(e.yaw)*t}}if(m&&e.s>=m.s)for(;f*c<=e.s;){let t=f*c,n=C((t-m.s)/Math.max(1e-6,e.s-m.s)),i=m.x+(e.x-m.x)*n;(!r.jump||e.took||t<26.39)&&e.air===0&&e.sink>1e-4&&(r.endless||Math.abs(i)<33)&&u.push(h(e,i,t)),f++}else m||(f=Math.max(0,Math.ceil(e.s/c)));(!m||m.s<=e.s)&&(m=e)}return(e,t,n)=>{let i=!1;for(let e of l.keys())e.userData.retired&&(l.delete(e),i=!0);i&&u.some(e=>e.bindings.some(e=>![...l.keys()].some(t=>t.attributes.position===e.p)))&&(p=d=0,m=null,u.length=0);let a=e.tick+Math.floor(n*120);if(a<p||e.tick<d||!e.tick&&l.size){for(let[e,t]of l){e.userData.trackRows?.clear();let{position:n,normal:r,color:i}=e.attributes;[n,r,i,e.index].forEach((e,n)=>{e.array.set(t[n]),e.clearUpdateRanges(),e.needsUpdate=!0})}l.clear(),u.length=0,d=f=p=0,m=null}if(e.tick){r.endless&&e.tick-p>1100&&(p=e.tick-1050,m=null,u.length=0);for(let n=p+1;n<=a;n++)n<=e.tick?v(t[n-1]):e.status===`finished`&&!r.endless&&v(km(t[e.tick-1],(n-e.tick)/120,r)),n%4==0&&_();if(a!==p)for(let e of u)g(e);p=a,d=e.tick}}}var Wg=64,Gg=4,{min:Kg,max:qg}=Math;function Jg(e){let t=new Uint8Array(4096*Gg*2),n=new Float32Array(16),r=[],i=!1;function a(t){let[i,a,,o,s]=t,c=r.find(e=>e.x===i&&e.s===a);if(c||r.length===Gg)return c;let l=r.length,u=e.height(i,a)-.16,d=[];for(let e=0;e<Wg;e++)for(let t=0;t<Wg;t++){let n=(2*t+1)/Wg-1,r=(2*e+1)/Wg-1,c=2/(1+n*n+r*r),f=c-1;if(f<.22)continue;let p=i+n*c*o,m=u+f*s*.92,h=-a+r*c*o,g=Kg(.16,.16*s)*C((f-.22)/.35),_=(2*c*o/Wg)**2;d.push({x:p,y:m,z:h,volume:g*_,id:2*((l*Wg+e)*Wg+t)})}let f={x:i,s:a,cells:d};return r.push(f),n.set([i,-a,l,1],l*4),f}function o(n,r,o,s,c,l){if(n?.[2]!==`rock`||o.y<-.05)return;let u=-s.dot(o),d=s.clone().addScaledVector(o,u),f=d.length(),p=qg(0,u)+(l?.28:.14)*f;if(u<-.3||p<.48||r.y-c*o.y<e.height(n[0],n[1])-.16+.23*n[4]&&p<3)return;let m=a(n);if(!m)return;let h=C(p/10),g=c+.07+.48*h,_=r.clone().addScaledVector(o,-c),v=Kg(.88,f*.08),y=d.clone().normalize(),b=0,x=0,S=0,w=0;for(let n of m.cells){let r=n.x-_.x,a=n.y-_.y,o=n.z-_.z,s=r*y.x+a*y.y+o*y.z,c=(r*r+a*a+o*o-v*s*s)/(g*g);if(c>1.4||(n.buried??=n.y<=e.height(n.x,-n.z),n.buried))continue;let l=n.id,u=Math.round(255*C((1-c)*(.18+1.55*h))),d=Math.round(255*h*qg(0,1-Math.abs(c-.94)*3));d>t[l+1]&&!t[l]&&(t[l+1]=d,i=!0);let f=u-t[l];if(f<=0)continue;let p=n.volume*f/255;b+=p,x+=p*n.x,S+=p*n.y,w+=p*n.z,t[l]=u,u>80&&(t[l+1]=0),i=!0}if(b)return{pos:_.set(x/b,S/b,w/b),n:o,v:d,volume:b*.72,hit:n,force:h}}return{N:Wg,slots:Gg,pixels:t,centres:n,strike:o,flush(){let e=i;return i=!1,e},reset(){r.length&&(r.length=0,n.fill(0),t.fill(0),i=!0)}}}function Yg(e,t,n){let r=[],i=[],a=new io,o=new lc(new Kc(1,0),new ol({color:0xe3effa,roughness:.78,flatShading:!0}),96);o.receiveShadow=!0,o.frustumCulled=!1,o.instanceMatrix.setUsage(xi),e.add(o);let s=0;function c(e,t,n,i,a,o,c,l,u,d){if(l<.036||l>=.14||u>.15)return;let f=Math.max(0,i*d[0]+a*d[1]+o*d[2]),p=(f+Math.sqrt(f**2+.78))/9.81;r[s]={x:e,y:t,z:n,vx:i,vy:a,vz:o,t:c,size:l,seed:u,hit:p,normalSpeed:f},s=(s+1)%96}function u(e,n,r,a,o,s,c,l,u){i.length>=48||i.push({p:new K(e,n,r),v:new K(a,o,s),r:l,t:c,hit:u,base:t.height(u[0],u[1]),steps:0,stopped:!1})}let d=new K;function f(e,n){let{p:r,v:i,r:a,hit:o,base:s}=e;for(;!e.stopped&&e.steps<Math.floor(n*120);){e.steps++,i.y-=.08175,i.multiplyScalar(.996),r.addScaledVector(i,1/120);let n=l(o,s,r.x,r.y,r.z,a*.7);n&&(d.set(n.nx,n.ny,n.nz),r.addScaledVector(d,n.depth),i.addScaledVector(d,-1.18*Math.min(0,i.dot(d))).multiplyScalar(.91));let c=t.height(r.x,-r.z);if(r.y<c+a*.48){let[n,o]=t.slope(r.x,-r.z);d.set(-n,1,o).normalize(),r.y=c+a*.48,i.addScaledVector(d,-1.13*Math.min(0,i.dot(d))).multiplyScalar(.66),i.lengthSq()<.035&&(e.stopped=!0)}e.steps>480&&(e.stopped=!0)}}function p(e){o.count=0;for(let t of i)e<t.t||(f(t,e-t.t),a.position.copy(t.p),a.rotation.set(t.r*50,t.steps*.049,t.steps*.076),a.scale.set(t.r,t.r*.68,t.r*.85),a.updateMatrix(),o.setMatrixAt(o.count++,a.matrix));for(let i of r){if(!n.value||o.count===96)break;let r=e-i.t;if(r<0||r>1.47||n.value===1&&i.seed>.082)continue;let s=Math.max(0,r-i.hit),c=r-s+.075*(1-Math.exp(-5*s)),l=i.x+c*i.vx,u=i.z+c*i.vz,d=t.height(l,-u),f=i.size*(.89+i.seed)*(1-sa.smoothstep(r,1.02,1.47)),p=s>0?d+Math.max(0,.24*s*i.normalSpeed-4.905*s*s):i.y+r*(i.vy-4.905*r);a.position.set(l,Math.max(d,p)+f*.59,u),a.rotation.set(c*i.vz*2,r*5+i.seed*82,-c*i.vx*2),a.scale.set(f*.86,f*.69,f),a.updateMatrix(),o.setMatrixAt(o.count++,a.matrix)}o.castShadow=n.value===2,o.instanceMatrix.needsUpdate=!0}return{emit:c,shed:u,draw:p,reset(){r.length=i.length=s=0}}}var Xg=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];function Zg(e,t){let n=new Da,r=new K,i=new K,a=new K,o=new K,s=new K,c=Xg.map(()=>new Da(0,0,0,0)),l=Xg.map(()=>new K),u={beam:{value:n},axis:{value:r},source:{value:e.position},tint:{value:e.color},projector:{value:e.shadow.matrix},beamDepth:{value:null},patchLight:{value:c},patchNormal:{value:l}};function d(){u.beamDepth.value=e.shadow.map?.depthTexture??null}function f(n){return s.copy(e.position).addScaledVector(o,n),s.y-t.height(s.x,-s.z)}function p(){r.subVectors(e.target.position,e.position).normalize(),i.set(-r.z,0,r.x).normalize(),a.crossVectors(i,r),n.set(Math.cos(e.angle),Math.cos(e.angle*(1-e.penumbra)),1/e.distance,e.intensity);let u=Math.tan(e.angle*.51);for(let n=0;n<Xg.length;n++){let[d,p]=Xg[n];o.copy(r).addScaledVector(i,d*u).addScaledVector(a,p*u).normalize();let m=c[n];m.w=0;let h=0,g=.15;for(;g<18&&f(g)>0;)h=g,g=g*1.26+.22;if(g>=18)continue;for(let e=0;e<8;e++){let e=(h+g)*.5;f(e)>0?h=e:g=e}f(h);let[_,v]=t.slope(s.x,-s.z),y=l[n].set(-_,1,v).normalize(),b=Math.max(0,-y.dot(o)),x=e.intensity*(n===0?.144:.083)*.86/Math.PI;m.set(s.x,s.y+.028,s.z,x*Math.min(1,b*4))}}return{uniforms:u,bind:d,aim:p}}var Qg=`// Particle illumination in world space. Optical axis, shadow projection,
// penumbra and inverse-square falloff match the spotlight on the terrain.
uniform vec3 source, axis, tint;
uniform vec4 beam; // cos(outer), cos(inner), inverse range, intensity
uniform mat4 projector;
uniform highp sampler2DShadow beamDepth;
float visibilityAt(vec3 p){
  vec4 h=projector*vec4(p,1.);
  if(h.w<=.056) return 0.;
  vec3 uv=h.xyz/h.w;
  return texture(beamDepth,vec3(uv.xy,uv.z-.000035));
}
// Dual-lobe Henyey-Greenstein, adapted from shader-skills volume.glsl
// (MIT, see NOTICE.txt). Includes backscatter towards the chase camera.
float phaseHG(float mu,float g){
  float d=max(1.+g*g-2.*g*mu,.0001);
  return (1.-g*g)*inversesqrt(d)/(12.56637*d);
}
float scattered(vec3 p,vec3 eyeRay){
  vec3 ray=p-source;
  float d2=max(dot(ray,ray),.01);
  ray*=inversesqrt(d2);
  float cone=smoothstep(beam.x,beam.y,dot(axis,ray));
  if(cone<=0.) return 0.;
  float q=d2*beam.z*beam.z;
  float edge=max(0.,1.-q*q);
  float mu=dot(-eyeRay,ray);
  float phase=mix(phaseHG(mu,-.44),phaseHG(mu,.66),.73);
  return phase*beam.w*edge*edge*cone*visibilityAt(p)/d2;
}
#ifdef SPRAY
uniform vec4 patchLight[5];
uniform vec3 patchNormal[5];
// Each patch represents a diffuse area on the snow lit by the lamp.
// Its solid angle decreases with separation and vanishes below the tangent.
float bounceLight(vec3 p){
  float sum=0.;
  for(int i=0;i<5;i++){
    vec4 spot=patchLight[i];
    if(spot.w<=0.) continue;
    vec3 delta=p-spot.xyz;
    float d2=dot(delta,delta)+.24;
    float facing=max(0.,dot(delta,patchNormal[i]))*inversesqrt(d2);
    sum+=spot.w*facing*visibilityAt(spot.xyz)/d2;
  }
  return sum;
}
#endif
`,$g=`uniform vec3 weather;
uniform float windClock,pixel,shutter;
uniform vec3 driftCentre,observerVelocity;
varying vec4 grain;
varying vec4 trail;
varying vec3 radiance;
void main(){
  // Periodic world field, smoothly faded out before it wraps. Individual
  // snowflakes descend under terminal drag with crosswind and flutter.
  float seed=position.x*73.5+position.z*192.;
  float size=fract(seed*9.781);
  float t=windClock;
  float a=seed+t*(2.1+position.y*3.1);
  vec3 velocity=vec3(.68+.27*position.z,-1.18-1.54*size,.34);
  vec3 travel=velocity*t+vec3(.117*sin(a),.054*sin(a*1.43),.089*cos(a));
  vec3 span=vec3(18.,13.,22.);
  vec3 cell=fract(position+(travel-driftCentre)/span)-.5;
  vec3 p=driftCentre+cell*span;
  vec3 eye=p-cameraPosition;
  float d=max(.001,length(eye));
  vec4 mv=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  float rim=max(abs(cell.x),max(abs(cell.y),abs(cell.z)));
  float fade=(1.-smoothstep(.395,.5,rim))*smoothstep(.8,2.8,d);
  if(mv.z>-.3||fade<.001){gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 viewRay=eye/d;
  float light=weather.z>.5?0.:scattered(p,viewRay);
  // A rotating crystal presents a different facet as either ray changes.
  float rot=sin(a*1.64+dot(viewRay,vec3(6.,11.,5.)));
  float facet=pow(abs(rot),18.);
  float shine=light*(.74+2.6*facet);
  float lit=1.-exp(-shine*2.25);
  float moon=(.019+.095*facet)*(.4+.6*size);
  float brightness=moon+lit*(.5+.39*size);
  brightness+=weather.z*(.48+.29*facet);
  if(brightness*fade<.014){gl_PointSize=1.;gl_Position=vec4(2.,2.,2.,1.);return;}
  radiance=mix(vec3(.35,.53,.84),tint,lit)+tint*min(1.7,shine)*.58;
  radiance=mix(radiance,vec3(.97,1.,1.),weather.z);
  float scale=pixel*.5*projectionMatrix[1][1]/-mv.z;
  float dia=(.009+.044*size*size)*scale;
  // Circle of confusion for close or distant flakes; preserve coverage.
  float defocus=min(.012*pixel,.009*pixel*abs(1./d-1./6.));
  float diameter=sqrt(dia*dia+defocus*defocus+1.1);
  float cover=min(1.,(dia*dia+.5)/(diameter*diameter));
  vec3 relative=mat3(viewMatrix)*(velocity-observerVelocity);
  vec2 motion=(relative.xy-mv.xy*relative.z/mv.z)*vec2(1.,-1.)*scale*shutter;
  float len=min(length(motion),min(pixel*.014,2.*diameter));
  vec2 dir=length(motion)>.001?normalize(motion):vec2(1.,0.);
  float radius=diameter*.5;
  gl_PointSize=ceil(diameter*2.55+len);
  trail=vec4(dir,len*.5,radius);
  grain=vec4(brightness*fade*cover*diameter/(diameter+.55*len),lit,gl_PointSize,a);
}
`,e_=`varying vec4 grain;
varying vec4 trail;
varying vec3 radiance;
void main(){
  vec2 p=(gl_PointCoord-.5)*grain.z;
  p-=trail.xy*clamp(dot(p,trail.xy),-trail.z,trail.z);
  p/=trail.w;
  float d=dot(p,p);
  if(d>6.25)discard;
  float edge=sin(p.x*3.+grain.w)*sin(p.y*4.-grain.w);
  float core=1.-smoothstep(.03,1.12,d*(1.+.3*edge));
  float halo=.16*grain.y*exp(-d*.82);
  gl_FragColor=vec4(radiance,min(1.,grain.x*(core+halo)));
  #include <colorspace_fragment>
}
`,{sin:t_,cos:n_,min:r_,max:i_,abs:a_}=Math;function o_(e,t,n,r,i,a,o){let s=Yg(e,t,o),c=Zg(i,t),l=n?1900:3900,u=new ls;function d(e,t){let n=new Jo(new Float32Array(l*t),t).setUsage(xi);return u.setAttribute(e,n),n}let f=d(`position`,3),p=d(`launch`,3),m=d(`birth`,4),h=d(`plane`,3),g={value:0},_={value:720},v=new Fc(u,new il({transparent:!0,depthWrite:!1,uniforms:{clock:g,pixel:_,night:r,weather:a,...c.uniforms},vertexShader:`
 #define SPRAY
 ${Qg}
 varying vec3 reflected;
 uniform float clock,pixel;
 attribute vec3 launch,plane;
 attribute vec4 birth;
 uniform float night; varying vec4 mote;
 void main(){
 float age=clock-birth.x;
 float t=age/max(.01,birth.y);
 if(t>=1.||age<0.||birth.w==0.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
 float dust=step(.14,birth.w);
 float resistance=mix(.87,4.35,dust);
 float reach=(1.-exp(-age*resistance))/resistance;
 vec3 offset=launch*reach;
 offset.y-=9.81*(age-reach)/resistance;
 float swirl=age*(.9+birth.z*.6);
 offset.xz+=dust*age*vec2(.56+.52*sin(swirl*7.+birth.z*32.),.3*cos(birth.z*31.+swirl*8.));
 // Counter-rotating eddies in the wake of the two edges.
 float side=sign(launch.x);
 float angle=age*(6.3+birth.z*3.)+1.2;
 float radius=dust*min(.27,age*.58)*exp(-age*.66);
 offset.xy+=radius*vec2(side*(1.+cos(angle)),.65+sin(angle));
 vec3 p=position+offset;
 float heightAbovePlane=dot(offset,plane);

 vec4 mv=modelViewMatrix*vec4(p,1.);
 float dist=max(.1,-mv.z);
 float diameter=birth.w*(1.+dust*2.4*t);
 float alpha=(1.-smoothstep(.23,1.,t))*smoothstep(.8,2.,dist);
 alpha*=smoothstep(-.14,.015,heightAbovePlane+.035);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(diameter*pixel*.5*projectionMatrix[1][1]/dist,1.,190.);
 reflected=vec3(0.);
 if(night>.5 && alpha>.001){
   vec3 viewRay=normalize(p-cameraPosition);
   float direct=scattered(p,viewRay);
   float indirect=bounceLight(p);
   float facet=pow(abs(sin(birth.z*113.+age*14.+dot(viewRay,vec3(9.,17.,6.)))),14.);
   float crystal=mix(.67+facet*3.7, .64, dust);
   float raw=crystal*(direct+indirect*3.6);
   reflected=tint*(1.-exp(-raw*2.7))*(1.+.55*facet*(1.-dust));
 }
 mote=vec4(birth.z,alpha,t,dust);
 }`,fragmentShader:`
 varying vec3 reflected;
 uniform float night; uniform vec3 weather; varying vec4 mote;
 void main(){
 vec2 q=gl_PointCoord*2.-1.;
 float d=dot(q,q);
 if(d>1.) discard;
 float seed=mote.x*53.;
 float light=.5+.5*sin(seed+4.*mote.z);
 vec3 c=mix(vec3(.46,.621,.833),vec3(1.,.99,.943),.23+.75*light);
 float a;
 if(mote.w>.5){
  // Soft, expanding puffs with a turbulent edge and a sunlit upper surface.
  vec2 uv=q*4.+vec2(seed,seed*.76)+mote.z*2.;
  float billow=sin(uv.x+1.4*sin(uv.y))*cos(uv.y+.65*sin(uv.x*2.));
  a=.211*(1.-smoothstep(.0,1.,d+.13*billow))*(.94+.22*billow);
  c=mix(vec3(.438,.626,.847),vec3(1.,1.,.983),.49-.53*q.y+.22*billow);
 }else{
  float spin=seed+mote.z*12.;
  vec2 local=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q;
  float rim=max(abs(local.x)*1.22,abs(local.y)+.43*abs(local.x));
  a=.94*(1.-smoothstep(.62,1.,rim));
  c*=.87+.14*smoothstep(-.3,.27,local.y);
  c+=.206*light-.26*q.y;
 }
 c*=mix(vec3(1.),vec3(.65,.65,.92),max(0.,-weather.y));
 c*=mix(vec3(1.),vec3(1.06,.87,.81),max(0.,weather.y));
 c*=1.-.11*weather.x;
 gl_FragColor=sRGBTransferEOTF(vec4(c,mote.y*a));
 if(night>.5){
   float fill=clamp(.92-.46*q.y,.4,1.4);
   gl_FragColor.rgb=gl_FragColor.rgb*vec3(.22,.34,.55)+reflected*fill;
   gl_FragColor.a*=mix(.88,1.22,reflected.r);
 }
 #include <colorspace_fragment>

 }`}));v.onBeforeRender=c.bind,v.frustumCulled=!1,v.renderOrder=3,e.add(v);let y=0,b=0,x=0,S=0;function w(e,t,n,r,i,a,o,c,u,d,g){s.emit(e,t,n,r,i,a,o,u,d,g),f.setXYZ(y,e,t,n),p.setXYZ(y,r,i,a),m.setXYZW(y,o,c,d,u),h.setXYZ(y,g[0],g[1],g[2]),y=(y+1)%l,x++}function T(e,r,i,a=0,o=!1){if(e.air>.004&&!o)return;let s=pg(Math.imul(r+34,81221)>>>0);if(o&&e.air>.004)return;let c=o?.48:a,l=e.skid||0,u=C(e.v/19),d=u*(1-.74*e.hard);if(c===0&&d<.05)return;let f=r_(2,.25+u*.58+e.sink*10+c*.91),p=Math.ceil((4+d*(12+a_(e.lean)*6+32*l)+c*203)*(n?.56:1)),m=t_(e.yaw),h=n_(e.yaw),[g,_]=t.slope(e.x,e.s),v=[-g,1,_],y=t.alpine&&!c?C((a_(e.lean)-.27)/.6)*C(e.load*1.2)*u*(1-e.hard)*(.38+.62*e.deep):0,b=e.throwL+e.throwR>0?e.throwL/(e.throwL+e.throwR):.5,x=b+(+(e.lean>0)-b)*.68*y;for(let t=0;t<p;t++){let t=s()<x?-1:1,n=f*(.44+r_(.78,((t<0?e.throwL:e.throwR)??e.sink*.45)*57))*(1-.32*e.hard)+c*.89,r=t*e.lean<0?y:0,a=s()<.162+l*.105+.14*r,u=t*(.32+s()**2*3.38)*n*(1+l*.28+r*.72),d=c?(s()-.52)*1.65:-.21-s()*.65;if(e.bed){let n=t<0?0:1,r=e.bed[n],i=e.bed[n+2],a=e.bed[n+4],o=s()*(r+i+a);d=((o<r?.68:o<r+i?0:-.68)+s()*.43-.215)*n_(e.pitch)}let p=t*(.154+.047*s()),b=m*d+p*h,S=h*d-p*m,T=o?.1:s()*.42+(a?.1:.28),E=(.45+s()**2*3.31+r*(a?1.45:.48))*n,D=C((g*h-_*m)*u,-1,1.5)*r,O=(s()-.5)*c*5,k=a?.2+s()*.39:.008+s()**3*(.029+n*.011);w(e.x+b,e.y+.04+g*b+_*S,-e.s-S,e.vx*T+u*h+O*m,e.vy*T*+!o+E+D,-e.v*T+u*m-O*h,i,(a?.5:.26)+s()*.43+c*.29+(a?.21*r:0),k*(a?1+.43*r:1),s(),v)}}function E(e){let r=e.branch??t.shoots[e.id],i=pg(7323+e.tick+r.id),a=Math.ceil((n?35:73)*(.44+e.force));for(let t=0;t<a;t++){let t=.22+i()*.78,n=i()<.12;w(r.x+r.side*(r.root+(r.length-r.root)*t),r.y+(r.ty-r.y)*t+.09,-r.s+.27*(i()-.5),r.side*(i()-.28)*1.35,.18+i()*.74,-e.force*(.36+i()*2.6),e.tick/120+.076*(1-t)+.059*i(),.65+i()*.48,n?.18+.16*i():.013+.072*i()**3,i(),[0,0,0])}}function D(e,r){let i=pg(e.tick),a=r[0],o=r[1],s=t.height(a,o);for(let t=0;t<(n?170:340);t++){let t=i()*6.283,n=.18+i()*.77,r=1.62+i()*2.4;w(a+n*n_(t),s+r,-o+n*t_(t),n_(t)*i()*2.4,.2-i()*1.6,t_(t)*i()*2.4,e.tick/120+i()*.35,1.6,.019+.085*i()**3,i(),[0,0,0])}}function O({pos:e,n:t,v:r,volume:i,force:a,hit:o},c){let l=r_(n?92:165,Math.floor(i*(n?2200:4100)));if(!l)return;let u=pg(Math.round(120*c)*7817^Math.round(e.z*521+e.x*71)),d=[t.x,t.y,t.z];for(let n=0;n<l;n++){let l=u()*2*Math.PI,f=(.3+2.3*u())*(.3+a),p=(.52+u()*2.6)*(.36+a),m=u()*.21,h=e.x+n_(l)*.1,g=e.z+t_(l)*.1,_=r.x*m+n_(l)*f+t.x*p,v=r.z*m+t_(l)*f+t.z*p,y=r.y*m+t.y*p+.65*f,b=e.y+u()*.13,x=u();if(n%7==0&&i>.001)s.shed(h,b,g,_,y,v,c,.045+x*.055,o);else{let e=u()<.19?.17+u()*.22:.012+u()*.021;w(h,b,g,_,y,v,c,.35+u()*.48,e,x,d)}}k()}function k(){for(let e of[f,p,m,h])e.clearUpdateRanges(),e.needsUpdate=!0}function A(e,t,r){let i=e.v.length();if(i<.17&&e.impact<.35)return;let a=C(.13*e.impact+.053*i,0,1.45);e.grains=(e.grains||0)+t*(n?27e3:51e3)*(.34+a);let o=r_(55,Math.floor(e.grains));if(!o)return;e.grains-=Math.floor(e.grains);let s=pg(Math.imul(1+Math.round(r*120),12041)^Math.round(e.pos.x*313+e.pos.z*17)),c=e.n,l=[c.x,c.y,c.z];for(let t=0;t<o;t++){let t=s()*Math.PI*2,n=(.24+s()*2.7)*a,i=(.53+s()*3.1)*a,o=s()<.18;w(e.pos.x-c.x*e.radius+n_(t)*e.radius*.65,e.pos.y-c.y*e.radius+.03,e.pos.z-c.z*e.radius+t_(t)*e.radius*.65,.29*e.v.x+n_(t)*n+c.x*i,.21*e.v.y+c.y*i,.29*e.v.z+t_(t)*n+c.z*i,r,.29+.36*s()+a*.22,o?.16+.21*s():.012+.05*s()**2,s(),l)}k()}let j={value:0},M=pg(18223),N=new ls;N.setAttribute(`position`,new Jo(Float32Array.from({length:(n?490:1180)*3},()=>M()),3));let P=new Fc(N,new il({uniforms:{windClock:j,pixel:_},transparent:!0,depthWrite:!1,vertexShader:`
  uniform float windClock,pixel;
  varying float glow;
  void main(){
    vec3 span=vec3(32.,18.,44.);
    float t=windClock,seed=position.z*182.;
    vec3 travel=vec3(t*(.63+.26*position.y)+.27*sin(seed+t*1.4),-.31*t+.15*sin(seed+t*1.65),.28*t);
    vec3 local=mod(position*span+travel-cameraPosition,span)-span*.5;
    vec4 mv=viewMatrix*vec4(cameraPosition+local,1.);
    gl_Position=projectionMatrix*mv;
    float d=length(local);
    float sparkle=pow(max(0.,sin(seed+t*2.7+dot(normalize(local),vec3(7.,4.,6.)))),6.);
    glow=(.28+.62*sparkle)*smoothstep(1.7,4.,d)*(1.-smoothstep(9.,19.,d))*(1.-smoothstep(6.,9.,abs(local.y)));
    gl_PointSize=clamp(pixel*(.013+.024*position.x)/max(d,1.),1.,5.);
  }`,fragmentShader:`varying float glow;
  void main(){vec2 v=2.*gl_PointCoord-1.;gl_FragColor=vec4(1.,.985,.948,glow*(1.-smoothstep(.03,1.,dot(v,v))));
 gl_FragColor=sRGBTransferEOTF(gl_FragColor);
 #include <colorspace_fragment>
}`}));P.frustumCulled=!1,e.add(P);let ee=new ls;ee.setAttribute(`position`,new Jo(Float32Array.from({length:(n?8500:15800)*3},()=>M()),3));let te={value:new K},ne={value:new K},re={value:0},ie=new Fc(ee,new il({uniforms:{...c.uniforms,weather:a,windClock:j,pixel:_,driftCentre:te,observerVelocity:ne,shutter:re},transparent:!0,depthWrite:!1,vertexShader:Qg+$g,fragmentShader:e_}));ie.frustumCulled=!1,ie.onBeforeRender=c.bind,ie.renderOrder=4,e.add(ie);function ae(e,t,n){a.value.z>0||(c.aim(),te.value.copy(i.position).addScaledVector(c.uniforms.axis.value,2.45),ne.value.set(e.vx,e.vy,-e.v),t&&ne.value.setScalar(0),re.value=n?t?.007:.011:0)}let oe=0;function se(e,n,i,c,u,d,C=0){ie.visible=!!r.value||a.value.z>0,ee.setDrawRange(0,Math.floor(ee.attributes.position.count*[.48,.78,1][o.value])),a.value.z>0&&(te.value.set(n.x,n.y+1,-n.s-2),ne.value.set(n.vx,n.vy,-n.v),re.value=.006),P.visible=!ie.visible,d!=null&&(oe=d),j.value=r.value?oe+n.tick/120+i:d??n.tick/120+i,j.value+=C,_.value=c,g.value=n.tick/120+i+C,(n.tick<b||i*120+1<S||n.tick===0&&b>0)&&(b=y=S=0,s.reset(),m.array.fill(0),m.needsUpdate=!0),v.visible=n.tick>0;let w=y;x=0;for(let t=i_(b,n.tick-210);t<n.tick;t++){let n=e[t],r=n.status===`crash`,i=e[t-1]?.air>0&&n.air===0?i_(.13,n.shock):0;T(n,t,(t+1)/120,i,r),r&&u?.[2]===`pine`&&D(n,u);for(let e of n.brushes)e.tick===n.tick&&E(e)}if(n.status===`finished`&&!t.endless){let r=e[n.tick-1];for(let e=S+1;e<=Math.floor(i*120);e++)T(km(r,e/120,t),n.tick+e,(n.tick+e)/120)}if(S=Math.floor(i*120),b=n.tick,x)for(let e of[f,p,m,h])w+x<=l?e.addUpdateRange(w*e.itemSize,x*e.itemSize):e.clearUpdateRanges(),e.needsUpdate=!0}return{update:se,bounce:A,rockBurst:O,aim:ae,drawCrumbs:()=>s.draw(g.value)}}var{sin:s_,cos:c_,sqrt:l_}=Math;function u_(e,t,n,r,i,a,{map:o,color:s=0xffffff,wind:c}={}){let l=!o,u=l?14:32,d=l?5:16,f=new Jc(i,a,u,d),{position:p,uv:m}=f.attributes,h=new Zo(new Float32Array(p.count*3),3);f.setAttribute(`color`,h);for(let e=0;e<p.count;e++){let t=e%(u+1)/u,n=Math.floor(e/(u+1))/d;m.setXY(e,t,1-n)}let g=new ol({side:2,roughness:.88,color:s,map:o||null,vertexColors:!0});g.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
   float rim=1.-abs(dot(normalize(vViewPosition),normal));
   outgoingLight+=diffuseColor.rgb*(.09+.14*rim*rim)*clamp(length(reflectedLight.indirectDiffuse)*1.9,0.,1.);
   #include <opaque_fragment>`)};let _=new Ls(f,g);_.position.set(t,n,-r),c&&(_.rotation.y=Math.atan2(-c.along,-c.cross)-.24),_.castShadow=_.receiveShadow=!0,e.add(_);let v=t*.036+r*.013,y=i/u,b=e=>{let n=.48+.42*(.5-.5*c_(.82*e+v))**4+.13*s_(1.12*e+.28*t),r=e*(c?.52+Math.hypot(c.along,c.cross):1)*(l?5.4:4.3)+v;for(let i=0;i<=d;i++){let o=i/d-.5,s=0,c=-o*a,f=0;for(let m=0;m<=u;m++){let g=i*(u+1)+m,_=m/u,b=r-8.5*_+1.37*o+.47*s_(2.04*e-3*_+t),x=s_(18*_-3.76*e+o*4.4+t*.16);if(m){let t=.24+.28*s_(.97*e+v)+(.32+.41*_)*s_(b)+.21*x+.16*_*s_(30*_+o*6-r*2),i=-(.21-.17*n)-(.34-.22*n)*_+.14*c_(b)+.09*_*x,a=y/l_(1+i*i);s-=a*c_(t),c+=a*i,f+=a*s_(t)}p.setXYZ(g,s,c+(l?o*a*_*.985:0),f);let S=(m===0||m===u||i===0||i===d?.68:1)*(.9+.1*c_(b)+.055*x);h.setXYZ(g,S,S,S)}}p.needsUpdate=h.needsUpdate=!0,f.computeVertexNormals()};return b(0),b}function d_(e,t){let n=new ao,r=-9.84,i=2.3;n.position.set(r,t.height(r,i),-2.3),e.add(n);let a=new ol({color:5790052,roughness:.97,flatShading:!0}),o=new ol({color:0xedf6ff});function s(e,t,r,i,a){let o=new Ls(e,t);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,n.add(o),o}for(let e=0;e<6;e++){let t=1.42-e*.175;for(let n of[!1,!0]){let r=s(new Gc(1),n?o:a,.16*Math.cos(e*2),e*.46+(n?.225:0),.11*Math.sin(e));r.scale.set(t*(n?.92:1),n?.19:.39,t*.84),r.rotation.y=e*2.4,r.rotation.z=.13*Math.sin(e)}}return s(new Uc(.042,.068,5.5,10),a,0,2.64,0),u_(e,r,t.height(r,i)+4.83,i,2.44,.95,{color:0xe73018})}var f_=`// Rest-anchored deformation and damped harmonics adapted from shader-skills
// foliage.glsl and glsl-studies common/wind.glsl (MIT). Model units = 8 cm.
attribute vec3 shootCenter;
attribute vec2 shootFlex;
uniform float pineTime;
float spring(float phase,float n){
 float ratio=n/3.35;
 float elastic=1.-ratio*ratio,loss=.48*ratio;
 return (elastic*cos(n*phase)+loss*sin(n*phase))/(elastic*elastic+loss*loss);
}
vec3 windBough(vec3 p,out float tint){
 vec3 base=instanceMatrix[3].xyz;
 float h=length(instanceMatrix[1].xyz);
 float breadth=length(instanceMatrix[0].xyz);
 float crown=clamp(shootCenter.y,0.,1.);
 float t=shootFlex.x;
 float variety=dot(base.xz,vec2(.81,.34));
 float branch=variety+dot(shootCenter,vec3(14.,25.,6.));
 float broad=1.+.15*cos(branch)+.085*sin(variety);
 // A wind-pruned spruce has shorter, stiffer laterals on its exposed side.
 vec2 side=normalize((instanceMatrix*vec4(shootCenter.x,0.,shootCenter.z,0.)).xz);
 p.xz*=broad*(1.+.24*smoothstep(1.35,2.2,h/breadth)-.105*side.x);
 p.y+=.015*sin(branch)*t;
 tint=.95+.09*sin(variety)+.09*cos(branch);
 // A spatially coherent pulse moving in -X. The tip lags the base.
 float phase=.82*pineTime+dot(base.xz,vec2(.036,-.013))-.21*t-.28*crown;
 float gust=(35.-56.*spring(phase,1.)+28.*spring(phase,2.)-8.*spring(phase,3.)+spring(phase,4.))/128.;
 gust*=.69+.24*sin(.32*pineTime+.13*variety);
 float load=.12+gust;
 float flex=t*t*shootFlex.y;
 float ripple=sin(3.1*pineTime+branch-1.2*t)*(.10+.12*gust);
 float reach=length(shootCenter.xz)*breadth;
 // Limit deflection in world space, even for tall, narrow instances.
 float tip=min(.28,.075*reach)*flex;
 p.y+=tip*(load*side.x+.26*gust+.3*ripple)/h;
 vec2 wind=vec2(-.94,.34);
 vec2 disp=wind*(min(.002*h,.145)*crown*crown*gust+tip*(load+ripple));
 p.x+=dot(disp,instanceMatrix[0].xz)/(breadth*breadth);
 p.z+=dot(disp,instanceMatrix[2].xz)/(breadth*breadth);
 return p;
}
`,{sin:p_,cos:m_,PI:h_}=Math,g_=(...e)=>new K(...e);function __(e,t,n){let r=pg(7433),{height:i,slope:a,center:o}=t,s=new Map,c=new J,l=new ol({side:2,vertexColors:!0,roughness:.74}),u;function d(e){let t=Math.floor(e/16);s.has(t)||s.set(t,{positions:[],tints:[]}),u=s.get(t)}function f(e,t,n,r,i=1){u.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z),c.setHex(r).multiplyScalar(i);for(let e of[.78,1,1.12])u.tints.push(c.r*e,c.g*e,c.b*e)}function p(e,t,n,r,i,a=!1){let o=t.clone().sub(e).normalize(),s=g_(0,1,.012).cross(o).normalize(),c=o.clone().cross(s),l,u;for(let o=0;o<=5;o++){let d=o*h_*.4,p=s.clone().multiplyScalar(m_(d)).addScaledVector(c,p_(d)),m=e.clone().addScaledVector(p,n),h=t.clone().addScaledVector(p,r);if(o){let e=a&&p.y>.3?0xddeafa:i;f(l,u,m,e),r&&f(m,u,h,e)}l=m,u=h}}function m(e,t){let n=r()*6.28,[o,s]=a(e,t),c=g_(m_(n),m_(n)*o+p_(n)*s,-p_(n)).normalize(),l=c.clone().cross(g_(0,1,0)).normalize(),u=l.clone().cross(c),d=g_(e,i(e,t)+.065,-t);p(d.clone().addScaledVector(c,-.4),d.clone().addScaledVector(c,.4),.128,.055,4993056);for(let e=0;e<60;e++){let t=e/60,n=e*2.399963,i=u.clone().multiplyScalar(m_(n)).addScaledVector(l,p_(n)),a=i.clone().cross(c),o=.18*Math.sqrt(4*t*(1-t))*(1.2-.61*t),s=d.clone().addScaledVector(c,t*.82-.42).addScaledVector(i,o*.42),p=s.clone().addScaledVector(i,.044+o*.51).addScaledVector(c,.105),m=p.clone().addScaledVector(a,-.051),h=p.clone().addScaledVector(a,.051),g=p.addScaledVector(c,.047).addScaledVector(i,.017),_=i.y>.68&&r()>.54?0xe6f4fd:9723704;f(s,m,g,_,.46+r()*.33),f(s,g,h,_,.69+r()*.46)}}function h(e,t,n){let i=g_(0,1,0),a=i.clone().cross(t).normalize();for(let o=0;o<29;o++){let s=o/29,c=2.4*o+.42*r(),l=e.clone().addScaledVector(t,s*n),u=i.clone().multiplyScalar(m_(c)).addScaledVector(a,p_(c)),d=l.clone().addScaledVector(u,n*(.16+.25*r())).addScaledVector(t,n*.26);f(l,l.clone().addScaledVector(t,n*.058),d,u.y>.35?0xbcd2d5:r()<.45?4217408:1850417)}}for(let[e,i,a,s,c]of n){let n=-a;if(!(Math.abs(e-o(n))>16||n>(t.jump?105:t.LENGTH+16))){d(n);for(let t=0;t<4;t++){let o=t*2.4+n,l=g_(e,i+Math.min(c*.21,2.67)*(.61+r()*.55),a),u=g_(m_(o),-.42+r()*.62,p_(o)).normalize(),d=l.clone().addScaledVector(u,.036*s),f=d.clone().addScaledVector(u,.44+r()*.68);if(p(d,f,.061,.013,5652531,!0),t!==1)for(let e=-1;e<=1;e++){let t=u.clone().applyAxisAngle(g_(0,1,0),e*.54),n=f.clone().addScaledVector(u,-.29*Math.abs(e));if(p(n,n.clone().addScaledVector(t,.59),.039,.002,6374701,!0),h(n,t,.68),e===0)for(let e=0;e<3;e++){let i=n.clone().addScaledVector(t,e*.09);p(i,i.clone().add(g_(.012,-.07-.27*r(),0)),.033,0,0xbad9ef)}}}}}for(let e=0;e<(t.jump?68:t.free?Math.floor((t.LENGTH-t.treeline)/1.76):244);e++){let n=(t.treeline||0)+e*(t.jump?1.46:1.76)+r(),a=o(n)+(e%2?1:-1)*((t.jump?3.25:1.68)+r()*8.6);d(n),e%5==1&&m(a,n);for(let t=0;t<8;t++){let o=r()*6.28,s=a+(r()-.5)*1.3,c=n+(r()-.5)*1.4,l=g_(s,i(s,c)-.016,-c),u=l.clone().add(g_(.22*m_(o),.085+.38*r(),.22*p_(o)));if(e%3){let e=s+.32*m_(o),n=c+.32*p_(o);f(l,l.clone().add(g_(.022,.035,.018)),g_(e,i(e,n)+.017,-n),t%2?6770995:4409132)}else f(l,l.clone().add(g_(.037,.019,.02)),u,t%3?9733206:0xd6e9ed)}if(e%4==0){let e=.105+r()*.193,t=g_(a,i(a,n)+e*.67,-n),o;for(let i=0;i<=7;i++){let s=i*h_*2/7,c=g_(a+e*m_(s),t.y-e*(.21+.21*r()),-n+e*.72*p_(s));if(i){let n=c.clone().add(g_(0,-e*1.32,0)),r=o.clone().add(g_(0,-e*1.32,0));f(t,o,c,0xe0edf8),f(c,o,n,6579306),f(o,r,n,5001819)}o=c}}}let g=[];for(let[t,{positions:n,tints:r}]of s){let i=new ls;i.setAttribute(`position`,new Zo(n,3)),i.setAttribute(`color`,new Zo(r,3)),i.computeVertexNormals();let a=new Ls(i,l);a.receiveShadow=!0,e.add(a),g.push([t*16+8,a])}return(e,t)=>{for(let[n,r]of g)r.visible=t>0&&n-e>=-13&&n-e<(t===2?48:30),r.castShadow=r.visible&&Math.abs(n-e)<21}}var{sin:v_,cos:y_}=Math,b_=pg(945);new cl({vertexColors:!0,side:2});var x_=1387589,S_=0xef2419,C_,w_;function T_(e){if(C_&&(e||w_))return C_;let t=pg(74),n=e?null:new Uint8Array(1638400);for(let e=0;n&&e<n.length;e+=4)n[e]=n[e+1]=128,n[e+2]=n[e+3]=255;return C_=A_(640,640,e=>{for(let r=0;r<4;r++){let i=r%2*320,a=Math.floor(r/2)*320;e.save(),e.translate(i,a),e.beginPath(),e.rect(5,4,310,312),e.clip();let o=new Float32Array(102400),s=[.97,.56,1.12,.86][r];function c(e,t,n,r,i){let a=Math.max(4,Math.floor(e-n)),s=Math.min(316,e+n),c=Math.max(4,Math.floor(t-r)),l=Math.min(316,t+r);for(let u=c;u<l;u++){let c=1-((u-t)/r)**2;for(let t=a;t<s;t++){let r=c-((t-e)/n)**2;if(r<=0)continue;let a=u*320+t,s=i*r,l=Math.max(0,.4-Math.abs(s-o[a]));o[a]=Math.max(o[a],s)+l*l*.625}}}function l(n,r,i,a,o){let s=v_(i),c=y_(i);e.lineCap=`round`,e.strokeStyle=`#17332f`,e.lineWidth=6*o,e.beginPath(),e.moveTo(n,r),e.lineTo(n+a*s,r+a*c),e.stroke();for(let l=0;l<a*.7;l++){let u=l/(a*.7),d=l%2?1:-1,f=n+a*s*u,p=r+a*c*u,m=i+d*(.33+t()*1.13)*(1-.58*u),h=o*(9+21*t()),g=o*(1+2.6*t());e.beginPath(),e.moveTo(f-c*g,p+s*g),e.lineTo(f+h*v_(m),p+h*y_(m)),e.lineTo(f+c*g,p-s*g),e.fillStyle=[`#153f3d`,`#213e34`,`#092e33`,`#315545`,`#204f4a`][Math.floor(t()*5)],e.fill()}}l(160,6,0,278,1);for(let e=0;e<22;e++){let n=e%2?1:-1,i=(e+t()*.6)/22,a=160+7*v_(13*i+r),o=6+247*i,u=n*(.78+t()*.58-.46*i),d=(125+t()*27)*(1-.71*i),f=v_(u)*d,p=y_(u)*d;l(a,o,u,d,.88);for(let e=1;e<7;e++){let r=e/8;l(a+f*r,o+p*r,u+(e%2?-.73:.6)*n,16+28*t(),.66)}let m=(1-.45*i)*s;if(c(a,o+18,m*44,m*46,1.3),t()>.26){let e=.39+.52*t();for(let n=0;n<6;n++){let r=n/6,i=m*(1-.38*r);c(a+f*r*e,o+p*r*e+10,i*(25+12*t()),i*(26+15*t()),.7+.46*t())}}}e.restore();let u=e.getImageData(i,a,320,320),d=u.data;for(let e=3;e<317;e++)for(let r=3;r<317;r++){let s=e*320+r,c=o[s];if(c===0)continue;let l=t()-.5,u=c+.045*v_(r*.29+e*.18)+.08*l,f=s*4;if(u<.18){for(let e=0;e<3;e++)d[f+e]*=.68;continue}let p=(o[s-1]-o[s+1])*11,m=(o[s-320]-o[s+320])*11;if(n){let t=((a+e)*320*2+i+r)*4,o=127/Math.sqrt(1+p*p+m*m);n[t]=128+p*o,n[t+1]=128-m*o,n[t+2]=128+o}let h=(.42+p*.35-m*.71)/Math.sqrt(.36+p*p+m*m),g=Math.max(0,Math.min(1,.41+.29*h+.36*Math.min(1,u)+.11*l));d[f]=102+151*g,d[f+1]=137+116*g,d[f+2]=174+81*g,d[f+3]=255}e.putImageData(u,i,a)}},!0),C_.anisotropy=2,n&&(w_=new Zs(n,640,640),w_.flipY=!0,w_.generateMipmaps=!0,w_.minFilter=$n,w_.magFilter=Zn,w_.needsUpdate=!0),C_}function E_(e,t,n){let r=new cl({map:T_(n),normalMap:n?null:w_,normalScale:new G(.47,.47),alphaTest:.34,side:2,vertexColors:!0}),i=new ll({depthPacking:mi,map:r.map,alphaTest:r.alphaTest,side:2});function a(e){e.uniforms.pineTime=t,e.vertexShader=f_+e.vertexShader.replace(`#include <begin_vertex>`,`
 #include <begin_vertex>

 float tint;
 transformed=windBough(transformed,tint);
 #ifdef USE_COLOR
 vColor.rgb*=tint;
 #endif
 `)}return i.customProgramCacheKey=()=>`fir-snow-shadow`,i.onBeforeCompile=a,r.customProgramCacheKey=()=>`fir-snow-drift`,r.onBeforeCompile=t=>{t.uniforms.clearance=e,a(t),t.fragmentShader=fg+`
uniform float clearance;
`+t.fragmentShader.replace(`#include <alphatest_fragment>`,`
   // Leave a clear sight line between camera and skier after a near miss.
   // Fade only the twigs in the actual sightline. The previous near-plane
   // cut removed complete boughs at the edges of the frame while turning.
   float d=vViewPosition.z;
   float corridor=clearance>0.?clearance+.52:5.8;
   if(d<corridor+1.){
    float centre=length(vViewPosition.xy*vec2(.94,1.05));
    float visibility=max(smoothstep(.10*d+.14,.29*d+.38,centre),smoothstep(corridor-.85,corridor+.8,d));
    if(visibility<fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))))discard;
   }
   #include <alphatest_fragment>
   if(diffuseColor.b>.19){
     float grain=d<16.?valueNoise(vMapUv*401.):.5;
     float frost=1.-smoothstep(3.,14.,vViewPosition.z);
     float up=abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y);
     diffuseColor.rgb*=.79+.24*smoothstep(.10,.74,up);
     diffuseColor.rgb*=1.+frost*((grain-.5)*.16+.14*smoothstep(.84,.98,grain));
   }
  `)},{leaves:r,depth:i}}function D_(e,t=!1,n=!1){let r=[],i=[],a=[],o=[],s=[],c=[],l=pg(e?824:121),u=e?t?n?18:14:24:t?n?30:36:76,d=new ls;for(let n=0;n<u;n++){let d=n/u,f=2.39996*n+.67*l(),p=e?1:2,m=(1-.86*d)*(.206+.099*l()),h=Math.floor(n/5),g=.198+.805*(e?d:(h*5+n%5*.57+l()*.68)/u),_=(.079+.045*l())*(1-.76*d)+.012,v=e?.98:(t?.65:.49)+.18*l(),y=Math.floor(l()*4),b=[1,.9,1.13,.96][y],x=(l()-.5)*m*.32,S=(l()-.5)*.34,C=.7+.29*l(),w=e||t||n%3!=0?1:2,T=2*w+1;for(let e=0;e<=p;e++)for(let t=-w;t<=w;t++){let l=t/w,u=e/p,h=l*m*v*(.43+.72*u)+x*u*u,E=m*u,D=m*(.21+.074*v_(n*6.8)),O=.095*m*(1-l*l)*v_(u*3.14),k=m*(.088+.035*v_(n))*u*u*u,A=g+O+k-_*u*(.7+.3*u)*b-Math.abs(l)**1.5*D*(.36+.77*u)+h*S;c.push(u,[.78,1,.52,.92][y]);let j=r.length/3;r.push(y_(f)*E-v_(f)*h,A,v_(f)*E+y_(f)*h),s.push(y_(f)*m*.64,g-_*.63,v_(f)*m*.64),i.push(((l+1)/2+y%2)/2,1-(u+Math.floor(y/2))/2);let M=C*(.31+.8*u+.21*d+.18*(1-l*l));o.push(M*.93,M,M*1.04),e>0&&t>-w&&a.push(j-T-1,j-1,j,j-T-1,j,j-T)}}return d.setAttribute(`position`,new Zo(r,3)),d.setAttribute(`uv`,new Zo(i,2)),d.setAttribute(`color`,new Zo(o,3)),d.setAttribute(`shootFlex`,new Zo(c,2)),d.setAttribute(`shootCenter`,new Zo(s,3)),d.setIndex(a),d.computeVertexNormals(),d}function O_(e){let t=new Kc(1,e?4:5),n=t.attributes.position;t.setAttribute(`capDir`,n.clone());for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=C((r-.16)*1.9),o=(v_(t*7+i*4+r)*.155+.082*y_(i*9+r*13))*(1-.9*a);n.setXYZ(e,t*(1+o),Math.min(.92,r*(.92+o)+.055*t*(1-a)),i*(1+o))}return t.computeVertexNormals(),t}function k_(e,t,n=d,r=Jg(n)){let{height:i,center:a,width:o,obstacles:s}=n,c=[],l=[],u=[],f=(e,t,n,r,a,o=b_()*6,s=i(t,n),c=r)=>e.push([t,s,-n,r,a,c,o]);if(!n.endless)for(let[e,t,n,r,a]of s)if(n===`pine`){let n=t%3!=0;f(c,e,t,n?r/.042:a,n?a*3.4:a)}else f(u,e,t,r,a,0,i(e,t)-.16);if(!n.endless)for(let e of[-1,1]){for(let t=0;t<99;t++){let r=n.free?n.treeline+b_()*(n.LENGTH+46-n.treeline):b_()*478-8,i=a(r)+e*(o(r)+2+b_()*11),s=3+b_()*9;t%7==0?f(u,i,r,s*.36,s*.28):t%3==1?f(c,i,r,s*3.6,s*9):f(c,i,r,s*1.22,s*2.06)}for(let t=0;t<272;t++){let t=n.free?n.treeline+b_()*(n.LENGTH+46-n.treeline):b_()*480-5,r=4+b_()*12;f(l,a(t)+e*(o(t)+12+b_()*61),t,r*2.65,r*6)}}for(let[e,t,r]of n.free?[]:n.jump?[[-11,6,86],[14,11,94],[-18,34,76],[18,62,76],[-12,94,91]]:[[-13,8,89],[15,16,106],[-19,63,85],[18,165,98],[-18,197,86]])(n.jump||Math.abs(e-a(t))>o(t)+1)&&f(c,e,t,r*.38,r);let p=[],m=new io,h=new ll({depthPacking:mi});function g(t,r,i,a=!0,o=0,s=n.free?Math.ceil((n.LENGTH+70)/44):12){if(!n.endless)for(let n=o;n<s;n++){let o=t.filter(e=>Math.floor((-e[2]+10)/44)===n);if(!o.length)continue;let s=new lc(r,i,o.length);o.forEach(([e,t,n,r,i,a,o],c)=>{m.position.set(e,t,n),m.rotation.y=o,m.scale.set(r,i,a),m.updateMatrix(),s.setMatrixAt(c,m.matrix)}),i===b&&a&&(s.customDepthMaterial=x),r.attributes.capDir&&(s.customDepthMaterial=h),s.castShadow=a,s.receiveShadow=a,e.add(s),p.push([n*44+12,s,a])}}let _={value:0},v={value:0},y=n.endless&&n.treeline===1/0,{leaves:b,depth:x}=y?{}:E_(_,v,t),S=new cl;S.customProgramCacheKey=()=>`fir-bark`,S.onBeforeCompile=e=>{e.uniforms.clearance=_,e.vertexShader=`varying vec2 barkUv;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      barkUv=vec2(uv.x, position.y * (length(instanceMatrix[1].xyz)>36.?3.6:1.));
    `),e.fragmentShader=fg+`
uniform float clearance;varying vec2 barkUv;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
     if(vViewPosition.z<clearance && length(vViewPosition.xy)<.14*vViewPosition.z+.48)discard;
     #include <color_fragment>
     float flakes=valueNoise(barkUv*vec2(13.,62.));
     vec2 grain=vec2(barkUv.x*44.+1.13*flakes,barkUv.y*19.+1.26*flakes);
     float grooves=.75*valueNoise(grain)+.25*valueNoise(grain*3.);
     vec3 bark=mix(vec3(.027,.019,.017),vec3(.21,.117,.064),grooves*grooves+.26*flakes);
     // Raised, flaking plates separated by deep longitudinal cracks.
     vec2 plate=grain*vec2(.57,1.15)+vec2(.25*grooves,flakes*.64);
     // Offset the plates and weather their edges with a fine lichen fleck.
     float fleck = valueNoise(plate*5.);
     plate += vec2(.22,.38)*(fleck-.5);
     plate.y+=hash12(vec2(0.,floor(plate.x)));
     vec2 split=.5-abs(fract(plate)-.5);
     float relief=smoothstep(.009,.148,min(split.x,split.y*3.7)+.12*(flakes-.5));
     bark*=.42+.62*relief+.22*fleck;
     bark=mix(bark,vec3(.14,.15,.105),.63*smoothstep(.64,.89,.5*fleck+.5*flakes)*relief);
     float coating=1.-smoothstep(.0,.026,barkUv.y-.018*flakes-.008*grooves+.01);
     // Wind deposits rime in discontinuous patches on the exposed face.
     float windward = smoothstep(-.72,.86,inverseTransformDirection(normalize(vNormal),viewMatrix).x);
     float rime = .74*flakes + .18*grooves + .08*fleck + .21*windward;
     coating=max(coating,smoothstep(.77,.99,rime)*(.39+.61*relief));
     diffuseColor.rgb=mix(bark*mix(1.,.53,smoothstep(.1,.24,barkUv.y)),vec3(.69,.81,.95),coating*.86);
    `)};let C=new qc([new G(.05,-.064),new G(.042,.01),new G(.029,.089),new G(.009,.93)],t?7:10),w=new Uc(.01,.029,.98,5,1,!0).translate(0,.425,0);n.endless||(g(c,D_(!1,t,n.jump),b),g(c,C,S),g(l,D_(!0,t),b,!1),g(l,w,S,!1));let T=new cl({side:2}),E=new Zs(r.pixels,r.N,r.N*r.slots,br);E.magFilter=E.minFilter=Zn,E.needsUpdate=!0;function D(e){e.uniforms.caps={value:r.centres},e.uniforms.capMap={value:E},e.vertexShader=`
      attribute vec3 capDir;
      uniform vec4 caps[${r.slots}];
      uniform sampler2D capMap;
      varying vec3 local, capUV, capNormal;
      varying vec2 mineralOffset;
    `+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      local = position;
      // Smooth the snow independently of the rock's fractured face normals.
      vec3 axes = vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),
                       dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),
                       dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz));
      capNormal = normalMatrix * mat3(instanceMatrix) * (capDir / axes);
      mineralOffset = instanceMatrix[3].xz * .79;
      capUV = vec3(0.);
      if (caps[0].w > 0. && capDir.y > .05) {
        for(int i=0; i<${r.slots}; i++){
          vec2 delta = instanceMatrix[3].xz - caps[i].xy;
          if(caps[i].w > 0. && dot(delta,delta) < .000001) {
            vec2 dir = (mat3(instanceMatrix)*capDir).xz / length(instanceMatrix[0].xyz);
            vec2 uv = .5 + .5*dir/(1.+capDir.y);
            capUV = vec3(uv.x, (uv.y+caps[i].z)/${r.slots}.0, 1.);
            vec2 snow = texture2D(capMap, capUV.xy).rg;
            float h = instanceMatrix[1].y;
            float depth = min(.16, .16/h)*smoothstep(.22,.57,capDir.y);
            transformed.y += (.22*snow.g-snow.r)*depth;
          }
        }
      }
    `)}if(h.onBeforeCompile=D,T.onBeforeCompile=e=>{e.uniforms.clearance=_,D(e),e.fragmentShader=fg+`
uniform float clearance; uniform sampler2D capMap; varying vec3 local, capUV, capNormal; varying vec2 mineralOffset;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    if(vViewPosition.z<clearance-(capUV.z>.5?1.2:0.) && length(vViewPosition.xy)<.14*vViewPosition.z+.48)discard;
    // Offset each stone's strata in a stable object-space chart. Broad
    // folding and fine quartz lines share the same warped coordinates.
    vec2 uv = vec2(local.x + .54*local.z, local.y + .22*local.z - .18*local.x) * 6. + mineralOffset;
    float fold = fb3(uv * .78);
    vec2 band = uv * vec2(.72,2.1) + vec2(.38,1.18)*fold;
    float veins = fb(band);
    float grain = fb3(uv * 9.4);
    float seam = abs(fract(band.y * .49 + .32*veins + .1*grain)-.5);
    float detail = 1.-smoothstep(.12,.55,fwidth(band.y));
    float quartz = (1.-smoothstep(.004,.049,seam))*detail*smoothstep(.32,.71,fold);
    vec3 cliff = mix(vec3(.023,.029,.038),vec3(.23,.216,.20),veins*veins+.22*grain);
    cliff += vec3(.16,.172,.185)*quartz;
    float snowline = local.y - .33 + .39*(fold-.5) + .19*(veins-.5) + .088*(grain-.5);
    float coat = smoothstep(-.027,.031,snowline);
    vec2 cut = vec2(0.);
    if(capUV.z>.99) cut=texture2D(capMap,capUV.xy).rg;
    float scrape = smoothstep(.52,.82,cut.r + (veins-.48)*.82);
    coat *= 1.-scrape;
    // Blue occlusion under the snow shelf, a sunlit roll over its lip,
    // and a cooler denser layer wherever the rider compressed the cap.
    cliff *= .65 + .35*smoothstep(.0,.12,abs(snowline));
    vec3 snow = mix(vec3(.54,.70,.88),vec3(.9,.95,1.),smoothstep(0.,.21,snowline));
    snow *= 1. + .12*(grain-.5) + .08*(fold-.5) + .12*cut.g;
    snow = mix(snow,vec3(.39,.59,.79),cut.r);
    diffuseColor.rgb = mix(cliff*(1.-.28*scrape),snow,coat);
  `).replace(`#include <normal_fragment_begin>`,`
    #include <normal_fragment_begin>
    normal = normalize(mix(normal,normalize(capNormal),coat * .89));
  `)},n.endless||g(u,O_(t),T),n.endless){function a(t,n,r){let i=new lc(t,n,r);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,n===b&&(i.customDepthMaterial=x),t.attributes.capDir&&(i.customDepthMaterial=h),e.add(i),i}let o=[a(O_(t),T,480)],s=y?[]:[a(D_(!1,t),b,320),a(C,S,320)],c=y?[]:[a(D_(!0,t),b,520),a(w,S,520)];for(let e of c)e.castShadow=!1;let l=[...o,...s,...c],u;return(e,t,a,d,f)=>{v.value=a,_.value=t,r.flush()&&(E.needsUpdate=!0);let p=Math.round(f/21)*21,h=Math.round(e/21)*21,g=p+`/`+h;if(u!==g){u=g;for(let e of l)e.count=0;for(let e=Math.floor((p-175)/168);e<=Math.floor((p+175)/168);e++)for(let t=Math.floor((h-54)/168);t<=Math.floor((h+205)/168);t++)for(let[r,a,l,u,d]of n.chunk(e,t).obstacles){let e=Math.hypot(r-p,a-h);if(a<h-38||e>165)continue;m.position.set(r,i(r,a)-(l===`rock`?.16:0),-a),m.rotation.y=r*.73+a*.31,l===`rock`?m.scale.set(u,d,u):m.scale.set(u/.042,d*3.4,u/.042),m.updateMatrix();let t=l===`rock`?o:e<70?s:c;for(let e of t)e.count<e.instanceMatrix.count&&e.setMatrixAt(e.count++,m.matrix)}for(let e of l)e.instanceMatrix.needsUpdate=!0}}}let O=__(e,n,c);return(e,n=0,i=0,a=1)=>{O(e,a),v.value=i,_.value=n,r.flush()&&(E.needsUpdate=!0);for(let[n,r,i]of p)r.visible=n-e>-37&&n-e<(t?110:145),r.castShadow=i&&Math.abs(n-e)<53}}function A_(e,t,n,r=!1){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`,{willReadFrequently:r}),e,t);let a=new Rc(i);return a.colorSpace=hi,a.anisotropy=8,a}function j_(e){let t=new cl({color:0xfefefe}),n=new cl({color:x_}),r=new cl({color:S_});function i(t,n,r,i,a){let o=new Ls(t,n);return o.position.set(r,i,-a),o.castShadow=!0,e.add(o),o}let a=A_(440,320,(e,t,n)=>{e.fillStyle=`#de162b`,e.fillRect(0,0,t,n),e.fillStyle=`#fff`,e.fillRect(120,0,80,n),e.fillRect(0,120,t,80),e.fillStyle=`#032757`,e.fillRect(140,0,40,n),e.fillRect(0,140,t,40),e.fillStyle=`#ece3cd`,e.fillRect(0,0,13,n),e.strokeStyle=`rgba(48,22,19,.38)`,e.lineWidth=2,e.setLineDash([5,3]),e.strokeRect(8,6,t-15,n-12),e.fillStyle=`rgba(40,19,28,.08)`;for(let r=0;r<t;r+=4)e.fillRect(r,0,1,n);for(let r=0;r<n;r+=4)e.fillRect(0,r,t,1)}),o=[];for(let s of[-1,1]){let c=s*10.35,l=8.5,u=N(c,l);i(new Uc(.041,.063,4.45,10),n,c,u+2.18,l),i(new Uc(.064,.068,1.32,10),r,c,u+.54,l),i(new Yc(.078),t,c,u+4.42,l);for(let e of[-.69,.69])i(new Uc(.064,.064,.067,10),t,c,u+3.59+e,l);o.push(u_(e,c-.035,u+3.59,l,2.14,1.56,{map:a}));let d=k+10.35*s,f=N(k,420);i(new Hc(.75,13,.95),r,d,f+2.1,420);for(let e=0;e<3;e++)i(new Hc(.78,.4,1),t,d,f+1.6+e*.78,420)}let s=A_(2048,256,(e,t,n)=>{e.fillStyle=`#f43424`,e.fillRect(0,0,t,n),e.fillStyle=`white`,e.font=`italic 900 215px Arial`,e.textAlign=`center`,e.fillText(`결승`,t/2,210);for(let n=0;n<10;n++)for(let r=0;r<4;r++)e.fillStyle=(n+r)%2?`white`:`#0a2236`,e.fillRect(n*64,r*64,64,64),e.fillRect(t-(n+1)*64,r*64,64,64)});return i(new Hc(21.5,2.68,1.05),new Ts({map:s}),k,N(k,420)+7.5,420),e=>{for(let t of o)t(e)}}function M_(e){let t=e.clone(),n=Object.fromEntries(t.children.map(e=>[e.name,e])),{torso:r,head:i}=n,a={};function o(e,t,n,r,i){let o=new io;o.name=e+`Anchor`,o.position.set(n,r,i),t.add(o),a[e]=o}for(let e of[`L`,`R`]){let t=e===`L`?-1:1,i=n[`shin`+e],a=n[`boot`+e];i.add(a),delete n[`boot`+e],o(`ankle`+e,a,t*.085,.162,0),o(`knee`+e,i,t*.085,.362,-.035),o(`hip`+e,r,t*.082,.693,.011),o(`shoulder`+e,r,t*.206,1.146,.002),o(`elbow`+e,n[`arm`+e],t*.211,.904,.031),o(`wrist`+e,n[`forearm`+e],t*.185,.666,.058)}o(`head`,i,0,0,0),o(`neck`,r,0,1.3,-.022);let s=new K(0,.162,0),c=new Va(0,0,0,`ZXY`),l=new ca,u=new ca,d=Object.values(n).filter(e=>e!==n.ski).map(e=>({body:e,offset:e.position.clone().sub(s),q:e.quaternion.clone().normalize()})),f=[t.getObjectByName(`bootL`),t.getObjectByName(`bootR`)];function p(e,t,r,a){t=sa.clamp(t,0,1),a=sa.clamp(a,0,1),n.ski.position.set(0,0,0),n.ski.quaternion.identity(),n.ski.scale.setScalar(1),l.setFromEuler(c.set(-t*.107-a*.125,0,-e*.38,`ZXY`));for(let{body:e,offset:t,q:n}of d)e.scale.setScalar(1),e.position.copy(t).applyQuaternion(l).add(s),e.quaternion.multiplyQuaternions(l,n);for(let e of f)e.quaternion.copy(e.parent.quaternion).invert(),e.position.copy(e.parent.position).negate().applyQuaternion(e.quaternion);u.setFromEuler(c.set(t*.085+.018*Math.sin(r*3)-a*.14,-e*.28,e*.13,`XYZ`)),i.quaternion.multiply(u)}return{root:t,pose:p,parts:n,joints:a}}var N_=`// Mould parting lines, directional steel scuffs and their raised lips.
// Adapted from glsl-studies wear/01_directional_scuff_scratches.
vec2 planeUV=vec2(mould.x+.16*mould.z,mould.z*.72+mould.y);
float grit=valueNoise(planeUV*154.);
float relief=fb3(planeUV*38.);
float seam=1.-smoothstep(.001,.0055,abs(mould.x));
float channel=planeUV.x+.005*sin(7.*planeUV.y);
float row=floor(channel*84.);
float dx=fract(channel*84.)-hash12(vec2(row,33.));
float score=exp(-dx*dx*89.)-.44*exp(-pow(abs(abs(dx)-.169),2.)*121.);
float groove=score*smoothstep(.38,.67,valueNoise(vec2(row,planeUV.y*3.)));
float scuff=smoothstep(.6,.84,.73*relief+.27*grit)*wear;
float metal=max(step(.5,vPbr.y),max(-vPbr.z,0.));
float nick=groove*metal;
float skin=max(vPbr.z,0.);
diffuseColor.rgb*=1.-nick*.46+skin*(.13*seam+.09*(grit-.5));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.56,.41),scuff*.21*skin);
float upness=clamp(inverseTransformDirection(normalize(vNormal),viewMatrix).y,0.,1.);
float load=smoothstep(.25,.91,relief*.76+grit*.24)*frostLoad*(.31+.87*upness+.32*metal);
float frozen=smoothstep(.23,.57,load);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.89,.98)*(.8+.26*grit),frozen);
`;function P_(e){let t=new Map,n=new Map,r=e.clone();return F_(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function F_(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)F_(e.children[r],t.children[r],n)}var I_=class extends Bl{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new U_(e)}),this.register(function(e){return new W_(e)}),this.register(function(e){return new G_(e)}),this.register(function(e){return new e1(e)}),this.register(function(e){return new t1(e)}),this.register(function(e){return new n1(e)}),this.register(function(e){return new q_(e)}),this.register(function(e){return new J_(e)}),this.register(function(e){return new Y_(e)}),this.register(function(e){return new X_(e)}),this.register(function(e){return new H_(e)}),this.register(function(e){return new Z_(e)}),this.register(function(e){return new K_(e)}),this.register(function(e){return new $_(e)}),this.register(function(e){return new Q_(e)}),this.register(function(e){return new B_(e)}),this.register(function(e){return new r1(e,z_.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new r1(e,z_.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new i1(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=mu.extractUrlBase(e);a=mu.resolveURL(t,this.path)}else a=mu.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ul(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===a1){try{a[z_.KHR_BINARY_GLTF]=new c1(e)}catch(e){r&&r(e);return}i=JSON.parse(a[z_.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new P1(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case z_.KHR_MATERIALS_UNLIT:a[t]=new V_;break;case z_.KHR_DRACO_MESH_COMPRESSION:a[t]=new l1(i,this.dracoLoader);break;case z_.KHR_TEXTURE_TRANSFORM:a[t]=new u1;break;case z_.KHR_MESH_QUANTIZATION:a[t]=new d1;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function L_(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function R_(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var z_={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},B_=class{constructor(e){this.parser=e,this.name=z_.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gi);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new pu(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new uu(s),o.distance=c;break;case`spot`:o=new cu(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),E1(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},V_=class{constructor(){this.name=z_.KHR_MATERIALS_UNLIT}getMaterialType(){return Ts}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gi),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,hi))}return Promise.all(r)}},H_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},U_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new G(e,e)}return Promise.all(r)}},W_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},G_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_DISPERSION}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},K_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},q_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_SHEEN}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,hi)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},J_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Y_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_VOLUME}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],gi),Promise.all(r)}},X_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_IOR}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Z_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_SPECULAR}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],gi),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,hi)),Promise.all(r)}},Q_=class{constructor(e){this.parser=e,this.name=z_.EXT_MATERIALS_BUMP}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},$_=class{constructor(e){this.parser=e,this.name=z_.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return R_(this.parser,e,this.name)===null?null:sl}extendMaterialParams(e,t){let n=R_(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},e1=class{constructor(e){this.parser=e,this.name=z_.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},t1=class{constructor(e){this.parser=e,this.name=z_.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},n1=class{constructor(e){this.parser=e,this.name=z_.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},r1=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},i1=class{constructor(e){this.name=z_.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==h1.TRIANGLES&&e.mode!==h1.TRIANGLE_STRIP&&e.mode!==h1.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new K,a=new ca,s=new K(1,1,1),c=new lc(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new tc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ls,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new tc(t.array,t.itemSize,t.normalized))}io.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},a1=`glTF`,o1=12,s1={JSON:0x4e4f534a,BIN:5130562},c1=class{constructor(e){this.name=z_.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,o1),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==a1)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-o1,i=new DataView(e,o1),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===s1.JSON){let r=new Uint8Array(e,o1+a,t);this.content=n.decode(r)}else if(r===s1.BIN){let n=o1+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},l1=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=z_.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=b1[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=b1[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=g1[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gi,n)})})}},u1=class{constructor(){this.name=z_.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},d1=class{constructor(){this.name=z_.KHR_MESH_QUANTIZATION}},f1=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},p1=new ca,m1=class extends f1{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return p1.fromArray(i).normalize().toArray(i),i}},h1={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},g1={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_1={9728:Jn,9729:Zn,9984:Yn,9985:Qn,9986:Xn,9987:$n},v1={33071:Kn,33648:qn,10497:Gn},y1={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},b1={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},x1={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},S1={CUBICSPLINE:void 0,LINEAR:oi,STEP:ai},C1={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function w1(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ol({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function T1(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function E1(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function D1(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function O1(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function k1(e){let t,n=e.extensions&&e.extensions[z_.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+A1(n.attributes):e.indices+`:`+A1(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+A1(e.targets[n]);return t}function A1(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function j1(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function M1(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var N1=new q,P1=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Kl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new gu(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ul(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return T1(i,a,r),E1(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[z_.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(mu.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=y1[r.type],t=g1[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Jo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=y1[r.type],o=g1[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new us(f,u/s),t.cache.add(n,c)),p=new ps(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Jo(f,a,d);if(r.sparse!==void 0){let t=y1.SCALAR,n=g1[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Jo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=_1[n.magFilter]||1006,t.minFilter=_1[n.minFilter]||1008,t.wrapS=v1[n.wrapS]||1e3,t.wrapT=v1[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Ea(e);t.needsUpdate=!0,n(t)}),t.load(mu.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),E1(e,a),e.userData.mimeType=a.mimeType||M1(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[z_.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[z_.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[z_.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ac,ys.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new gc,ys.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ol}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[z_.KHR_MATERIALS_UNLIT]){let e=r[z_.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gi),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,hi)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||C1.OPAQUE;if(l===C1.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===C1.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Ts&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new G(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Ts&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Ts){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],gi)}return i.emissiveTexture!==void 0&&a!==Ts&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,hi)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),E1(n,i),t.associations.set(n,{materials:e}),i.extensions&&T1(r,n,i),n})}createUniqueName(e){let t=Mu.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[z_.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return I1(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=k1(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[z_.KHR_DRACO_MESH_COMPRESSION]?i(o):I1(new ls,o,t),o.mode===h1.TRIANGLE_STRIP?e=e.then(e=>zg(e,1)):o.mode===h1.TRIANGLE_FAN&&(e=e.then(e=>zg(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?w1(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===h1.TRIANGLES||u.mode===h1.TRIANGLE_STRIP||u.mode===h1.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Ys(l,f):new Ls(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===h1.LINES)d=new Oc(l,f);else if(u.mode===h1.LINE_STRIP)d=new wc(l,f);else if(u.mode===h1.LINE_LOOP)d=new kc(l,f);else if(u.mode===h1.POINTS)d=new Fc(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&O1(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),E1(d,i),u.extensions&&T1(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&T1(r,c[0],i),c[0];let l=new ao;i.extensions&&T1(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ou(sa.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new du(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),E1(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new q;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ec(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Pl(i,void 0,l);return E1(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,N1)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new K().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Xs:t.length>1?new ao:t.length===1?t[0]:new io,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),E1(o,i),i.extensions&&T1(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ao;n.name&&(i.name=r.createUniqueName(n.name)),E1(i,n),n.extensions&&T1(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(P_(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof ys||e instanceof Ea)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}x1[i.path]===x1.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(x1[i.path]){case x1.weights:l=kl;break;case x1.rotation:l=jl;break;case x1.translation:case x1.scale:l=Nl;break;default:l=n.itemSize===1?kl:Nl}let u=r.interpolation===void 0?oi:S1[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+x1[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=j1(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof jl?m1:f1)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function F1(e,t,n){let r=t.attributes,i=new Ao;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new K(t[0],t[1],t[2]),new K(a[0],a[1],a[2])),e.normalized){let t=j1(g1[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new K,t=new K;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=j1(g1[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ts;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function I1(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=b1[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ga.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ga.workingColorSpace}" not supported.`),E1(e,t),F1(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:D1(e,t.targets,n)})}var L1=new I_,R1=L1.loadAsync(`lykt.glb`),z1=[`modern`,`vintage`,`alpine`,`classic`,`retro`],[{scene:B1},...V1]=await Promise.all([R1,...z1.map(e=>L1.loadAsync((e===`modern`?`hopper`:e)+`.glb`))]),H1=V1.map(({scene:e})=>e);for(let e of H1)for(let t of e.children){let e=t.children.filter(e=>e.isMesh&&!e.material.map&&e.material.name!==`Aurora`),n=e.map(({geometry:e,material:t})=>{let n=new ls;n.setIndex(e.index),n.setAttribute(`normal`,e.attributes.normal),n.setAttribute(`position`,e.attributes.position);let r=e.attributes.position.count,i=new Jo(new Float32Array(r*3),3),a=new Jo(new Float32Array(r*3),3),o=e.attributes.color,s=t.name===`Rubber`?1:t.name===`Twin`?-1:0,c=s?new J(1,1,1):t.color;for(let e=0;e<r;e++)i.setXYZ(e,c.r*(o?.getX(e)??1),c.g*(o?.getY(e)??1),c.b*(o?.getZ(e)??1)),a.setXYZ(e,t.roughness,t.metalness,+s);return n.setAttribute(`color`,i),n.setAttribute(`pbr`,a),n});t.remove(...e);let r=new Ls(Lg(n),new ol({vertexColors:!0}));r.name=t.name+`Surface`,r.material.name=`Finish`,t.add(r)}function U1(e,t,n){let r=new ol({vertexColors:!0});return r.customProgramCacheKey=()=>`molded-rubber`,r.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.uniforms.rubber={value:e},r.uniforms.deck={value:t},r.vertexShader=`attribute vec3 pbr; varying vec3 vPbr,mould;
`+r.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vPbr = pbr; mould=position;`),r.fragmentShader=fg+`uniform vec3 rubber,deck,daylight,weather; uniform float wear,frostLoad,night; uniform vec3 trees[6]; varying vec3 vPbr,mould;
`+r.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
        diffuseColor.rgb *= vPbr.z<0.?deck:mix(vec3(1.), rubber, vPbr.z);
        ${N_}`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=clamp(mix(vPbr.x+.14*nick+.2*scuff-.13*load,.84,frozen),.085,1.);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vPbr.y*(1.-frozen);`).replace(`#include <opaque_fragment>`,`
        vec3 eye = normalize(vViewPosition);
        float rim = pow(1.0 - saturate(dot(eye,normal)), 4.0);
        float h = inverseTransformDirection(reflect(-eye,normal),viewMatrix).y;
        vec3 snow = vec3(.78,.88,1.);
        vec3 sky = mix(vec3(.96,.97,1.),vec3(.14,.41,.92),smoothstep(.1,.8,h));
        vec3 landscape = mix(snow,sky,smoothstep(-.1,.2,h));
        vec3 rayDir=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
        float forest=0.;
        for(int i=0;i<6;i++){
          vec3 tree=trees[i];
          float a=length(normalize(rayDir.xz)-tree.xy);
          forest=max(forest,1.-smoothstep(.012,tree.z,a));
        }
        landscape*=1.-.74*forest*smoothstep(-.28,.1,h)*(1.-smoothstep(.55,.92,h));
        landscape=mix(landscape,vec3(.67,.76,.87),weather.x*.44);
        landscape*=mix(vec3(1.),vec3(1.16,.63,.42),max(weather.y,0.)*.65);
        landscape+=vec3(1.,.83,.64)*pow(max(0.,dot(daylight,rayDir)),88.)*(1.-weather.x);
        landscape*=mix(vec3(1.),vec3(.136,.205,.34),max(night,-weather.y*.64));
        vec3 coat = landscape * (.012+.24*rim);
        coat += vec3(1.,.95,.91)*(.05*smoothstep(.07,.21,h)*(1.-smoothstep(.21,.44,h)));
        outgoingLight += (coat+.068*rubber*(1.-.85*night))*max(0.,vPbr.z);
        outgoingLight += landscape*.07*max(0.,-vPbr.z);
        outgoingLight += landscape * (.31+.24*rim)*step(.6,vPbr.y)*(1.-frozen);
        #include <opaque_fragment>
      `)},r}function W1(e){e.customProgramCacheKey=()=>`aurora`,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 mirror = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float h = mirror.y;
      float peaks = .10+.034*sin(mirror.x*18.0)+.019*cos(mirror.x*37.0);
      vec3 landscape = mix(vec3(.78,.88,1.),vec3(.14,.41,.92),smoothstep(.1,.8,h));
      landscape *= mix(.13,1.0,smoothstep(.0,.03,abs(h-peaks)-.085));
      outgoingLight += mix(vec3(1.,.14,.01),vec3(1.,.72,.13),smoothstep(.1,.35,h))*landscape*.8;
      outgoingLight += vec3(.95,.86,.64)*smoothstep(.63,.83,h);
      #include <opaque_fragment>
    `)}}function G1(e,t){let n=M_(e),{root:r}=n;return r.traverse(e=>{e.isMesh&&(e.material.name===`Finish`&&(e.material=t),e.material.name===`Aurora`&&W1(e.material),e.material.map&&(e.material.map.anisotropy=8),e.receiveShadow=!0,e.castShadow=e.material===t)}),n}function K1(e,t){let n=new ao,r={},i={},a=e.bounceTint.value.set(`#f32418`),o=new J,s={wear:{value:0},frostLoad:{value:0},trees:{value:Array.from({length:6},()=>new K(0,0,.1))},night:e.night,weather:e.weather,daylight:e.daylight},c=t.obstacles.filter(e=>e[2]===`pine`),l=U1(a,o,s);function u(n,r,i){let a=0;for(let e=0;e<240;e+=5){let t=r[n.tick-1-e];t&&!t.air&&(a+=Math.exp(-e/110)*((t.sink||0)*.44+.018*Math.abs(t.lean)+.044*t.shock))}s.frostLoad.value=Math.min(.92,.76*a+.16*e.weather.value.z+(n.status===`crash`?.7*Math.min(1,i):0));let o=e=>(e[0]-n.x)**2+(e[1]-n.s)**2,l=t.endless?t.trees:c;l.sort((e,t)=>o(e)-o(t)),l.slice(0,6).forEach((e,t)=>{let r=Math.max(.01,Math.sqrt(o(e)));s.trees.value[t].set((e[0]-n.x)/r,(n.s-e[1])/r,Math.min(.72,.058+e[4]*.31/r))})}let d=[],f=B1.clone(),p=new io;f.add(p),p.position.set(0,.071*.08,-.02432),f.visible=!1,f.traverse(e=>{e.isMesh&&(e.receiveShadow=!0)});let m,h=[0,0,0,0];function g(e=0,t=0,n=0,r=0){h[0]=e,h[1]=t,h[2]=n,h[3]=r,m.pose(e,t,n,r)}function _(e){s.wear.value=e===`modern`?0:e===`vintage`?1:.47,o.set(e===`nineties`?`#a71023`:e===`gold`?`#1246cb`:`#ffbf0e`);let t=Math.max(0,z1.indexOf(e===`nineties`||e===`gold`?`retro`:e));if(m&&d[t]===m)return;m&&n.remove(m.root),m=d[t]??=G1(H1[t],l),n.add(m.root),m.parts.head.add(f);let a=[1,1,.99,.98,.885][t];f.scale.setScalar(a/.08),f.position.set(0,t===3?.031:0,t===3?.008:0),f.rotation.x=[0,0,.046,-.04,.179][t],Object.assign(r,m.parts),Object.assign(i,m.joints),m.pose(...h)}function v(e){a.set(e)}return _(`modern`),{root:n,pose:g,polish:u,setColor:v,setType:_,parts:r,joints:i,band:f,emitter:p}}function q1(e){let t=[],n=[],r=0xc69460,i=0xe7bc86,a=4467227,o=0xc52117;function s(e,t){let r=e.index?e.toNonIndexed():e,i=new J(t),a=new Zo(new Float32Array(r.attributes.position.count*3),3);for(let e=0;e<a.count;e++)a.setXYZ(e,i.r,i.g,i.b);r.setAttribute(`color`,a),r.deleteAttribute(`uv`),n.push(r)}function c(e,t,n,r,i,a,o,c,l=0){s(new Hc(r,i,a).rotateX(o).rotateZ(l).translate(e,t,-n),c)}function l(e,t,n,r,i,a,o=0){s(new Uc(r,r*1.04,i,12).rotateZ(o).translate(e,t,-n),a)}for(let e of[-1,1]){for(let t=-5;t<27;t++){let n=Math.min(1,ue-t),s=t+n*.5,u=I(s),d=Math.atan(Ce(s)),f=e*1.04;c(f,u+.073,s,.113,.414,(n+.008)/Math.cos(d),d,r),c(f,u+.292,s,.115,.036,(n+.008)/Math.cos(d),d,s>24?2532444:i),(t+5)%4==0&&l(f+e*.126,u+.08,s,.071,.89,a,Math.sin(t)*.078),t>=0&&t<8&&c(f,u+.313,s,.123,.015,.041,d,o)}c(1.01*e,I(ue)+.15,ue,.16,.39,.06,0,o);for(let t=0;t<6;t++){let n=ue-1-t*2.8;c(e*2.03,I(n)-.26,n,.18,1.03,.28,0,a)}}for(let e=0;e<84;e++){let t=ue+1.5+e*.625;c(-3.68,I(t)+.044,t,.39,.024,.633/Math.cos(Math.atan(Ce(t))),Math.atan(Ce(t)),0xffca36)}for(let e=16;e<=420;e+=2){let t=ue+e/(f*100);c(-3.5-(e%10==0?.116:.05),I(t)+.065,t,e%10==0?.27:.12,.012,.03,Math.atan(Ce(t)),e%50==0?o:a)}let u=[],d=document.createElement(`canvas`);d.width=2048,d.height=192;let p=d.getContext(`2d`);for(let n=0;n<8;n++){let i=(n+1)*50,a=ue+i/8,s=-4.38,d=I(a);p.fillStyle=i===300?`#ce2819`:`#f4d6a3`,p.fillRect(n*256,0,256,192),p.save(),p.translate(n*256+128,96),p.rotate(.041*Math.sin(7*n)),p.font=`italic bold 92px Arial`,p.textAlign=`center`,p.fillStyle=i===300?`#fff2df`:`#352418`,p.fillText((i/100).toFixed(1).replace(`.`,`,`)+` m`,0,30,221),p.restore(),l(s,d+.5,a,.06,1.8,r,.03*Math.sin(n*4)),c(s,d+1.31,a,1.36,.956,.09,0,r);let f=new Jc(1.35,.95).translate(s,d+1.31,-a+.051),m=f.attributes.uv;for(let e=0;e<4;e++)m.setX(e,(n+m.getX(e))/8);u.push(f),n%2==1&&(l(8.35,d+.61,a,.042,1.8,r),t.push(u_(e,8.35,d+1.24,a,.96,.54,{wind:R(a),color:i===300?o:2577799})))}let m=new Rc(d);m.colorSpace=hi;let h=new Ls(Lg(u),new cl({map:m,side:2}));h.receiveShadow=!0,e.add(h);let g=-5.3,_=13.8,v=we(g,_)-.58;for(let e=-7;e<=7;e++){let t=e/7;c(g+.228*e,v+1.72,_-.63*t*t,.239,3.48,.145,-.095,o),e%3==0&&c(g+.228*e,v+1.79,_-.63*t*t-.077,.077,3.02,.111,-.095,0xa6190a)}c(g,v+.09,13.42,3.48,.19,.65,0,0xbec5c8),l(g,v+3.39,13.72,.327,2.45,0x9b1b13),l(g,v+7.64,13.72,.183,6.42,i);for(let e of[-1,1])l(g+e*.38,v+11.29,13.72,.119,1.21,o,-e*.5);l(g,v+11.8,13.72,.171,1.55,o,Math.PI/2);for(let e of[-.38,.38])l(g+e,v+3,13.530000000000001,.061,.11,0xfff6e5);let y=new Ls(Lg(n),new cl({vertexColors:!0,side:2}));return y.receiveShadow=y.castShadow=!0,e.add(y),e=>{for(let n of t)n(e)}}var{min:J1,max:Y1,sin:X1,cos:Z1}=Math,Q1=e=>(e=C(e),e*e*(3-2*e));function $1(e,t=!1,n){let r=n?.LENGTH??420,i=t?B:n??wm,{height:a,slope:o}=i,s=null,c=matchMedia(`(prefers-reduced-motion: reduce)`),l=matchMedia(`(pointer: coarse)`).matches||Math.min(innerWidth,innerHeight)<570||innerWidth<760,u=new Kp({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`}),d=Ig(u,l,i),f={near:je.getItem(`camera`)!==`wide`,blur:je.getItem(`shutter`)===`yes`||!l&&!c.matches&&je.getItem(`shutter`)!==`no`};u.shadowMap.enabled=!0,u.shadowMap.type=1;let p=new ho,m=new ou(50,1,.08,5700),h=new pu(0xffebce,3.92);h.castShadow=!0,h.shadow.mapSize.setScalar(l?1024:2048),Object.assign(h.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:108}),h.shadow.bias=-19e-5,h.shadow.normalBias=.023,h.shadow.radius=2;let g=jg(u),_=g.uniforms,v=new Jl(0xa7caff,0xd7e4ff,1.91),y=new cu(0xfff3db,0,55,.585,.74,2);y.shadow.mapSize.setScalar(l?512:1024),y.shadow.camera.near=.056,y.shadow.camera.far=55,y.shadow.bias=-35e-6,y.shadow.normalBias=.009,y.shadow.radius=1.45,p.add(h,h.target,v,y,y.target);let b=-1,x,S=1,w=0,T=0,E=0;function D(e){if(e<=0||document.hidden)return;if(E>0){E-=e;return}if(w+=e,T++,w<(l?1.3:2.4))return;let t=T/w,n=t<49?Math.max([.66,.7,.77][b],S-(l&&t<35?.18:.1)):t>58?Math.min(1,S+.05):S;Math.abs(n-S)>.01&&(S=n,ge(),E=l&&t<35?1:3),w=T=0}function O(e,t){let r=Sh.indexOf(t);if(b!==r){b=r,_.quality.value=b;for(let[e,t]of[[h,[1024,l?1536:2048,3072][b]],[y,[512,1024,1536][b]]])e.shadow.mapSize.x!==t&&(e.shadow.map?.dispose(),e.shadow.map=null,e.shadow.mapSize.setScalar(t));h.shadow.radius=[1.3,2.2,3.2][b],S=1,w=T=0,E=1.2,ge()}if(e===x)return;x=e;let[i,a,o,s,c,u,d,f,m,C,D]=xh[e],O=e===`natt`;g.setNight(O,i),_.weather.value.set(m,C,D),h.color.setHex(a),h.intensity=o,v.color.setHex(s),v.groundColor.setHex(c),v.intensity=u,p.fog.color.setHex(d),p.fog.density=f*(n?.76:1),y.intensity=O?100:0,y.castShadow=O,y.visible=O,F.band.visible=O}p.fog=new mo(0xb5cee8,.0098);let k=i.endless&&i.treeline===1/0,A=Eg(p,l,_,k),{parts:j,nx:M,ny:N,contactPoint:P,bed:ee,syncBed:te,stream:ne}=Dg(p,l,i,_),re=Jg(i),ie=k_(p,l,i,re),ae=n?d_(p,n):t?q1(p):j_(p),oe=t||n?null:Og(p),se=wh(p,i),ce=kh(p,i,_),F=K1(_,i);p.add(F.root);let de=t||k?null:Vg(p,l,i),fe=Hg(p,j,M,N,i,l),pe=Ug(j,M,N,i),me=o_(p,i,l,_.night,y,_.weather,_.quality),he=new K;function ge(){m.aspect=innerWidth/innerHeight;let e=[1,l?1.55:1.65,2][b]||1,t=(l?[74e4,12e5,18e5]:[16e5,31e5,56e5])[b]||31e5;u.setPixelRatio(J1(devicePixelRatio,e,Math.sqrt(t/(innerWidth*innerHeight)))*S),u.setSize(innerWidth,innerHeight,!1)}return addEventListener(`resize`,ge),ge(),{draw:(u,g,v,S=0,w=!1,T=[],E=``,D=0,O=0)=>{m.clearViewOffset();let M=g===`paused`,N=M||g===`result`;i.focus?.(u.x,u.s),ne(u.x,u.s);let ge=u.status===`crash`,_e=u.status===`finished`&&!i.endless;s&&(s.source.tick!==u.tick||s.source.x!==u.x||S<s.last)&&(re.reset(),s.restore(),fe(u,!1),s=null),!ge&&ee.active&&ee.reset(),ge||fe(u,!1);let ve=em(u,i),ye=ve?.dynamic,be=ye?S/3:_e?t?Em(S):Tm(S):S;_e&&(u=km(T.at(-1),be,i));let xe=g===`ready`;pe(u,T,be),me.update(T,u,be,e.height,ve?.hit,xe?v:null,D);let{x:Se,y:I,s:L,yaw:Ce,air:we,lean:R,pitch:Te,roll:z,tick:B,shock:Ee}=u,De=m.aspect<.85,Oe=a(Se,L),ke=xe?0:Q1((B/120-.15)/(t?2:2.46)),Ae=xe?Oe+.008:I+.016-u.sink*.64,je=Te;if(!xe&&we===0&&!ye&&(!t||u.took)){let e=Z1(Te)*.94,n=a(Se+X1(Ce)*e,L+Z1(Ce)*e),r=a(Se-X1(Ce)*e,L-Z1(Ce)*e);je=.16*Te+.84*Math.atan2(n-r,2*e),t||(je+=.19*u.trim),Ae+=J1(.085,Y1(0,.5*(n+r)-Oe))}if(t&&we>0&&u.took&&L>28.400000000000002&&we<.45){let e=Math.atan(o(Se,L)[1]);je=e+(Te-e)*Q1(we/.45)}let Me=ge&&!ye?Q1(S*2.9):0,Ne=Q1((L-r+17)/16);if(F.polish(u,T,S),F.root.position.set(Se,Ae,-L),F.root.rotation.set(je,-Ce+Me*.5,z+(u.snowRoll||0)*.31+Me*1.52,`YXZ`),s||F.pose(R-(u.snowRoll||0)*1.75,xe?0:C(we*1.6),ye?B/120:v,Ee),ye&&!s){ee.reset(Se,-L);function e(e,t,n,r,i,a){let o=re.strike(e,t,n,r,i,a);o&&me.rockBurst(o,B/120+(s?.physics.time??0))}ve.point&&e(ve.hit,ve.point,ve.normal,new K(u.vx,u.vy,-u.v),.066,!0),s={strike:e,...am(F,ve,u,i,ee),source:u,last:0}}let V=new K(Se,Ae,-L);if(s){let e=s.physics;for(s.last=S,s.impact=0;!e.settled&&e.time+1/120<=S/3;)if(e.step(s.strike),ee.follow(e.by.belly.pos),ee.step(e.by,(t,n)=>me.bounce(t,n,B/120+e.time)),e.knock>s.impact){s.impact=e.knock;let t=Object.values(e.by).reduce((e,t)=>e.impact>t.impact?e:t),{x:n,z:r}=t.pos;s.point={metal:t.metal,dx:n-e.by.belly.pos.x,hard:i.ice(n,-r),deep:i.powder(n,-r),speed:t.v.length()}}V=s.draw()}if(ge&&!ye&&!M){ee.active||ee.reset(Se,-L);let e={};for(let[t,n]of Object.entries(F.joints)){let r=n.getWorldPosition(new K),i=t===`head`?.19:.105,[s,c]=o(r.x,-r.z),l=new K(-s,1,c).normalize();(r.y-a(r.x,-r.z))*l.y>i||(e[t]={pos:r,n:l,radius:i,metal:!1,contact:!0,v:new K,inv:1,impact:1.2})}ee.step(e,(e,t)=>me.bounce(e,t,B/120+S))}me.drawCrumbs(),s?Object.values(s.physics.by).some(e=>!e.metal&&e.contact)&&fe({x:V.x,s:-V.z},!0):ge&&fe(u,!0),te();let Fe=63+22*C((1.6-m.aspect)/1.1),Ie=Y1(10.6,10.85/(m.aspect*Math.tan(Fe*Math.PI/360))),Le=Ie*.73,Re=Ie*(k?De?.55:.47:.684),ze=-Se,Be=f.near&&!t,Ve=Ce,He=R,Ue=u.v;for(let e=36;e>=0;e-=3){let t=T[B-1-e];t&&(Ve+=.24*(t.yaw-Ve),He+=.28*(t.lean-He),Ue+=.17*(t.v-Ue))}let We=Q1((Ue-3)/24),Ge=Be?(De?5.18:4.45)+.65*We:6.22+We,Ke=Ge*Z1(Ve*.61),qe=i.alpine&&!c.matches?He*We*.33:0,Je=Se-Ge*X1(Ve*.61)-qe,Ye=.5*a(Je,L-Ke)+.25*(a(Je,L-Ke-1.6)+a(Je,L-Ke+1.6)),Xe=Be?Y1(I+1.68,Ye+1.61,I+2.24-we*.25):Y1(Oe+3.34+J1(we,.95),Ye+2.18,I+2.32),Ze=w?1.45*X1(L*.051):0;m.position.set(Se+ze*(1-ke)+ke*(Ze+Je-Se),(Oe+Re)*(1-ke)+(Xe+(k?1.62:0))*ke,L*-1+Le*(1-ke)+Ke*ke);let Qe=Be?6+We*3.1:7,$e=Se+Qe*X1(Ve*.64),et=(a($e,L+Qe-3)+2*a($e,L+Qe)+a($e,L+Qe+3))*.25,tt=Be?Y1(I-4.7,J1(I+.22,et+1.42+we*.52)):Y1(Oe+we*.5-1.45,et+.94);he.set($e*ke,(Oe+1.42)*(1-ke)+tt*ke,-L-2.12*(1-ke)-Qe*ke),k&&(he.y-=(De?1.7:1.3)*ke+(1-ke)*.12);let nt=Ne>0&&T.find(e=>e.s>=r-17)?.x>0?-1:1;if(Ne>0){let e=Q1(S/1.95),t=De?4.1:6.1,n=c.matches?0:e,r=Math.hypot(t,4.6)*(1-e)+(De?4.86:5.28)*e,i=Math.atan2(4.6,t)*(1-n)-1.08*n;m.position.lerp(new K(Se+nt*r*Z1(i),Oe+1.49+.81*e,-L+r*X1(i)),Ne),he.lerp(new K(Se+nt*.36*e,I+.58,-L-1+e),Ne)}if(t){let e=Q1((L-ue+17*le)/(30*le)),t=De?1.18:1.56;m.position.set((1-ke)*t+ke*.41,(1-ke)*(Oe+(De?4.7:3.86))+ke*Y1(I+2.8,a(0,L-6.2)+1.87),-L+(1-ke)*(De?5.4:4.1)+ke*6.2),he.set(0,(Oe+.68)*(1-ke)+ke*(I-2.4),-L-.13-5.7*ke);let n=(De?5.1:5.94)+1.8*X1(e*3.14);m.position.lerp(new K((w?.73:1)*n,I+(w?3.22:2.6),-L+4.7-S*2.15),e),he.lerp(new K(0,I+.34,-L-(De?1.25:2.4)),e)}if(s){let e=Q1(S/.82),n=new K((ve.normal.x>=0?1:-1)*(t&&w?-1:1)*(3.1+X1(S*.38)*.6),2.37,3.5-J1(S,10)*.31);m.position.lerp(V.clone().add(n),e),he.lerp(V,e)}let rt=m.position;for(let e=1;e<=10;e++){let t=e/10,n=a(V.x+(rt.x-V.x)*t,-V.z-(rt.z-V.z)*t);rt.y=Y1(rt.y,V.y+(n-V.y-.04)/t+1.15)}if(m.fov=(De?55:50)+(t?0:Fe-(De?55:50))*(1-ke)+ke*(t?5+J1(10,u.v*.4):c.matches?8:4+11*We)-Ne*11-(t?11*Q1((L-ue+12*le)/(28*le)):0)-(s?Q1(S)*7:0),k&&(m.fov+=De?5*ke:5),m.updateProjectionMatrix(),!c.matches&&!s&&!xe)for(let e=B-1;e>=Math.max(B-52,1);e--){let t=T[e];if(t?.shock>.15&&!t.air&&T[e-1]?.air>0){let n=(B-e-1)/120+S*(_e?.25:1),r=.13*t.shock*Math.exp(-12*n)*X1(34*n);m.position.y-=r,he.y-=r*1.7;break}}if(!c.matches&&!xe&&!ge&&!_e&&!t){let e=We*(1-Ne)*Math.max(0,1-we*14)*(.006+.009*u.hard+.14*u.sink);rt.y+=e*(X1(L*2.85)+.3*X1(L*4.7));let t=0;for(let[e,n,,r]of i.obstacles){let i=n-L;if(i<-2||i>9)continue;let a=Se+i*X1(Ve)-e,o=Math.abs(a)-r;o>2.6||(t+=Math.tanh(a)*Q1((2.6-o)/2.1)*Q1((i+2)/4)*Q1((9-i)/6))}he.x+=.37*C(t,-1,1)*We;let n=u.brushes?.at(-1);if(n&&B-n.tick<96){let e=Math.sin(Math.PI*(B-n.tick)/96);he.x+=n.side*.49*e*n.force}we>0&&(he.y-=.42*Q1(we)*Q1((.25-u.vy)/4))}t||s||ge||De||(he.y+=(1-Ne)*(.64+.93*ke)),m.lookAt(he),c.matches||m.rotateZ(((Be?.059:.024)*He+.05*qe)*ke*(1-Ne));let it=E===`macro`&&!ge&&!u.air;se(T,u,it,1);let at=E===`action`||E===`drone`;if(at&&!s)Pe(m,u,a,E,Ve,He,c.matches);else if(it){let e=F.root.localToWorld(new K(.19,.051,-.02));m.position.copy(F.root.localToWorld(new K(t?.84:1.21,t?.48:.33,.86))),m.position.y=Y1(m.position.y,a(m.position.x,-m.position.z)+.23),m.lookAt(e),m.fov=De?52:39,m.updateProjectionMatrix(),V.copy(e),V.y-=.58}else if(E===`flight`||E===`close`||E===`sluff`){let e=E===`sluff`,t=e&&u.slide?.side||1,n=Se+t*(e?4.3:De?7:5.4),r=L+(e?3.8:-1.75);if(m.position.set(n,Y1(I+(e?3.3:1.64),a(n,r)+1.8),-r),e&&u.slide&&!u.slide.edge){let e=(u.tick-u.slide.tick)/120,n=u.slide.x+u.slide.vx*e*.47,r=u.slide.s-.64+u.slide.v*e*.4,i=a(n,r),o=Q1(e/.47),s=new K(Se,I+.6,-L).lerp(new K(n,i+.28,-r),o);m.position.set(s.x+t*3.54,s.y+2.25,s.z-2.92),m.lookAt(s),V.copy(s),V.y-=.58}else m.lookAt(Se,I+.81,-L);m.fov=e?51:46,m.updateProjectionMatrix()}let ot=E===`snowcam`,st=E===`jumpcam`||ot;if(N){let e=M?innerWidth<=560||innerWidth<=700&&innerHeight>=innerWidth:innerWidth<820&&innerHeight>innerWidth,n=2*Math.PI/44*(D-.65*(1-Math.exp(-D/.65))),r=M?Ce+1.78+n:t&&_e?1.25+n:Ce+(ge?-1.12:Ce>0?1.04:-1.04)+n,i=e?M?Y1(6.2,3.1/m.aspect):Y1(9.1,4.1/m.aspect):Y1(5.1,8.1/m.aspect),o=V.clone();if(!s){let e=F.joints.head.getWorldPosition(new K);o.lerp(e,.44),o.y+=.13}if(m.position.set(o.x+i*X1(r),o.y+i*(M?.16:.25),o.z-i*Z1(r)),st){let t=T.at(-1),n=e?1.55:Math.max(1,1.54/m.aspect);if(ot){let e=t.s+2.4,r=t.x+4.15*n;m.position.set(r,a(r,e)+.38,-e)}else{let e=Se+8.25*n;m.position.set(e,Math.max(I+.72,a(e,L+2)+.45),-L-2)}}let c=m.position;for(let e=1;e<=8;e++){let t=e/8,n=o.clone().lerp(c,t);c.y+=Y1(0,(a(n.x,-n.z)+.24-n.y)/t)}m.fov=st?ot?56:41:e?50:42,m.lookAt(o);let l=Math.min(390,innerWidth*.45)+innerWidth*.04,u=e?0:M?l/2:Math.min(300,innerWidth*.268);m.setViewOffset(innerWidth,innerHeight,u,e?innerHeight*(M?.19:.32):0,innerWidth,innerHeight),V=o.clone(),V.y-=.58}if(O>0&&xe){let e=Q1(O),n=c.matches?0:.18*X1(.31*v),r=De?5.45:4.65,i=(t?.21:k?.14:-.55)+n,o=new K(Se+r*X1(i),Oe+2.19,-L+r*Z1(i));o.y=Y1(o.y,a(o.x,-o.z)+1.03),m.position.lerp(o,e),he.lerp(new K(Se,Oe+.94,-L-.3),e),m.lookAt(he),m.fov+=((De?50:44)-m.fov)*e,m.updateProjectionMatrix()}A.position.copy(m.position);let ct=c.matches?0:xe?v:(u.windTime??T[B-1]?.windTime??v)+be*.55+D;A.userData.seconds.value=ct;let lt=.5+.32*X1(.17*ct+.008*L)+.18*X1(.51*ct+.032*Se),ut=_.weather.value.x;p.fog.density=xh[x][7]*(n?.68:1)*(.89+.26*lt+.22*lt*ut),h.intensity=xh[x][2]*(1-(.08+.15*ut)*lt),P.value.set(V.x,V.z,Ce,s?.32:xe?1:C(1-we*3)),h.target.position.copy(V).add(new K(0,-2,-7)),h.position.copy(h.target.position).addScaledVector(_.daylight.value,56),y.intensity&&(F.emitter.getWorldPosition(y.position),y.target.position.set(0,0,-1),F.emitter.localToWorld(y.target.position),me.aim(u,xe||s||S,f.blur&&!c.matches)),j.forEach((e,t)=>e.visible=(t-1)*42-L<(l&&ge?116:184)&&(t-1)*42-L>-55),ie(L,M||s||at||Be&&ke>.9?m.position.distanceTo(V)-.32:0,ct,b,Se);let dt=u.slide&&(g===`run`||g===`coast`)?s?.physics.by.head.pos??F.joints.head.getWorldPosition(new K):null,ft=ce(u,ct,be+D,b,e.height,s?.physics.flow,dt);return de?.(u,ye?S/3:S),ae(ct),oe?.(u,xe),d(p,m,V,v,f.blur&&!xe&&!N&&!E&&!c.matches?(s?.physics?.12:t?.47:1)*We*(1-Ne):0,{tier:b,sun:h,lamp:y,sky:_,windTime:ct,clock:B/120+S,paused:M,macro:M?.042:at?.004:it?.018:N?.025:c.matches?.009:s?.047:w||_e?.043:xe?t?.039:k?.002:.017:(k?.009:.015)+.013*Ne,splash:ot&&_e?Math.min(1,S*12)*Math.exp(-1.85*S):xe||N||it?0:C(.58*Ee+(ge?.82*Math.exp(-.58*S):0)+_.weather.value.z*.33)}),ft},renderer:u,settings:f,environment:O,adapt:D,defaultTier:l||navigator.hardwareConcurrency<=4?`ytelse`:`kvalitet`,setColor:F.setColor,setType(e){re.reset(),s?.restore(),s=null,F.setType(e)},openingSpan(){let e=new K(0,a(0,0),0).project(m);return 2/(new K(1,a(0,0),0).project(m).x-e.x)},get fall(){return s?.physics},get impactPoint(){return s?.point},get impact(){return s?.impact}}}var e0={modern:[`모던`,`깃발과 출발 번호`,`#f32418`],classic:[`클래식`,`50~60년대 스타일 · 비니`,`#ba1641`],retro:[`코발트`,`60년대 스타일 · 노란 스키`,`#1040cf`],vintage:[`빈티지`,`70~80년대 스타일 · 고글`,`#292931`],nineties:[`실버`,`90년대 스타일 · 빨간 스키`,`#979ca3`],gold:[`골드`,`일체형 · 파란 스키`,`#ffcb21`],alpine:[`알피니스트`,`레트로 · 깊은 자세`,`#e31a23`]};function t0(e,t,n,r,i){let a=[...e.querySelectorAll(`[data-preview]`)],o=[...e.querySelectorAll(`[data-leaders]`)],s=e.querySelector(`#modeBack`),c=e.querySelector(`#modeStatus`),l,u,d;function f(){clearTimeout(d),u?.removeAttribute(`aria-busy`),u=null;for(let e of o)e.disabled=!1;for(let e of[s,...a])e.removeAttribute(`aria-disabled`);c.textContent=``}e.addEventListener(`click`,e=>{if(!l||!e.detail)return;let{clientX:t,clientY:n,timeStamp:r}=l;l=null,e.timeStamp-r<320&&Math.hypot(e.clientX-t,e.clientY-n)<32&&(e.preventDefault(),e.stopPropagation())},!0);let p=a.map((n,r)=>{let i=t[r];return n.querySelector(`strong`).prepend(i.querySelector(`svg`).cloneNode(!0)),n.onclick=()=>{if(!u){if(i.hasAttribute(`aria-current`))e.close(`start`);else{u=n;for(let e of o)e.disabled=!0;n.setAttribute(`aria-busy`,`true`);for(let e of[s,...a])e.setAttribute(`aria-disabled`,`true`);c.textContent=`Laster `+i.textContent.trim()+` …`,requestAnimationFrame(()=>requestAnimationFrame(()=>{u===n&&(d=setTimeout(f,1e4),i.click())}))}}},{video:n.querySelector(`video`),base:`modus/`+n.dataset.preview}});function m(){let t=n.matches||navigator.connection?.saveData;for(let{video:n,base:r}of p)!e.open||t?n.hasAttribute(`src`)&&(n.removeAttribute(`src`),n.load()):document.hidden?n.pause():(n.src||=r+`.mp4`,n.muted=!0,n.play().catch(()=>{}))}return s.onclick=()=>{u||e.close()},e.oncancel=e=>{u&&e.preventDefault()},e.onkeydown=e=>{let t={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(t){e.preventDefault();let n=o.includes(document.activeElement)?o:a,r=n.indexOf(document.activeElement),i=r<0?t>0?0:n.length-1:(r+t+n.length)%n.length;u||n[i].focus()}else e.repeat&&[`Enter`,` `].includes(e.key)&&e.preventDefault()},e.onclose=()=>{document.removeEventListener(`visibilitychange`,m),n.removeEventListener(`change`,m),window.removeEventListener(`pagehide`,f),m(),e.returnValue===`start`?r():i()},t=>{l=t?.detail?t:null,e.returnValue=``;for(let{video:e,base:t}of p)e.poster=t+`.webp`;e.showModal(),document.addEventListener(`visibilitychange`,m),n.addEventListener(`change`,m),window.addEventListener(`pagehide`,f),m()}}var n0=bh(),r0=matchMedia(`(pointer: coarse)`),i0=Ie(),X=e=>document.getElementById(e),a0=e=>[...document.querySelectorAll(e)],o0=new URLSearchParams(location.search),Z=o0.has(`hopp`),s0=!Z&&o0.has(`fri`),c0=s0&&!(o0.has(`review`)&&o0.has(`legacy`)),l0=Number(o0.get(`fri`)),u0=Wm(l0)?l0:Gm(),d0=c0&&o0.has(`review`)&&o0.has(`archive`),f0=c0?d0?Number(o0.get(`archive`)):3:1,p0=c0?f0===1?sh(u0):yh(u0,f0):s0?qm(u0):void 0,m0=p0?.LENGTH??420,h0=c0?`tur`:s0?`fri`:Z?`jump`:`race`,g0=Z&&/^\/hopp\/\d+$/.test(location.pathname),_0=s0?e=>Jm(e,p0):Z?Te:oe,v0=s0?(e,t)=>Ym(e,t,p0):Z?z:se,y0=c0?`frikjoring-v`+f0+`-`+u0:s0?`fjell-v1-`+u0:Z?`mini-best-points-v1`:`granskaret-v2-best`,b0=!1,x0=0,S0=0,C0;if(a0(`#sports a`)[s0?2:+Z].setAttribute(`aria-current`,`page`),(s0||Z)&&(X(`modeHelp`).innerHTML=n(Z,s0&&!c0)),s0&&(document.body.classList.add(`freeride`),mt(X(`rideMusic`),X(`rideVolume`),X(`ridePercent`)),document.querySelector(`.meta`).innerHTML=`<b>`+p0.name+`</b> <i></i> 67,2 m`,X(`route`).hidden=!1,X(`rid`).textContent=(u0===Gm()?`오늘의 산`:`산`)+` · `+u0,X(`reroll`).href=`?fri=`+(1e5+(u0-1e5+1+Math.floor(Math.random()*899999))%9e5),X(`best`).textContent=`– p`,document.querySelector(`.record use`).setAttribute(`href`,`#trophy`),document.querySelector(`.record .cap`).textContent=`로컬 기록`),c0&&(document.querySelector(`.meta`).innerHTML=`<b>`+p0.name+`</b> <i></i> 10 min`),X(`hopKey`).hidden=Z,X(`pop`).hidden=Z,Z&&(document.querySelector(`.meta`).innerHTML=`<b>Hagehoppet</b> <i></i> 3 m`,X(`slider`).step=1,X(`minus`).ariaLabel=`낮은 출발대`,X(`plus`).ariaLabel=`높은 출발대`,X(`turnL`).textContent=`↓ 올리기`,X(`turnR`).textContent=`↑ 내리기`,X(`turnL`).ariaLabel=`스키 끝 올리기`,X(`turnR`).ariaLabel=`스키 끝 내리기`,X(`wind`).hidden=!1,sv(ue),X(`best`).textContent=`– p`,X(`share`).lastChild.textContent=`점프 공유`,X(`resultTitle`).style.textTransform=`none`,X(`card`).alt=`점프 점수 공유 카드`,document.querySelector(`.stats`).innerHTML=`<div>최고 속도<b id="top"></b></div><div>도약<b id="jump"></b></div><div>거리<b id="distance"></b></div>`),!Z&&(!s0||c0)){let e=document.createElement(`li`);e.innerHTML=`<b>눈사태.</b> 가파른 파우더에서 강한 카빙은 스키 아래 눈을 무너뜨릴 수 있습니다. 방향키에서 손을 떼고 자세를 바로 세우거나, 균형을 잃기 전에 스페이스 바로 눈에서 튀어 나오세요.`,document.querySelector(`#info ol`).append(e)}try{C0=$1(X(`view`),Z,p0),Ch(C0)}catch(e){throw X(`loading`).textContent=`게임에는 WebGL 2가 필요합니다. 브라우저에서 하드웨어 가속을 켜보세요.`,e}var w0=e=>(e/100).toFixed(2).replace(`.`,`,`)+` m`,T0=(e,t=h0)=>t===`tur`||t===`fri`?e.toLocaleString(`ko-KR`)+` p`:t===`jump`?Re(e)+` p`:Math.floor(e/6e4)+`:`+String(Math.floor(e/1e3)%60).padStart(2,`0`)+`,`+String(e%1e3).padStart(3,`0`),E0=!0,D0=0,O0=-1/0;addEventListener(`resize`,()=>{E0=!0});var Q=`ready`,k0=0,$=_0(),A0=0,j0=0,M0=0,N0=0,P0=!1,F0=0,I0=[],L0=[],R0=!1,z0=!1,B0=0,V0=Number(je.getItem(y0))||0,H0=()=>{V0&&(X(`best`).textContent=T0(V0))};H0();function U0(){for(let e of[X(`audio`),X(`modeSound`)])e.querySelector(`use`).setAttribute(`href`,hn?`#speaker`:`#silent`),e.ariaLabel=hn?`소리 끄기`:`소리 켜기`}U0();var W0=X(`welcome`),G0=X(`modePicker`),K0=matchMedia(`(prefers-reduced-motion: reduce)`),q0=location.hash===`#fortsett-stille`,J0=location.hash===`#fortsett`||q0;J0&&(q0&&hn&&(xn(!1),U0()),history.replaceState(history.state,``,location.pathname+location.search));var Y0=J0;try{Y0||=sessionStorage.getItem(`next-mode`)===location.href,sessionStorage.removeItem(`next-mode`)}catch{}for(let e of a0(`#sports a`))e.addEventListener(`click`,t=>{if(t.defaultPrevented||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey)return;try{if(!q0&&!Me(`sound`)){sessionStorage.setItem(`next-mode`,e.href);return}}catch{}t.preventDefault();let n=new URL(e.href);n.hash=hn?`fortsett`:`fortsett-stille`,location.assign(n)});var X0=o0.has(`review`),Z0=0;W0.hidden=X0||Y0;function Q0(e){W0.hidden&&Q===`ready`&&!document.hidden&&!X0&&bn(!!e?.isTrusted)}function $0(){Z0=K0.matches?0:.62,E0=!0}function ev(){Et(!0),Vn(),W0.hidden=!1,W0.focus({preventScroll:!0}),E0=!0}var tv=t0(G0,a0(`#sports > a`),K0,$0,ev);function nv(e){W0.hidden||(Et(!1),bn(),W0.hidden=!0,!Z&&!s0?tv(e):$0())}W0.onclick=nv,Y0&&!X0&&bn();for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,Q0,{capture:!0,once:!0});X(`modeSound`).onclick=X(`audio`).onclick=()=>{xn(),U0()};function rv(e,t=!0){let[n,,r]=e0[e],i=`suit-`+e;C0.setType(e),t&&je.setItem(`jumperType`,e),X(`modelIcon`).src=`models/`+e+`.png`,X(`choose`).querySelector(`span`).textContent=n,X(`colors`).replaceChildren();function a(e){C0.setColor(e),a0(`#colors button`).forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.tint===e))}for(let[t,n]of[[`기본 색상`,r],[`파랑`,`#1351de`],[`초록`,`#099675`],[`검정`,`#14243a`]]){let r=document.createElement(`button`);r.ariaLabel=t===`기본 색상`&&e===`modern`?`빨강`:t,r.dataset.tint=n,r.style.setProperty(`--suit`,n),r.innerHTML=`<b></b>`,r.onclick=()=>{a(n),je.setItem(i,n)},X(`colors`).append(r)}a(je.getItem(i)||r),a0(`#models button`).forEach(t=>t.setAttribute(`aria-pressed`,t.dataset.id===e))}for(let[e,[t,n]]of Object.entries(e0)){let r=document.createElement(`button`);r.dataset.id=e,r.innerHTML=`<img src="/models/`+e+`.png" alt="">`+t+`<small>`+n+`</small>`,r.onclick=()=>{rv(e),X(`collection`).close()},X(`models`).append(r)}X(`choose`).onclick=()=>{Fv(),X(`collection`).showModal()};var iv=je.getItem(`jumperType`);rv(Object.hasOwn(e0,iv)?iv:`modern`);function av(e){Q===`ready`&&(k0=Math.round(C(e,-9,9)*100)/100,Z&&(k0=Math.round(k0)),X(`slider`).value=k0,X(`slider`).ariaValueText=k0===0?`가운데`:Math.round(Math.abs(k0)*f*100)+` cm til `+(k0<0?`왼쪽`:`오른쪽`),Z||(document.querySelector(`.aim label`).textContent=k0===0?`출발 위치 선택`:X(`slider`).ariaValueText),Z&&(document.querySelector(`.aim label`).textContent=X(`slider`).ariaValueText=`출발대 `+(10+k0)+` / 19`),$=_0(k0))}av(0),X(`slider`).oninput=e=>av(+e.target.value),X(`music`).onclick=()=>{kt(),ov()},X(`chase`).hidden=Z;function ov(){X(`music`).querySelector(`span`).textContent=`음악 · `+(at?`På`:`Av`),X(`music`).setAttribute(`aria-pressed`,String(at)),X(`rideVolume`).disabled=!at,X(`chase`).querySelector(`span`).textContent=`카메라 · `+(C0.settings.near?`근접`:`전경`),X(`voices`).querySelector(`span`).textContent=`넘어질 때 소리 · `+(qt?`På`:`Av`),X(`voices`).setAttribute(`aria-pressed`,String(qt)),X(`motion`).querySelector(`span`).textContent=`모션 블러 · `+(C0.settings.blur?`På`:`Av`),X(`motion`).setAttribute(`aria-pressed`,String(C0.settings.blur))}if(X(`voices`).onclick=()=>{Yt(),ov()},X(`chase`).onclick=()=>{C0.settings.near=!C0.settings.near,je.setItem(`camera`,C0.settings.near?`near`:`wide`),ov()},X(`motion`).onclick=()=>{C0.settings.blur=!C0.settings.blur,je.setItem(`shutter`,C0.settings.blur?`yes`:`no`),ov()},ov(),r0.matches){let e=document.querySelectorAll(`#info li`);if(e[0].innerHTML=Z?`<b>출발대 선택.</b> 눈 위를 드래그하거나 화살표 키를 사용하세요. 높은 출발대일수록 속도가 빨라집니다. 점퍼 출발을 누르세요.`:`<b>라인 선택.</b> 눈 위를 좌우로 드래그하거나 화살표 키를 사용하세요. 점퍼 출발을 누르세요.`,Z)e[1].innerHTML=`<b>도약.</b> 도약 버튼이나 슬로프에서 가장자리 직전에 한 번 누르세요. 이후 얼마나 잘 눌렀는지 확인할 수 있습니다.`,e[2].innerHTML=`<b>균형 비행.</b> 왼쪽을 길게 눌러 스키 끝을 올리고 오른쪽으로 내리세요. 15°를 겨냥하세요.`;else{let t=`<b>엄지로 조종.</b> 화면 왼쪽이나 오른쪽을 길게 누르세요. 가운데를 넘어 드래그하면 방향이 바뀝니다. 손을 떼면 바로 섭니다.`,n=`<b>점프.</b> 눌러서 점프하세요. 길게 누르면 공중에서 스키 끝이 올라갑니다. 위로 드래그하면 내려갑니다. 각도가 맞으면 손을 떼세요.`;s0?e[0].insertAdjacentHTML(`afterend`,`<li>`+t+`</li><li>`+n+`</li>`):(e[1].innerHTML=t,e[2].innerHTML=n,e[3].remove()),(!s0||c0)&&(e[e.length-1].innerHTML=`<b>눈사태.</b> 턴을 풀어 자세를 바로 세우거나 점프를 눌러 눈에서 빠져나오세요.`)}s0||(document.querySelector(`#info ol+p`).textContent=`더 많은 옵션은 일시정지를 누르세요. 원형 화살표는 시작 지점으로 돌아갑니다.`)}Z&&document.querySelector(`#info ol`).insertAdjacentHTML(`beforeend`,`<li><b>바람.</b> 화살표가 바람 방향을 보여줍니다. 위는 순풍, 아래는 역풍입니다. 역풍은 양력을, 순풍은 추가 점수를 줍니다. 바람은 모두에게 동일합니다.</li><li><b>스타일.</b> 다섯 명의 심판이 도약, 15° 부근의 활공, 부드러운 착지를 평가합니다. 최고점과 최저점은 제외되고, 나머지 세 점수로 최대 60점을 받습니다.</li>`),document.querySelector(`#info ol`).insertAdjacentHTML(`beforeend`,`<li><b>최고의 넘어짐.</b> 충격, 구른 거리, 회전으로 점수를 받습니다. 충돌 후 공중에서의 높이와 거리는 보너스입니다. 머리부터 착지하면 넘어짐 점수의 1.5배를 받습니다.</li>`);function sv(e){let{along:t,cross:n}=R(e),r=(Math.abs(t)<.1?`측풍`:t<0?`역풍`:`순풍`)+` · `+Math.hypot(t,n).toFixed(1).replace(`.`,`,`)+` m/s`,i=X(`wind`);i.querySelector(`span`).textContent!==r&&(i.querySelector(`span`).textContent=r),i.querySelector(`svg`).style.transform=`rotate(`+Math.atan2(n,t).toFixed(2)+`rad)`}function cv(e){Tt(e===`ready`||e===`result`),Z0=0,X(`wind`).hidden=!Z||![`ready`,`run`].includes(e),Z&&e===`ready`&&sv(ue),X(`steer`).classList.remove(`learnt`),Q=e,e!==`coast`&&(X(`hud`).style.removeProperty(`--zoom`),X(`hud`).classList.remove(`timed`)),document.body.dataset.mode=Q,X(`hud`).hidden=Q===`ready`||Q===`result`,X(`fallCombo`).hidden=!0,X(`liveBonus`).hidden=!0,X(`liveSpin`).dataset.turn=``,X(`steer`).hidden=R0||Q!==`run`||Z&&!$.took,X(`takeoff`).hidden=!Z||Q!==`run`||R0||$.took,X(`replayCamera`).hidden=!R0||Q!==`run`,X(`exitReplay`).textContent=`리플레이 종료`,X(`exitReplay`).hidden=!R0||Q===`result`,X(`lapLabel`).textContent=R0?`리플레이`:Z?`가장자리까지`:s0?`점수`:`시간`}var lv=[],uv,dv,fv=X(`replayCamera`),pv=Object.keys(Ne),mv=`auto`;function hv(e){mv=e;let t=Ne[e];fv.querySelector(`span`).textContent=t,fv.ariaLabel=`리플레이 카메라 전환, 현재: `+t,fv.title=`카메라 전환 (C)`}fv.onclick=()=>hv(pv[(pv.indexOf(mv)+1)%pv.length]);function gv(){return!R0||Q!==`run`?``:V(mv,$,I0,lv,K0.matches)}function _v(){dv=null,X(`saveMovie`).href&&URL.revokeObjectURL(X(`saveMovie`).href),X(`saveMovie`).removeAttribute(`href`),X(`movieLinks`).hidden=X(`movieNote`).hidden=!0,X(`movie`).disabled=!1}function vv(){uv?.(),uv=null,X(`cinema`).close(),Tt(!0),E0=!0,j0=performance.now()}X(`skipMovie`).onclick=vv,X(`cinema`).oncancel=e=>{e.preventDefault(),vv()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&uv&&vv()}),X(`movie`).onclick=()=>{lv.length&&!uv&&(_v(),Tt(!1),X(`cinema`).showModal(),uv=Mm({scene:C0,frames:I0,cuts:lv,mountain:p0,canvas:X(`screen`),caption:Z?`하게호페트`:s0?p0.name:`그란스카레트`,score:X(`resultTitle`).textContent,done(e){if(uv=null,vv(),!e){X(`movieNote`).hidden=!1,X(`movieNote`).textContent=`여기서 영상을 볼 수 있지만 이 브라우저는 저장을 지원하지 않습니다.`;return}let t=`Lommehopp-`+(s0?u0:Z?`하게호페트`:`그란스카레트`)+(e.type.includes(`mp4`)?`.mp4`:`.webm`);dv=new File([e],t,{type:e.type}),X(`saveMovie`).href=URL.createObjectURL(e),X(`saveMovie`).download=t,X(`movieLinks`).hidden=!1,X(`sendMovie`).hidden=!navigator.canShare?.({files:[dv]}),X(`saveMovie`).focus()}}))},X(`sendMovie`).onclick=async()=>{try{await navigator.share({files:[dv],title:`Lommehopp`})}catch(e){e.name!==`AbortError`&&X(`saveMovie`).focus()}};function yv(){Uv=null,delete X(`view`).dataset.shot,Hv=!1,_v(),lv=[],Jt(),B0++,a0(`dialog[open]`).forEach(e=>e.close()),P0=R0=!1,A0=N0=0,L0=[],I0=[],Fv(),document.activeElement?.blur(),cv(`ready`),av(k0),Vn()}function bv(){Q!==`ready`||X(`drop`).disabled||xv()}function xv(e=!1){Hv=!1,Uv=null,delete X(`view`).dataset.shot,Wv=0,Gv=0,Jt(),document.activeElement?.blur(),Tt(!1,!e),bn(),zn(),Fv(),X(`results`).close(),R0=e,R0&&hv(`auto`),R0||(B0++,I0=[],L0=[],z0=!1,X(`crashScore`).hidden=!0,kv=null),$=_0(k0),b0=!1,x0=S0=0,N0=F0=0,A0=-.21,P0=!1,Z&&(X(`push`).disabled=!1,X(`pushLabel`).textContent=`도약 · 한 번 누르기`),cv(`run`),s0?wn(425):R0||Cn(Z)}X(`drop`).onclick=bv,X(`again`).onclick=yv,X(`retry`).onclick=yv,X(`replay`).onclick=()=>xv(!0),X(`fallReplay`).onclick=()=>{xv(!0),$=I0[Math.max(0,I0.length-162)],A0=0};function Sv(){Z||Q!==`run`||P0||R0||$.air||(b0=!0)}var Cv=X(`pop`);r0.matches&&Cv.setAttribute(`aria-description`,`길게 눌러 스키 끝을 올리세요. 위로 드래그하면 내려갑니다.`),Cv.onpointerdown=e=>{if(!r0.matches)return Sv();Z||Q!==`run`||P0||R0||i0.down(e.pointerId,e.clientY,$)&&Cv.setPointerCapture(e.pointerId)},Cv.onpointermove=e=>i0.move(e.pointerId,e.clientY),Cv.onlostpointercapture=Lv,Cv.onclick=e=>{e.detail||(r0.matches&&$.air&&Q===`run`&&!R0&&!P0?(i0.down(`activate`,0,$),i0.release(`activate`,!1)):Sv())};function wv(){Z&&!R0&&Q===`run`&&!$.took&&$.trigger===null&&(b0=!0)}X(`push`).onpointerdown=wv,X(`push`).onclick=wv,X(`exitReplay`).onclick=()=>{Jt(),I0.at(-1)?.status===`finished`&&!c0?N0=Z?1.46:3.8:I0.at(-1)?.status===`crash`&&(N0=Math.max(N0,.95)),Ev()},a0(`.back`).forEach(e=>e.onclick=yv);var Tv=(e,t)=>!t||(s0||Z?e>t:e<t);function Ev(){let e=I0.at(-1);if(!e)return;$=e;let t=c0?$.points>0:$.status===`finished`;Vn(),Fv();let n=Z?He($):null,r=s0?$.points:Z?n?.total:$.ms,i=!!em($,p0)?.dynamic;if(X(`fallReplay`).hidden=!i,X(`results`).classList.toggle(`with-fall`,i),!R0&&t&&Tv(r,V0)&&(V0=r,z0=!0,je.setItem(y0,V0),H0()),X(`resultLabel`).textContent=t?z0?`새 로컬 기록`:Z?`선 채 착지`:`결승`:Z?`낙하 · 점프 무효`:s0?`넘어짐 · `+T0($.points)+` 넘어지기 전`:`넘어짐, `+T0($.ms),X(`resultTitle`).textContent=t?T0(r):$.reason,c0){let e=$.status===`crash`?$.reason:$.manual?`주행 종료`:`시간 종료`;X(`resultLabel`).textContent=(z0?`새 로컬 기록 · `:``)+e,X(`resultTitle`).textContent=T0(r)}if(X(`distance`).textContent=w0(Math.round(Math.min(m0,$.s)*f*100)),X(`top`).textContent=Math.round($.top*m)+` km/t`,X(`jump`).textContent=w0(Math.round($.longest*f*100)),Z){X(`distance`).textContent=w0($.cm),Ze(n,K0.matches);let e=$.trigger===null?null:Math.round(De($.trigger)),r=Math.round((.14-.32*$.angle)*180/Math.PI),i=e===null?`가장자리 10cm 전에 도약해 보세요.`:Oe(De($.trigger))===`early`?`조금 늦게, 가장자리 10cm 전쯤에 도약하세요.`:Oe(De($.trigger))===`late`?`조금 일찍, 가장자리 10cm 전쯤에 도약하세요.`:r<14?`활공 중 더 일찍 스키 끝을 15°로 올리세요.`:r>16?`활공 각도를 조금 낮춰 보세요.`:t?$.gate<19?`같은 타이밍으로 출발대를 한 단계 높여 보세요.`:`좋은 균형입니다. 15°를 더 일찍 잡아 보세요.`:`더 부드러운 착지를 위해 출발대를 한 단계 낮춰 보세요.`;X(`technique`).hidden=!1,X(`technique`).textContent=`출발대 `+$.gate+` · `+(e===null?`도약 없음`:`도약 `+e+`cm, 가장자리 전`)+` · `+r+`° 착지. `+i,X(`jump`).textContent=$.trigger===null?`없음`:Math.round($.quality*100)+` %`}if(i&&(X(`crashScore`).hidden=!1,c0||(X(`resultLabel`).textContent=$.reason),!kv&&C0.fall?.settled&&(kv=C0.fall.score()),Qe(kv,c0)),X(`duelResult`).hidden=!t||!Xv,t&&Xv){if(s0||Z&&!g0)X(`duelResult`).textContent=r===Xv?`무승부!`:r>Xv?`이겼습니다: `+T0(r-Xv)+`!`:`부족했습니다: `+T0(Xv-r)+`.`;else if(Z)X(`duelResult`).textContent=$.cm===Xv?`동점!`:$.cm>Xv?`더 멀리 날았습니다: `+w0($.cm-Xv)+` 더!`:`부족했습니다: `+w0(Xv-$.cm)+`.`;else{let e=(Math.abs(Xv-$.ms)/1e3).toFixed(3).replace(`.`,`,`);X(`duelResult`).textContent=$.ms===Xv?`동점!`:$.ms<Xv?`기록 경신: `+e+`초!`:`늦었습니다: `+e+`초 뒤.`}}R0||(lv=$e(I0,p0)),D0=0,Gv=0,R0||n&&!K0.matches||Kv(),Hv=Z&&t,cv(`result`),E0=!0,X(`results`).classList.toggle(`record-run`,z0&&!R0),X(`results`).classList.toggle(`has-points`,!!n),R0||X(`results`).setAttribute(`data-burst`,``),X(`results`).showModal(),X(`results`).scrollTop=0,X(`again`).focus({preventScroll:!0})}var Dv=0;X(`graphics`).addEventListener(`graphicschange`,()=>{E0=!0});function Ov(){[`run`,`coast`].includes(Q)&&!P0&&(P0=!0,Dv=0,E0=!0,Et(!0),Jt(),Fv(),Vn(),X(`bank`).hidden=!c0||R0||Q!==`run`||!$.tick,X(`pauseMenu`).showModal())}X(`bank`).onclick=()=>{c0&&!R0&&Q===`run`&&$.tick&&($.status=`finished`,$.manual=!0,I0[$.tick-1]={...I0.at(-1),status:`finished`,manual:!0},X(`graphics`).close(),X(`pauseMenu`).close(),Ev())},X(`stop`).onclick=Ov,X(`pauseMenu`).onclose=()=>{X(`bank`).hidden=!0,Et(!1),P0=!1,j0=performance.now()},X(`guide`).onclick=()=>{X(`info`).showModal(),Fv()},a0(`.dismiss, .x:not(.back)`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),X(`results`).oncancel=e=>{e.preventDefault(),yv()};var kv=null,Av=new Map,jv=new Map,Mv=null;function Nv(){let e=[...Av.values(),...jv.values()];return Number(e.includes(1))-Number(e.includes(-1))}function Pv(){let e=i0.pitch($);if(e)return e;let t=[...Av.values(),...jv.values()];return Number(t.includes(4))-Number(t.includes(-4))}function Fv(){i0.clear(),Av.clear(),Mv=null,jv.clear()}function Iv(e,t){Q===`ready`&&av(k0+t*(Z?1:.4)),Q===`run`&&typeof e==`number`&&!R0&&jv.set(e,t),Av.set(e,t)}addEventListener(`keydown`,e=>{if(e.isComposing||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey)return;let t=e.code;if(!W0.hidden){(t===`Space`||t===`Enter`||t===`NumpadEnter`)&&(e.preventDefault(),e.repeat||nv());return}let n=document.activeElement?.closest(`dialog[open]`)||document.querySelector(`dialog[open]`);if(!(e.target instanceof HTMLElement&&(e.target.matches(`input:not([type=range]), textarea, select`)||e.target.isContentEditable)||e.shiftKey)){if(X(`cinema`).open)(t===`Space`||t===`Escape`)&&(e.preventDefault(),e.repeat||vv());else if(n){if(t===`KeyB`&&!e.repeat&&(n===X(`results`)||n===X(`graphics`))){e.preventDefault(),X(`music`).click();return}if(t===`Escape`||t===`Space`&&e.target instanceof HTMLButtonElement&&e.target!==X(`again`)){e.repeat&&e.preventDefault();return}let r=(n===X(`results`)?{Space:`again`,KeyP:`replay`,KeyK:`movie`,KeyF:`fallReplay`,KeyR:`reset`}:n===X(`graphics`)?{KeyM:`motion`,KeyC:`chase`}:n===X(`pauseMenu`)?{KeyR:`reset`,KeyG:`pauseVisual`,KeyM:`motion`,KeyB:`music`,KeyC:`chase`}:{})[t];r&&(e.preventDefault(),e.repeat||(r===`reset`?yv():!X(r).hidden&&!X(r).disabled&&X(r).click()))}else if(t===`Space`&&e.repeat)e.preventDefault();else if(Q===`ready`&&!e.repeat&&[`KeyG`,`KeyT`,`KeyH`].includes(t))e.preventDefault(),X({KeyG:`visual`,KeyT:`leaders`,KeyH:`guide`}[t]).click();else if(t===`Space`&&e.target instanceof HTMLButtonElement&&e.target.matches(`:focus-visible`)&&e.target!==fv&&e.target!==X(`drop`))e.repeat&&e.preventDefault();else if(t===`KeyC`&&!e.repeat&&(fv.hidden?!Z&&!R0&&X(`chase`).click():fv.click()),!e.repeat&&t===`KeyB`&&X(`music`).click(),!e.repeat&&t===`KeyM`&&X(`motion`).click(),[`ArrowUp`,`ArrowDown`,`KeyW`,`KeyS`].includes(t))e.preventDefault(),!e.repeat&&Q===`run`&&Av.set(t,t===`ArrowUp`||t===`KeyW`?-4:4);else if([`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`].includes(t))e.preventDefault(),e.repeat||Iv(t,t===`ArrowLeft`||t===`KeyA`?-1:1);else if(t===`Space`||t===`Escape`||t===`KeyR`){if(e.preventDefault(),e.repeat)return;(t===`Escape`||t===`Space`)&&!X(`exitReplay`).hidden?X(`exitReplay`).click():t===`KeyR`?yv():Q===`ready`&&t===`Space`?bv():t===`Space`?Z?wv():Sv():Ov()}}}),addEventListener(`keyup`,e=>Av.delete(e.code)),addEventListener(`blur`,()=>{Fv(),Ov()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?((Hv||Q===`ready`)&&Vn(),Fv(),Ov()):Q0()});for(let[e,t]of[[`minus`,-1],[`plus`,1],[`turnL`,-1],[`turnR`,1],[`lower`,-4],[`raise`,4]]){let n=X(e);n.onpointerdown=e=>{n.setPointerCapture(e.pointerId),Iv(e.pointerId,t)},n.onclick=n=>{n.detail||(Q===`ready`?av(k0+t*(Z?1:.5)):Q===`run`&&!P0&&!R0&&jv.set(e,t))},n.onlostpointercapture=Lv}X(`view`).onpointerdown=e=>{P0||R0||Q===`ready`&&Mv||(Q===`ready`?Mv={id:e.pointerId,x:e.clientX,start:k0,span:Z?22:C0.openingSpan()}:Q===`run`&&Z&&!$.took?wv():Q===`run`&&Iv(e.pointerId,e.clientX<innerWidth/2?-1:1),e.target.setPointerCapture(e.pointerId))},X(`view`).onpointermove=e=>{Mv?.id===e.pointerId?av(Mv.start+(e.clientX-Mv.x)*Mv.span/innerWidth):Q===`run`&&Av.has(e.pointerId)&&Math.abs(e.clientX-innerWidth/2)>10&&Iv(e.pointerId,e.clientX<innerWidth/2?-1:1)},X(`view`).onlostpointercapture=Lv;function Lv(e){i0.release(e.pointerId,e.type!==`pointerup`),(e.type===`pointercancel`||e.type===`lostpointercapture`&&Av.has(e.pointerId))&&jv.delete(e.pointerId),Mv?.id===e.pointerId&&(Mv=null),Av.delete(e.pointerId)}addEventListener(`pointerup`,Lv),addEventListener(`pointercancel`,Lv),screen.orientation?.addEventListener(`change`,Fv);function Rv(e){let{total:t,speed:n,cm:r,degrees:i,headFirst:a,airCm:o,heightCm:s,airBonus:c}=e.score();X(`fallCombo`).hidden=!1,X(`cue`).hidden=!0,X(`liveFall`).textContent=t+` fallpoeng`,X(`liveBonus`).hidden=!a,X(`liveImpact`).textContent=`충격 `+(n/10).toFixed(1).replace(`.`,`,`)+` km/t`,X(`liveSlide`).textContent=w0(r),X(`liveAir`).hidden=!c,c&&(X(`liveAir`).textContent=`높이 `+s+`cm · 공중에서 `+o+`cm · +`+c+` p`);let l=X(`liveSpin`),u=String(Math.floor(i/180));if(l.dataset.turn!==u){l.dataset.turn=u;let e=document.createElement(`b`);l.replaceChildren(e)}l.firstChild.textContent=i+`°`,X(`pace`).textContent=Math.round(e.speed*m)}function zv(){X(`clock`).textContent=T0(s0?$.points:$.ms),X(`pace`).textContent=Math.round(Math.hypot($.vx,$.v,$.vy)*m);let e=Z?C($.took?$.flight/(110*le):$.s/ue):c0?1-$.tick/ch:C($.s/m0);if(X(`fraction`).style.transform=`scaleX(`+e+`)`,c0){let e=lh($.tick);X(`lapLabel`).textContent=(R0?`리플레이`:`점수`)+` · `+Math.floor(e/60)+`:`+String(e%60).padStart(2,`0`)}let t=!Z&&$.air>.025&&$.s>1;if(!Z){Cv.hidden=!r0.matches&&t;let e=i0.pitch($),n=e>0?`lift`:e<0?`lower`:t?`air`:`ground`;Cv.dataset.state!==n&&(Cv.dataset.state=n)}X(`steer`).classList.toggle(`learnt`,!Z&&!t&&$.tick>490),X(`tilt`).hidden=r0.matches||!t,document.querySelector(`#steer .cap`).hidden=!Z,X(`lower`).classList.toggle(`held`,Pv()<0),X(`raise`).classList.toggle(`held`,Pv()>0),X(`cue`).classList.remove(`ok`),!Z&&!c0&&(X(`hud`).style.setProperty(`--zoom`,bm($.s-m0+420)),$.s>=m0-11&&(X(`lapLabel`).textContent=R0?`리플레이 · ⅛×`:`슬로모션 · ⅛×`));let n=$.air>.38&&$.s>3?`점프 · `+w0(Math.round($.flight*f*100)):``;if(Z){sv($.s),X(`lapLabel`).textContent=(R0?`리플레이 · `:``)+($.took?`거리`:`가장자리까지`),X(`clock`).textContent=$.took?w0($.cm||Math.round($.flight*.08*100)):Math.round(De($.s))+` cm`,X(`takeoff`).hidden=$.took||R0,X(`steer`).hidden=!$.took||R0||Q!==`run`;let e=De($.trigger??$.s),t=$.trigger!==null;!$.took&&!R0&&X(`push`).disabled!==t&&(X(`push`).disabled=t,X(`pushLabel`).textContent=t?`도약 입력됨`:`도약 · 한 번 누르기`);let r=Math.round((.14-.32*$.angle)*180/Math.PI);document.querySelector(`#steer .cap`).textContent=`각도 `+r+`° / 15°`;let i=$.took&&$.airSteps<30;n=i||!$.took&&t?ke($.trigger):$.took?$.air<3*.4&&$.flight>4?`착지 · ⅒×`:r>21?`너무 높음`:r<5?`스키 끝 올리기`:r>=14&&r<=16?`좋은 자세`:`← 올리기 · 내리기 →`:``,X(`cue`).classList.toggle(`ok`,$.took&&!i?r>=14&&r<=16:t&&Oe(e)===`hit`)}s0&&!n&&!$.chain&&$.s<25&&(n=`턴하고 부드럽게 착지해 점수를 얻으세요`),s0&&$.chain&&$.tick-$.lastMove<=325&&!n&&(n=$.trick+` +`+$.award+($.chain>1?` · ×`+(1+($.chain-1)*.25).toLocaleString(`ko-KR`):``),X(`cue`).classList.add(`ok`)),Q===`run`&&$.snowLoad>.38&&!$.air&&(X(`cue`).classList.remove(`ok`),n=Math.abs($.lean)>.45?`눈사태 · 자세 바로`:`눈사태`),X(`cue`).hidden=!n,X(`cue`).textContent=n;let r=Z&&-Pv()||Nv();X(`turnL`).classList.toggle(`held`,r<0),X(`turnR`).classList.toggle(`held`,r>0)}function Bv(){if(R0){$=I0[$.tick];return}let e=Z?b0?2:$.took?-Pv()||Nv():0:ae(Nv(),Pv(),i0.takeImpulse()||b0);b0=!1,e!==F0&&(L0.push([$.tick,e]),F0=e),jv.clear(),v0($,F0),F0>=11&&($.air||i0.clear(),F0-=16),F0===2&&(F0=0),I0.push({...$,support:null,windTime:M0})}function Vv(){if(cv(`coast`),!Z&&$.status===`finished`&&(X(`lapLabel`).textContent=R0?`리플레이 · 결승`:s0?`계곡 도착 · +100`:`최종 시간`,X(`hud`).classList.add(`timed`),X(`cue`).hidden=!0),em($,p0)?.dynamic){if(X(`lapLabel`).textContent=R0?`리플레이`:$.swept?`눈사태`:`충돌 카메라`,R0)return;X(`exitReplay`).hidden=!1,X(`exitReplay`).textContent=`건너뛰기`}}var Hv=!1,Uv=null,Wv=0,Gv=0;function Kv(){Tn(`score`),Gv=M0+.66}var qv=0,Jv=-1/0;function Yv(e){requestAnimationFrame(Yv);let t=C((e-j0)/1e3,0,.12);if(j0=e,G0.open&&!document.hidden){if(Rn(Z,s0,k0),X(`board`).open&&n0(e),!E0)return}else document.hidden||n0(e);if(document.hidden||uv)return;if(P0){if(K0.matches||(Dv+=t),!E0&&(K0.matches||e-Jv<32))return;E0=!1,Jv=e,C0.draw($,`paused`,M0,N0,R0,I0,``,Dv);return}if(M0+=t,r0.matches&&!E0&&(Q===`ready`||Q===`result`)){if(document.querySelector(`dialog[open]:not(#results):not(#graphics)`)&&!Hv||Q===`ready`&&!Av.size&&!Mv&&e-Jv<32)return;Jv=e}if(Q===`result`||r0.matches&&Q!==`run`||C0.adapt(t),Q===`ready`){W0.hidden&&Rn(Z,s0,k0),Z0=Math.max(0,Z0-t);let e=Nv();Z?(qv=e?qv+t:0,qv>.29&&(av(k0+e),qv=.19)):e&&av(k0+e*t*6.5),X(`minus`).classList.toggle(`held`,e<0),X(`plus`).classList.toggle(`held`,e>0)}else if(Q===`run`){let e=gv()===`macro`,n=e||(Z?$.took&&$.flight>4&&$.air<3*.4:$.s>=m0-11);for(A0+=t*(e?.075:Z?n?.1:.24:n?.125:.5)/p,!Z&&!R0&&(X(`lapLabel`).textContent=s0?`점수`:`시간`);A0>=.008333333333333333&&$.status===`running`;){let e=$.air>0,t=Z&&!$.took;Bv(),t&&$.took&&En($);for(let e of $.brushes)e.tick===$.tick&&On(e);if(e&&$.air===0){i0.clear();for(let[e,t]of Av)typeof e==`number`&&Math.abs(t)===4&&Av.delete(e);$.status!==`crash`&&Dn($,n)}A0-=h}if(Vn($,n,p0),zv(),$.status!==`running`){if($.status===`finished`&&!c0?!R0&&!Z&&(wn(523,.45),Tn(`line`)):$.status===`crash`&&kn($,em($,p0)),c0&&$.status===`finished`){Ev();return}Vv(),Bn()}}else if(Q===`coast`){N0+=t;let e=$.status===`finished`?Z?km(I0.at(-1),Em(N0),B):km(I0.at(-1),Tm(N0),p0):null;Hn(e||$,C0.fall,N0),e&&(X(`pace`).textContent=Math.round(Math.hypot(e.v,e.vx,e.vy)*m)),C0.fall?(C0.impact>1.25&&N0>S0+.19&&(Fn(C0.impact,C0.fall,C0.impactPoint),S0=N0),C0.fall.settled&&(x0+=t),x0>.55&&Ev()):(e?Z?N0>.72:e.stoppedFor>.49||N0>4.25:N0>.88)&&Ev()}let n;if(Q===`result`){Z&&Xe(e,K0.matches)&&!R0&&Kv(),!R0&&Wv&&Gv&&M0>=Gv&&(Tn(Wv),Wv=0,Gv=0);let r=Hv;if(r){N0+=t;let e=km(I0.at(-1),Em(N0),B);e.stoppedFor>.36?(Hv=!1,Vn(),!R0&&!K0.matches&&(Uv=Fe(I0))):Hn(e,null,N0)}else Uv&&!K0.matches?(n=Uv(t),n?.release&&En(n.frame),n?X(`view`).dataset.shot!==n.shot&&(X(`view`).dataset.shot=n.shot):(Uv=null,delete X(`view`).dataset.shot)):K0.matches||(D0+=t);if(!E0&&!r&&!n&&(K0.matches||e-O0<32))return;O0=e}E0=!1;let r=n?.shot??gv(),i=Q===`run`&&A0<0,a=C0.draw(n?n.frame:i?{...$,y:$.y-.48*(A0/.21)**2}:$,Q,M0,n?n.post:N0,R0||!!n,I0,r,Q===`result`?D0:0,W0.hidden&&!G0.open?Z0/.62:1);Q===`coast`&&C0.fall&&Rv(C0.fall),Gt(a,Q===`coast`||r===`macro`),X(`loading`).hidden=!0}requestAnimationFrame(Yv);var Xv=Number(document.body.dataset.target);Xv&&(X(`target`).textContent=`목표: `+(g0?w0(Xv):T0(Xv)),X(`target`).hidden=!1);