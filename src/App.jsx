
import Header from './components/Header';
import Hero from './components/Hero';

import Together from './pages/Together';
import Jungkook from './pages/Jungkook';
import Jennie from './pages/Jennie';
import Gallery from './pages/Gallery';
import Merch from './pages/Merch';
import News from './pages/News';

import './App.css';

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Together />
        <Jungkook />
        <Jennie />
        <Gallery />
        <Merch />
        <News />
      </main>
    </>
  );
}

export default App;
