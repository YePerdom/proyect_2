import { Request, Response } from 'express';
import { UserDAO } from '../dao/user.dto';
import { RegisterDto } from '../dtos/auth.dto';

export const register = async (req: Request, res: Response) => {
    try {
        const data: RegisterDto = req.body;

        const existingUser = await UserDAO.findByEmail(data.email);
        if (existingUser) return res.status(400).json({ message: 'Email alredy exist.' });

        const newUser = await UserDAO.createUser(data);

        return res.status(201).json({
            message: 'User created successfully.',
            user: newUser.name
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error registring' });
    }
}