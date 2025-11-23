"use client";
import "./running.css";

const logos = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "https://i.pinimg.com/1200x/08/a3/2f/08a32fc73758025add069aefdde61b80.jpg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
];

// Duplicate for seamless looping
const loopLogos = [...logos, ...logos];

const RunningSkills = () => {
  return (
    <div className="skills-wrapper">
      {/* TOP RUNNING (LEFT → RIGHT) */}
      <div className="running-row">
        <div className="mask-left"></div>
        <div className="mask-right"></div>

        <div className="run-track left-to-right">
          {loopLogos.map((img, i) => (
            <div className="skill-item" key={i}>
              <img src={img} alt="skill logo" />
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM RUNNING (RIGHT → LEFT) */}
      <div className="running-row bottom-row">
        <div className="mask-left"></div>
        <div className="mask-right"></div>

        <div className="run-track right-to-left">
          {loopLogos.map((img, i) => (
            <div className="skill-item" key={i}>
              <img src={img} alt="skill logo" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RunningSkills;
