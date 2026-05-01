import { z } from 'zod';

export const TaskStatusEnum = z.enum(['todo', 'in_progress', 'done']);

export const CreateTaskSchema = z.object({
    projectId: z.string().min(1, 'projectId is required'),
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    status: TaskStatusEnum,
    priority: z.number().int().min(1).max(5),
});

export const TaskQuerySchema = z.object({
    status: TaskStatusEnum.optional(),
    priority: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined))
        .pipe(z.number().int().min(1).max(5).optional()),
});

export type CreateTaskDto = z.infer<typeof CreateTaskSchema>;
export type TaskQueryDto = z.infer<typeof TaskQuerySchema>;

export interface Task {
    id: string;
    projectId: string;
    title: string;
    description: string;
    status: 'todo' | 'in_progress' | 'done';
    priority: number;
    createdAt: Date;
}