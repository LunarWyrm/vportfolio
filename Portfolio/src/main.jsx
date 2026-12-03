import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bulma/css/bulma.min.css';
import App from './App';

document.documentElement.style.setProperty(
  '--monstera-pattern',
  `url("${import.meta.env.BASE_URL}images/monstera_pattern.png")`
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
