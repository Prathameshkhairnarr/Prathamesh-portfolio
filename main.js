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

services.forEach(([name,x,y,color,icon],i)=>{
 const btn=document.createElement('button');
 btn.className='node';
 btn.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" fill="none">'+icon+'</svg>'+name+' ↗';
 btn.onclick=()=>explain(i);
 $('#nodes').append(btn);
});
const trace=[
 ['Mumbai','01 / Write · ap-south-1','A test SOS from Pune reached the Mumbai API. Lambda checked the request and saved it in DynamoDB.','POST /sos · 201 Created'],
 ['Singapore','02 / Read · ap-southeast-1','DynamoDB Global Tables copied the record to Singapore. The Singapore API returned the same ID, and a city search found it again.','GET /sos/api-browser-7453ae6b8b19 · 200 OK']
];
function locationDetail(i){
 const [city,label,body,result]=trace[i];
 openPanel(city,'<small>'+label+'</small><p>'+body+'</p><code>'+result+'</code><div class="actions"><button class="primary" id="advance">'+(i?'See test result':'Follow to Singapore')+' →</button><button id="try">Run simulation</button></div>');
 $('#advance').onclick=()=>i?$('#proof').click():locationDetail(1);
 $('#try').onclick=()=>$('#demo').click();
}
$('#tour').onclick=()=>locationDetail(0);
all('.pin').forEach(btn=>btn.onclick=()=>locationDetail(+btn.dataset.region));
function clock(){
 $('#ist').textContent='Nashik / '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})+' IST';
}
clock();setInterval(clock,30000);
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
  card.innerHTML='<small>0'+(i+2)+'</small><strong>'+title+'</strong><em>'+label+'</em><span>↗</span>';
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
