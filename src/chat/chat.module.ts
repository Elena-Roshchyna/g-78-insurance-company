import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller.js';
import { ChatService } from './chat.service.js';
import { EmbeddingsModule } from '../embeddings/embeddings.module.js';
import { VectorStorageModule } from '../vector-storage/vector-storage.module.js';
import { AiModule } from '../ai/ai.module.js';

@Module({
  controllers: [ChatController],
  providers: [ChatService],
  imports: [EmbeddingsModule, VectorStorageModule, AiModule],
})
export class ChatModule {}



