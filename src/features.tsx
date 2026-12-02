import { useEffect, useRef, useState } from 'react'
import { Bot, ChevronRight, ExternalLink, LockKeyhole, Mic, MicOff, Send, Trophy, Volume2 } from 'lucide-react'

export const vocabularyByLevel: Record<string,string[]> = {
  Beginner:['apple','school','water','book','house','friend','happy','morning','food','family'],
  Elementary:['question','journey','weather','bright','expensive','careful','borrow','arrive','health','almost'],
  'Pre-Intermediate':['confident','improve','environment','opportunity','suggest','decision','difficult','develop','remember','achieve'],
  Intermediate:['knowledge','beautiful','imagine','advantage','challenge','curious','purpose','ancient','require','success'],
  'Upper-Intermediate':['sophisticated','ambiguous','perspective','inevitable','reluctant','consequence','significant','assume','capacity','determine'],
}

const uzbekWords:Record<string,string>={
 apple:'olma',school:'maktab',water:'suv',book:'kitob',house:'uy',friend:'do‘st',happy:'baxtli',morning:'ertalab',food:'ovqat',family:'oila',
 question:'savol',journey:'sayohat',weather:'ob-havo',bright:'yorqin',expensive:'qimmat',careful:'ehtiyotkor',borrow:'qarz olish',arrive:'yetib kelish',health:'sog‘liq',almost:'deyarli',
 confident:'o‘ziga ishongan',improve:'yaxshilash',environment:'atrof-muhit',opportunity:'imkoniyat',suggest:'taklif qilish',decision:'qaror',difficult:'qiyin',develop:'rivojlantirish',remember:'eslash',achieve:'erishmoq',
 knowledge:'bilim',beautiful:'chiroyli',imagine:'tasavvur qilish',advantage:'ustunlik',challenge:'sinov',curious:'qiziquvchan',purpose:'maqsad',ancient:'qadimiy',require:'talab qilmoq',success:'muvaffaqiyat',
 sophisticated:'murakkab',ambiguous:'noaniq',perspective:'nuqtayi nazar',inevitable:'muqarrar',reluctant:'istamaydigan',consequence:'oqibat',significant:'ahamiyatli',assume:'taxmin qilmoq',capacity:'sig‘im',determine:'aniqlamoq'
}

const navigateLevels:Record<string,{book:string;ielts:string;units:string[]}>= {
 Beginner:{book:'Navigate Beginner',ielts:'2.5–3.5',units:['Hello, everyone','My life','People and places','At home','Work and study','Free time']},
 Elementary:{book:'Navigate Elementary',ielts:'3.5–4.5',units:['People','Places','Routines','Food','Travel','School and work']},
 'Pre-Intermediate':{book:'Navigate Pre-Intermediate',ielts:'4.5–5.5',units:['Getting started','Friends and family','Health','Places','Work','The world']},
 Intermediate:{book:'Navigate Intermediate',ielts:'5.5–6.5',units:['People and places','Daily life','Travel','Work','The media','Future']},
 'Upper-Intermediate':{book:'Navigate Upper-Intermediate',ielts:'6.5–7.5',units:['Identity','Communication','The environment','Technology','Education','Business']},
 Advanced:{book:'Navigate Advanced',ielts:'7.5–9.0',units:['Personalities','Global issues','Culture','Innovation','Leadership','Success']},
}

function getCurrentStudent(){try{return JSON.parse(localStorage.getItem('currentStudent')||'null')}catch{return null}}

