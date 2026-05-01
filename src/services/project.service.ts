import { v4 as uuidv4 } from 'uuid';
import { Project } from '../schemas/project.schema';
import { CreateProjectDto } from '../schemas/project.schema';

const projects: Project[] = [];

export const projectService = {
    create(dto: CreateProjectDto): Project {
        const project: Project = {
        id: uuidv4(),
        ...dto,
        createdAt: new Date(),
        };
        projects.push(project);
        return project;
    },

    findAll(): Project[] {
        return projects;
    },

    findById(id: string): Project | undefined {
        return projects.find((p) => p.id === id);
    },
};