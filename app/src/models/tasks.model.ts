import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";
import User from "./user.model";

export interface TaskAttributes {
    id: number;
    title: string;
    completed: boolean;
    userId: number;
}

export interface TaskCreationAttributes extends Optional<TaskAttributes, 'id' | 'completed'> {}

export class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
    public id!: number;
    public title!: string;
    public completed!: boolean;
    public userId!: number;
    public readonly createdAt!: Date;
    public readonly updateAt!: Date;
}

Task.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    completed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    }
},{
    sequelize,
    modelName: 'Task',
    tableName: 'tasks',
    timestamps: true
});

Task.belongsTo(User, { foreignKey: "userId", as: "user"});
User.hasMany(Task, {foreignKey: "userId", as: "tasks"});

export default Task;
