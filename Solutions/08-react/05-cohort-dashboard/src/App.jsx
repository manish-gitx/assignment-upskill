const cohorts = [{name:'Java FSE', status:'Ongoing', trainer:'Anita'}, {name:'React', status:'Completed', trainer:'Rahul'}];
export default function App(){return <main><h1>Cohort Details</h1>{cohorts.map(c => <div className={`card ${c.status==='Ongoing'?'ongoing':'done'}`} key={c.name}><h2>{c.name}</h2><p>{c.status}</p><p>{c.trainer}</p></div>)}</main>}
