import { after } from "next/server";
import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

// 링크 카드가 가리키는 주소. 클릭 수를 기록하고 실제 URL로 이동시킨다.
export async function GET(_request: Request, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = links.find((item) => item.id === id);
  if (!link) {
    return new Response("존재하지 않는 링크입니다.", { status: 404 });
  }

  // 응답(리다이렉트)을 먼저 보내고 기록은 그 뒤에 처리한다.
  after(() => recordClick(link.id));

  return new Response(null, {
    status: 307,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
