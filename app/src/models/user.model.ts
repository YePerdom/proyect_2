import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface UserAttributes {
    id: number;
    name: string;
    email: string;
    password: string;
}

export interface UserCreationAttributes extends Optional<UserAttributes,'id'>{}

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes{
    public id!: number;
    public name!: string;
    public email: string;
    public password!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
},{
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true
});

export default User;