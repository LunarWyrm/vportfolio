import React from 'react';
import Home from './pages/Home';
import Story from './pages/Story';
import Art from './pages/Art';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './Footer';
import '../App.scss';

export default function PortfolioContainer({ currentPage, navigation, isTransitioning }) {
  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <Home navigation={navigation} />;
      case 'Story':
        return <Story />;
      case 'Art':
        return <Art />;
      case 'Projects':
        return <Projects />;
      case 'Contact':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App is-flex is-flex-direction-column min-vh-100">
      <header className="site-title-bar">
        <h1>Vanessa Engler</h1>
      </header>
      <div
        className={`speed-streaks${isTransitioning ? ' is-active' : ''}`}
        aria-hidden="true"
      >
        {Array.from({ length: 16 }, (_, index) => (
          <span
            key={index}
            style={{
              top: `${(index * 37) % 100}%`,
              width: `${80 + (index * 29) % 200}px`,
              animationDelay: `${(index % 5) * 24}ms`,
            }}
          />
        ))}
      </div>
      {currentPage !== 'Home' && navigation}
      <div className="content-wrapper">
        <div className="rainbow-bg"></div>
        <div className="monstera-container">
          <main className={`main-container mt-4 is-flex-grow-1${currentPage === 'Home' ? ' home-main' : ''}`}>
            <div className="center-column">
              
              {renderPage()}
            </div>
          </main>
          
          <div className="monstera-left"></div>
          <div className="monstera-right"></div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
