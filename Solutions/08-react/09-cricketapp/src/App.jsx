const players=['Sachin','Dhoni','Virat','Rohit','Rahul','Hardik','Jadeja','Bumrah','Shami','Siraj','Gill'].map((name,i)=>({name,score:[95,67,88,45,72,60,82,30,21,19,76][i]}));
const flag=true;
function ListofPlayers(){return <div className="card"><h2>Players</h2>{players.map(p=><p key={p.name}>{p.name}: {p.score}</p>)}<h3>Below 70</h3>{players.filter(p=>p.score<70).map(p=><p key={p.name}>{p.name}</p>)}</div>}
function IndianPlayers(){const [first,second,third,fourth]=players; const t20=['First Player','Second Player']; const ranji=['Third Player','Fourth Player']; return <div className="card"><h2>Indian Players</h2><p>Odd: {first.name}, {third.name}</p><p>Even: {second.name}, {fourth.name}</p><p>Merged: {[...t20,...ranji].join(', ')}</p></div>}
export default function App(){return <main><h1>Cricket App</h1>{flag ? <ListofPlayers/> : <IndianPlayers/>}</main>}
