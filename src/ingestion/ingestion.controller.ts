import {
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { IngestionService } from './ingestion.service.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { IngestDocumentDto } from './dto/ingest-document.dto.js';

@Controller('ingestion')
export class IngestionController {
  constructor(private readonly ingestionService: IngestionService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() ingestDocumentDto: IngestDocumentDto,
  ): Promise<void> {
    await this.ingestionService.ingest(file, ingestDocumentDto);
  }
}


