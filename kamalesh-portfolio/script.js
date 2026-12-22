const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const toast=$('#toast');let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
// Mobile navigation
const nav=$('#nav'),menu=$('#menuToggle');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
$$('.nav-link').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');const light=document.body.classList.contains('light');$('#themeToggle').textContent=light?'☾':'☼';$('#themeToggle').setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme')});
// Typing animation
const roles=['web experiences','useful applications','data-driven solutions','software with purpose'];let roleIndex=0,charIndex=0,deleting=false;
function typeRole(){const target=$('#typedRole');if(!target)return;const word=roles[roleIndex];charIndex+=deleting?-1:1;target.textContent=word.slice(0,charIndex);let delay=deleting?48:82;if(!deleting&&charIndex===word.length){deleting=true;delay=1300}else if(deleting&&charIndex===0){deleting=false;roleIndex=(roleIndex+1)%roles.length;delay=350}setTimeout(typeRole,delay)}typeRole();
// Skill filters
$$('.filter-chip').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter-chip').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const filter=btn.dataset.filter;$$('.skill-card').forEach((card,i)=>{const show=filter==='all'||card.dataset.category===filter;card.classList.toggle('hidden',!show);if(show){card.style.animation='none';void card.offsetWidth;card.style.animation=`cardIn .3s ${Math.min(i*.025,.2)}s both`}})}));
// Copy controls
$$('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{const value=btn.dataset.copy;try{await navigator.clipboard.writeText(value);showToast('Copied: '+value)}catch{showToast(value+' — select and copy manually')}}));
// Project case studies
const projects={
 crop:{eyebrow:'PROJECT 01 / MACHINE LEARNING',title:'Crop Yield Prediction System',description:'A machine-learning-based system designed to analyse agricultural data and estimate crop production. The project includes preprocessing, feature engineering, model training and a React + Vite frontend for predictions and visualisation.',flow:['Agricultural inputs','Data preprocessing','Feature engineering','ML model & prediction'],tags:['Python','Pandas','NumPy','Scikit-learn','React.js','Vite'],note:'The project description is based on the supplied resume. Add your actual repository, deployed demo and model evaluation results when available. No performance metrics are invented.'},
 vehicle:{eyebrow:'PROJECT 02 / IoT & ROAD SAFETY',title:'Autonomous Vehicle Navigation with Landslide Monitoring',description:'An IoT-enabled system designed around safer navigation on hilly roads. Vehicle sensors and roadside environmental sensors provide information for hazard monitoring and early-warning concepts.',flow:['Vehicle & roadside sensors','Sensor data collection','Hazard analysis','Driver warning concept'],tags:['IoT','GPS','IMU','LiDAR / Radar','V2X','ADAS','Environmental sensors'],note:'The resume describes sensor integration, V2X and ADAS concepts. Hardware deployment, real-time operation and autonomous driving are not claimed here unless independently demonstrated.'}
};
function openProject(key){const p=projects[key];if(!p)return;$('#modalEyebrow').textContent=p.eyebrow;$('#modalTitle').textContent=p.title;$('#modalDescription').textContent=p.description;$('#modalTags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');$('#modalFlow').innerHTML=p.flow.map((t,i)=>`<div class="flow-node"><b>STEP 0${i+1}</b>${t}</div>`).join('');$('#modalDisclaimer').textContent=p.note;$('#projectModal').classList.add('open');$('#projectModal').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#modalClose').focus()}
$$('.project-open').forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.project)));
function closeModal(){ $('#projectModal').classList.remove('open');$('#projectModal').setAttribute('aria-hidden','true');document.body.style.overflow=''}$('#modalClose').addEventListener('click',closeModal);$('#projectModal').addEventListener('click',e=>{if(e.target===$('#projectModal'))closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
// Contact form: opens a prefilled message in the user's email application; no false send confirmation.
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=data.get('name').trim(),email=data.get('email').trim(),subject=data.get('subject').trim(),message=data.get('message').trim();if(!name||!email||!subject||!message){$('#formNote').textContent='Please complete all fields.';return}const body=`Hello Kamalesh,\n\n${message}\n\nRegards,\n${name}\n${email}`;const url=`mailto:rkamalesh62@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;$('#formNote').textContent='Your email application should open with the message prepared. Please review and send it there.';window.location.href=url});
// Scroll reveal and active section tracking
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));
const sections=$$('main section[id]'),links=$$('.nav-link');const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>sectionObserver.observe(s));
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('#scrollProgress').style.width=(max>0?scrollY/max*100:0)+'%'},{passive:true});

// Certificate archive: all 24 pages from the supplied PDF, with accessible 3D preview cards.
const certificatePages=[
 ['Python for Data Science','NPTEL · IIT Madras','Course completion · Jan–Feb 2024'],
 ['Programming in Java','NPTEL · IIT Kharagpur','Course completion · Jan–Apr 2025'],
 ['Design & Implementation of Human-Computer Interfaces','NPTEL · IIT Guwahati','Course completion · Jul–Oct 2024'],
 ['Machine Learning Internship','Rooman Technologies','Internship completion certificate · May 2026'],
 ['Machine Learning Internship','Cognifyz Technologies','Internship completion certificate · May 2025'],
 ['Machine Learning Internship','Cognifyz Technologies','Duplicate copy included in the original PDF'],
 ['Python Development Internship','Cognifyz Technologies','Internship completion certificate · Jul 2025'],
 ['Autonomous Vehicle Navigation & Landslide Monitoring','ACSCon 2026 · Dr. A.C.S. College of Engineering','Conference participation / paper presentation'],
 ['Deep Learning With Python','Infosys Springboard','Course completion · May 2025'],
 ['Introduction to NoSQL Databases','Infosys Springboard','Course completion · Dec 2024'],
 ['Database Management System — Part 1','Infosys Springboard','Course completion · Jul 2024'],
 ['Database Management System — Part 2','Infosys Springboard','Course completion · Jul 2024'],
 ['2024 Global Summit for Career & Skill Development','Global Emerging Leadership Programs','Certificate of completion'],
 ['Cybersecurity','Tech Mahindra Foundation · Skill India Digital','Online skilling course participation · Mar 2024'],
 ['Unlocking the Creative Potential of AI','Microsoft Learn Student Ambassador','Event attendance and completion'],
 ['Machine Learning','1stop · KSHITIJ, IIT Kharagpur','Programme participation · Jan 2026'],
 ['Machine Learning Internship','1stop','Internship completion certificate · Jan 2026'],
 ['React JS Bootcamp','NoviTech R&D Private Limited','2-hour bootcamp completion · Sep 2024'],
 ['Introducing Robotic Process Automation (RPA)','Automation Anywhere','E-learning course completion · Oct 2023'],
 ['RDBMS PostgreSQL Training','EduPyramids · SINE, IIT Bombay','Training completion · Score 95% · May 2025'],
 ['Python Parallel Programming','Mind Luster','Course achievement · Dec 2025'],
 ['Industrial Programme in Machine Learning','Fox Trading · 1stop','Projects: Diabetes Prediction, Orders Prediction, Bike Sharing Demand'],
 ['Hands-On Python Machine Learning with Real World Projects','Sayman Creative Institute · Udemy','Course completion · Oct 17, 2024'],
 ['Machine Learning — Fundamental of Python','Sara Academy · Udemy','Course completion · Oct 18, 2024']
];
const certificateGallery=$('#certificateGallery');
if(certificateGallery){
 certificateGallery.innerHTML=certificatePages.map((c,i)=>{const n=String(i+1).padStart(2,'0'),src=`assets/certificates/certificate-${n}.jpg`;return `<button class="certificate-card" type="button" data-certificate-index="${i}" data-tilt aria-label="Preview page ${i+1}: ${c[0]}"><span class="certificate-card-top"><span>DOCUMENT / ${n}</span><span>↗</span></span><span class="certificate-card-image"><img src="${src}" alt="Preview of ${c[0]} certificate, page ${i+1}" loading="lazy"></span><span class="certificate-card-content"><small>${c[1]}</small><strong>${c[0]}</strong><span class="certificate-card-foot"><em>PAGE ${n} / 24</em><b>VIEW IN 3D ↗</b></span></span></button>`}).join('');
 const viewer=$('#certificateViewer'),viewerImage=$('#viewerImage');
 function openCertificate(index){const c=certificatePages[index],n=String(index+1).padStart(2,'0');viewerImage.src=`assets/certificates/certificate-${n}.jpg`;viewerImage.alt=`${c[0]} — page ${index+1}`;$('#viewerTitle').textContent=c[0];$('#viewerDescription').textContent=`${c[1]} · ${c[2]}`;$('#viewerKicker').textContent='KAMALESH R. / CERTIFICATE ARCHIVE';$('#viewerPageNumber').textContent=`PAGE ${n} OF 24`;$('#viewerPdfLink').href=`assets/certificates-full.pdf#page=${index+1}`;viewer.classList.add('open');viewer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#certificateViewerClose').focus()}
 function closeCertificate(){viewer.classList.remove('open');viewer.setAttribute('aria-hidden','true');document.body.style.overflow='';viewerImage.src=''}
 certificateGallery.addEventListener('click',e=>{const card=e.target.closest('[data-certificate-index]');if(card)openCertificate(Number(card.dataset.certificateIndex))});
 $('#certificateViewerClose').addEventListener('click',closeCertificate);$$('[data-close-certificate]').forEach(el=>el.addEventListener('click',closeCertificate));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewer.classList.contains('open'))closeCertificate()});
}
// Optional GA4 aggregate analytics. No visitor names or personal identities are exposed to the site owner.
const analyticsId=window.PORTFOLIO_ANALYTICS_ID;
if(typeof analyticsId==='string'&&/^G-[A-Z0-9]+$/.test(analyticsId)){
 const ga=document.createElement('script');ga.async=true;ga.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(analyticsId)}`;document.head.appendChild(ga);
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',analyticsId,{anonymize_ip:true});
}

$('#year').textContent=new Date().getFullYear();
// Custom cursor on mouse/trackpad only. Touch devices retain native tap behaviour.
if(matchMedia('(hover: hover) and (pointer: fine)').matches){document.body.classList.add('has-pointer');const dot=$('.cursor-dot'),ring=$('.cursor-ring');let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;document.addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.opacity=ring.style.opacity='1';dot.style.left=x+'px';dot.style.top=y+'px'});function animateCursor(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animateCursor)}animateCursor();$$('a,button,.skill-card,.project-card').forEach(el=>{el.addEventListener('mouseenter',()=>ring.classList.add('hover'));el.addEventListener('mouseleave',()=>ring.classList.remove('hover'))})}

// Subtle pointer-driven 3D depth (disabled for touch and reduced-motion users).
if(matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const tiltTargets=[...$$('[data-tilt]'),$('.profile-card')].filter(Boolean);
  tiltTargets.forEach(el=>{
    el.addEventListener('pointermove',event=>{
      const r=el.getBoundingClientRect(),px=(event.clientX-r.left)/r.width,py=(event.clientY-r.top)/r.height;
      const max=el.classList.contains('profile-card')?10:5;
      el.style.transform=`perspective(1100px) rotateX(${(0.5-py)*max}deg) rotateY(${(px-0.5)*max}deg) translateZ(12px)`;
    });
    el.addEventListener('pointerleave',()=>{el.style.transform=el.classList.contains('profile-card')?'rotateY(-12deg) rotateX(7deg) translateZ(25px)':''});
  });
}
