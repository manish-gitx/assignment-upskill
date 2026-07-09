import { useState } from 'react';
const flights=['AI 101 Chennai to Delhi','6E 221 Bengaluru to Mumbai','UK 303 Hyderabad to Pune'];
function GuestPage(){return <div className="card"><h2>Guest Page</h2>{flights.map(f=><p key={f}>{f}</p>)}</div>}
function UserPage(){return <div className="card"><h2>User Page</h2>{flights.map(f=><p key={f}>{f} <button>Book Ticket</button></p>)}</div>}
export default function App(){const [loggedIn,setLoggedIn]=useState(false); return <main><h1>Ticket Booking App</h1>{loggedIn?<button onClick={()=>setLoggedIn(false)}>Logout</button>:<button onClick={()=>setLoggedIn(true)}>Login</button>}{loggedIn?<UserPage/>:<GuestPage/>}</main>}
