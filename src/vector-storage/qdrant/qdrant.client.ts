import { Injectable } from '@nestjs/common';
import { QdrantPoint } from './types/qdrant-point.js';
import axios from 'axios';
import { QdrantResult } from './types/qdrant-result.js';

@Injectable()
export class QdrantClient {
  private readonly collectionName: string;
  private readonly gdrantUrl: string;

  constructor() {
    this.collectionName = process.env.KNOWLEDGE_DB_COLLECTION_NAME!;
    this.gdrantUrl = process.env.QDRANT_URL!;
  }
  async save(points: QdrantPoint[]): Promise<void> {
    try {
      await axios.put(`${this.gdrantUrl}/collections/${this.collectionName}`, {
        vectors: {
          size: 1536,
          distance: 'Cosine',
        },
      });
    } catch (ignored) {
      // Collection already exists
    }

    await axios.put(
      `${this.gdrantUrl}/collections/${this.collectionName}/points`,
      {
        points: points,
      },
    );
  }
  async getRelevantChunks(embedding: number[]): Promise<QdrantResult[]> {
    const response = await axios.post(
      `${this.gdrantUrl}/collections/${this.collectionName}/points/search`,
      {
        vector: embedding,
        limit: 5,
        with_payload: true,
        with_vector: false,
      },
    );

    return response.data.result;
  }
}


