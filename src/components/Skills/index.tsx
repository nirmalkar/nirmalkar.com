import React from 'react';
import type { FC } from 'react';
import type { SkillGroup } from '../../types/content';
import ProjectList from '../ProjectList';

interface Props {
  heading: string;
  skills: SkillGroup[];
}

// Turns **text** into bold.
const withBold = (text: string) =>
  text
    .split('**')
    .map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : part,
    );

const Skills: FC<Props> = ({ heading, skills }) => (
  <section id="skills" className="section" aria-label="Skills">
    <h2 className="section__heading">{heading}</h2>
    <div className="skills">
      {skills.map((skill) => (
        <article
          className={`skill${skill.highlighted ? ' skill--highlighted' : ''}`}
          key={skill.key}
        >
          <div className="skill__text">
            <h3>{skill.title}</h3>
            <p>{skill.summary}</p>
          </div>
          <ul className="skill__tools">
            {skill.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          {skill.projects && (
            <div className="skill__used">
              <span>Used in</span>
              <ProjectList projects={skill.projects} onTint />
            </div>
          )}
          {skill.usedAt && (
            <p className="skill__used-at">{withBold(skill.usedAt)}</p>
          )}
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
