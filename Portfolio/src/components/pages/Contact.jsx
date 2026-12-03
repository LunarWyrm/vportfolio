export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="title-head">Contact Me</h1>
      <div className="links-section">
        <ul className="links">
          <a href="mailto:englerprogramming@gmail.com" className="contact-link-button">
            <svg className="contact-link-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5.75A2.75 2.75 0 0 1 5.75 3h12.5A2.75 2.75 0 0 1 21 5.75v12.5A2.75 2.75 0 0 1 18.25 21H5.75A2.75 2.75 0 0 1 3 18.25Zm2.2-.25 6.8 5.1 6.8-5.1Z" />
              <path d="M5 7v11.25c0 .41.34.75.75.75h12.5c.41 0 .75-.34.75-.75V7l-6.4 4.8a1 1 0 0 1-1.2 0Z" />
            </svg>
            <span>englerprogramming@gmail.com</span>
          </a>
          <a href="https://github.com/LunarWyrm" className="contact-link-button">
            <svg className="contact-link-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.67.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            <span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/vanessaengler/" className="contact-link-button">
            <svg className="contact-link-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67V9.4h2.67ZM7 8.22a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.34 18h-2.67v-4.18c0-1-.02-2.29-1.4-2.29s-1.62 1.1-1.62 2.22V18H9.98V9.4h2.56v1.18h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.1Z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </ul>
      </div>
    </div>
  );
}