import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { PageFrame, CloseButton, TextLink } from './ui';
import { media } from './media';
import {university, labResult, type UniversityId} from './university';
const universityIds=Object.keys(university) as UniversityId[];
const isUniversity=(id: string): id is UniversityId=>universityIds.includes(id as UniversityId);

type Id = keyof typeof media;
const continuations: Partial<Record<UniversityId,UniversityId>>={euclid:'inverse',limits:'functionLimit',complex:'complexRule',fourier:'fourierSum',ode:'decayFit',algorithms:'searchInvariant'};
const followOns=Object.values(continuations);
const orderedUniversity=universityIds.filter(id=>!followOns.includes(id)).flatMap(id=>continuations[id]?[id,continuations[id]!]:[id]);
function roadmapBranch(id:UniversityId){
 if(['euclid','inverse','algebraic','primes'].includes(id))return 'Integers and their patterns';
 if(['linear','group','category'].includes(id))return 'Patterns and structure';
 if(['geometry','curvature','topology'].includes(id))return 'Space and shape';
 if(['countable','probability','algorithms','searchInvariant','equivalence'].includes(id))return 'Counting, chance and computation';
 return 'Limits, area and motion';
}
// Combine the foundations lessons and the university sequence.
const lessons: { id: Id; title: string; branch: string; question: string }[] = [
 {id:'operations', title:'The four operations', branch:'Numbers', question:'Which operations let us swap the numbers?'},
 {id:'zero', title:'Zero and the empty set', branch:'Numbers', question:'How do we describe a set with no solutions?'},
 {id:'negatives', title:'Negative numbers', branch:'Numbers', question:'What should solve x + 3 = 2?'},
 {id:'fractions', title:'Fractions', branch:'Numbers', question:'What should solve 2x = 1?'},
 {id:'clock', title:'Arithmetic on a clock', branch:'Algebra', question:'What changes when addition wraps around?'},
 {id:'proof', title:'Why √2 is not a fraction', branch:'Proof and number theory', question:'Can a fraction solve x² = 2?'},
 ...orderedUniversity.map(id=>({id,title:university[id].title,question:university[id].question,branch:roadmapBranch(id)})),
];
// Each connection records a question that links two specific lessons.
const links: {a: Id; b: Id; q: string; same?:boolean}[] = [
 {a:'operations',b:'zero',q:'What if an equation has no answer among the numbers we have?'},
 {a:'zero',b:'negatives',q:'Can we add numbers to make x + 3 = 2 solvable?'},
 {a:'negatives',b:'fractions',q:'If we can undo addition, when can we undo multiplication?'},
 {a:'fractions',b:'proof',q:'Can every solution be written as a fraction?'},
 {a:'operations',b:'clock',q:'What if we add on a line that loops?',same:true},
 {a:'fractions',b:'clock',q:'When can we divide by 2 on a clock?',same:true},
 {a:'operations',b:'group',q:'Does order still matter when the objects are symmetries?',same:true},
 {a:'group',b:'category',q:'What stays true when we compose many kinds of maps?'},
 {a:'vectors',b:'linear',q:'Can two input directions determine a whole transformation?'},
 {a:'linear',b:'geometry',q:'Which transformations preserve distance?'},
 {a:'geometry',b:'curvature',q:'Can we describe how a curve turns without choosing a position for it?'},
 {a:'limits',b:'topology',q:'Can we talk about being near without measuring distance?',same:true},
 {a:'zero',b:'countable',q:'Could a set with infinitely many pairs still be enumerated?'},
 {a:'countable',b:'probability',q:'When counting finite outcomes, which ones should count?'},
 {a:'probability',b:'algorithms',q:'How can we avoid listing every possibility?',same:true},
 {a:'clock',b:'equivalence',q:'What makes two numbers represent the same clock position?'},
 {a:'euclid',b:'inverse',q:'How can running Euclid backwards tell us when division works?'},
 {a:'limits',b:'functionLimit',q:'How do we choose a bound when the stretch is not fixed?'},
 {a:'complex',b:'complexRule',q:'What if two directions agree but a third does not?'},
 {a:'fourier',b:'fourierSum',q:'How close can one frequency get to the original signal?'},
 {a:'ode',b:'decayFit',q:'Can observed values tell us the rate in the model?'},
 {a:'algorithms',b:'searchInvariant',q:'Why is it safe to throw away a whole half?'},
 {a:'clock',b:'euclid',q:'Can remainders help find the common divisor that controls clock inverses?',same:true},
 {a:'euclid',b:'algebraic',q:'Does factorization still behave this way in a larger number system?'},
 {a:'euclid',b:'primes',q:'How often do primes appear as we look further along the integers?'},
 {a:'limits',b:'primes',q:'Can a limit describe the distribution of primes?',same:true},
 {a:'proof',b:'limits',q:'Even without an exact fraction, can we control how close we get?',same:true},
 {a:'limits',b:'vectors',q:'What if the quantity approaching a limit is a vector?'},
 {a:'vectors',b:'stokes',q:'What can motion around a boundary tell us about a field?'},
 {a:'stokes',b:'forms',q:'How do we encode the sign of an oriented area?'},
 {a:'limits',b:'complex',q:'What if we can approach the input from any direction?'},
 {a:'limits',b:'lebesgue',q:'How could we integrate by grouping equal output values?',same:true},
 {a:'lebesgue',b:'fourier',q:'Can an integral pick one component out of a mixture?',same:true},
 {a:'vectors',b:'ode',q:'If we know the rate, can we recover the motion?',same:true},
];
const source = 'https://www.cambridge.org/us/universitypress/subjects/mathematics/recreational-mathematics/all-math-you-missed-need-know-graduate-school-2nd-edition';
const wider = [
 {title:'Patterns and structure',bridge:'Operations → equations → transformations',topics:[['Linear algebra','How do matrices encode transformations?'],['Abstract algebra','What rules survive when the objects change?'],['Category theory','What can we learn from the maps between structures?']]},
 {title:'Limits, area and motion',bridge:'Fractions → functions → limits',topics:[['Real analysis (ε and δ)','What does it mean to get as close as we like?'],['Calculus for vector-valued functions','How do position and velocity describe a moving point?'],['Classical Stokes’ theorems','When does the boundary tell us what happened inside?'],['Differential forms and Stokes’ theorem','Can one rule explain several boundary theorems?'],['Complex analysis','What does differentiability mean in two dimensions?'],['Lebesgue integration','What if we group a function by its values instead of its inputs?'],['Fourier analysis','Can a complicated signal be split into simple waves?'],['Differential equations','What can a local rule of change tell us about an entire motion?']]},
 {title:'Space and shape',bridge:'Coordinates → distance → spaces',topics:[['Geometry','What makes two shapes count as the same?'],['Curvature of curves and surfaces','How can we measure bending?'],['Point-set topology','What does it mean to be near, without a distance formula?']]},
 {title:'Integers and their patterns',bridge:'Division → remainders → primes',topics:[['Elementary number theory','What can remainders tell us about a number?'],['Algebraic number theory','What happens to factorization when we add new kinds of numbers?'],['Analytic number theory','Can limits help explain how often primes occur?']]},
 {title:'Counting, chance and computation',bridge:'Finite sets → choices → computation',topics:[['Countability and the axiom of choice','Can we list every member of an infinite set?'],['Combinatorics and probability','How can we count outcomes without listing them?'],['Algorithms','How does the work grow when the input grows?'],['Equivalence relations','When do different objects belong to the same class?']]},
];
const terms: Record<string,string> = {
 'empty set':'A set with no elements. Its size is zero. The symbol ∅ names the set; 0 tells you its size.',
 'whole numbers':'Here this means 0, 1, 2, 3, and so on. It does not include negative numbers or fractions.',
 'integer':'A number on the number line with no fractional part, such as −3, 0 or 4.',
 'fraction':'A number written as a ratio a/b, where a and b are integers and b is not zero.',
 'modulus':'The number of positions on the clock. After reaching that number, the count wraps back to 0.',
 'multiplicative inverse':'A number you multiply by to get 1. On a five-position clock, 3 is the inverse of 2 because 2 × 3 lands on 1.',
 'lowest terms':'A fraction is in lowest terms when its numerator and denominator have no common divisor greater than 1.',
 'lemma':'A smaller result used to prove a larger one. Here: if an integer has an even square, the integer is even.',
};
const path = (id:Id) => `/lesson/${id}`;
const lookup = (id:Id) => lessons.find(x=>x.id===id)!;
const Button = ({children,onClick,primary=false,disabled=false}: {children:React.ReactNode;onClick:()=>void;primary?:boolean;disabled?:boolean}) => <button className={'mm-button'+(primary?' mm-primary':'')} type="button" disabled={disabled} onClick={onClick}>{children}</button>;
function Home(){return <><div className="mm-overview-band"><p className="mm-meta">A question-led mathematics course</p><h1>Math Map</h1><p className="mm-sub">all the math that you missed</p></div><p>Start with addition, subtraction, multiplication and division. Follow what breaks when you swap, reverse or extend an operation. Each new branch starts with a question the previous idea couldn't answer.</p><p className="mm-actions"><Link className="mm-button mm-primary" to={path('operations')}>Start with the four operations →</Link><Link className="mm-button" to="/map">Explore the map</Link></p><hr/><h2>From a question to a branch</h2><div className="mm-chapters">{['Numbers','Algebra','Proof and number theory','Limits, area and motion','Integers and their patterns','Patterns and structure','Space and shape','Counting, chance and computation'].map(b=><section key={b}><h3>{b}</h3><p>{b==='Numbers'?'Extend the number line whenever an equation has no answer.':b==='Algebra'?'See which rules survive when numbers wrap around.':b==='Proof and number theory'?'Follow the one step on which a proof depends.':b==='Limits, area and motion'?'Start with limits and motion, then follow longer sequences in complex analysis, Fourier analysis and differential equations.':b==='Integers and their patterns'?'Explore shared divisors, factorization and prime counts.':b==='Patterns and structure'?'Study what transformations preserve and how they compose.':b==='Space and shape'?'Follow distances, curvature and open sets.':'Link infinite sets, probability, algorithms and equivalence.'}</p><Link to={path(lessons.find(l=>l.branch===b)!.id)}>Open branch →</Link></section>)}</div><p className="mm-meta">{lessons.length} working lessons. Every roadmap topic has a starter lesson. Six topics now have a follow-on you can try next.</p></>}
const mapStarts=['Numbers','Algebra','Proof and number theory'];
function edgeGroup(a:Id){const group=lookup(a).branch;return mapStarts.includes(group)?'Start with the basics':group;}
function MapPage(){const groups=[...new Set(links.map(x=>edgeGroup(x.a)))];return <><div className="mm-overview-band"><p className="mm-meta">From basic operations to university mathematics</p><h1>Branch map</h1></div><p>Open a group to follow the questions that connect its lessons. Or browse all topics in the <Link to="/plan">course plan</Link>.</p><div className="mm-legend"><span>Solid line · builds on</span><span>Dashed line · same idea, new setting</span></div><div className="mm-map-groups">{groups.map((group,i)=>{const visible=links.filter(x=>edgeGroup(x.a)===group);return <details key={group} open={i===0||undefined}><summary>{group} <span className="mm-count">{visible.length} connections</span></summary><div className="mm-edges">{visible.map(({a,b,q,same})=><section key={a+b} className={same?'mm-cross':''}><Link to={path(a)}>{lookup(a).title}</Link><div className="mm-edge-question">{q}</div><Link to={path(b)}>{lookup(b).title} →</Link></section>)}</div></details>})}</div><hr/><h2>From foundations to university</h2><p>Open any topic below to try its starter lesson or continue a sequence.</p><Wider/><p className="mm-meta">University coverage follows the topic range of Thomas A. Garrity’s <TextLink href={source}>All the Math You Missed (2nd edition)</TextLink>. Math Map adds its own starting path and questions.</p></>}
function Wider(){return <div className="mm-wider">{wider.map(({title,bridge,topics})=><details key={title}><summary>{title}</summary><p className="mm-meta">{bridge}</p>{topics.map(([name,q])=>{const ids=orderedUniversity.filter(id=>university[id].topic===name);return <details className="mm-topic" key={name}><summary>{name}{ids.length>1?' · '+ids.length+' lessons':''}</summary><p>{q}</p>{ids.length===1?<Link to={path(ids[0])}>Open starter lesson →</Link>:<ol>{ids.map(id=><li key={id}><Link to={path(id)}>{university[id].title}</Link></li>)}</ol>}</details>})}</details>)}</div>}
function Plan({initial,current}:{initial:string;current:string}){return <><h1>Course plan</h1><p>Open a branch to see its lessons.</p>{['Numbers','Algebra','Proof and number theory'].map(b=><details key={b} open={b===initial||undefined}><summary>{b}</summary><ol>{lessons.filter(l=>l.branch===b).map(l=><li key={l.id}><Link aria-current={current===l.id?'page':undefined} to={path(l.id)}>{l.title}</Link></li>)}</ol></details>)}<h2 className="mm-plan-heading">University roadmap</h2><p className="mm-meta">Open a topic to see its lessons.</p><Wider/><p><Link to="/map">See the question connections →</Link></p></>}
// Decode the original video bytes once per lesson and release them on navigation.
function Clip({id}:{id:Id}){
 const m=media[id];
 const [url,setUrl]=useState<string>();
 useEffect(()=>{
  const encoded=m.video.slice(m.video.indexOf(',')+1);
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const objectUrl=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
  setUrl(objectUrl);
  return ()=>URL.revokeObjectURL(objectUrl);
 },[m.video]);
 return <><video className="mm-video" controls playsInline preload="metadata" poster={m.poster} aria-label={`Short clip: ${lookup(id).title}`} src={url}/><details className="mm-transcript"><summary>Read the clip</summary><ol>{m.slides.map(([a,b])=><li key={a}>{a} {b}</li>)}</ol></details></>}
// Keep prediction feedback local to the current question.
function Choice({items, correct, message, extension}:{items:string[];correct:number;message:string;extension?:string}){const [pick,set]=useState(-1),[result,show]=useState(false);return <><div className="mm-actions" aria-label="Choose your prediction">{items.map((x,i)=><button type="button" key={x} className="mm-button" aria-pressed={i===pick} onClick={()=>{set(i);show(false)}}>{x}</button>)}</div><div className="mm-actions"><Button primary disabled={pick<0||result} onClick={()=>show(true)}>Check prediction</Button><Button onClick={()=>{set(-1);show(false)}}>Reset</Button></div>{result&&<div className="mm-result" role="status"><p>{pick===correct?'Correct. ':'Not quite. '}{message}</p>{extension&&<p>{extension}</p>}</div>}</>}
function Clock({term}:{term:(s:string)=>React.ReactNode}){const [size,S]=useState(6),[seq,Q]=useState([0]),[guess,G]=useState(''),[tested,T]=useState<number[]>([]);const last=seq[seq.length-1], finished=seq.length>1&&(last===1||last===0); function reset(n:number){S(n);Q([0]);G('')};function step(){const next=(last+2)%size;Q([...seq,next]);if(next===0||next===1)T([...new Set([...tested,size])]);}return <><p>Pick a clock size (the {term('modulus')}). From 0, keep adding 2. Can you reach 1?</p><div className="mm-actions">{[6,5].map(n=><button type="button" className="mm-button" aria-pressed={size===n} key={n} onClick={()=>reset(n)}>{n} positions</button>)}</div><div className="mm-actions">{['Yes','No'].map(x=><button className="mm-button" type="button" aria-pressed={guess===x} key={x} disabled={seq.length>1} onClick={()=>G(x)}>{x}</button>)}</div><p className="mm-sequence" aria-live="polite">{seq.join(' → ')}</p><div className="mm-actions"><Button primary onClick={step} disabled={!guess||finished}>Add 2</Button><Button onClick={()=>reset(size)}>Reset clock</Button></div>{finished&&<p className="mm-result" role="status">{size===6?'The clock repeats 0 → 2 → 4 → 0 without reaching 1.':'You reached 1 in three steps: 2 × 3 ≡ 1 (mod 5).'}</p>}{tested.length===2&&<p>Only on the five-position clock did 2 have a {term('multiplicative inverse')}. What other clock sizes would work?</p>}</>}
function Proof({term}:{term:(s:string)=>React.ReactNode}){const [lemma,L]=useState(false);return <><p>Assume √2 = a/b in {term('lowest terms')}. Which steps depend on the same fact about even squares?</p><ol className="mm-proof"><li>Squaring gives a² = 2b², so a² is even.</li><li className={lemma?'mm-dependent':''}>Therefore a is even. Write a = 2k.</li><li>Substitution gives b² = 2k², so b² is even.</li><li className={lemma?'mm-dependent':''}>Therefore b is even as well.</li><li>Then the fraction a/b can be reduced by 2, which contradicts the starting assumption.</li></ol><div className="mm-actions"><Button primary onClick={()=>L(!lemma)}>{lemma?'Hide proof links':'Highlight steps using the lemma'}</Button></div>{lemma&&<p className="mm-result" role="status">The marked steps both use the same fact. Tap {term('lemma')} for its meaning. An odd integer has an odd square, so an integer with an even square cannot be odd.</p>}<h3>Change the rule</h3><p>If a² is divisible by 3, must a be even? Choose a counterexample.</p><Choice items={['a = 2','a = 3','a = 4']} correct={1} message="3² = 9 is divisible by 3, but 3 is odd. This defeats the changed claim, not the proof about even squares."/></>}
// Calculate the result for the selected input, then explain the result.
function UniversityLab({id,term}:{id:UniversityId;term:(s:string)=>React.ReactNode}){
 const m=university[id], [v,S]=useState<number>(m.values[0]), [pick,P]=useState(-1), [tested,T]=useState(false);
 const result=labResult(id,v);
 return <><p>{m.intro}</p><p className="mm-meta">Key term: {term(m.term)}</p><p>{m.prediction}</p><div className="mm-actions" aria-label="Prediction">{m.options.map((x,i)=><button type="button" className="mm-button" aria-pressed={pick===i} onClick={()=>P(i)} disabled={tested} key={x}>{x}</button>)}</div><p className="mm-meta">{m.control}</p><div className="mm-actions">{m.values.map(x=><button type="button" className="mm-button" aria-pressed={v===x} onClick={()=>S(x)} key={x}>{id==='euclid'?['84 and 30','55 and 34','121 and 44'][x]:id==='group'?['(1, 1)','(−1, 1)','(1, −1)'][x]:id==='fourierSum'?['x = 0','x = π/4','x = π/2'][x]:m.unit+x}</button>)}</div><div className="mm-actions"><Button primary disabled={pick<0||tested} onClick={()=>T(true)}>Run experiment</Button><Button onClick={()=>{T(false);P(-1);S(m.values[0])}}>Reset</Button></div>{tested&&<div role="status" className="mm-result"><p>{pick===m.correct?'Correct.':'Not quite.'} {result.evidence}</p><p>{result.why}</p></div>}</>;
}
function Exercise({id,term}:{id:Id;term:(s:string)=>React.ReactNode}){if(isUniversity(id))return <UniversityLab id={id} term={term}/>;switch(id){
 case 'zero':return <><p>Work in the {term('whole numbers')}. Which two sets are the same {term('empty set')}?</p><ol className="mm-proof"><li>A = {'{n : n + 3 = 2}'}</li><li>B = {'{n : n² = 4}'}</li><li>C = {'{n : n ≠ n}'}</li></ol><Choice items={['A and B','A and C','B and C']} correct={1} message="A and C have no elements, so they name the same set. B has one element, 2." extension="The symbol ∅ is a set, and 0 is its size. They represent different things."/></>;
 case 'operations':return <><p>When 8 and 2 trade places, which operations give the same result? First predict, then test, then explain why.</p><Choice items={['Addition only','Addition and multiplication','Subtraction and division']} correct={1} message="8 + 2 and 2 + 8 are both 10. An 8-by-2 rectangle has as many squares as a 2-by-8 rectangle, so both products are 16." extension="Subtraction describes a directed change: 8 − 2 = 6 but 2 − 8 = −6. In division, which number you split and how you split it matter: 8 ÷ 2 = 4 but 2 ÷ 8 = ¼."/></>;
 case 'negatives':return <><p>Pick an {term('integer')} that makes x + 3 = 2. Think of +3 as a move to the right on a number line.</p><Choice items={['−1','0','1']} correct={0} message="To end at 2, move three places left to find the start: 2 → 1 → 0 → −1." extension="Adding the negative numbers lets us undo any addition of whole numbers."/></>;
 case 'fractions':return <><p>Can you solve 2x = 1 without leaving the integers? Choose the number that actually works. Tap {term('fraction')} for the definition.</p><Choice items={['0','½','1']} correct={1} message="Half plus half equals one. No integer works: doubling an integer always gives an even integer." extension="Fractions solve this equation. The next question is whether a fraction can solve x² = 2."/></>;
 case 'clock':return <Clock term={term}/>;
 case 'proof':return <Proof term={term}/>;
}}
function Lesson({id}:{id:Id}){const l=lookup(id),idx=lessons.indexOf(l);const ref=useRef<HTMLDialogElement>(null),focus=useRef<HTMLElement|null>(null);const [term,set]=useState('');function open(word:string,e:React.MouseEvent<HTMLButtonElement>){focus.current=e.currentTarget;set(word);ref.current?.showModal()};const def=(word:string)=><button type="button" className="mm-term" onClick={e=>open(word,e)}>{word}</button>;const previousIdeas=links.filter(x=>x.b===id&&!x.same);const forward=links.filter(x=>x.a===id).sort((a,b)=>Number(!!a.same)-Number(!!b.same));return <><p className="mm-meta">{l.branch} · Lesson {idx+1} of {lessons.length}</p><h1>{l.title}</h1><p>{l.question}</p><Clip id={id}/><hr/><section aria-label="Exercise"><h2>Exercise</h2><Exercise id={id} term={def}/></section>{isUniversity(id)&&<p className="mm-meta"><TextLink href={university[id].source}>Further reading at MIT OpenCourseWare</TextLink></p>}<hr/>{forward.length>0&&<section><h2>Where this leads</h2>{forward.map(x=><p key={x.b}><Link to={path(x.b)}>{x.q} →</Link></p>)}</section>}{previousIdeas.length>0&&<details className="mm-prerequisites"><summary>Ideas used in this lesson</summary><ul>{previousIdeas.map(x=><li key={x.a}><Link to={path(x.a)}>{lookup(x.a).title}</Link></li>)}</ul></details>}<nav className="mm-bottom" aria-label="Lesson navigation">{idx>0?<Link to={path(lessons[idx-1].id)}>‹ Previous</Link>:<Link to="/">‹ Home</Link>}<span>{idx+1} / {lessons.length}</span>{idx+1<lessons.length?<Link to={path(lessons[idx+1].id)}>Next ›</Link>:<Link to="/map">Map ›</Link>}</nav><dialog ref={ref} className="mm-dialog" aria-labelledby="mm-term-title" onClose={()=>focus.current?.focus({preventScroll:true})}><div className="mm-dialog-close"><CloseButton label="Close definition" onClick={()=>ref.current?.close()}/></div><h2 id="mm-term-title">{term}</h2><p>{terms[term]||(isUniversity(id)&&university[id].term===term?university[id].definition:null)}</p></dialog></>}
// Share the course plan state across the desktop and mobile navigation.
export function App(){const {pathname}=useLocation();const previous=useRef(pathname);const [branch,B]=useState('Numbers');const [current,C]=useState('');const top=useRef<HTMLElement>(null);const menu=useRef<HTMLDialogElement>(null);useEffect(()=>{const l=lessons.find(x=>path(x.id)===pathname);if(l){B(l.branch);C(l.id);};if(pathname!==previous.current){top.current?.scrollIntoView({block:'start'});top.current?.focus({preventScroll:true});previous.current=pathname;}},[pathname]);return <PageFrame lang="en" dir="ltr"><div className="mm-site"><header ref={top} tabIndex={-1} className="mm-top"><Link className="mm-wordmark" to="/">Math Map</Link><nav className="mm-desktop-links" aria-label="Main navigation"><NavLink to="/" end>Home</NavLink><NavLink to="/map">Map</NavLink><NavLink to="/plan">Course plan</NavLink></nav><button className="mm-menu" type="button" aria-haspopup="dialog" onClick={()=>menu.current?.showModal()}>Menu ☰</button></header><dialog ref={menu} className="mm-menu-dialog" aria-label="Site menu"><div className="mm-dialog-close"><CloseButton label="Close menu" onClick={()=>menu.current?.close()}/></div><nav aria-label="Mobile navigation" onClick={e=>{if((e.target as HTMLElement).closest('a'))menu.current?.close()}}><NavLink to="/" end>Home</NavLink><NavLink to="/map">Branch map</NavLink><NavLink to="/plan">Course plan</NavLink><details><summary>Working branches</summary>{['operations','clock','proof','limits','euclid','linear','geometry','countable'].map(id=><Link key={id} to={path(id as Id)}>{lookup(id as Id).branch}</Link>)}</details></nav></dialog><main className="mm-main"><Routes><Route path="/" element={<Home/>}/><Route path="/map" element={<MapPage/>}/><Route path="/plan" element={<Plan initial={branch} current={current}/>}/>{lessons.map(l=><Route key={l.id} path={path(l.id)} element={<Lesson id={l.id} key={l.id}/>}/>)}<Route path="*" element={<><h1>Page not found</h1><Link to="/">Back to Math Map</Link></>}/></Routes></main></div></PageFrame>}
