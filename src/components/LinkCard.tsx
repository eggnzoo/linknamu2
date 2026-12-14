import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  /** 클릭 수. 집계가 비활성일 때는 생략한다. */
  clicks?: number;
};

export default function LinkCard({ link, clicks }: Props) {
  return (
    // 프리페치로 클릭 수가 올라가지 않도록 next/link 대신 일반 a 태그를 쓴다.
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 active:translate-y-0 dark:border-zinc-700 dark:bg-zinc-900"
    >
      <span className="truncate">{link.title}</span>
      {clicks !== undefined && (
        <span className="shrink-0 text-xs font-normal tabular-nums text-zinc-500 dark:text-zinc-400">
          클릭 {clicks.toLocaleString("ko-KR")}
        </span>
      )}
    </a>
  );
}
