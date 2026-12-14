import { Suspense } from "react";
import LinkList from "@/components/LinkList";
import LinkListWithCounts from "@/components/LinkListWithCounts";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-8 px-4 py-12 sm:py-16">
      <ProfileHeader profile={profile} />
      {/* 링크는 바로 보여 주고, 클릭 수는 준비되는 대로 채운다. */}
      <Suspense fallback={<LinkList links={links} clickCounts={null} />}>
        <LinkListWithCounts links={links} />
      </Suspense>
      <footer className="mt-auto pt-8 text-xs text-zinc-400">링크나무</footer>
    </main>
  );
}
