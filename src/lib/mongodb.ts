import { MongoClient, type Collection } from "mongodb";

export type ClickDoc = {
  _id: string; // 링크 ID
  count: number;
  updatedAt: Date;
};

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 모드의 핫 리로드와 서버리스 재사용에서 연결을 하나만 유지한다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null을 반환한다 (클릭 수 집계 비활성). */
export async function getClicksCollection(): Promise<Collection<ClickDoc> | null> {
  if (!uri) return null;
  globalForMongo._mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 3000,
  }).connect();
  try {
    const client = await globalForMongo._mongoClient;
    return client.db(dbName).collection<ClickDoc>("clicks");
  } catch (error) {
    globalForMongo._mongoClient = undefined;
    throw error;
  }
}
