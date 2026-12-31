const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
 sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 1.5V4M12 20v2.5M1.5 12H4m16 0h2.5M4.6 4.6l1.8 1.8m11.2 11.2 1.8 1.8m0-14.8-1.8 1.8M6.4 17.6l-1.8 1.8"/>',
 moon:'<path d="M20.8 14A9.2 9.2 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Zm0 0v15"/>',
 case:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12q10 4 20 0M12 13v3"/>',
 chart:'<path d="M3 20h18M5 16v-3m5 3V9m5 7v-5m5 5V6M3 8l6-5 6 3 6-4"/>',
 medal:'<circle cx="12" cy="9" r="6.6"/><path d="m7.5 14-2 8 6.5-3 6.5 3-2-8M10 9l1.4 1.4L14.5 7"/>',
 key:'<circle cx="16" cy="8" r="6"/><path d="m11.5 12.5-9 9m3-3 3 3m.5-6.5 2.5 2.5M18 6h.01"/>',
 people:'<circle cx="9" cy="7.5" r="4"/><path d="M2 21v-2c0-6 14-6 14 0v2M16 4a4 4 0 0 1 0 7.5M18 15q4 1 4 5v1"/>',
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
 up:'<path d="m6 14 6-6 6 6"/>',
 linkedin:'<rect fill="currentColor" stroke="none" width="22" height="22" x="1" y="1" rx="3"/><path fill="#0c1b33" stroke="none" d="M5 9h3v10H5zM10 9h3v1.4q1-1.7 3.1-1.7 3.6 0 3.6 4.5V19h-3.1v-5.6c0-2.6-3.5-2.6-3.5.2V19H10Z"/><circle cx="6.5" cy="5.8" r="1.7" stroke="none" fill="#0c1b33"/>',
 search:'<circle cx="10.6" cy="10.6" r="7.6"/><path d="m16.5 16.5 5 5"/>',
 save:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.8L5 21V4a1 1 0 0 1 1-1Z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',left:'<path d="m14.5 6-6 6 6 6"/>',right:'<path d="m9.5 6 6 6-6 6"/>',
 play:'<path d="M6 4.7a1 1 0 0 1 1.5-.9L20 11.1a1 1 0 0 1 0 1.8L7.5 20.2a1 1 0 0 1-1.5-.9Z" fill="currentColor" stroke="none"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
}
const svg=n=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>'
const icon=n=>'<i data-icon="'+n+'">'+svg(n)+'</i>'
$$('i[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon))
const themeButton = $('#theme-toggle')
const systemTheme = matchMedia('(prefers-color-scheme: dark)')
const themeKey = 'st-theme'
let hasPreference = false
try { hasPreference = ['dark', 'light'].includes(localStorage.getItem(themeKey)) } catch {}

function displayTheme(theme) {
 const dark = theme === 'dark'
 document.documentElement.dataset.theme = theme
 $('meta[name=theme-color]').content = dark ? '#101b2b' : '#ffffff'
 const action = dark ? 'Switch to light mode' : 'Switch to dark mode'
 themeButton.innerHTML = svg(dark ? 'sun' : 'moon')
 themeButton.title = action
 themeButton.setAttribute('aria-label', action)
}
displayTheme(document.documentElement.dataset.theme)
themeButton.addEventListener('click', () => {
 const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
 hasPreference = true
 displayTheme(theme)
 try { localStorage.setItem(themeKey, theme) } catch {}
})
systemTheme.addEventListener?.('change', event => {
 if (!hasPreference) displayTheme(event.matches ? 'dark' : 'light')
})
window.addEventListener('storage', event => {
 if (event.key !== themeKey && event.key !== null) return
 hasPreference = ['dark', 'light'].includes(event.newValue)
 displayTheme(hasPreference ? event.newValue : (systemTheme.matches ? 'dark' : 'light'))
})

const gallery=[['valley','Cappadocia, Türkiye'],['villas','Maldives'],['japan','Kyoto, Japan'],['dubai','Dubai, UAE']]
let slide=0
gallery.forEach(([key,label],i)=>{
 if(i){const img=new Image();img.src=key+'.webp';img.alt=label;$('#scenes').append(img)}
 $('.ticks').insertAdjacentHTML('beforeend','<button aria-label="Show '+label+'" aria-current="'+(i===0)+'" data-goto="'+i+'"></button>')
})
function move(i){
 slide=(i+gallery.length)%gallery.length
 $$('#scenes img').forEach((el,j)=>{el.classList.toggle('active',j===slide);el.setAttribute('aria-hidden',j!==slide)})
 $$('.ticks button').forEach((el,j)=>el.setAttribute('aria-current',j===slide))
 $('#location').textContent=gallery[slide][1]
}
move(0)
let x,y
$('.hero').addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
$('.hero').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(e.changedTouches[0].clientY-y))move(slide-Math.sign(dx))})
const subjects=['All courses','Destinations','Resorts','Cruises','Theme parks']
const data=[
 ['maldives','Maldives Resort Specialist',2,32,'Help a couple choose between an overwater villa and a beachfront stay, with a transfer that fits their flight.',[
 ['Compare villa types','Ask how your clients plan to spend their mornings. A beach villa can give them a short walk to the sand. An overwater villa may have direct lagoon access. Check the exact room layout before promising either.'],
 ['Plan the transfer','Start with arrival and departure times in Malé. Confirm the last available transfer with the resort before quoting the room, and include any overnight stop in the total price.']]],
 ['japan','Japan Destination Specialist',1,45,'Build a first trip to Japan that leaves room for local experiences in Tokyo and Kyoto.',[
 ['Plan a Kyoto morning','Keep a half-day in one neighbourhood. Pair a walk through the lanes of Higashiyama with a nearby temple and leave time for lunch before suggesting a cross-city transfer.'],
 ['Design a rail itinerary','Show clients the journey from hotel to hotel. Include local connections, luggage arrangements and check-in time alongside the main train ride.']]],
 ['cruise','Mediterranean Cruises',3,28,'Match a first-time cruise guest with the right itinerary, cabin and shore experiences.',[
 ['Read a sailing schedule','Compare hours ashore, not just the number of ports. A call that ends early in the afternoon may leave little time for a walking tour after the transfer.'],
 ['Choose a cabin','Ask whether daylight, outdoor space or proximity to the lifts matters most. Use the deck plan to check what sits immediately above and below the cabin.']]],
 ['dubai','Dubai Destination Specialist',1,36,'Turn a short Dubai stopover into a practical itinerary for a family or a couple.',[
 ['Group visits by district','Combine Dubai Creek, the souks and Al Fahidi in one part of the day. Keep the marina for a separate outing to reduce time in transit.'],
 ['Build in flexibility','Check timed tickets and transfer times before adding another stop. Offer one optional experience that the client can decide on during the trip.']]],
 ['parks','Selling Theme Park Holidays',4,25,'Help families work out how many park days they need and which extras are worth booking.',[
 ['Choose the right pass','List each traveller’s must-do attractions and check which parks they belong to. Compare a multi-park pass against single-park days before quoting.'],
 ['Set expectations','Check current height restrictions and scheduled closures. Build in meals and a quieter break between the busiest parts of the day.']]],
 ['singapore','Singapore for Families',1,31,'Plan a compact city break that balances landmarks, nature and time to rest.',[
 ['Pair nearby attractions','Schedule waterfront sights together. Ask the family whether they prefer a garden visit or an observation deck and keep an indoor alternative ready.'],
 ['Allow a day for Sentosa','Check which attractions need a reservation. Set a realistic start time and offer a flexible evening back in the city.']]],
 ['villas','Island Resort Sales',2,24,'Make an island resort proposal easier to compare by explaining exactly what each rate includes.',[
 ['Compare meal plans','Use the client’s usual dining habits to compare breakfast-only, half-board and all-inclusive prices. Check restaurant restrictions and drink exclusions.'],
 ['Share the full cost','Quote transfers, local charges and any pre-booked activities separately. A clear total helps a client compare properties with different inclusions.']]],
 ['fuji','Japan Through the Seasons',1,30,'Recommend an itinerary around seasonal interests, from spring blossoms to winter views.',[
 ['Discuss flexible dates','Flowering dates vary by place and year. Ask which parts of the trip matter most and include an alternative garden or cultural visit.'],
 ['Plan a scenic day','Mountain views depend on weather. Suggest a lake walk or a museum alongside the viewpoint so the day has value even with cloud cover.']]]
]
let saved=[]
try{saved=JSON.parse(localStorage.getItem('st-courses')||'[]').filter(i=>data[i])}catch{}
let mode='featured',cat=0,toastTimer
const grid=$('#grid'),query=$('#query'),dialog=$('dialog')
const meta=i=>'<div class="meta">'+subjects[data[i][2]]+' <b>·</b> '+(completed.has(i)?'<span class="done">Sample complete</span>':icon('clock')+'2 min sample')+'</div>'
const bookmark=(i,wide=false)=>'<button class="'+(wide?'secondary':'save-btn')+'" data-save="'+i+'" aria-label="'+(saved.includes(i)?'Unsave ':'Save ')+data[i][1]+'" aria-pressed="'+saved.includes(i)+'">'+icon('save')+(wide?(saved.includes(i)?'Saved':'Save'):'')+'</button>'
function draw(){
 $('.saved').classList.toggle('has',saved.length>0)
 $('#heading').textContent=mode==='featured'?'Featured courses':mode==='saved'?'Saved courses':'All courses'
 $('#expand').textContent=mode==='featured'?'View all courses':mode==='saved'?'Browse courses':'Featured only'
 $('#expand').dataset.action=mode==='all'?'featured':'all'
 $('#catalog').hidden=mode!=='all'
 $$('#filters button').forEach((el,i)=>el.setAttribute('aria-pressed',i===cat))
 const visible=data.map((c,i)=>i).filter(i=>mode==='featured'?i<4:mode==='saved'?saved.includes(i):(!cat||data[i][2]===cat)&&[data[i][1],subjects[data[i][2]],data[i][4]].join(' ').toLowerCase().includes(query.value.trim().toLowerCase()))
 grid.innerHTML=visible.map(i=>'<article class="card"><div class="cover"><img src="'+data[i][0]+'.webp" alt=""></div>'+meta(i)+'<h3><button data-course="'+i+'">'+data[i][1]+'</button></h3>'+bookmark(i)+'</article>').join('')
 if(!visible.length)grid.innerHTML='<div class="empty"><h3>'+(mode==='saved'?'No saved courses yet':'No matching courses')+'</h3><p>'+(mode==='saved'?'Tap a bookmark to keep a course on this device.':'Try a different keyword or clear the filters.')+'</p><button class="pill" data-action="all">'+(mode==='saved'?'Explore courses':'Clear filters')+'</button></div>'
}
subjects.forEach((s,i)=>['#categories','#filters'].forEach(id=>$(id).insertAdjacentHTML('beforeend','<button data-cat="'+i+'">'+s+'</button>')))
query.addEventListener('input',draw)
function show(newMode,category=0){
 mode=newMode==='search'?'all':newMode;query.value='';cat=category;draw()
 $('#courses').scrollIntoView({block:'start'})
 if(newMode==='search')query.focus({preventScroll:true})
 else $('#heading').focus({preventScroll:true})
}
function openModal(content){
 $('#content').innerHTML=content
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
const checks=[
 ['A couple lands in Malé at 7 pm. What should you check before confirming their first night?', ['Which villa has the biggest deck','The last resort transfer and an overnight option','When breakfast service begins'],1,'A confirmed transfer tells you whether the couple can reach the island that evening.'],
 ['Your clients have a morning in Kyoto before a train. Which plan would you suggest?', ['A neighbourhood walk with time to reach the station','A cross-city tour ending just before departure','Three temples chosen only by popularity'],0,'Nearby sights leave a buffer for luggage collection and the journey to the station.'],
 ['A guest wants long days ashore. What should you compare first?', ['The total number of stops','The size of the ship','Port times and transfer durations'],2,'The usable hours ashore matter more to this guest than the number of ports.'],
 ['A family has half a day in Dubai and wants to minimise driving. Which plan fits?', ['A marina lunch between two visits to the Creek','Dubai Creek, Al Fahidi and the nearby souks','Stops at opposite ends of the city'],1,'Grouping sights by district leaves more time to explore.'],
 ['A family wants to try three specific rides. What should you check before pricing passes?', ['Which parks have those rides and who can ride them','The cost of a pass covering every park','The closing time of the souvenir shop'],0,'Ride locations, restrictions and closures determine which tickets the family needs.'],
 ['A family wants waterfront views but the forecast is uncertain. What would you suggest?', ['A full day outdoors with non-refundable tickets','Three distant stops with no breaks','Nearby waterfront sights and an indoor alternative'],2,'A nearby alternative lets the family adapt without a long detour.'],
 ['Two island resorts have a similar room rate. What would make the comparison useful?', ['Only the difference in nightly rates','A total including meals, transfers and local charges','A list of each resort’s restaurants'],1,'The total for the whole stay makes the difference in inclusions clear.'],
 ['A client wants a Mount Fuji view on one fixed date. What is a good recommendation?', ['Include a lakeside walk or museum in case of cloud','Guarantee a view if they arrive early','Leave the entire day free for a single viewpoint'],0,'A second activity keeps the trip worthwhile even when the mountain is hidden.']
]
let courseId=null
const completed=new Set()
try{
 for(const value of JSON.parse(localStorage.getItem('st-practice')||'[]'))if(Number.isInteger(value)&&data[value])completed.add(value)
}catch{}
draw()
function course(i){
 courseId=i
 const [key,title,,,intro,lessons]=data[i]
 const done=completed.has(i)
 openModal('<img class="preview" alt="" src="'+key+'.webp"><div class="pad outline">'+meta(i)+'<h2 id="modal-title" tabindex="-1">'+title+'</h2><p>'+intro+'</p><div class="syllabus"><strong>Sample course</strong><span>2 lessons · 1 question</span></div><ol>'+lessons.map(([title])=>'<li>'+title+'</li>').join('')+'</ol><div class="dialog-actions"><button class="pill" data-learn="0">'+(done?'Review sample':'Start sample')+'</button>'+bookmark(i,true)+'</div></div>')
}
function learn(n){
 const i=courseId
 const [key,title,,,intro,lessons]=data[i]
 const [question,options]=checks[i]
 const quiz=n===2
 const label=quiz?'Client scenario':'Lesson '+(n+1)+' of 2'
 const body=quiz?'<div class="options">'+options.map((a,j)=>'<button data-choice="'+j+'">'+a+'</button>').join('')+'</div><div id="answer" role="status"></div>':'<p>'+lessons[n][1]+'</p>'
 const next=quiz?'':'<button class="pill" data-learn="'+(n+1)+'">'+(n===0?'Next lesson':'Try the scenario')+'</button>'
 openModal('<div class="reader"><div class="lesson-banner"><img alt="" src="'+key+'.webp"><span>'+title+'</span></div><div class="pad"><div class="progress" aria-hidden="true"><span style="width:'+(n+1)*100/3+'%"></span></div><span class="kicker">'+label+'</span><h2 tabindex="-1" id="modal-title">'+(quiz?question:lessons[n][0])+'</h2>'+body+'<div class="dialog-actions"><button class="secondary" data-learn="'+(n-1)+'">'+(n?'Back':'Overview')+'</button>'+next+'</div></div></div>')
 $('#modal-title').focus({preventScroll:true})
}
function answer(j){
 const i=courseId
 const [,,correct,reason]=checks[i]
 const ok=correct===j
 const box=$('#answer')
 if(!ok){
  $$('.options button').forEach((b,k)=>b.classList.toggle('retry',k===j))
  box.textContent='Try again. '+reason
  box.scrollIntoView({block:'nearest'})
  return
 }
 completed.add(i)
 try{localStorage.setItem('st-practice',JSON.stringify([...completed]))}catch{}
 $$('.options button').forEach((b,k)=>{b.disabled=true;b.classList.remove('retry');b.classList.toggle('right',k===j)})
 box.className='correct'
 box.innerHTML='<strong>Correct. Sample complete!</strong> '+reason
 $('.reader .dialog-actions').innerHTML='<button class="secondary" data-learn="-1">Review</button><button class="pill" data-action="close">Finish</button>'
 $('.reader [data-action="close"]').focus({preventScroll:true})
 $('.reader .dialog-actions').scrollIntoView({block:'nearest'})
}
dialog.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if('learn' in b.dataset){
  const n=Number(b.dataset.learn)
  if(n===-1){course(courseId);$('#modal-title').focus({preventScroll:true})}
  else learn(n)
 }
 if('choice' in b.dataset)answer(Number(b.dataset.choice))
})
const steps=[
 ['japan','Find your next course','Choose a destination, resort, cruise or theme park that your clients ask about. Save a course to come back to it on this device.'],
 ['cruise','Learn from the experts','Explore the experience through video lessons on Specialist.travel. Test your knowledge with a quiz and work towards your certificate.'],
 ['villas','Put your knowledge to work','Share your certification with clients. Collect points and enter contests for a chance to join a familiarisation trip.']
]
let timer,step=0,playing=false
function tour(n=0,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches){
 clearTimeout(timer);step=n;playing=auto
 const [image,title,body]=steps[n]
 openModal('<img class="preview" alt="" src="'+image+'.webp"><div class="pad"><span class="kicker">HOW IT WORKS · '+(n+1)+' OF 3</span><h2 id="modal-title">'+title+'</h2><p>'+body+'</p><div class="dialog-actions">'+(n?'<button class="secondary" data-action="back">Back</button>':'')+(n<2?'<button class="pill" data-action="next">Next</button><button class="secondary" data-action="pause">'+(auto?'Pause':'Play')+'</button>':'<button class="pill" data-action="all">Explore courses</button>')+'</div></div>')
 if(auto&&n<2)timer=setTimeout(()=>tour(n+1,true),7000)
}
dialog.addEventListener('close',()=>clearTimeout(timer))
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
function toggleMenu(id){
 $$('[data-menu]').forEach(el=>{
  const active=el.dataset.menu===id&&el.getAttribute('aria-expanded')==='false'
  el.setAttribute('aria-expanded',active);$('#'+el.dataset.menu).hidden=!active
 })
}
function toggleNav(open=false){
 $('#nav').classList.toggle('open',open);$('#hamburger').setAttribute('aria-expanded',open)
 $('#hamburger i').innerHTML=svg(open?'close':'menu')
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#nav').classList.contains('open'))$('#hamburger').focus();toggleMenu();toggleNav()}})
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 toggleMenu(el?.dataset.menu)
 if(el?.id==='hamburger'){toggleNav(!$('#nav').classList.contains('open'));if($('#nav').classList.contains('open'))$('[data-menu]').focus();return}
 if(!el?.dataset.menu)toggleNav()
 if(!el)return
 const d=el.dataset
 if('slide' in d)move(slide+Number(d.slide))
 if('goto' in d)move(Number(d.goto))
 if('cat' in d){if(el.closest('#filters')){cat=Number(d.cat);draw()}else show('all',Number(d.cat))}
 if('course' in d)course(Number(d.course))
 if('save' in d){
  const i=Number(d.save),was=saved.includes(i)
  saved=was?saved.filter(j=>j!==i):[...saved,i]
  let transient=false
  try{localStorage.setItem('st-courses',JSON.stringify(saved))}catch{transient=true}
  draw()
  if(dialog.open){el.outerHTML=bookmark(i,true);$('dialog [data-save]').focus({preventScroll:true})}
  else{
   const toast=$('#toast');toast.textContent=was?'Removed from saved':transient?'Saved for this session':'Saved to your courses'
   clearTimeout(toastTimer);toast.classList.add('on');toastTimer=setTimeout(()=>toast.classList.remove('on'),2000)
   $('#grid [data-save="'+i+'"]')?.focus({preventScroll:true})
  }
 }
 switch(d.action){
 case 'close':dialog.close();break
 case 'all':case 'search':case 'saved':case 'featured':if(dialog.open)dialog.close();show(d.action);break
 case 'tour':tour();break
 case 'pause':tour(step,!playing);break
 case 'next':tour(step+1,false);break
 case 'back':tour(step-1,false);break
 }
})
$$('a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener'})

