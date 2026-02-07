import jwt from 'jsonwebtoken';
import { IUser } from '../models/User';

interface TokenPayload {
    id: string;
    role: string;
}

export const generateToken = (user: IUser): string => {
    const payload: TokenPayload = {
        id: user._id.toString(),
        role: user.role
    };

    const secret = process.env.JWT_SECRET || 'default_secret';

    // @ts-ignore - jwt.sign has complex overload types
    return jwt.sign(payload, secret, {
        expiresIn: process.env.JWT_EXPIRE || '30d'
    });
};

export const verifyToken = (token: string): TokenPayload => {
    const secret = process.env.JWT_SECRET || 'default_secret';
    return jwt.verify(token, secret) as TokenPayload;
};
