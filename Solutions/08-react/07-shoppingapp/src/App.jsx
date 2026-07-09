import React from 'react';
class Cart { constructor(itemname, price){ this.itemname=itemname; this.price=price; } }
class OnlineShopping extends React.Component { items=[new Cart('Laptop',70000),new Cart('Mouse',800),new Cart('Keyboard',1500),new Cart('Monitor',12000),new Cart('Bag',1000)]; render(){return <main><h1>Online Shopping</h1>{this.items.map(i=><div className="card" key={i.itemname}><h2>{i.itemname}</h2><p>Price: Rs. {i.price}</p></div>)}</main>} }
export default OnlineShopping;
