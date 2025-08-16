import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'db', //process.env.DATABASE_HOST ?? 'localhost',
      port: 5432, //Number.parseInt(process.env.DATABASE_PORT as string) ?? 3306,
      username: 'postgres', //process.env.DATABASE_USER ?? 'root',
      password: 'postgres', //process.env.DATABASE_PASSWORD ?? 'root',
      database: 'subi_uber_db',
      // host: process.env.DATABASE_HOST ?? 'localhost',
      // port: Number.parseInt(process.env.DATABASE_PORT as string) ?? 3306,
      // username: process.env.DATABASE_USER ?? 'root',
      // password: process.env.DATABASE_PASSWORD ?? 'root',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
