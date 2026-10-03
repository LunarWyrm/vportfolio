import VexSideBust from "../VexSideBust";

export default function Home() {
  return (
    <div className="home">
      {/* ICONS */}
        
      <div className="devicons">
        <ul>
          <li className="devicon-unit">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
          </li>
          <li className="devicon-unit">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
          </li>
          <li className="devicon-unit">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" />
          </li>
          <li className="devicon-unit">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bulma/bulma-plain.svg" />
          </li>
        </ul>
      </div>

      
      <div className="vex-bust">
        <VexSideBust />
      </div>

    </div>
  );
}
