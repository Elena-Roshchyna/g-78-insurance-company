import { Injectable } from '@nestjs/common';
import { CleanService } from './clean.service.js';
import { ChunkingService } from './chunking.service.js';
import { VectorStorageService } from '../vector-storage/vector-storage.service.js';
import { MultiformatExtractor } from './extractors/multiformat-extractor.js';
import { Chunk } from './types/chunk.js';
import { IngestDocumentDto } from './dto/ingest-document.dto.js';

@Injectable()
export class IngestionService {
  constructor(
    private readonly multiformatExtractor: MultiformatExtractor,
    private readonly cleanService: CleanService,
    private readonly chunkingService: ChunkingService,
    private readonly vectorStorageService: VectorStorageService,
  ) {}

  async ingest(
    file: Express.Multer.File,
    ingestDocumentDto: IngestDocumentDto,
  ): Promise<void> {
    //   Получить содержимое файла
    const text: string = await this.multiformatExtractor.extract(file);
    //   Очистить файл от мусора
    const cleanedText: string = this.cleanService.cleanText(text);
    //   Поделить на чанки
    const chunks: Chunk[] = this.chunkingService.chunkBySizeWithOverlap(
      cleanedText,
      file.originalname,
      ingestDocumentDto,
    );

    //   Cохранить в векторную БД
    await this.vectorStorageService.saveToDb(chunks);
  }
}
