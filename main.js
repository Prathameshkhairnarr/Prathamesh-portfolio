const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const github = 'https://github.com/Prathameshkhairnarr/';
const link = (url, label) => '<a class="outline" target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>';
const tags = names => '<div class="tags">'+names.split('|').map(name=>'<span>'+name+'</span>').join('')+'</div>';
const modal = $('dialog');
function openPanel(title, html, wide=false){
  $('#modalTitle').textContent=title;
  $('#content').innerHTML=html;
  modal.classList.toggle('wide',wide);
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
}
$('#close').onclick=()=>modal.close();
modal.onclose=()=>$('#content').replaceChildren();
modal.onclick=e=>{if(e.target===modal){
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
}};
$('#proof').onclick=()=>openPanel('Verified AWS run · Pune','<img src="media/verified.png" alt="Matching SOS ID in Mumbai and Singapore">',true);
$('#demo').onclick=()=>openPanel('ResQGrid · Offline simulation','<iframe title="Simulate an SOS" sandbox="allow-scripts allow-forms" src="media/demo.html"></iframe>',true);

const services=[
 ['API Gateway',107,172,'#f185f6','<path d="M8 3H4v18h4m8-18h4v18h-4M8 9l-3 3 3 3m8-6 3 3-3 3m-3-8-2 10"/>','API Gateway receives the signed SOS request. The Mumbai HTTP API routes POST /sos to Lambda. Singapore exposes the read routes.'],
 ['Lambda',573,172,'#ffad51','<path stroke-width="2.7" d="M7 3h4l8 18h3M3 21l9-16"/>','Two regional Lambda functions run the Python backend. Mumbai validates and saves requests. Singapore reads its local replica and returns the matching record.'],
 ['S3',109,402,'#66efba','<path d="M4 6l2 14q6 3 12 0l2-14M5 12q7 4 14 0"/><ellipse cx="12" cy="5" rx="8" ry="2.5"/>','In a separate storage lab, I set up a private S3 bucket with encryption, versioning and Block Public Access. ResQGrid stores its SOS records in DynamoDB.'],
 ['DynamoDB',571,402,'#70bfff','<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>','Global Tables copies each Mumbai write to Singapore. A secondary index lets the dashboard look up requests by city. The app retries when the replica needs more time.']
];
function explain(i){
 const [name,,,,,story]=services[i];
 openPanel(name,'<p>'+story+'</p><div class="actions"><button class="primary" id="next">Next · '+services[(i+1)%4][0]+' →</button><button id="jump">View project ↓</button></div>');
 $('#next').onclick=()=>explain((i+1)%4);
 $('#jump').onclick=()=>{modal.close();location.hash='projects'};
}
$('#tour').onclick=()=>explain(0);
services.forEach(([name,x,y,color,icon],i)=>{
 const node=document.createElement('button');
 node.className='node';node.style.cssText='left:'+x/6.8+'%;top:'+y/5.5+'%;--c:'+color;
 node.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+icon+'</svg>'+name;
 node.onclick=()=>explain(i);
 $('#nodes').append(node);
 const path='M'+(x-340)+' '+(y-345)+' v'+(i<2?51:-44)+' L0 -41';
 $('#paths').insertAdjacentHTML('beforeend','<path d="'+path+'" fill="none" stroke="'+color+'" opacity=".46" stroke-width="2"/><path class="packet" d="'+path+'" fill="none" stroke="'+color+'" stroke-width="4" stroke-dasharray="26 304" style="animation-delay:-'+i*.78+'s"/>');
});
for(let i=0;i<54;i++)$('#dust').insertAdjacentHTML('beforeend','<circle cx="'+(29+i*147%630)+'" cy="'+(29+i*83%468)+'" r="'+(i%3*.5+.65)+'" class="blink" style="animation-delay:-'+i*.31+'s" fill="#78cfff" opacity=".7"/>');
for(let i=0;i<13;i++)$('#beam').insertAdjacentHTML('beforeend','<path d="M'+(i*13-78)+' -66v-92" stroke="#8af5ff" stroke-width="2" stroke-dasharray="11 119" class="beam" style="animation-delay:-'+i*.44+'s"/>');
const stage=$('.stage');
stage.onpointermove=e=>{
 if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const r=stage.getBoundingClientRect();
 stage.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*12+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*9+'deg)';
};
stage.onpointerleave=()=>stage.style.transform='';

