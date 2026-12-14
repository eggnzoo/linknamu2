import { connection } from "next/server";
import type { LinkItem } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import LinkList from "./LinkList";

/** 요청할 때마다 최신 클릭 수를 읽어 링크 목록을 그린다. Suspense 안에서 사용한다. */
export default async function LinkListWithCounts({
  links,
}: {
  links: LinkItem[];
}) {
  await connection();
  const clickCounts = await getClickCounts();
  return <LinkList links={links} clickCounts={clickCounts} />;
}
