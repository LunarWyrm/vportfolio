import { useState } from "react";
import PortfolioContainer from "./components/PortfolioContainer";
import NavTabs from "./components/NavTabs";
import VexEyes from "./components/VexEyes";

import './App.css';
import './App.scss';

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [focusTarget, setFocusTarget] = useState(null);

  return (
    <>
      <NavTabs
        currentPage={currentPage}
        handlePageChange={setCurrentPage}
        onFocusTargetChange={setFocusTarget}
      />

      <VexEyes focusTarget={focusTarget} />

      <PortfolioContainer currentPage={currentPage} />
    </>
  );
}

export default App;
