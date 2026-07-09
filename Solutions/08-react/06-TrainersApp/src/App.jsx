import { BrowserRouter, Link, Route, Routes, useParams } from 'react-router-dom';
class Trainer { constructor(id,name,email,skill){Object.assign(this,{id,name,email,skill});} }
const trainers=[new Trainer(1,'Arun','arun@example.com','Java'),new Trainer(2,'Meera','meera@example.com','React'),new Trainer(3,'Vikram','vikram@example.com','Spring')];
function Home(){return <div className="card"><h2>Welcome to Trainers App</h2></div>}
function TrainersList(){return <div className="card"><h2>Trainers</h2>{trainers.map(t=><p key={t.id}><Link to={`/trainers/${t.id}`}>{t.name}</Link></p>)}</div>}
function TrainerDetail(){const {id}=useParams(); const t=trainers.find(x=>x.id===Number(id)); return <div className="card"><h2>{t.name}</h2><p>{t.email}</p><p>{t.skill}</p></div>}
export default function App(){return <BrowserRouter><main><nav><Link to="/">Home</Link> | <Link to="/trainers">Trainers</Link></nav><Routes><Route path="/" element={<Home/>}/><Route path="/trainers" element={<TrainersList/>}/><Route path="/trainers/:id" element={<TrainerDetail/>}/></Routes></main></BrowserRouter>}
