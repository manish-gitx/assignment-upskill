import React from 'react';
class Posts extends React.Component {
  state = { posts: [], error: null };
  componentDidMount(){ this.loadPosts(); }
  componentDidCatch(error){ alert(error.message); this.setState({error}); }
  async loadPosts(){ const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5'); this.setState({posts: await response.json()}); }
  render(){ return <main><h1>Posts</h1>{this.state.posts.map(post => <article className="card" key={post.id}><h2>{post.title}</h2><p>{post.body}</p></article>)}</main>; }
}
export default function App(){return <Posts/>}