const projects=[
 ['Rakshika','Voice','Disaster response by phone','A voice agent that takes calls over SIP and gathers incident details through conversation. This prototype explores how to collect a structured report when someone cannot fill out a form.','LiveKit|SIP|Python',null,null],
 ['ElderCare AI','Voice','Voice companion for seniors','I built voice check-ins and reminders for older adults. An SMS classifier uses TF-IDF and XGBoost to give suspicious messages a risk score.','Flutter|FastAPI|Firebase|XGBoost','ElderCareAI'],
 ['MindBridge','AI agents','Multi-agent support routing','I led the team to round two of the Faraway International Hackathon. Three agents split detection, support and resource routing into separate steps.','React|FastAPI|LLMs','mind-bridge','https://mind-bridge-smoky.vercel.app'],
 ['DESKSHWETA','Voice','Bilingual desktop assistant','A desktop assistant with an animated avatar that speaks Hindi and English. It can switch between Groq, Gemini and GitHub Models when a provider fails.','Python|Gemini|Edge-TTS|Playwright','shweta-ai-powered-desktop-assistant'],
 ['AIVerifySnap','Vision','AI media detection','I used computer vision to explore signs of generation or manipulation in images and video. The output is a model prediction, not a guarantee of authenticity.','PyTorch|OpenCV|Python','ai-verify-snap','https://ai-verify-snap.vercel.app']
];
function render(filter){
 $('#cards').replaceChildren();
 projects.forEach(([title,type,label,description,stack,repo,site],i)=>{
  if(filter!=='All'&&type!==filter)return;
  let card=document.createElement('button');
  card.className='card';
  const img='<img loading="lazy" src="media/'+(i<4?'cert'+i+'.webp':'vision.svg')+'" alt="">';
  card.innerHTML=img+'<strong>'+title+' ↗</strong><em>'+label+'</em>';
  card.onclick=()=>openPanel(title,img+'<p>'+description+'</p>'+tags(stack)+'<div class="actions">'+(repo?link(github+repo,'GitHub'):link('mailto:khairnarprathamesh19@gmail.com?subject=Rakshika','Ask about Rakshika'))+(site?link(site,'Live demo'):'')+'</div>');
  $('#cards').append(card);
 });
}
all('#filters button').forEach(btn=>btn.onclick=()=>{
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 render(btn.textContent);
});
render('All');
const skills=[
 ['AWS serverless','Tracing an SOS across regions','I used IAM to protect the HTTP routes, Lambda to process a request and DynamoDB Global Tables to replicate it. I checked the read result in Singapore and inspected Lambda logs in CloudWatch.','Lambda|DynamoDB|IAM|API Gateway|CloudWatch|Boto3'],
 ['Compute & storage','Running a Linux host','In my AWS labs, I launched EC2 instances, configured security groups and worked with IAM roles. I also practiced object storage with S3 and content delivery with CloudFront.','EC2|S3|CloudFront|IAM|VPC'],
 ['Linux & networking','From a terminal to a subnet','My RHEL and CCNA courses covered Linux users, file permissions, services, IP addressing, subnets, switching and routing. I apply those basics when configuring a cloud network.','RHEL|Bash|TCP/IP|Routing|Subnetting'],
 ['Google Cloud','Cloud fundamentals','I explored Google Cloud through Cloud Computing Foundations and the Arcade Facilitator program. AWS is my primary platform.','Google Cloud|Cloud Skills Boost'],
 ['Development & AI','Building the application layer','I build interfaces, Python APIs and voice assistants. My projects cover real-time audio, agent coordination and media classification.','Python|React|FastAPI|Flutter|PostgreSQL|LiveKit|Git']
];
skills.forEach(([name,title,desc,tech],i)=>{
 const btn=document.createElement('button');
 btn.innerHTML=name+'<span>↗</span>';
 btn.onclick=()=>{all('#options button').forEach(b=>b.setAttribute('aria-pressed',b===btn));$('.skillpanel').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p>'+tags(tech)};
 $('#options').append(btn);if(!i)btn.click();
});
const timeline=[
 ['In progress','AWS cloud training','SevenMentor, Nashik · Hands-on cloud computing coursework alongside independent AWS labs.'],
 ['2026','Linux and CCNA training','Completed SevenMentor courses in RHEL administration and CCNA networking fundamentals.'],
 ['2022 – 2026','B.Tech in Computer Science Engineering','Sandip University, Nashik · CGPA 7.80. I developed voice assistants and multi-agent applications alongside coursework.'],
 ['Jan – Mar 2025','Full Stack Web Development Intern','Edu-versity × Bouncer Avenue · Worked on frontend and backend features as part of a product team.'],
 ['Jul – Aug 2022','Early industry experience','NPIT Solutions · My first industry experience after my diploma.'],
 ['2022','Diploma in Computer Engineering','Mahavir Polytechnic, Nashik · 70%.']
];
$('#timeline').innerHTML=timeline.map(([year,title,desc],i)=>'<details '+(!i?'open':'')+'><summary><small>'+year+'</small>'+title+'</summary><p>'+desc+'</p></details>').join('');
const menu=$('.toggle');
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#links').classList.toggle('open'));
document.addEventListener('click',e=>{if(e.target!==menu&&$('#links').classList.contains('open'))menu.click()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').classList.contains('open'))menu.click()});
function spy(){
 let current='#top';
 for(const a of all('#links a'))if($(a.hash).getBoundingClientRect().top<150) current=a.hash;
 all('#links a').forEach(a=>a.classList.toggle('selected',current===a.hash));
}
addEventListener('scroll',spy,{passive:true});spy();
$('#copy').onclick=async()=>{
 const email='khairnarprathamesh19@gmail.com';
 try{await navigator.clipboard.writeText(email);$('#message').textContent='Copied '+email}
 catch{$('#message').textContent=email}
};
