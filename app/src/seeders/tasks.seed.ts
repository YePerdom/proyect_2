import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { Task } from "../models";
import { TaskCreationAttributes } from "../models/tasks.model";

export const seedTasks = async () => {
    const filePath = path.join(__dirname, '../data/tasks.csv');
    const fileData = fs.readFileSync(filePath, 'utf-8');
    const tasks = parse<TaskCreationAttributes>(fileData, { columns: true, skipEmptyLines: true });

    await Task.bulkCreate(tasks, {
        ignoreDuplicates: true
    });

    console.log('Tasks insert successfully.');
}