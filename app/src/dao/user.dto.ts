import { User } from '../models';
import { RegisterDto } from '../dtos/auth.dto';
import bcrypt from 'bcryptjs';

export class UserDAO {
    static async findByEmail(email: string): Promise<User | null> {
        return await User.findOne({ where: { email } });
    }

    static async createUser(data: RegisterDto): Promise<User> { 
        const hashsePassword = await bcrypt.hash(data.password, 10);

        const newUser = await User.create({
            name: data.name,
            email: data.email,
            password: hashsePassword
        });

        return newUser;
    }
}