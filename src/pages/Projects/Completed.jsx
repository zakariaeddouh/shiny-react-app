import ProjectCard from '../../components/ProjectCard'
import { getProjectsByStatus } from '../../data/projects'

function ProjectsCompleted() {

    const inProgressProjects = getProjectsByStatus('Terminé')

    return (
        <div className="page">
            <div className="page-header">
                <h1>Projets terminés</h1>
                <p>Contenu de la page Projets terminés</p>
            </div>

            <div className="projects-container">
                {inProgressProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    )
}

export default ProjectsCompleted