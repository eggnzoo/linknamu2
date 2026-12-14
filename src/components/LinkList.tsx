import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
  /** 링크 ID → 클릭 수. null이면 클릭 수를 표시하지 않는다. */
  clickCounts: Record<string, number> | null;
};

export default function LinkList({ links, clickCounts }: Props) {
  return (
    <ul className="flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={clickCounts ? (clickCounts[link.id] ?? 0) : undefined}
          />
        </li>
      ))}
    </ul>
  );
}
