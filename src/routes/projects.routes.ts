import { Router, Request, Response } from 'express';
import { projectService } from '../services/project.service';
import { CreateProjectSchema } from '../schemas/project.schema';
import { ZodError } from 'zod';

export const projectsRouter = Router();

projectsRouter.post('/', (req: Request, res: Response) => {
  const result = CreateProjectSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: 'Validation failed',
      details: result.error.issues,
    });
  }

  const project = projectService.create(result.data);
  return res.status(201).json(project);
});

projectsRouter.get('/', (_req: Request, res: Response) => {
  return res.json(projectService.findAll());
});

projectsRouter.get('/:id', (req: Request, res: Response) => {
  const id = req.params.id as string;
  const project = projectService.findById(id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  return res.json(project);
});