export function Lessons(){
 const student=getCurrentStudent();const level=student?.level||'Beginner';const info=navigateLevels[level]||navigateLevels.Beginner
 const key=`lessonProgress:${student?.phone||level}`
 const [progress,setProgress]=useState<Record<number,number>>(()=>{
  try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}
 })
 useEffect(()=>localStorage.setItem(key,JSON.stringify(progress)),[key,progress])
 function finish(id:number){setProgress(p=>({...p,[id]:100}))}
 return <><div className="page-head"><div><p className="eyebrow">Navigate kitobi</p><h1>{info.book}</h1></div><div className="level-pill"><LockKeyhole size={16}/> IELTS {info.ielts}</div></div>
 <section className="resource-banner"><div><b>{info.book}</b><p>{level} darajasi • Unitlar ketma-ket ochiladi • IELTS oralig‘i {info.ielts}</p></div><a href="https://www.cambridge.org/gb/cambridgeenglish/catalog/adult-courses/navigate" target="_blank" rel="noreferrer">Rasmiy sahifa <ExternalLink size={16}/></a></section>
 <div className="lesson-grid">{info.units.map((title,i)=>{const id=i+1;const percent=progress[id]||0;const prevDone=id===1||(progress[id-1]||0)>=100;return <article className={`lesson-card ${prevDone?'':'locked'}`} key={title}><div className="lesson-number">{id}</div><div className="lesson-info"><p>UNIT {id}</p><h3>{title}</h3><span>{info.book} • Mashqlar va vazifalar</span></div><div className="lesson-state">{prevDone?<><div className="lesson-progress"><i style={{width:`${percent}%`}}/></div><b>{percent}%</b>{percent<100&&<button onClick={()=>finish(id)}>Darsni tugatish</button>}</>:<LockKeyhole size={18}/>}</div></article>})}</div></>
}

export function VocabularyGame(){
 const student=getCurrentStudent();const levelKey=student?.level&&vocabularyByLevel[student.level]?student.level:'Beginner';const pool=vocabularyByLevel[levelKey]
 const [index,setIndex]=useState(0);const [score,setScore]=useState(0);const [answer,setAnswer]=useState<string|null>(null)
 const word=pool[index];const correct=uzbekWords[word]||word
 const wrong=['qiziqarli','tez','qimmat','sevimli','o‘rganish','xavfsiz','baland','qorong‘i'].filter(x=>x!==correct).slice(0,3)
 const options=[correct,...wrong].sort((a,b)=>a.localeCompare(b))
 function choose(value:string){if(answer)return;setAnswer(value);if(value===correct){const earned=10;setScore(s=>s+earned);if(student){const students=JSON.parse(localStorage.getItem('students')||'[]');const updated=students.map((s:any)=>s.phone===student.phone?{...s,points:(s.points||0)+earned}:s);localStorage.setItem('students',JSON.stringify(updated));const current={...student,points:(student.points||0)+earned};localStorage.setItem('currentStudent',JSON.stringify(current))}}}
 function next(){setAnswer(null);setIndex(i=>(i+1)%pool.length)}
 return <><div className="page-head"><div><p className="eyebrow">{levelKey} lug‘at</p><h1>So‘z o‘yini</h1></div><div className="score-pill"><Trophy/> <b>{score}</b> ball</div></div><section className="game-card"><div className="game-progress"><span>{index+1}/{pool.length}</span><div><i style={{width:`${((index+1)/pool.length)*100}%`}}/></div></div><p>To‘g‘ri o‘zbekcha tarjimani toping</p><h2>{word}</h2><button className="speak-word" onClick={()=>speakWord(word)}><Volume2/> Talaffuzni tinglash</button><div className="answer-grid">{options.map(option=><button key={option} onClick={()=>choose(option)} className={answer?(option===correct?'correct':option===answer?'wrong':''):''}>{option}</button>)}</div>{answer&&<button className="primary-btn" onClick={next}>Keyingi so‘z <ChevronRight/></button>}</section></>
}

function speakWord(text:string){if(!('speechSynthesis' in window))return;const speech=new SpeechSynthesisUtterance(text);speech.lang='en-US';speech.rate=.82;window.speechSynthesis.speak(speech)}

