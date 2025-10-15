import { dbConnection } from "../models";
import { seedUsers } from "./users.seed";
import { seedTasks } from "./tasks.seed";

const runSeeds = async () => {
    try {
        console.log('Starting the seed process...');

        await dbConnection();
        await seedUsers()
        await seedTasks()

        console.log('All seeds executed successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error executing seeds:', error);
        process.exit(1)
    }
}

runSeeds();
