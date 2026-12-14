import { getClicksCollection } from "./mongodb";

/** 링크 클릭 수를 1 올린다. DB 문제로 실패해도 예외를 던지지 않는다. */
export async function recordClick(linkId: string): Promise<void> {
  try {
    const clicks = await getClicksCollection();
    await clicks?.updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
  }
}

/** 링크 ID → 클릭 수. DB가 설정되지 않았거나 실패하면 null. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  try {
    const clicks = await getClicksCollection();
    if (!clicks) return null;
    const docs = await clicks.find().toArray();
    return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return null;
  }
}
