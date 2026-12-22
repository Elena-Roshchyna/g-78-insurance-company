import { Injectable } from '@nestjs/common';
import { EmbeddingsService } from '../embeddings/embeddings.service.js';
import { VectorStorageService } from '../vector-storage/vector-storage.service.js';
import { AiService } from '../ai/ai.service.js';


@Injectable()
export class ChatService {
  constructor(
    private readonly embeddingsService: EmbeddingsService,
    private readonly vectorStorageService: VectorStorageService,
    private readonly aiService: AiService,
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
    //   Отправка запроса AI
    const prompt: string = this.createPrompt(relevantChunks, request);
    console.log(`\n ${prompt}`);

    return this.aiService.getResultFromAI(prompt);
  }

  private createPrompt(chunks: string[], request: string): string {
    return `
  Ты ассистент на сайте страховой компании. 
  Тебе нужно сгенерировать ответ на вопрос.
  Сгенерируй ответ только на основании предоставленного контекста.
  Дай только ответ, не упоминай в ответе контекст.
  
  Контекст:
  ${chunks.join('\n\n')}
  Конец контекста.
  
  Вопрос:
  ${request}
  `;
  }

}

