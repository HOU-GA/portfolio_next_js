import React from 'react';
import Image from 'next/image';
import './skills.css';

const Skills = () => {
  const skills = [
    { 
      name: 'HTML', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' 
    },
    { 
      name: 'CSS', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' 
    },
    { 
      name: 'JavaScript', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' 
    },
    { 
      name: 'React', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' 
    },
    { 
      name: 'Node.js', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' 
    }
  ];

  return (
    <div className='pageskills'>
      <h1 className="skills-title">Mes Compétences</h1>
      
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-box">
            <div className="skill-logo">
              <Image 
                src={skill.logo}
                alt={`${skill.name} logo`}
                width={60}
                height={60}
              />
            </div>
            <h3 className="skill-name">{skill.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;