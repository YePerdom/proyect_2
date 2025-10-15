import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi  from 'swagger-ui-express';
import { Express } from 'express';

const HOST = process.env.APP_HOST;
const PORT = process.env.APP_PORT;

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Task API',
            version: '1.0.0',
            description: 'API documentation for user registration and task management'
        },
        servers: [
            {
                url: `${HOST}${PORT}/api`,
                description: 'Development server'
            }
        ]
    },
    apis: ['./src/routes/*.ts', './src/controllers/*.ts']
}

const swaggerSpec = swaggerJSDoc(options);

export const swaggerDoc = (app: Express) => {
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    console.log(`Swagger UI available at: ${HOST}${PORT}/api/docs`);
}