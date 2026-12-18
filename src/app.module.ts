import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { CarsModule } from './cars/cars.module.js';
import { PoliciesModule } from './policies/policies.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmbeddingsModule } from './embeddings/embeddings.module.js';
import { AiModule } from './ai/ai.module.js';
import { VectorStorageModule } from './vector-storage/vector-storage.module.js';
import { IngestionModule } from './ingestion/ingestion.module.js';
import { ChatModule } from './chat/chat.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'insurance_78',
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsersModule,
    CarsModule,
    PoliciesModule,
    AiModule,
    EmbeddingsModule,
    VectorStorageModule,
    IngestionModule,
    ChatModule,
  ],
})
export class AppModule {}


