export type QType='mc'|'check'|'short'|'para'|'drop'|'scale';
export const TYPES:Record<QType,string>={mc:'Multiple choice',check:'Checkboxes',short:'Short answer',para:'Paragraph',drop:'Dropdown',scale:'Linear scale'};
export type Opt={id:string;text:string;image?:string};
export type Question={id:string;section:string;type:QType;text:string;desc:string;image?:string;required:boolean;points:number;options:Opt[];correct:string[];caseSensitive:boolean;partial:boolean;max:number;low:string;high:string;explanation:string;okMsg:string;badMsg:string};
export type Settings={collectName:boolean;collectEmail:boolean;maxAttempts:number;oneResponse:boolean;minutes:number;start:string;end:string;requireLogin:boolean;release:'now'|'manual';showMissed:boolean;showCorrect:boolean;showPoints:boolean;allowReview:boolean;shuffleQ:boolean;shuffleOpts:boolean;message:string};
export type Quiz={id:number;title:string;desc:string;instructions:string;cover?:string;subject:string;chapter:string;published:boolean;released:boolean;sections:{id:string;title:string;desc:string}[];questions:Question[];settings:Settings};
export type Answers=Record<string,string[]>;
export type Sub={id:number;quiz:Quiz;name:string;email:string;at:number;seconds:number;answers:Answers;manual:Record<string,number>};
export type Draft={quiz:Quiz;name:string;email:string;start:number;answers:Answers;i:number};
export const uid=()=>Math.random().toString(36).slice(2,9);
export const newQ=(section:string,type:QType='mc'):Question=>({id:uid(),section,type,text:'',desc:'',required:false,points:1,options:[{id:uid(),text:''},{id:uid(),text:''}],correct:[],caseSensitive:false,partial:false,max:5,low:'',high:'',explanation:'',okMsg:'',badMsg:''});
export const newQuiz=():Quiz=>{const s=uid();return{id:Date.now(),title:'',desc:'',instructions:'',subject:'',chapter:'',published:false,released:false,sections:[{id:s,title:'Section 1',desc:''}],questions:[newQ(s)],settings:{collectName:true,collectEmail:true,maxAttempts:0,oneResponse:false,minutes:0,start:'',end:'',requireLogin:false,release:'now',showMissed:true,showCorrect:true,showPoints:true,allowReview:true,shuffleQ:false,shuffleOpts:false,message:'Your response has been submitted.'}}};
export const choice=(q:Question)=>q.type==='mc'||q.type==='check'||q.type==='drop';
export const worth=(q:Question)=>q.type==='scale'&&!q.correct.length?0:q.points;
export const total=(z:Quiz)=>z.questions.reduce((s,q)=>s+worth(q),0);
export function grade(q:Question,a:string[]=[],manual?:number):{status:'Correct'|'Partly correct'|'Incorrect'|'Unanswered'|'Awaiting marking'|'Not graded'|'Marked';marks:number}{
if(!a.some(x=>x.trim()))return{status:'Unanswered',marks:0};
if(q.type==='para')return manual===undefined?{status:'Awaiting marking',marks:0}:{status:'Marked',marks:manual};
if(!worth(q))return{status:'Not graded',marks:0};
const norm=(s:string)=>q.caseSensitive?s.trim():s.trim().toLowerCase();
if(q.type==='check'){const hit=a.filter(x=>q.correct.includes(x)).length,miss=a.length-hit;if(hit===q.correct.length&&!miss)return{status:'Correct',marks:q.points};
const m=q.partial?Math.max(0,Math.round((hit-miss)/q.correct.length*q.points*100)/100):0;return{status:m?'Partly correct':'Incorrect',marks:m}}
const ok=q.type==='short'?q.correct.map(norm).includes(norm(a[0])):q.correct[0]===a[0];return{status:ok?'Correct':'Incorrect',marks:ok?q.points:0}}
export const score=(s:Sub)=>Math.round(s.quiz.questions.reduce((n,q)=>n+grade(q,s.answers[q.id],s.manual[q.id]).marks,0)*100)/100;
export const pct=(s:Sub)=>total(s.quiz)?Math.round(score(s)/total(s.quiz)*100):0;
export const show=(q:Question,a:string[]=[])=>a.map(v=>choice(q)?q.options.find(o=>o.id===v)?.text||'Image option':v).join(', ');
export function validate(z:Quiz):string{if(!z.title.trim())return 'Enter a quiz title.';if(!z.subject.trim()||!z.chapter.trim())return 'Enter a subject and chapter.';if(!z.questions.length)return 'Add at least one question.';
const s=z.settings;if(s.start&&s.end&&s.end<=s.start)return 'End time must be after start time.';
for(const[i,q]of z.questions.entries()){const n=`Question ${i+1}: `;if(!q.text.trim())return n+'enter the question text.';if(q.type!=='scale'&&!(q.points>0))return n+'marks must be above 0.';
if(choice(q)&&(q.options.length<2||q.options.some(o=>!o.text.trim()&&!o.image)))return n+'give at least two options and fill each one.';
if((choice(q)||q.type==='short')&&!q.correct.some(c=>c.trim()))return n+'set the correct answer.'}return ''}
const s='s1';const o=(...t:string[])=>t.map((text,i)=>({id:'o'+i,text}));
const make=(id:string,type:QType,text:string,extra:Partial<Question>):Question=>({...newQ(s,type),id,text,...extra});
// DEMONSTRATION DATA ONLY.
export const demoQuizzes:Quiz[]=[{...newQuiz(),id:1,title:'Vital Signs Quiz (demo)',desc:'Check your understanding of adult vital signs.',instructions:'Answer every required question.',subject:'Fundamentals',chapter:'Vital Signs',published:true,sections:[{id:s,title:'Core knowledge',desc:''}],questions:[
make('a','mc','What is the usual resting respiratory rate of a healthy adult?',{required:true,options:o('6–10 per minute','12–20 per minute','22–30 per minute'),correct:['o1'],explanation:'The usual adult range is 12–20 breaths per minute.'}),
make('b','check','Which of these are vital signs?',{points:2,partial:true,options:o('Temperature','Pulse','Hair colour'),correct:['o0','o1']}),
make('c','short','What is the abbreviation for blood pressure?',{correct:['BP']})]}];
export const demoSubs:Sub[]=[{id:2,quiz:demoQuizzes[0],name:'Sample Student (demo)',email:'sample@example.com',at:Date.now()-86400000,seconds:95,answers:{a:['o1'],b:['o0'],c:['bp']},manual:{}}];
