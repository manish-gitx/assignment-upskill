import React from 'react';
class CountPeople extends React.Component { constructor(){super(); this.state={entrycount:0, exitcount:0};} UpdateEntry=()=>this.setState(s=>({entrycount:s.entrycount+1})); UpdateExit=()=>this.setState(s=>({exitcount:s.exitcount+1})); render(){return <div className="card"><button onClick={this.UpdateEntry}>Login</button><button onClick={this.UpdateExit}>Exit</button><h2>{this.state.entrycount} People Entered!!!</h2><h2>{this.state.exitcount} People Left!!!</h2></div>} }
export default function App(){return <main><h1>Mall Counter</h1><CountPeople/></main>}
