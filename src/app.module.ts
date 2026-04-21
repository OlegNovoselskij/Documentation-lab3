import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BusinessLogicModule } from './business-logic/business-logic.module';
import { SongsMvcController } from './presentation/controllers/songs-mvc.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'novoselskyioleg',
      password: '',
      database: 'spotify_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    BusinessLogicModule,
  ],
  controllers: [AppController, SongsMvcController],
  providers: [AppService],
})
export class AppModule {}
