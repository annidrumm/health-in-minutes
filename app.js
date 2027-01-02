
'use strict';
const sources={sleep:{name:'NIH · National Heart, Lung, and Blood Institute',url:'https://www.nhlbi.nih.gov/health/sleep/why-sleep-important'},clock:{name:'NIH · Your body clock',url:'https://www.nhlbi.nih.gov/health/sleep-deprivation/body-clock'},stress:{name:'MedlinePlus · Stress and your health',url:'https://medlineplus.gov/ency/article/003211.htm'},movement:{name:'WHO · Physical activity',url:'https://www.who.int/europe/news-room/fact-sheets/item/physical-activity/'},activityTypes:{name:'CDC · What counts as physical activity',url:'https://www.cdc.gov/physical-activity-basics/adding-adults/what-counts.html'},activityBenefits:{name:'CDC · Health benefits of physical activity',url:'https://www.cdc.gov/physical-activity-basics/health-benefits/adults.html'}};
const courses=[
{id:'sleep',title:'Understand sleep',desc:'Explore what happens during sleep and what shapes your daily rhythm.',lessons:[
{title:'Why we sleep',time:2,copy:['Sleep is not simply time spent doing nothing. While you sleep, your brain and body carry out processes that support physical and mental function.','Sleep also plays a part in attention, learning and memory. How rested you feel when you wake up is related to what happens during sleep.'],take:'Sleep supports many essential functions, including the way we think and learn.',source:'sleep'},
{title:'Your body clock',time:3,copy:['Your body has an internal timing system that follows a roughly daily cycle. This is often called your circadian rhythm.','Light and darkness are environmental signals that can influence when you feel alert or sleepy. Another process, sleep pressure, builds during the time you are awake.'],take:'Sleep timing is influenced by both your body clock and the time you have spent awake.',source:'clock'},
{title:'Sleep and daily rhythms',time:2,copy:['The timing of sleep can vary across people and over a lifetime. Your internal clock responds to cues from the environment, including changes in light.','Noticing when you feel sleepy or alert can be a way to reflect on your own routine without treating sleep as a performance metric.'],take:'Your daily rhythm is a useful concept for understanding patterns in sleep.',source:'clock'}],quiz:{question:'What is one cue that can influence your body clock?',options:['Light and darkness','The colour of your pillow','The number of tasks on your list'],correct:0,feedback:'Light and darkness help set the timing of the internal body clock.',source:'clock'}},
{id:'stress',title:'Understanding stress',desc:'Learn about the stress response and the difference between short- and long-term stress.',lessons:[
{title:'What is stress?',time:2,copy:['Stress describes a response to demands or challenges. It can involve emotions as well as changes in the body.','Stress is not always negative. Brief periods of stress may help us respond to a situation or meet a deadline.'],take:'Stress is a normal response, not a measure of personal success or failure.',source:'stress'},
{title:'Short-term and long-term stress',time:3,copy:['Acute stress usually refers to a brief response that passes. Chronic stress describes stress that continues over a longer period.','The difference matters because ongoing stress can affect health, while a brief response may be part of everyday life.'],take:'Duration is one important distinction between acute and chronic stress.',source:'stress'},
{title:'Recognising your response',time:2,copy:['Stress can feel different from person to person. It may show up through physical tension, emotions or changes in behaviour.','A simple reflection on situations that feel demanding can help describe your experience. This course does not assess or diagnose stress.'],take:'There is no single way everyone experiences stress.',source:'stress'}],quiz:{question:'How is acute stress different from chronic stress?',options:['It affects everyone in the same way','It is usually short-lived','It always means something is wrong'],correct:1,feedback:'Acute stress is typically brief, while chronic stress continues over time.',source:'stress'}},
{id:'movement',title:'Everyday movement',desc:'Discover what counts as movement, different activity types and what they do for your health.',lessons:[
{title:'Movement beyond workouts',time:1,copy:['Physical activity means moving your body in ways that use energy. Going to the gym is only one example.','Walking to a shop, wheeling a wheelchair, cycling to work or carrying out household tasks can all be forms of physical activity.'],take:'Movement includes many everyday activities, not just organised exercise.',source:'movement'},
{title:'Aerobic activity and strength',time:1,copy:['Aerobic movement makes the heart and breathing work harder. Brisk walking or cycling are familiar examples.','Muscle-strengthening activities involve working muscles against resistance, such as lifting an object or using a resistance band. Some activities combine both types.'],take:'Aerobic and muscle-strengthening activities challenge the body in different ways.',source:'activityTypes'},
{title:'Why movement matters',time:1,copy:['The effects of movement are not limited to fitness. Some benefits, such as better sleep quality, can occur after a session of physical activity.','Over time, regular activity also supports heart health and bones and can help maintain physical function. These are general health benefits, not individual predictions.'],take:'Physical activity can support both immediate wellbeing and longer-term health.',source:'activityBenefits'}],quiz:{question:'Which activity is an example of muscle strengthening?',options:['Listening to music while seated','Reading a book','Using a resistance band'],correct:2,feedback:'Using a resistance band challenges muscles against resistance. Aerobic activity and strength work have different roles.',source:'activityTypes'}}];
const TOTAL=courses.reduce((s,c)=>s+c.lessons.length,0);
const seeds={start:{sleep:[],stress:[],movement:[]},progress:{sleep:[0,1],stress:[0],movement:[]},complete:{sleep:[0,1,2],stress:[0,1,2],movement:[0,1,2]}};
const suggestions=[
  {
    "id": "desk-stretch",
    "title": "Relax your shoulders",
    "copy": "Gently move your shoulders between tasks, if comfortable.",
    "time": "short",
    "context": "work",
    "energy": "usual",
    "photo": "desk"
  },
  {
    "id": "go-move",
    "title": "Move while you wait",
    "copy": "In a safe place, gently shift position or move your feet.",
    "time": "short",
    "context": "go",
    "energy": "usual",
    "photo": "walk"
  },
  {
    "id": "water",
    "title": "Keep water within reach",
    "copy": "Keep a glass or bottle nearby before your next task.",
    "time": "short",
    "context": "any",
    "energy": "low",
    "photo": "water"
  },
  {
    "id": "rest",
    "title": "A moment just for you",
    "copy": "Sit comfortably and let your next task wait.",
    "time": "short",
    "context": "any",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "stretch",
    "title": "Move a little",
    "copy": "Gently move your hands or shoulders if comfortable.",
    "time": "short",
    "context": "any",
    "energy": "usual",
    "photo": "desk"
  },
  {
    "id": "walk",
    "title": "A short walk",
    "copy": "Take a short walk at your own pace, if it suits you.",
    "time": "medium",
    "context": "any",
    "energy": "usual",
    "photo": "walk"
  },
  {
    "id": "break",
    "title": "A quiet break",
    "copy": "Find a comfortable spot and put your screen aside.",
    "time": "medium",
    "context": "any",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "pause-drink",
    "title": "Enjoy a drink slowly",
    "copy": "Take a few minutes to enjoy a drink without another task.",
    "time": "medium",
    "context": "any",
    "energy": "low",
    "photo": "water"
  },
  {
    "id": "unwind",
    "title": "A screen-free break",
    "copy": "Read, listen to music or simply rest away from your screen.",
    "time": "long",
    "context": "any",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "easy-meal",
    "title": "Make time for a meal",
    "copy": "If you have something to eat, enjoy it without rushing.",
    "time": "long",
    "context": "any",
    "energy": "low",
    "photo": "food"
  },
  {
    "id": "easy-move",
    "title": "Move at your own pace",
    "copy": "Choose some comfortable movement, indoors or outdoors.",
    "time": "long",
    "context": "any",
    "energy": "usual",
    "photo": "walk"
  },
  {
    "id": "desk-water",
    "title": "Refill before your next meeting",
    "copy": "Refill your glass or bottle between tasks or meetings.",
    "time": "short",
    "context": "work",
    "energy": "low",
    "photo": "water"
  },
  {
    "id": "desk-pause",
    "title": "Look away from your screen",
    "copy": "Look away from your screen during a quiet moment.",
    "time": "short",
    "context": "work",
    "energy": "low",
    "photo": "desk"
  },
  {
    "id": "work-move",
    "title": "A short workplace walk",
    "copy": "Take a comfortable walk around your workplace during a break.",
    "time": "medium",
    "context": "work",
    "energy": "usual",
    "photo": "walk"
  },
  {
    "id": "work-tea",
    "title": "A break with your drink",
    "copy": "Enjoy your tea or coffee away from your work task, if you can.",
    "time": "medium",
    "context": "work",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "work-reset",
    "title": "Pause between meetings",
    "copy": "Sit back, put the next task aside and enjoy a few quiet minutes.",
    "time": "medium",
    "context": "work",
    "energy": "low",
    "photo": "desk"
  },
  {
    "id": "lunch-walk",
    "title": "A walk during your lunch break",
    "copy": "Take an easy walk during lunch if there is a suitable route.",
    "time": "long",
    "context": "work",
    "energy": "usual",
    "photo": "walk"
  },
  {
    "id": "work-lunch",
    "title": "Enjoy your lunch without work",
    "copy": "If you can, step away from work and enjoy your lunch at a comfortable pace.",
    "time": "long",
    "context": "work",
    "energy": "low",
    "photo": "food"
  },
  {
    "id": "work-rest",
    "title": "A proper moment away from work",
    "copy": "Find a comfortable spot to rest during your break.",
    "time": "long",
    "context": "work",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "home-window",
    "title": "Let in some daylight",
    "copy": "After waking, open the curtains or sit by a window if comfortable.",
    "time": "short",
    "context": "home",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "home-water",
    "title": "Set out a glass for later",
    "copy": "Put a glass of water somewhere convenient in the kitchen.",
    "time": "short",
    "context": "home",
    "energy": "low",
    "photo": "water"
  },
  {
    "id": "home-stretch",
    "title": "Move while the kettle boils",
    "copy": "Gently stretch while the kettle boils, if comfortable.",
    "time": "short",
    "context": "home",
    "energy": "usual",
    "photo": "quiet"
  },
  {
    "id": "breakfast",
    "title": "Make tomorrow’s breakfast easier",
    "copy": "Prepare an easy breakfast or set out ingredients for tomorrow.",
    "time": "medium",
    "context": "home",
    "energy": "low",
    "photo": "food"
  },
  {
    "id": "evening",
    "title": "Get ready for a quiet evening",
    "copy": "Set aside a book or comfortable clothes for your usual bedtime.",
    "time": "medium",
    "context": "home",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "home-move",
    "title": "A little movement at home",
    "copy": "Try a few minutes of comfortable movement at home, seated or standing.",
    "time": "medium",
    "context": "home",
    "energy": "usual",
    "photo": "desk"
  },
  {
    "id": "home-meal",
    "title": "Make a simple meal you enjoy",
    "copy": "Use ingredients you have to make a simple meal you enjoy.",
    "time": "long",
    "context": "home",
    "energy": "usual",
    "photo": "food"
  },
  {
    "id": "home-read",
    "title": "A moment with a book or music",
    "copy": "Get comfortable with a book, music or a little quiet.",
    "time": "long",
    "context": "home",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "home-winddown",
    "title": "Make time for a connection",
    "copy": "Call someone you enjoy talking to, if you feel like it.",
    "time": "long",
    "context": "home",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "go-pause",
    "title": "A pause while you wait",
    "copy": "When safely stopped, give yourself an unhurried moment.",
    "time": "short",
    "context": "go",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "go-water",
    "title": "Take a sip on your way",
    "copy": "Take a sip of water when you are safely stopped.",
    "time": "short",
    "context": "go",
    "energy": "low",
    "photo": "water"
  },
  {
    "id": "go-walk",
    "title": "Take a small detour on foot",
    "copy": "If the route suits you, take a short detour on foot at a comfortable pace.",
    "time": "medium",
    "context": "go",
    "energy": "usual",
    "photo": "walk"
  },
  {
    "id": "go-bench",
    "title": "Find a spot to rest",
    "copy": "Find a comfortable seat nearby and enjoy a pause.",
    "time": "medium",
    "context": "go",
    "energy": "low",
    "photo": "quiet"
  },
  {
    "id": "go-snack",
    "title": "Enjoy a snack on the go",
    "copy": "When safely stopped, take a few minutes to enjoy a snack.",
    "time": "medium",
    "context": "go",
    "energy": "low",
    "photo": "food"
  },
  {
    "id": "errand",
    "title": "Make movement part of your route",
    "copy": "Walk or cycle part of a journey if conditions and your abilities allow.",
    "time": "long",
    "context": "go",
    "energy": "usual",
    "photo": "bike"
  },
  {
    "id": "go-park",
    "title": "Enjoy some time outdoors",
    "copy": "Pause at a safe outdoor spot nearby and enjoy the surroundings.",
    "time": "long",
    "context": "go",
    "energy": "low",
    "photo": "walk"
  },
  {
    "id": "go-break",
    "title": "Take a break on your journey",
    "copy": "Find a comfortable place to enjoy a drink or snack before continuing.",
    "time": "long",
    "context": "go",
    "energy": "low",
    "photo": "water"
  }
];
const bridgeIds={sleep:['unwind','home-window','evening'],stress:['rest','break','stretch'],movement:['stretch','walk','errand']};
const timeLabels={short:'1–2 min',medium:'5 min',long:'10+ min'};
const contextLabels={any:'Anywhere',work:'At work',home:'At home',go:'On the go'};
let data,recent=[],saved=[],scenario='start',view='today',cid='sleep',idx=0,answer=null,checked=false,origin='learn',reviewMode=false,time='short',context='any',rotation=0,reminder=false,reminderTime='12:30',showReminder=false,saveNotice=null,quizOrigin='course';
const demoSessions=Object.create(null);
const app=document.querySelector('#app'), announce=document.querySelector('#announce');
const course=()=>courses.find(c=>c.id===cid),done=c=>data[c.id].length,complete=c=>done(c)===c.lessons.length,nextIndex=c=>c.lessons.findIndex((_,i)=>!data[c.id].includes(i)),count=()=>courses.reduce((s,c)=>s+done(c),0),minutes=c=>c.lessons.reduce((s,l)=>s+l.time,0);
const nextAfterRead=(c,i)=>{const unread=c.lessons.map((_,j)=>j).filter(j=>j!==i&&!data[c.id].includes(j));return unread.find(j=>j>i)??unread[0]??-1};
const touch=id=>{recent=[id,...recent.filter(x=>x!==id)]};
const activeCourses=()=>courses.filter(c=>done(c)>0&&!complete(c)).sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
const progress=(n,t,label)=>`<div class="progress" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${n}"><div class="fill" style="width:${100*n/t}%"></div></div>`;
const pic=(c,hero=false)=>`<div aria-hidden="true" class="photo ${c.photo?'idea-photo '+c.photo:c.id}${hero?' hero':''}"></div>`;
const button=(txt,act,cls='primary')=>`<button class="${cls}" data-action="${act}">${txt}</button>`;
const source=s=>`<p class="source">Learn more: <a href="${sources[s].url}" target="_blank" rel="noopener noreferrer">${sources[s].name} ↗</a></p>`;
const icon=(name)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${({today:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',learn:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1v15"/>',health:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>'})[name]}</svg>`;
function header(title,back=false){return `<header class="appbar">${back?`<button class="back" aria-label="Go back" data-action="back">←</button><div class="bar-title">${title}</div><div class="bar-spacer"></div>`:'<div class="wordmark"><span class="brand-clock" aria-hidden="true"><span class="ring"></span></span><span>Health in Minutes</span></div>'}</header>`}
function nav(){const active=['today','learn','health'].includes(view)?view:'learn';return `<nav class="nav" aria-label="App navigation">${[['today','Today'],['learn','Learn'],['health','My health']].map(([v,l])=>`<button data-action="${v}" ${active===v?'aria-current="'+(view===v?'page':'location')+'"':''}>${icon(v)}${l}</button>`).join('')}</nav>`}
function tile(c){const n=done(c),fin=complete(c);return `<button class="course library-card" data-action="course" data-course="${c.id}" aria-label="${c.title}, ${fin?'Completed':n?n+' of '+c.lessons.length+' completed':'Not started'}. ${fin?'Review course':n?'View progress':'View course'}"><div class="course-copy"><h2>${c.title}</h2><p class="sub">${c.lessons.length} lessons · ${minutes(c)} min</p>${n?`<span class="status">${fin?'✓ Completed':n+' of '+c.lessons.length+' completed'}</span>${progress(n,c.lessons.length,c.title+' progress')}`:''}<span class="library-action">${fin?'Review course':n?'View progress':'View course'} <span aria-hidden="true">›</span></span></div>${pic(c)}</button>`}
function resume(c){return `<button class="course resume-row" data-action="resume" data-course="${c.id}" aria-label="Continue ${c.title}, ${done(c)} of ${c.lessons.length} lessons completed">${pic(c)}<span class="resume-copy"><span class="resume-title">${c.title}</span><span class="sub">${done(c)} of ${c.lessons.length} completed</span>${progress(done(c),c.lessons.length,c.title+' progress')}</span><span class="chev" aria-hidden="true">›</span></button>`}
const matches=()=>suggestions.filter(s=>s.time===time&&s.context===context);
const currentIdea=()=>matches()[rotation%matches().length];
function saveButton(s,cls='outline'){const yes=saved.includes(s.id);return `<button class="${cls}" data-action="save" data-id="${s.id}" aria-pressed="${yes}" aria-label="${yes?'Saved – remove idea':'Save idea'}: ${s.title}"><span class="heart" aria-hidden="true">${yes?'♥':'♡'}</span>${yes?'Saved':'Save idea'}</button>`}
function actionCard(s,more=false){return `<div class="action-card"><div class="row"><span class="label">${timeLabels[s.time]}</span>${s.energy==='low'?'<span class="label">Gentle option</span>':''}</div>${pic(s)}<h2>${s.title}</h2><p>${s.copy}</p><div class="action-buttons ${more?'':'single'}">${saveButton(s)}${more?button('Another idea','rotate','outline'):''}</div>${saveNotice===s.id&&saved.includes(s.id)?'<p class="save-notice">✓ Saved to My health.</p>':''}${more&&s.energy!=='low'?button('Something more gentle?','gentle','textbutton'):''}</div>`}
function compactIdea(s){return `<article class="bridge-card"><div class="bridge-heading">${pic(s)}<div><h3>${s.title}</h3><span class="sub">${timeLabels[s.time]}</span><p>${s.copy}</p></div></div><div class="bridge-save">${saveButton(s)}${saveNotice===s.id&&saved.includes(s.id)?'<p class="save-notice">✓ Saved to My health.</p>':''}</div></article>`}
function chips(label,key,options,selected){return `<fieldset class="filter filter-${key}"><legend>${label}</legend><div class="chiprow">${Object.entries(options).map(([v,l])=>`<button class="chip" data-action="filter" data-key="${key}" data-value="${v}" aria-pressed="${selected===v}">${l}</button>`).join('')}</div></fieldset>`}
function learningBlock(){let active=activeCourses();let starter=courses.find(c=>!done(c));return active.length?`<section class="section"><h2>Continue learning</h2><div class="resume-grid">${active.map(resume).join('')}</div></section>`:`<section class="section"><h2>${starter?'A little learning':'Keep exploring'}</h2>${starter?tile(starter):`<div class="info"><p>Revisit a topic whenever you like.</p>${button('Browse courses','learn','outline')}</div>`}</section>`}
function render(focus=true,keepAction=null){let c=course(),body='',head='',top=['today','learn','health'].includes(view);
if(view==='today'){head=header();let s=currentIdea();body=`<div class="heading"><h1>Small steps for today.</h1><p class="sub">Find something that fits your day.</p></div>${count()||saved.length?`<div class="today-summary"><span>${count()===TOTAL?'✓ All courses completed':count()+' of '+TOTAL+' lessons completed'}</span><button class="textbutton" data-action="health">${saved.length? saved.length+' saved idea'+(saved.length===1?'':'s'):'My health'}</button></div>`:''}<div class="top-grid"><div class="filters">${chips('How much time do you have?','time',timeLabels,time)}${chips('Where are you?','context',contextLabels,context)}</div><section class="section" aria-label="Suggested activity">${actionCard(s,true)}</section></div>${learningBlock()}`}
else if(view==='learn'){head=header();body=`<div class="heading"><h1>Learn at your own pace.</h1><p class="sub">Short lessons for everyday health.</p></div><section class="section"><h2>Explore topics</h2><div class="course-group">${courses.map(tile).join('')}</div></section>`}
else if(view==='health'){head=header();body=`<div class="heading"><h1>My health</h1></div><section class="section"><h2>Saved ideas</h2>${saved.length?saved.map(id=>{let s=suggestions.find(x=>x.id===id);return `<article class="saved-card"><div class="saved-heading">${pic(s)}<div><h3>${s.title}</h3><p class="sub">${timeLabels[s.time]} · ${contextLabels[s.context]}</p></div><button class="remove-save" data-action="save" data-id="${s.id}" aria-label="Remove saved idea: ${s.title}">Remove</button></div><p class="saved-copy">${s.copy}</p></article>`}).join(''):`<div class="info"><p class="sub">Save ideas to revisit later.</p>${button('Find an idea','today','outline')}</div>`}</section><section class="section"><h2>Learning progress</h2><div class="info"><p class="progress-count">${count()} of ${TOTAL} lessons completed</p>${progress(count(),TOTAL,'Overall learning progress')}</div>${activeCourses().map(resume).join('')}${courses.filter(complete).map(tile).join('')}${button('All courses','learn','outline')}</section><section class="section"><h2>Reminders</h2><div class="info"><label class="reminder-input"><input type="checkbox" id="reminder" ${reminder?'checked':''}> A gentle daily reminder</label>${reminder?`<label for="reminderTime">Time</label><input id="reminderTime" type="time" value="${reminderTime}">${button('Preview reminder','reminder-preview','outline')}${showReminder?`<div class="reminder-preview" role="status"><strong>${reminderTime} · Health in Minutes</strong><p>A little moment for you, if it fits today.</p></div>`:''}`:''}<p class="sub">Demo only. No notifications are sent.</p></div></section>`}
else if(view==='course'){head=header('Course',true);body=`<div class="heading"><h1>${c.title}</h1><p class="sub">${c.desc}</p></div>${pic(c,true)}<div class="progressbox"><div class="row"><p class="sub">${c.lessons.length} lessons · ${minutes(c)} min</p><span class="status">${complete(c)?'✓ Completed':done(c)+' of '+c.lessons.length+' completed'}</span></div>${progress(done(c),c.lessons.length,'Course progress')}</div><section class="section"><h2>What you’ll learn</h2><div>${c.lessons.map((l,i)=>`<button class="lessonrow" data-action="lesson" data-index="${i}"><span>${l.title}<small class="sub" style="display:block">${l.time} min read${data[c.id].includes(i)?' · Completed':''}</small></span><span class="chev" aria-hidden="true">${data[c.id].includes(i)?'✓':'›'}</span></button>`).join('')}<button class="lessonrow" data-action="quiz" ${complete(c)?'':'disabled'}><span>Knowledge check<small class="sub" style="display:block">Optional · ${complete(c)?'Ready to try':'Available after the lessons'}</small></span><span class="chev" aria-hidden="true">›</span></button></div></section><div class="actions">${button(complete(c)?'Review course':done(c)?'Continue learning':'Start learning',complete(c)?'review':'resume')}</div>`}
else if(view==='lesson'){const l=c.lessons[idx],next=nextAfterRead(c,idx),reviewEnd=reviewMode==='single'||(reviewMode==='course'&&idx===c.lessons.length-1),willJump=!reviewMode&&next>=0&&next!==idx+1;head=header(`Lesson ${idx+1} of ${c.lessons.length}`,true);body=`<div class="progressbox"><div class="row"><span class="sub">Course progress</span><span class="status">${done(c)} of ${c.lessons.length} completed</span></div>${progress(done(c),c.lessons.length,'Course progress')}</div><div class="heading"><h1>${l.title}</h1><p class="sub">${l.time} min read</p></div>${idx===0?pic(c,true):''}<div class="bodycopy">${l.copy.map(p=>`<p>${p}</p>`).join('')}<div class="takeaway"><h3>Key takeaway</h3><p>${l.take}</p></div>${source(l.source)}</div><section class="bridge"><h2>Try it in your day <span class="optional-label">Optional</span></h2>${compactIdea(suggestions.find(s=>s.id===bridgeIds[c.id][idx]))}</section><div class="actions">${willJump?`<p class="sub next-lesson-hint">Next unread: Lesson ${next+1} · ${c.lessons[next].title}</p>`:''}${button(reviewEnd?'Back to course':reviewMode?'Next lesson':next<0?'Mark as read & finish':'Mark as read & continue','next')}${reviewEnd?'':button('Back to course','back','textbutton')}</div>`}
else if(view==='quiz'){head=header('Knowledge check',true);body=`<div class="heading"><h1>What do you remember?</h1><p class="sub">A quick reflection. No score, no pressure.</p></div><fieldset class="choices" ${checked?'disabled':''}><legend>${c.quiz.question}</legend>${c.quiz.options.map((o,i)=>`<label class="choice"><input type="radio" name="answer" value="${i}" ${answer===i?'checked':''}><span>${o}</span></label>`).join('')}</fieldset>${checked?`<div class="feedback" role="status"><h3>${answer===c.quiz.correct?'That’s right.':'Here’s the key idea.'}</h3><p>${c.quiz.feedback}</p>${source(c.quiz.source)}</div>`:''}<div class="actions">${checked?button('Done','finish'):`<button class="primary" data-action="check" ${answer===null?'disabled':''}>Check answer</button>${button('Skip for now','finish','textbutton')}`}</div>`}
else if(view==='completed'){head=header(c.title,true);body=`<div class="heading center"><div class="success-icon" aria-hidden="true">✓</div><h1>Course completed</h1><p class="sub">You’ve finished all ${c.lessons.length} lessons.</p></div><div class="info">${c.lessons.map(l=>`<div class="row" style="justify-content:flex-start"><span class="check" aria-hidden="true">✓</span><span>${l.title}</span></div>`).join('')}</div><div class="actions">${count()===TOTAL?button('Back to Today','today'):button('Explore more courses','learn')}${button('Try knowledge check (optional)','quiz','outline')}</div>`}
app.innerHTML=head+`<div class="screen ${top?'':'detail'}" tabindex="-1" id="screen">${body}</div><p class="footer">General health information, not medical advice.</p>`+`<div class="prototype-dock">${nav()}</div>`;if(window.mountPrototypeVersion)window.mountPrototypeVersion(app.querySelector(".prototype-dock"));if(focus){document.querySelector('#screen').focus({preventScroll:true});window.scrollTo(0,0)}else if(keepAction){const el=app.querySelector(keepAction);if(el)el.focus({preventScroll:true})}}
function rememberDemo(){if(!data)return;demoSessions[scenario]={data:JSON.parse(JSON.stringify(data)),recent:[...recent],saved:[...saved],reminder,reminderTime,time,context,rotation}}
function reset(s,restore=false,moveFocus=true){const prev=restore?demoSessions[s]:null;scenario=s;data=prev?JSON.parse(JSON.stringify(prev.data)):JSON.parse(JSON.stringify(seeds[s]));recent=prev?[...prev.recent]:courses.filter(c=>done(c)>0&&!complete(c)).map(c=>c.id);saved=prev?[...prev.saved]:s==='start'?[]:s==='progress'?['stretch']:['stretch','walk'];view='today';cid='sleep';idx=0;answer=null;checked=false;reviewMode=false;quizOrigin='course';origin='learn';time=prev?prev.time:'short';context=prev?prev.context:'any';rotation=prev?prev.rotation:0;reminder=prev?prev.reminder:false;reminderTime=prev?prev.reminderTime:'12:30';showReminder=false;saveNotice=null;document.querySelectorAll('.scenario').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===s)));render(moveFocus);announce.textContent=(prev?'Demo state restored. ':'Demo state loaded. ')+count()+' of '+TOTAL+' lessons completed.'}
document.querySelector('.demo').addEventListener('click',e=>{const b=e.target.closest('[data-state], [data-reset]');if(!b)return;if('reset' in b.dataset){delete demoSessions[scenario];reset(scenario);announce.textContent='Current demo state reset.';return}const next=b.dataset.state;if(next===scenario)return;rememberDemo();reset(next,true)});
app.addEventListener('change',e=>{if(e.target.name==='answer'){answer=Number(e.target.value);app.querySelector('[data-action=check]').disabled=false}else if(e.target.id==='reminder'){reminder=e.target.checked;showReminder=false;render(false,'#reminder')}else if(e.target.id==='reminderTime'){reminderTime=e.target.value||'12:30';showReminder=false;render(false,'#reminderTime')}});
app.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;let a=b.dataset.action,old=view;if(a!=='save')saveNotice=null;if(b.dataset.course){cid=b.dataset.course;if(['today','learn','health'].includes(old))origin=old}let c=course();
if(['today','learn','health'].includes(a)){view=a}
else if(a==='filter'){let k=b.dataset.key,v=b.dataset.value;if(k==='time'){if(time===v)return;time=v}else if(k==='context'){if(context===v)return;context=v}rotation=0;render(false,`[data-key="${k}"][data-value="${v}"]`);announce.textContent='Idea updated: '+matches()[0].title;return}
else if(a==='rotate'){rotation++;render(false,'[data-action=rotate]');announce.textContent='New idea: '+currentIdea().title;return}
else if(a==='gentle'){const list=matches();for(let i=1;i<list.length;i++){if(list[(rotation+i)%list.length].energy==='low'){rotation+=i;break}}render(false);const heading=app.querySelector('.action-card h2');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});announce.textContent='Gentle idea: '+currentIdea().title;return}
else if(a==='save'){let id=b.dataset.id,had=saved.includes(id);saved=had?saved.filter(x=>x!==id):[...saved,id];saveNotice=had?null:id;render(false,`[data-action=save][data-id="${id}"]`);announce.textContent=had?'Idea removed from saved ideas.':'Idea saved to My health.';if(view==='health'&&had)app.querySelector('#screen').focus({preventScroll:true});return}
else if(a==='reminder-preview'){showReminder=true;render(false,'[data-action=reminder-preview]');return}
else if(a==='course'){view='course'}else if(a==='back'){view=view==='course'?origin:view==='quiz'?quizOrigin:'course'}
else if(a==='lesson'){idx=Number(b.dataset.index);reviewMode=data[c.id].includes(idx)?'single':false;touch(cid);view='lesson'}
else if(a==='resume'||a==='review'){idx=a==='review'?0:nextIndex(c);if(idx<0)idx=0;reviewMode=a==='review'||complete(c)?'course':false;touch(cid);view='lesson'}
else if(a==='next'){touch(cid);if(reviewMode){if(reviewMode==='course'&&idx<c.lessons.length-1){idx++;view='lesson'}else{view='course';reviewMode=false}}else{const next=nextAfterRead(c,idx);if(!data[c.id].includes(idx)){data[c.id].push(idx);announce.textContent='Lesson completed. '+done(c)+' of '+c.lessons.length+' lessons complete.'}if(complete(c)){view='completed';announce.textContent='Course completed. All '+c.lessons.length+' lessons read.'}else{idx=next;view='lesson'}}}
else if(a==='quiz'){if(!complete(c))return;quizOrigin=view;answer=null;checked=false;view='quiz'}else if(a==='check'){if(answer===null)return;checked=true;render(false);app.querySelector('.feedback').setAttribute('tabindex','-1');app.querySelector('.feedback').focus();return}
else if(a==='finish'){if(!complete(c))return;view=quizOrigin}render()});
// Initial render should not move focus or scroll before the user interacts.
reset('start',false,false);
