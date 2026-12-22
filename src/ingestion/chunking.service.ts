import { Injectable } from '@nestjs/common';
import { IngestDocumentDto } from './dto/ingest-document.dto.js';
import { Chunk } from './types/chunk.js';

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

  // Разбивка по размеру
  chunkBySize(text: string): string[] {
    const chunkSize: number = Number(process.env.CHUNK_SIZE);

    const chunks: string[] = [];
    const allWords: string[] = text.split(/\s/);
    let start: number = 0;

    while (start < allWords.length) {
      // @ts-ignore
      const end: number = start + chunkSize;
      chunks.push(allWords.slice(start, end).join(' ').trim());
      start = end;
    }

    return chunks;
  }

// Создаём метод, который разобъет текст на чанки с перекрытием, но при
// этом он ещё для каждого чанка сформирует объек Chunk
  chunkBySizeWithOverlap(
    text: string,
    fileName: string,
    ingestDocumentDto: IngestDocumentDto,
  ): Chunk[] {
    const chunks: Chunk[] = [];
    const textParts: string[] = this.chunkOneBySizeWithOverlap(text);

    for (let i: number = 0; i < textParts.length; i++) {
      const chunk: Chunk = new Chunk();
      chunk.docTitle = fileName;
      chunk.text = textParts[i];
      chunk.insuranceType = ingestDocumentDto.insuranceType;
      chunk.departments = ingestDocumentDto.departments;
      chunk.language = ingestDocumentDto.language;

      chunks.push(chunk);
    }

    return chunks;
  }


  // Задача: прокомментировать каждую строку кода функции chunkBySizeWithOverlap
  // так как вы её понимаете
  //   Разбивка по размеру с оверлэпом
  // В метод передаётся очищенный текст и метод должен будет вернуть
  // массив готовых чанков (строки)
  private chunkOneBySizeWithOverlap(text: string): string[] {
    // Получаем из .env размер одного чанка (в словах) и преобразуем
    // значение в число
    const chunkSize: number = Number(process.env.CHUNK_SIZE);
    // Получаем из .env размер перекрытия (в словах) и преобразуем
    // значение в число
    const overlap: number = Number(process.env.CHUNK_OVERLAP);

    // Создаём пустой массив, который с помощью заполним готовыми чанками
    const chunks: string[] = [];
    // Получаем массив слов из переданного текста, с помощью метода
    // split, который разобьёт весь текста на слова по разделителю пробел
    const allWords: string[] = text.split(/\s/);
    // Создаём переменную, которая отвечает за начало разбиения
    // (в первую итерацию она будет равна 0 - который будет отвечать за индекс)
    let start: number = 0;

    // Запускаем цикл, который будет продолжаться пока start не достигнет
    // длины массива
    while (start < allWords.length) {
      // @ts-ignore
      // Создаём переменную, которая отвечает за индекс последнего слова
      // в чанке (не включительно)
      // Значение переменной - сумма первого индекса и размера чанка (0 + 50)
      const end: number = start + chunkSize;
      // Добавление чанка в массив чанков
      // Для формирования чанка мы "разрезаем" массив по индексам (начальному
      // и конечному), затем собираем "отрезанный" массив с помощью метода
      // join (с разделителем - пробел). Обрезаем пробела в начале и конце
      chunks.push(allWords.slice(start, end).join(' ').trim());
      // Изменяем переменную start, чтобы для следующей итерации началом нового
      // чанка был индекс конец старого - перекрытие (start = 50 - 10 = 40)
      start = end - overlap;
    }

    // Возвращаем готовый массив чанков после того, как цикл отработает
    // все свои итерации
    return chunks;
  }
}
