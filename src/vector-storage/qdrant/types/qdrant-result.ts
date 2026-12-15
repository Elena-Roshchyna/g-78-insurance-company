import { QdrantPayload } from './qdrant-payload.js';

export class QdrantResult {
  id: string;
  version: number;
  score: number;
  payload: QdrantPayload;
}


