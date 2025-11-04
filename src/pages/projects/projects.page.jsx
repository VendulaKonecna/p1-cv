import { useContext } from "react"
import AppDataContext from "../../utils/context/addDataContext"
import { NavLink } from "react-router-dom";
import "./projects.page.css"

const ProjectsPage = () => {
    const {appData} = useContext(AppDataContext);

    if (!appData || typeof appData != 'object') {
        return "No project data found";
    }

    if (!Array.isArray(appData.projects)) {
        return "No project data found";
    }

    return <main className="projects-page">
            <ul className="projects-list">
            {appData.projects.map((project) => (
                <NavLink key={project.id} to={`/project/${project.id}`} className={"project-link"}>
                <li className="project-item">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <img className="project-image" src={project.photo} alt={project.title} />                    
                </li>
            </NavLink>
            ))}
            </ul>
            <NavLink to={"/"}>Domů</NavLink>
        </main>
}

export default ProjectsPage;