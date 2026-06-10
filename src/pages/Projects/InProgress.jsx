import ProjectCard from '../../components/ProjectCard'
import { getProjectsByStatus } from '../../data/projects'

function ProjectsInProgress() {

    const inProgressProjects = getProjectsByStatus('En cours')

    return (
        <div className="page">
            <div className="page-header">
                <h1>Projets en cours</h1>
                <p>Contenu de la page Projets en cours</p>
            </div>

            <div className="projects-container">
                {inProgressProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    )
}

export default ProjectsInProgress