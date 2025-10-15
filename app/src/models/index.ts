import sequelize from "../config/db";
import Task from "./tasks.model";
import User from "./user.model";

const dbConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connection established.');

        await sequelize.sync();
        console.log('Database syncronized.');
    } catch (error) {
        console.error('Error to connect database', error);
        process.exit(1);
    }
}


export {
    sequelize,
    Task,
    User,
    dbConnection
}