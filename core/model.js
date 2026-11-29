import {object,str,bool,id,unique,lang,readBackup,mergeItems,createStore} from './storage.js';
export const COLORS=['yellow','peach','sage','lilac','blue','paper'];
export const MAX_NOTES=200,MAX_TASKS=100;
export function task(v){object(v);return {id:id(v.id),text:str(v.text,500),done:bool(v.done)};}
export function note(v){object(v);if(!['text','checklist'].includes(v.kind)||!COLORS.includes(v.color)||!Array.isArray(v.tasks)||v.tasks.length>MAX_TASKS)throw new Error('invalid');if(v.kind==='text'&&v.tasks.length||v.kind==='checklist'&&v.body!=='')throw new Error('invalid');return {id:id(v.id),kind:v.kind,title:str(v.title,120),body:str(v.body,20000),tasks:unique(v.tasks.map(task)),color:v.color,pinned:bool(v.pinned),updated:str(v.updated,40,false)};}
export function initial(){return {language:'en',notes:[]};}
export function validate(v){object(v);if(!Array.isArray(v.notes)||v.notes.length>MAX_NOTES)throw new Error('invalid');return {language:lang(v.language),notes:unique(v.notes.map(note))};}
export function matches(n,q){q=q.trim().toLocaleLowerCase();return !q||[n.title,n.body,...n.tasks.map(t=>t.text)].some(x=>x.toLocaleLowerCase().includes(q));}
export function sortedNotes(notes){return [...notes].sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.updated.localeCompare(a.updated));}
export function asText(n,fallback='Untitled'){const content=n.kind==='text'?n.body:n.tasks.map(t=>`[${t.done?'x':' '}] ${t.text}`).join('\n');return (n.title||fallback)+'\n\n'+content;}
export function createService(api,newId=()=>crypto.randomUUID(),now=()=>new Date().toISOString()){
  const tx=createStore(api.storage.local,'quicknotes',initial,validate);
  return async m=>{object(m);return tx(state=>{
    const list=state.notes,find=()=>{const n=list.find(x=>x.id===id(m.id));if(!n)throw new Error('not-found');return n;};
    let result;
    switch(m.type){
      case 'get':return {value:state};
      case 'language':state.language=lang(m.language);break;
      case 'create':{if(list.length>=MAX_NOTES)throw new Error('limit');const n=note({id:newId(),kind:m.kind,title:'',body:'',tasks:[],color:COLORS[list.length%COLORS.length],pinned:false,updated:now()});list.unshift(n);result=n.id;break;}
      case 'patch':{const n=find(),p=object(m.patch);if(!Object.keys(p).length||Object.keys(p).some(k=>!['title','body','color','pinned'].includes(k)))throw new Error('invalid');const fresh=note({...n,...p,updated:now()});list[list.indexOf(n)]=fresh;break;}
      case 'task-add':{const n=find();if(n.kind!=='checklist'||n.tasks.length>=MAX_TASKS)throw new Error('limit');const t=task({id:newId(),text:m.text??'',done:false});n.tasks.push(t);n.updated=now();result=t.id;break;}
      case 'task-patch':{const n=find(),t=n.tasks.find(x=>x.id===id(m.taskId));if(!t)throw new Error('not-found');const p=object(m.patch);if(!Object.keys(p).length||Object.keys(p).some(k=>!['text','done'].includes(k)))throw new Error('invalid');n.tasks[n.tasks.indexOf(t)]=task({...t,...p});n.updated=now();break;}
      case 'task-delete':{const n=find(),i=n.tasks.findIndex(x=>x.id===id(m.taskId));if(i<0)throw new Error('not-found');n.tasks.splice(i,1);n.updated=now();break;}
      case 'delete':list.splice(list.indexOf(find()),1);break;
      case 'import':{const b=readBackup(m.backup,'QuickNotes',validate);result=mergeItems(list,b.notes,newId,MAX_NOTES);break;}
      default:throw new Error('invalid');
    }
    return {write:true,value:{state,result}};
  });};
}
