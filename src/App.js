import React, { useEffect, useMemo, useState } from 'react';
import { TodoList } from './Components/todolist.js';
import { About } from './Components/About.js';
import { Tips } from './Components/Tips.js';
import { Header } from './Components/header.js';
import './Components/Header.css';


function App() {
  const [hash, setHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const Page = useMemo(() => {
    switch (hash) {
      case '#/about':
        return <About/>;
      case '#/tips':
        return <Tips/>;
      case '#/':
      default:
        return <TodoList/>;
    }
  }, [hash]);

  return (
    <div className="App">
      <Header isMenuOpen={false} setIsMenuOpen={() => {}} />
      {Page}
    </div>
  );
}

export default App;