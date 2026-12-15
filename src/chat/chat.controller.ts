import { Body, Controller, Post } from '@nestjs/common';
import { ChatService } from './chat.service.js';
import { AiChatRequestDto } from './dto/ai-chat-request.dto.js';

@Controller('chat')
export class ChatController {
  constructor(private readonly service: ChatService) {}

  @Post()
  async askAi(@Body() aiChatRequestDto: AiChatRequestDto): Promise<string> {
    return this.service.generateResponse(aiChatRequestDto.message);
  }
}


