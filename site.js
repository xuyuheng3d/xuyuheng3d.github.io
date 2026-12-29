const $=s=>document.querySelector(s)
for(let n=0;n<6;n++) $('.star').innerHTML+='<i style="--n:'+n+'"></i>'
const cv=$('.art canvas'),c=cv.getContext('2d'),tau=2*Math.PI
let mode=0
function graphic(){
 let seed=352
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 c.setTransform(1,0,0,1,700,700);c.clearRect(-700,-700,1400,1400)
 const lime='#c0ff00'
 function arc(r,w,a=0,b=tau,col=lime){c.beginPath();c.arc(0,0,r,a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 arc(659,1,0,tau,'#737770')
 for(let i=0;i<360;i++){
  c.rotate(tau/360);c.fillStyle=i%10?'#858980':'#ddd'
  c.fillRect(-1,-650,i%10?1:3,i%10?9:23)
 }
 arc(672,6,3.47,4.04);arc(672,6,.33,.49)
 arc(614,2,0,1.55);arc(614,2,3.2,5.9)
 c.save()
 if(mode===0){
  arc(446,293)
  c.globalCompositeOperation='destination-out'
  c.rotate(.49)
  for(let i=0;i<3;i++)c.fillRect(80+i*32,-600,12,375)
  c.restore()
  let frame=c.getImageData(0,0,1400,1400),p=frame.data
  for(let y=-610;y<610;y++){
   const shift=rand()**10*100*rand(),dx=rand()**6*36
   for(let x=-610;x<610;x++){
    const d=Math.sqrt(x*x+y*y)
    if(d>606||d<222)continue
    let k=((y+700)*1400+x+700)*4
    const a=Math.max(0,(y-x*.75)/720+.15)
    let strength=a*a*(.42+Math.sin(y*.045+x*.016)*.09+shift/200)+Math.max(0,(390-d)/110)*.28
    if(d>299&&d<593&&rand()<strength*(.5+rand()*.6)+.012)p[k+3]=0
    else if(d<300&&rand()<strength*(1-(300-d)/70)){p[k]=192;p[k+1]=255;p[k+3]=255}
    if(x<0&&y>0&&d>290&&d<587&&dx>20)p[k+3]*=.22
   }
  }
  c.putImageData(frame,0,0)
  for(let i=0;i<5300;i++){
   let angle=1.36+rand()*1.95,r=310+rand()*272
   c.fillStyle=rand()>.43?'#101209':lime
   c.fillRect(Math.cos(angle)*r,Math.sin(angle)*r,rand()**6*65+2,rand()*4)
  }
  arc(278,2,.44,3.35);arc(278,3,3.45,5.94)
 }else if(mode===1){
  for(let i=0;i<3;i++){
   c.rotate(tau/3);c.fillStyle=lime
   c.beginPath();c.moveTo(-490,275);c.lineTo(-52,-485);c.lineTo(61,-290);c.lineTo(-265,275);c.fill()
   for(let j=0;j<13;j++)c.fillRect(-230,275-j*10,350-j*20,4)
  }c.restore()
 }else{
  for(let i=0;i<36;i++){c.rotate(tau/36);c.fillStyle=lime;c.fillRect(-16,-585,32,265+100*Math.sin(i*tau/12))}c.restore()
 }
 arc(178,1,0,tau,'#848680')
 for(let j=0;j<4;j++){arc(178,7,j*tau/4-.042,j*tau/4+.042);c.rotate(tau/4)}
 $('#count').textContent='0'+(mode+1)+' / 03'
 $('.edition').textContent='FIG. 0'+(mode+1)+'  /  '+['ORBIT','DELTA','PULSE'][mode]
}
graphic()
document.querySelectorAll('.controls button').forEach((el,i)=>el.onclick=()=>{
 mode=(mode+(i?1:2))%3;graphic()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.art').animate([{opacity:.15,clipPath:'inset(44% 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:290,easing:'ease-out'})
})
// 名称、图片文件前缀、各视图、作品类型
const modelGroups=[
 ['角色建模','CHARACTERS',[
  ['傀儡师','puppet',['正面','侧面','背面'],'角色服饰'],
  ['灯笼少年','lantern',['正面','斜侧','背面'],'原创角色'],
  ['蛇身女像','siren',['雕刻多视图'],'高模雕刻']]],
 ['场景道具','ENVIRONMENT & PROPS',[
  ['缠柄战斧','axe',['多视图'],'木材与金属'],
  ['赤纹长剑','sword',['正视','斜侧','侧视'],'武器设计'],
  ['碧色波刃','jade',['材质','白模','侧视'],'材质对比']]],
 ['硬表面','HARD SURFACE',[
  ['枪械模型','gun',['视图 A','视图 B'],'机械结构']]]
]
const projects={
 '建模作品':[...modelGroups,...[['其他作品','STYLIZED 3D',[
  ['云朵餐车','cart',['正视图'],'卡通场景'],
  ['向日葵与甜点','flower',['静物组合'],'风格化静物'],
  ['小猪厨师','chef',['正面','斜侧','背面'],'卡通角色']]]]],
 'AI 游戏制作':[['岁灯谣','AI GAME ART',null,{id:'suideng',length:'04:17',role:'游戏实机演示',text:'跟随头顶灯笼的小人穿过夜林，走进一间旧屋。沿着灯火、纸窗和桌上的物件寻找线索，解开机关。'}]],
 '交互作品':[['东坡食光：火候千年','H5 INTERACTION',null,{id:'dongpo',length:'02:09',role:'美术指导 · 交互设计',text:'用水墨画卷串起苏东坡与东坡肉的故事。沿着画面中的提示，翻动锅里的肉块、挖开泥土，在一步步操作中了解这道菜的由来。'}]],
 '动画与影视':[
  ['保护地球生物的多样性','ANIMATION & FILM',null,{id:'diversity',length:'01:11',role:'二维科普动画',text:'从森林里的昆虫到水下的鱼群，用平面动画展示物种、遗传和生态系统三个层面的多样性。'}],
  ['农业生物质科普：变废为宝的绿色宝藏','ANIMATION & FILM',null,{id:'biomass',length:'01:24',role:'农业科普短片',text:'秸秆、林业废弃物和禽畜粪便能变成什么？跟随动画里的讲解员，看农业废弃物如何转化成燃料、饲料和造纸原料。'}],
  ['褪色','AIGC SHORT FILM',null,{role:'美术指导 · AI 画面筛选',length:'2026.03 — 06',text:'在一个人类逐渐失去创意的世界里，主人公试着用颜料唤回人们的想象力。这部微电影获得未来设计师大赛 AIGC 省级三等奖。',note:'项目简介 · 影片暂未公开'}]],
 '绘画作品':[],
}
const num=n=>String(n).padStart(2,'0')
let images=[],index=0
const slugs=['models','game','interaction','animation','drawing']
const names=Object.keys(projects)
const directory=$('#directory')
const list=$('#list')
names.forEach((name,n)=>{
 const rows=projects[name],id=slugs[n],film=rows[0]?.[3]
 const preview=film?.id?`<span class="peek"><img src="./${film.id}.jpg" alt=""><i>▶</i></span>`:''
 const info=n===3?'2 部短片 · 1 张海报':film?.id?rows[0][0].split('：')[0]+' · '+film.length:''
 directory.insertAdjacentHTML('beforeend',`<a href="#${id}"><span class="mono">${num(n+1)}</span><span class="label">${name}${info?'<small>'+info+'</small>':''}</span>${preview||'<i class="jump">↘</i>'}</a>`)
 const group=document.createElement('section')
 group.className='chapter';group.id=id;group.setAttribute('aria-label',name)
 group.innerHTML=rows.map(([title,en,items,film],i)=>{
  let content=''
  if(items){
   content='<div class="gallery">'+items.map(([label,key,views,type],j)=>{
    
    const viewsHTML=views.map((view,v)=>{
     const id=images.push({url:'./'+key+(v+1)+'.webp',name:label+'　/　'+view})-1
     return `<button class="shot" data-id="${id}" aria-label="放大查看${label} · ${view}"><img loading="lazy" src="./${key}${v+1}-s.webp" alt="${label} · ${view}"><span class="expand">↗</span></button>`
    })
    if(key==='gun')return viewsHTML.map((v,k)=>`<figure>${v}<figcaption>${label} <em>${views[k]}</em></figcaption></figure>`).join('')
    return `<figure class="${key}">${viewsHTML[0]}<figcaption>${label} <em>${type}</em></figcaption>${views.length>1?`<div class="angles">${viewsHTML.slice(1).join('')}</div>`:''}</figure>`
   }).join('')+'</div>'

   return `<details open><summary class="row"><span class="mono">M.${num(i+1)}</span>${title}<em>${en}</em></summary>${content}</details>`
  }
  const heading=i===0?`<div class="headline"><span class="mono">${num(n+1)}</span>${name}<em>${en}</em></div>`:''
  if(!film.id)return `<div class="feature"><h3>${title}</h3><span class="mono">${film.length}</span></div><div class="notes"><h4>${film.role}</h4><div><p>${film.text}</p><p class="note">${film.note}</p></div></div>`
  return `${heading}<div class="clip">
   <div class="screen">
    <video id="v-${film.id}" controls playsinline preload="none" aria-label="${title}" src="./${film.id}.mp4" poster="./${film.id}.jpg"></video>
    <button class="launch" aria-label="展开并播放${title}" aria-controls="v-${film.id}" aria-expanded="false">
     <img alt="" loading="lazy" src="./${film.id}.jpg">
     <span class="playmark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L20 12 7 20Z"/></svg></span>
     <span class="duration mono">${film.length}</span>
    </button>
   </div>
   <div class="caption"><div><h3>${title}</h3><span>${film.role}</span></div>
   <button class="shrink" aria-label="收起${title}">↙ 收起</button></div>
   <p class="synopsis">${film.text}</p>
  </div>`

 }).join('')||`<div class="headline"><span class="mono">${num(n+1)}</span>${name}<em>DRAWING</em></div><p class="note">绘画作品暂未公开</p>`
 if(id==='animation'){
  const pair=document.createElement('div')
  pair.className='reel'
  pair.append(...group.querySelectorAll('.clip'))
  group.querySelector('.headline').after(pair)
  const poster=images.push({name:'风起高淳 · 千年羽扇传奇　/　海报',url:'./fan.png'})-1
  group.insertAdjacentHTML('beforeend',`<div class="poster"><button data-id="${poster}" class="shot" aria-label="放大预览风起高淳海报"><img loading="lazy" src="./fan.png" alt="风起高淳 · 千年羽扇传奇"><span class="expand">↗</span></button><div><em>FILM POSTER</em><h3>风起高淳</h3><p>千年羽扇传奇</p><button data-id="${poster}" class="posterlink">放大海报　↗</button></div></div>`)
 }
 list.append(group)
})
const duo=document.createElement('div')
duo.className='reel duo'
$('#game').before(duo)
duo.append($('#game'),$('#interaction'))
let duoIndex=location.hash==='#interaction'?2:1
let playingCard=null
function collapse(card,restoreFocus=false){
 const video=card.querySelector('video')
 const btn=card.querySelector('.launch')
 const reel=card.closest('.reel')
 video.pause()
 btn.setAttribute('aria-expanded','false')
 card.classList.remove('wide')
 reel.removeAttribute('data-wide')
 if(playingCard===card)playingCard=null
 if(restoreFocus)btn.focus({preventScroll:true})
}
function expand(card){
 const reel=card.closest('.reel')
 const video=card.querySelector('video')
 if(playingCard&&playingCard!==card){
  const oldRow=playingCard.closest('.reel')
  if(oldRow!==reel){
   const before=reel.getBoundingClientRect().top
   oldRow.classList.add('no-motion')
   collapse(playingCard)
   const delta=reel.getBoundingClientRect().top-before
   if(delta)scrollBy({top:delta,behavior:'instant'})
   oldRow.classList.remove('no-motion')
  }else collapse(playingCard)
 }
 playingCard=card
 card.classList.add('wide')
 card.querySelector('.launch').setAttribute('aria-expanded','true')
 reel.dataset.wide=card===reel.querySelector('.clip')?'left':'right'
 if(reel===duo)duoIndex=reel.dataset.wide==='left'?1:2
 video.focus({preventScroll:true})
 video.play().catch(syncSound)
 syncSound()
 schedule()
 // Keep the expanded frame below the sticky header and above the mobile shortcuts.
 requestAnimationFrame(()=>{
  if(playingCard!==card)return
  const bounds=card.querySelector('.screen').getBoundingClientRect()
  const top=$('header').offsetHeight+20
  const bottom=innerHeight-($('#upnext').offsetHeight||0)-58
  const targetH=Math.min(innerHeight*.62,reel.clientWidth*(innerWidth<=680?1:.78)*9/16)
  if(bounds.top<top||bounds.top+targetH>bottom){
   window.scrollBy({top:bounds.top-top-Math.min(75,Math.max(0,(bottom-top-targetH)/2)),behavior:reduce.matches?'instant':'smooth'})
  }
 })
}
list.querySelectorAll('.clip').forEach(card=>{
 card.querySelector('.launch').onclick=()=>expand(card)
 card.querySelector('.shrink').onclick=()=>collapse(card,true)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&playingCard&&!document.fullscreenElement&&!viewer.open)collapse(playingCard,true)
})
function markSection(id){
 if(id!=='#game'&&id!=='#interaction')return
 const target=$(id)
 duoIndex=id==='#game'?1:2
 if(playingCard&&playingCard.closest('.reel')===duo&&!target.contains(playingCard))collapse(playingCard)
 schedule()
}
directory.addEventListener('click',event=>markSection(event.target.closest('a')?.hash))
window.addEventListener('hashchange',()=>markSection(location.hash))




