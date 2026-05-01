import express from 'express';
import { projectsRouter } from './routes/projects.routes';
import { tasksRouter } from './routes/tasks.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/projects', projectsRouter);
app.use('/tasks', tasksRouter);

app.use(
    (
        err: Error,
        _req: express.Request,
        res: express.Response,
        _next: express.NextFunction
    ) => {
        console.error(err.stack);
        res.status(500).json({ error: 'Internal server error' });
    }
);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});