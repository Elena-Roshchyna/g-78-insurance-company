import { Injectable } from '@nestjs/common';
import { EmbeddingsService } from '../embeddings/embeddings.service.js';
import { VectorStorageService } from '../vector-storage/vector-storage.service.js';


@Injectable()
export class ChatService {
  constructor(
    private readonly embeddingsService: EmbeddingsService,
    private readonly vectorStorageService: VectorStorageService,
  ) {}

  async generateResponse(request: string): Promise<string> {
    //   Векторизация запроса пользователя
    const embeddings: number[][] =
      await this.embeddingsService.createEmbeddings([request]); //[[]]
    const requestEmbedding: number[] = embeddings[0];

    //   Получение релевантных чанков
    const relevantChunks: string[] =
      await this.vectorStorageService.getRelevantChunks(requestEmbedding);

    //   Отправка запроса AI
    console.log('Question');
    console.log(request);
    console.log();
    relevantChunks.forEach((c: string): void => console.log(c));
    return 'Здесь будет ответ от AI';
  }
}

