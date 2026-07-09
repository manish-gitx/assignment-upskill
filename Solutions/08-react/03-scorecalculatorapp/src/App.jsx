function CalculateScore({name='Manish', school='Cognizant Academy', total=450, goal=500}) {
  return <div className="card"><h2>Student Score</h2><p>Name: {name}</p><p>School: {school}</p><p>Total: {total}</p><p>Goal: {goal}</p><strong>Average: {(total / goal * 100).toFixed(2)}%</strong></div>;
}
export default function App(){return <main><h1>Score Calculator</h1><CalculateScore/></main>}
