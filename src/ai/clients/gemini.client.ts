import { Injectable } from '@nestjs/common';

@Injectable()
export class ChunkingService {
  // Разбивка на предложения
  chunkBySentences(text: string): string[] {
    return text.split(/(?<=[.!?])(?: |\r?\n)+/);
  }

  // Разбивка по абзацам
  chunkByParagraphs(text: string): string[] {
    return text.split(/(?:\r?\n){2,}/);
  }
}

