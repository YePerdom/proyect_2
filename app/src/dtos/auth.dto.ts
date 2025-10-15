import { IsEmail, IsNotEmpty, IsOptional, IsString, Length, MinLength } from 'class-validator';

export class RegisterDto {
    @IsString()
    @IsNotEmpty({message: 'Field name is required.'})
    @Length(3,50)
    name: string;

    @IsEmail({}, {message: 'Email format is invalid.'})
    @IsNotEmpty({message: 'Field name is required.'})
    email: string;

    @IsString()
    @IsNotEmpty({message: 'Field name is required.'})
    @MinLength(6, {message: 'Password must be at less 6 characters.'})
    password: string;
}

export class UpdtaeUserDto {
    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsString()
    @MinLength(6)
    password?: string;
}