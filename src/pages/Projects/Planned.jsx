import ProjectCard from '../../components/ProjectCard'
import { getProjectsByStatus } from '../../data/projects'

function ProjectsPlanned() {

    const inProgressProjects = getProjectsByStatus('Planifié')

    return (
        <div className="page">
            <div className="page-header">
                <h1>Projets planifiés</h1>
                <p>Contenu de la page Projets planifiés</p>
            </div>

            <div className="projects-container">
                {inProgressProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    )
}

export default ProjectsPlanned