import { useEffect, useRef, useState } from "react";
import PortfolioContainer from "./components/PortfolioContainer";
import NavTabs from "./components/NavTabs";

import './App.css';
import './App.scss';

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimer = useRef(null);

  useEffect(() => () => clearTimeout(transitionTimer.current), []);

  const handlePageChange = (page) => {
    if (page === currentPage) return;

    clearTimeout(transitionTimer.current);
    setCurrentPage(page);
    setIsTransitioning(true);
    transitionTimer.current = setTimeout(() => setIsTransitioning(false), 520);
  };

  return (
    <PortfolioContainer
      currentPage={currentPage}
      isTransitioning={isTransitioning}
      navigation={
        <NavTabs
          currentPage={currentPage}
          handlePageChange={handlePageChange}
        />
      }
    />
  );
}

export default App;
