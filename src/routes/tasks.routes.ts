import { Router, Request, Response } from 'express';
import { taskService } from '../services/task.service';
import { projectService } from '../services/project.service';
import { CreateTaskSchema, TaskQuerySchema } from '../schemas/task.schema';

export const tasksRouter = Router();

tasksRouter.post('/', (req: Request, res: Response) => {
    const result = CreateTaskSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
        error: 'Validation failed',
        details: result.error.issues,
        });
    }

    const project = projectService.findById(result.data.projectId);
    if (!project) {
        return res.status(404).json({ error: 'Project not found' });
    }

    const task = taskService.create(result.data);
    return res.status(201).json(task);
});

tasksRouter.get('/', (req: Request, res: Response) => {
    const queryResult = TaskQuerySchema.safeParse(req.query);

    if (!queryResult.success) {
        return res.status(400).json({
        error: 'Validation failed',
        details: queryResult.error.issues,
        });
    }

    const tasks = taskService.findAll(queryResult.data);
    return res.json(tasks);
});

tasksRouter.get('/:id', (req: Request, res: Response) => {
    const id = req.params.id as string;
    const task = taskService.findById(id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    const project = projectService.findById(task.projectId);

    return res.json({
        id: task.id,
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        createdAt: task.createdAt,
        project: project
        ? { name: project.name, description: project.description }
        : null,
    });
});