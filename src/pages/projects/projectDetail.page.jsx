import { useContext } from "react";
import { NavLink, useParams } from "react-router-dom"
import AppDataContext from "../../utils/context/addDataContext";
import "./projectDetail.page.css"

const ProjectDetailPage = () => {
    const { projectID } = useParams();

    const { appData } = useContext(AppDataContext);

    if (!appData || typeof appData != 'object') {
        return "No project data found";
    }

    if (!appData.projects || typeof appData.projects != 'object') {
        return "No project data found";
    }

    const currentProjectIndex = parseInt(projectID);
    const currentProject = appData.projects[currentProjectIndex];

    if (!currentProject) {
        return "Project not found";
    }

    return <main className="project-detail-page">
  <section className="project-content">
    <h3 className="project-title">{currentProject.title}</h3>
    <img className="project-image" src={currentProject.photo} alt={currentProject.title} />
    <p className="project-description">{currentProject.description}</p>

    <ul className="project-skills">
      {currentProject.skills.map((skill, index) => (
        <li key={index} className="skill-item">{skill}</li>
      ))}
    </ul>

    {currentProject.links && (
      <div className="project-links">
        {currentProject.links.map((link, index) => (
          <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="project-link">
            {link.label}
          </a>
        ))}
      </div>
    )}

    <NavLink to="/projects" className="back-link">← Zpět na projekty</NavLink>
  </section>
</main>
}

export default ProjectDetailPage