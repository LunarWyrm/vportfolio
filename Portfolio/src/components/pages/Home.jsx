export default function Home({ navigation }) {
  return (
    <div className="home">
      <div className="home-content">
        <div className="home-navigation">
          {navigation}
        </div>

        <div className="devicons" aria-label="Technology stack">
          <ul>
            <li className="devicon-unit">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
            </li>
            <li className="devicon-unit">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
            </li>
            <li className="devicon-unit">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" alt="Vite" />
            </li>
            <li className="devicon-unit">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bulma/bulma-plain.svg" alt="Bulma" />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
