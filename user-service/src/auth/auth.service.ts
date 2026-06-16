import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { DatabaseService } from '../database/database.service';
import { LoginInput, RegisterInput } from './dto';

@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService) {}

  async register(input: RegisterInput) {
    const existing = await this.db.query(
      'SELECT id FROM users WHERE email = $1',
      [input.email],
    );

    if (existing.rows.length > 0) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);

    const result = await this.db.query(
      `INSERT INTO users (email, password, name, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, email, name, role, created_at`,
      [input.email, hashedPassword, input.name, input.role],
    );

    const user = result.rows[0];
    const token = this.generateToken(user);

    console.log(user, 'user', token, 'token', result, 'result');
    return { user, token };
  }

  async login(input: LoginInput) {
    const result = await this.db.query('SELECT * FROM users WHERE email = $1', [
      input.email,
    ]);

    const user = result.rows[0];

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = this.generateToken(user);

    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  private generateToken(user: any): string {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '1d' },
    );
  }
}
