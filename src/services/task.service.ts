import { v4 as uuidv4 } from 'uuid';
import { Task, CreateTaskDto, TaskQueryDto } from '../schemas/task.schema';

const tasks: Task[] = [];

export const taskService = {
    create(dto: CreateTaskDto): Task {
        const task: Task = {
        id: uuidv4(),
        ...dto,
        createdAt: new Date(),
        };
        tasks.push(task);
        return task;
    },

    findAll(query: TaskQueryDto): Task[] {
        return tasks.filter((task) => {
        if (query.status && task.status !== query.status) return false;
        if (query.priority && task.priority !== query.priority) return false;
        return true;
        });
    },

    findById(id: string): Task | undefined {
        return tasks.find((t) => t.id === id);
    },
};