const partners={
 hotels:['villas','Resorts and hotels','Show agents the differences between room categories, meal plans and transfers so they can recommend the right stay.'],
 tourism:['fuji','Destination tourism boards','Help agents build itineraries around seasonal highlights, local experiences and the time it takes to travel between stops.'],
 cruises:['cruise','Cruise lines','Give agents a closer look at the ship, the cabins and the time guests can spend in each port.'],
 parks:['parks','Theme parks','Walk agents through ticket types, signature attractions and family itineraries so visitors can plan their day.']
}
$$('[data-partner]').forEach(button=>button.addEventListener('click',()=>{
 const [image,title,copy]=partners[button.dataset.partner]
 openModal('<img class="preview" src="'+image+'.webp" alt=""><div class="pad"><span class="kicker">PARTNER WITH SPECIALIST.TRAVEL</span><h2 id="modal-title">'+title+'</h2><p>'+copy+'</p><div class="dialog-actions"><a class="pill" href="https://specialist.travel/why-us/our-clients" target="_blank" rel="noopener">Explore partnerships</a><a class="secondary" href="https://specialist.travel/contact" target="_blank" rel="noopener">Contact us</a></div></div>')
}))
dialog.addEventListener('close',()=>{
 if(dialog.open)return
 $('#content').replaceChildren()
 if(courseId!==null){
  const target=courseId
  courseId=null
  draw()
  const link=$('[data-course="'+target+'"]')||$('#heading')
  link.focus({preventScroll:true})
 }
})