const movies=Array.from(document.querySelectorAll('video'))
movies.forEach(v=>v.addEventListener('play',()=>movies.forEach(other=>{if(v!==other)other.pause()})))
const offscreen=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting&&!document.fullscreenElement&&!document.pictureInPictureElement)target.pause()
}))
movies.forEach(v=>offscreen.observe(v))

const viewer=$('#viewer'),frame=$('#frame'),large=$('#large')
let scale=1,x=0,y=0,start=null
function transform(){
 const boundX=Math.max(0,(large.clientWidth*scale-frame.clientWidth)/2)
 const boundY=Math.max(0,(large.clientHeight*scale-frame.clientHeight)/2)
 x=Math.max(-boundX,Math.min(boundX,x));y=Math.max(-boundY,Math.min(boundY,y))
 large.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
 $('#reset').textContent=Math.round(scale*100)+'%'
 frame.style.cursor=scale>1?'grab':'zoom-in'
 $('#minus').disabled=scale===1;$('#plus').disabled=scale===5
}
function zoom(value,cx=0,cy=0){
 const z=Math.min(5,Math.max(1,value))
 x=cx-(cx-x)*z/scale;y=cy-(cy-y)*z/scale
 scale=z;transform()
}
function show(i){
 index=(i+images.length)%images.length
 const obj=images[index]
 $('#counter').textContent=num(index+1)+' / '+num(images.length)
 $('#caption').textContent=obj.name
 large.classList.toggle('still',obj.url.includes('flower'));large.alt=obj.name;large.src=obj.url
 if(!viewer.open)viewer.showModal()
 x=y=0;zoom(1)
}
$('#list').onclick=e=>{const b=e.target.closest('[data-id]');if(b)show(Number(b.dataset.id))}
$('#close').onclick=()=>viewer.close()
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
$('#minus').onclick=()=>zoom(scale/1.5)
$('#plus').onclick=()=>zoom(scale*1.5)
$('#reset').onclick=()=>zoom(1)
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft')show(index-1)
 if(e.key==='ArrowRight')show(index+1)
 if(e.key==='+')zoom(scale*1.5)
 if(e.key==='-')zoom(scale/1.5)
}
frame.onwheel=e=>{e.preventDefault();zoom(scale*(e.deltaY>0?.83:1.2),e.clientX-innerWidth/2,e.clientY-innerHeight/2)}
frame.onpointerdown=e=>{
 if(!e.isPrimary)return
 start={x:e.clientX,y:e.clientY,left:x,top:y};frame.setPointerCapture(e.pointerId)
}
frame.onpointermove=e=>{
 if(start&&scale>1&&e.isPrimary){x=start.left+e.clientX-start.x;y=start.top+e.clientY-start.y;transform()}
}
frame.onpointerup=e=>{
 if(!start||!e.isPrimary)return
 const dx=e.clientX-start.x,dy=e.clientY-start.y
 start=null
 if(Math.hypot(dx,dy)<6)zoom(scale===1?2:1,e.clientX-innerWidth/2,e.clientY-innerHeight/2)
 else if(scale===1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(index-Math.sign(dx))
}
frame.onpointercancel=()=>start=null
window.addEventListener('resize',()=>{if(viewer.open)transform()})
const links=Array.from(document.querySelectorAll('nav a'))
function highlight(){
 const current=innerHeight+scrollY>=document.documentElement.scrollHeight-3?links.at(-1):links.filter(l=>$(l.hash).getBoundingClientRect().top<innerHeight*.35).pop()||links[0]
 links.forEach(l=>l.classList.toggle('active',l===current))
}
const home=$('#home'),art=$('.art'),aim=$('.target'),meter=$('.reading')
const chapters=slugs.map(id=>document.getElementById(id)),jumps=Array.from(directory.children)
const nextLink=$('#upnext'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let active=-1,pending=false
function syncPage(){
 pending=false
 highlight()
 const height=innerHeight,edge=$('header').offsetHeight
 const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-height)
 meter.style.transform='scaleX('+progress+')'
 const depth=Math.min(1,Math.max(0,scrollY/home.offsetHeight))
 if(!reduce.matches&&depth<1){
  art.style.setProperty('--turn',depth*38+'deg')
  art.style.setProperty('--zoom',1+depth*.15)
  $('.star').style.rotate=depth*105+'deg'
 }
 art.querySelectorAll('canvas').forEach(el=>el.style.animationPlayState=depth<1?'running':'paused')
 const line=edge+Math.min(height*.23,180)
 let current=Math.max(0,chapters.findLastIndex(el=>el.getBoundingClientRect().top<=line))
 if(current===2)current=duoIndex
 if(current!==active){
  active=current
  jumps.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
  const next=active===1?3:active+1
  nextLink.href=active<4?'#'+slugs[next]:'#about'
  nextLink.innerHTML='<span>'+num(active+1)+'　'+names[active]+'</span><b>'+(active===4?'关于我':'下一组　'+names[next])+'　↓</b>'
 }
 const rect=(active===1||active===2?duo:chapters[active]).getBoundingClientRect()
 jumps[active].style.setProperty('--fill',Math.max(0,Math.min(1,(line-rect.top)/rect.height)))
 const bounds=list.getBoundingClientRect()
 nextLink.classList.toggle('visible',bounds.top<edge+90&&bounds.bottom>height*.52)
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(syncPage)}}
window.addEventListener('scroll',schedule,{passive:true})
window.addEventListener('resize',schedule)
new ResizeObserver(schedule).observe(list)
document.fonts.ready.then(schedule)
syncPage()
const enter=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  enter.unobserve(target)
  if(reduce.matches)continue
  const delay=target.matches('figure')&&innerWidth>800?[...target.parentNode.children].indexOf(target)*65:0
  target.animate([{opacity:.12,transform:'translateY(26px)'},{opacity:1,transform:'translateY(0)'}],{delay,duration:570,easing:'cubic-bezier(.2,.72,.16,1)',fill:'backwards'})
 }
},{rootMargin:'0px 0px -2% 0px'})
document.querySelectorAll('figure,.reel,.feature,.headline,.notes,.records article,.portrait,.block h2,.contacts').forEach(el=>enter.observe(el))
// A local lattice follows the pointer. Only paint while the field is changing.
const field=$('.field'),pen=field.getContext('2d')
const mouse={x:0,y:0,tx:0,ty:0,opacity:0,on:false}
let tick=0,pulse=null,fieldWidth=0,fieldHeight=0
function resizeField(){
 const dpr=Math.min(2,devicePixelRatio)
 fieldWidth=home.clientWidth;fieldHeight=home.clientHeight
 field.width=Math.round(fieldWidth*dpr);field.height=Math.round(fieldHeight*dpr)
 pen.setTransform(dpr,0,0,dpr,0,0)
}
new ResizeObserver(resizeField).observe(home)
function wake(){if(!tick)tick=requestAnimationFrame(drawField)}
function drawField(time){
 tick=0
 const m=mouse
 pen.clearRect(0,0,fieldWidth,fieldHeight)
 if(reduce.matches){art.style.translate=aim.style.translate='';return}
 m.x+=(m.tx-m.x)*.14;m.y+=(m.ty-m.y)*.14
 m.opacity+=((m.on?1:0)-m.opacity)*.12
 const dx=(m.x/fieldWidth-.5)*m.opacity,dy=(m.y/fieldHeight-.5)*m.opacity
 art.style.translate=dx*24+'px '+dy*18+'px'
 aim.style.translate=dx*48+'px '+dy*42+'px'
 const age=pulse?(time-pulse.at)/950:2
 if(age>=1)pulse=null
 pen.fillStyle='#c0ff00'
 for(let y=10;y<fieldHeight;y+=30)for(let x=10;x<fieldWidth;x+=30){
  const a=x-m.x,b=y-m.y,r=Math.sqrt(a*a+b*b)
  const f=Math.max(0,1-r/255)**2*m.opacity
  const wave=pulse?Math.max(0,1-Math.abs(Math.hypot(x-pulse.x,y-pulse.y)-age*475)/46)*(1-age):0
  if(f+wave<.012)continue
  const i=x+a*f*.38,j=y+b*f*.38,s=1+f*5+wave*4
  pen.globalAlpha=Math.min(.72,f*.64+wave*.65)
  pen.fillRect(i-s,j,s*2,1);pen.fillRect(i,j-s,1,s*2)
 }
 if(pulse||Math.abs(m.x-m.tx)+Math.abs(m.y-m.ty)>.3||Math.abs(m.opacity-Number(m.on))>.003)wake()
}
home.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reduce.matches)return
 const rect=home.getBoundingClientRect()
 mouse.tx=e.clientX-rect.left;mouse.ty=e.clientY-rect.top
 if(!mouse.on){mouse.x=mouse.tx;mouse.y=mouse.ty}
 mouse.on=true;wake()
})
home.addEventListener('pointerleave',()=>{mouse.on=false;wake()})
home.addEventListener('pointerdown',e=>{
 if(reduce.matches||e.target.closest('a,button'))return
 pulse={x:e.clientX,y:e.clientY-home.getBoundingClientRect().top,at:performance.now()};wake()
})
reduce.addEventListener('change',()=>{art.style.removeProperty('--turn');art.style.removeProperty('--zoom');$('.star').style.rotate='';mouse.on=false;wake();schedule()})
if(location.hash&&slugs.includes(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView({behavior:'instant'})


document.querySelectorAll('.copy').forEach(button=>button.onclick=async function(){
 const address=this.previousElementSibling.getAttribute('href').slice(7)
 try{await navigator.clipboard.writeText(address);this.textContent='已复制'}
 catch{prompt('复制邮箱',address)}
 clearTimeout(this.timer)
 this.timer=setTimeout(()=>this.textContent='复制邮箱',1800)
})


// First user interaction unlocks quiet ambient playback.
const soundtrack=$('#music'),soundButton=$('#sound')
let desired=false,started=false,fade=0,seq=0
const level=.34
soundtrack.volume=0
function soundState(){
 const playing=desired&&!soundtrack.paused
 soundButton.classList.toggle('playing',playing)
 soundButton.setAttribute('aria-pressed',String(desired))
 const label=desired?(playing?'关闭背景音乐':'关闭背景音乐（当前已自动暂停）'):'开启背景音乐'
 soundButton.title=label
 soundButton.setAttribute('aria-label',label)
}
function syncSound(){
 const ticket=++seq
 cancelAnimationFrame(fade)
 if(!desired||document.hidden||movies.some(v=>!v.paused&&!v.ended)){
   soundtrack.pause()
   soundtrack.volume=0
   soundState()
   return
 }
 if(!soundtrack.paused&&soundtrack.volume>=level){soundState();return}
 soundtrack.play().then(()=>{
   if(seq!==ticket)return
   soundState()
   const since=performance.now()
   const startVolume=soundtrack.volume
   function ramp(now){
    const t=Math.min(1,Math.max(0,(now-since)/1200))
    soundtrack.volume=startVolume+(level-startVolume)*t
    if(t<1)fade=requestAnimationFrame(ramp)
   }
   fade=requestAnimationFrame(ramp)
 }).catch(()=>{if(seq===ticket){desired=false;soundState()}})
}
soundButton.addEventListener('click',()=>{
 started=true
 desired=!desired
 syncSound()
})
document.addEventListener('click',event=>{
 if(started||event.target.closest('video,.download,#sound,.launch,.shrink'))return
 started=desired=true
 syncSound()
})
movies.forEach(v=>{
 v.addEventListener('play',syncSound)
 v.addEventListener('pause',syncSound)
 v.addEventListener('ended',syncSound)
})
document.addEventListener('visibilitychange',syncSound)
window.addEventListener('pagehide',()=>soundtrack.pause())
window.addEventListener('pageshow',()=>{if(desired)syncSound()})


// Dual render of the graphic. The lens exposes the construction geometry.
const scanLayer=document.createElement('div')
scanLayer.className='construction'
scanLayer.innerHTML='<canvas width="1400" height="1400" aria-hidden="true"></canvas>'
const wire=scanLayer.firstChild
art.append(scanLayer,aim)
const scan=$('#scanner')
function drawWire(){
 const w=wire.getContext('2d')
 w.setTransform(1,0,0,1,700,700)
 w.clearRect(-700,-700,1400,1400)
 w.fillStyle='#070a06';w.beginPath();w.arc(0,0,620,0,tau);w.fill()
 function line(pts,color,width=1){
  w.beginPath()
  for(const [x,y] of pts)w.lineTo(x,y)
  w.strokeStyle=color;w.lineWidth=width;w.stroke()
 }
 for(let t=-600;t<=600;t+=50){
  const d=Math.sqrt(610**2-t*t)
  line([[t,-d],[t,d]],'#242a1b')
  line([[-d,t],[d,t]],'#242a1b')
 }
 for(const r of [86,180,290,605]){
  w.strokeStyle='#7f9361';w.lineWidth=1.5;w.beginPath();w.arc(0,0,r,0,tau);w.stroke()
 }
 const green='#c0ff00',white='#f4fff0'
 const polar=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r]
 if(mode===0){
  // Perspective torus, with a gentle three-lobe twist and varying section.
  function sample(a,b){
   const ripple=Math.sin(3*a+.6)
   const r=446+(145+18*ripple)*Math.cos(b)
   const z=144*Math.sin(b)+42*ripple
   return polar(a+z*.00028,r*1550/(1550-z))
  }
  for(let j=0;j<32;j++){
   let b=Math.PI*j/31
   line(Array.from({length:289},(_,k)=>sample(tau*k/288,b)),j%8===0?white:'#a2e724aa',j%8===0?2.2:1.25)
  }
  for(let i=0;i<144;i++){
   const a=tau*i/144
   line(Array.from({length:42},(_,k)=>sample(a,k*Math.PI/41)),i%12===0?white:green,i%12===0?2:1.1)
  }
 }else if(mode===1){
  for(let i=0;i<42;i++){
   const a=i*.012-Math.PI/2
   line([0,1,2,3].map(k=>polar(a+k*tau/3,565-i*10)),i%7?green:white,i%7?1.6:3)
  }
 }else{
  for(let j=0;j<36;j++){
   const a=j*tau/36,r=265+94*Math.sin(j*tau/12)
   for(let k=0;k<16;k++){
    const radius=r+(577-r)*k/16
    line([polar(a,radius),polar(a+.084,radius),polar(a+.084,radius+16),polar(a,radius+16),polar(a,radius)],k%5?green:white,1.3)
   }
  }
 }
 for(let j=0;j<12;j++){
  const a=j*tau/12
  const [px,py]=polar(a,222)
  w.fillStyle=green;w.fillRect(px-3,py-3,6,6)
 }
}
drawWire()
const rotation=cv.getAnimations()[0]
if(rotation)wire.getAnimations()[0].startTime=rotation.startTime
function toggleScan(){
 const on=art.classList.toggle('inspect')
 scan.setAttribute('aria-pressed',on)
 scan.querySelector('span').textContent=on?'返回实体':'线框扫描'
}
scan.onclick=toggleScan
art.addEventListener('click',toggleScan)
document.querySelectorAll('.controls button').forEach(btn=>btn.addEventListener('click',drawWire))
// View previews keep the main image and the image opened in the viewer in sync.
document.querySelectorAll('figure:has(.angles)').forEach(fig=>{
 const shots=[...fig.querySelectorAll('.shot')],main=shots[0],img=main.querySelector('img')
 const views=shots.map(btn=>({src:btn.querySelector('img').src,alt:btn.querySelector('img').alt,id:btn.dataset.id}))
 const gauge=document.createElement('span')
 gauge.className='viewgauge'
 gauge.innerHTML='<b></b>'+views.map(()=>'<i></i>').join('')
 main.append(gauge)
 function display(i){
  const v=views[i]
  if(img.src!==v.src){
   img.src=v.src;img.alt=v.alt;main.dataset.id=v.id;main.setAttribute('aria-label','放大查看'+v.alt)
   if(!reduce.matches)img.animate([{opacity:.55},{opacity:1}],{duration:170})
  }
  gauge.firstChild.textContent=v.alt.split(' · ').pop()
  gauge.querySelectorAll('i').forEach((el,n)=>el.classList.toggle('lit',n===i))
 }
 display(0)
 main.onpointermove=e=>{
  if(e.pointerType!=='mouse'||reduce.matches)return
  const r=main.getBoundingClientRect()
  display(Math.min(views.length-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*views.length))))
 }
 main.onpointerleave=()=>display(0)
})
document.querySelectorAll('.launch').forEach(btn=>{
 const key=btn.getAttribute('aria-controls').slice(2)
 const strip=document.createElement('span')
 strip.className='strip'
 const ruler=document.createElement('span')
 ruler.className='filmline'
 btn.append(strip,ruler)
 const sprite=new Image()
 sprite.onload=()=>{strip.style.backgroundImage='url("'+sprite.src+'")'}
 btn.onpointermove=e=>{
  if(e.pointerType!=='mouse'||reduce.matches)return
  if(!sprite.src)sprite.src='./'+key+'-strip.webp'
  const r=btn.getBoundingClientRect(),part=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))
  strip.style.backgroundPosition=Math.min(7,Math.floor(part*8))*100/7+'% 50%'
  ruler.style.transform='scaleX('+part+')'
  btn.classList.add('scrub')
 }
 btn.onpointerleave=()=>btn.classList.remove('scrub')
 btn.addEventListener('click',()=>btn.classList.remove('scrub'))
})