export function LiveChat(){
 const [messages,setMessages]=useState<{from:'bot'|'user';text:string}[]>([{from:'bot',text:'Salom! Ingliz tili, grammatika yoki lug‘at bo‘yicha savolingizni yuboring.'}])
 const [text,setText]=useState('');const [listening,setListening]=useState(false);const bottom=useRef<HTMLDivElement>(null)
 useEffect(()=>bottom.current?.scrollIntoView({behavior:'smooth'}),[messages])
 function sendMessage(value:string){const clean=value.trim();if(!clean)return;setMessages(m=>[...m,{from:'user',text:clean},{from:'bot',text:makeAnswer(clean)}]);setText('')}
 function listen(){const Recognition=(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition;if(!Recognition)return;const recognition=new Recognition();recognition.lang='uz-UZ';recognition.interimResults=false;recognition.onstart=()=>setListening(true);recognition.onend=()=>setListening(false);recognition.onresult=(event:any)=>sendMessage(event.results[0][0].transcript);recognition.start()}
 function read(value:string){if(!('speechSynthesis' in window))return;const speech=new SpeechSynthesisUtterance(value);speech.lang='uz-UZ';speech.rate=.95;window.speechSynthesis.speak(speech)}
 return <><div className="page-head"><div><p className="eyebrow">AI yordamchi</p><h1>AI bilan suhbat</h1></div></div><section className="chat-card"><div className="chat-head"><div className="bot-avatar"><Bot/></div><div><b>Talaba AI</b><p>Ingliz tili yordamchisi</p></div></div><div className="messages">{messages.map((m,i)=><div className={`message-row ${m.from}`} key={i}><div className={`message ${m.from}`}>{m.text}</div>{m.from==='bot'&&<button className="voice-read" onClick={()=>read(m.text)}><Volume2 size={15}/></button>}</div>) }<div ref={bottom}/></div><div className="quick-prompts"><button onClick={()=>sendMessage('Ingliz tilini o‘rganish bo‘yicha reja tuz')}>O‘rganish rejasini tuz</button><button onClick={()=>sendMessage('Menga 5 ta yangi so‘z ber')}>Yangi 5 so‘z</button><button onClick={()=>sendMessage('Present Perfect nima?')}>Grammatika savoli</button></div><form className="chat-form" onSubmit={e=>{e.preventDefault();sendMessage(text)}}><button type="button" className={listening?'mic-btn listening':'mic-btn'} onClick={listen}>{listening?<MicOff/>:<Mic/>}</button><input value={text} onChange={e=>setText(e.target.value)} placeholder="Savolingizni yozing yoki gapiring..."/><button className="send-btn" type="submit"><Send size={18}/></button></form></section></>
}

function makeAnswer(question:string){
 const q=question.toLowerCase()
 if(q.includes('5')&&q.includes('so‘z'))return 'Bugungi 5 yangi so‘z: knowledge — bilim, improve — yaxshilash, challenge — sinov, ancient — qadimiy, success — muvaffaqiyat. Har biri bilan bitta gap tuzing.'
 if(q.includes('present perfect'))return 'Present Perfect: have/has + fe’lning III-shakli. Misol: “I have studied English” — Men ingliz tilini o‘rganganman.'
 if(q.includes('reja'))return 'Haftalik reja: Dushanba — 20 so‘z, seshanba — grammatika mashqi, chorshanba — tinglash, payshanba — yozish, juma — 1 Unit, shanba — lug‘at o‘yini, yakshanba — takrorlash.'
 if(q.includes('salom')||q.includes('hello'))return 'Salom! Qaysi mavzu yoki darajada yordam kerakligini yozing.'
 if(q.includes('tarjim')||q.includes('meaning'))return 'Inglizcha so‘z yoki gap yuboring. Men uning o‘zbekcha ma’nosini va misolini beraman.'
 return 'Tushunarli. Savolingizni qisqa va aniq yozing: masalan, “Present Perfect nima?”, “Beautiful qanday tarjima qilinadi?” yoki “Bugun nima o‘rganishim kerak?”'
}
