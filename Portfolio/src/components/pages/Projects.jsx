import React from 'react';
import Project from '../Project';
import LazyImage from '../LazyImage';

export default function Projects() {
  const projectData = [
    {
      title: 'Budgie Budget',
      description: "Budgie is a visual budget app to keep track of your transactions and expenses.",
      image: <LazyImage src="/images/independent/BudgieBudget.png" alt="" width={865} height={531} />,
      link: 'https://budgiebudget.netlify.app/',
    },
    {
      title: 'Fork It',
      description: "Fork It is a fridge tracking app for generating and saving recipes with the ability to add items by scanning your receipt.",
      image: <LazyImage src="/images/independent/Fork It_Ad.png" alt="" width={1920} height={1080} />,
    },
    {
      title: 'Quiz Questers',
      description: 'QuizQuesters is for those who have a love for trivia and winning cool pixel art saved to your account to show all your friends! (Group Project)',
      image: <LazyImage src="/images/independent/QuizQuesters.png" alt="" width={1256} height={766} />,
      link: 'https://crob127.github.io/QuizQuesters/',
      repo: 'https://github.com/crob127/QuizQuesters',
    },
    {
      title: 'Weather Dashboard',
      description: 'Read the weather forecast for your city in a sleek environment.',
      image: <LazyImage src="/images/independent/WeatherDashboard.png" alt="" width={1142} height={578} />,
      link: 'https://lunarwyrm.github.io/weatherdashboard/',
      repo: 'https://github.com/LunarWyrm/weatherdashboard',
    },
    {
      title: 'Tendr',
      description: 'A platform for meeting other pet owners and setting up playdates! (Group Project)',
      link: 'https://tendr-va9s.onrender.com/',
      repo: 'https://github.com/sjean149/PetTinder-Group-Project2',
    },
    {
      title: 'InkSync',
      description: 'A simple text editor with PWA functionality.',
      link: 'https://inksync-xawq.onrender.com/',
      repo: 'https://github.com/LunarWyrm/inksync',
    },
  ];

  return (
    <div className="projects">
      <div className="container">
        <h2 className="title-head">My Projects</h2>
        <div className="project-container">
          {projectData.map((project, index) => (
            <Project
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
              link={project.link}
              repo={project.repo}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
