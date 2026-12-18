import { Injectable } from '@nestjs/common';
import { GeminiClient } from './clients/gemini.client.js';
import { GeminiPart } from './types/gemini-part.js';
import { GeminiContent } from './types/gemini-content.js';
import { GeminiRequest } from './types/gemini-request.js';

@Injectable()
export class AiService {
  constructor(private readonly client: GeminiClient) {}

  async getResultFromAI(prompt: string): Promise<string> {
    const part: GeminiPart = new GeminiPart();
    part.text = prompt;

    const content: GeminiContent = new GeminiContent();
    content.parts = [part];

    const geminiRequest: GeminiRequest = new GeminiRequest();
    geminiRequest.contents = [content];

    return this.client.generateContent(geminiRequest);
  }
}

