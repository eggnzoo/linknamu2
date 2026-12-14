import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="relative flex size-36 items-center justify-center overflow-hidden rounded-full bg-red-600 text-5xl font-bold text-white ring-4 ring-white shadow-md sm:size-40 dark:ring-zinc-800">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`${profile.name} 프로필 사진`}
            fill
            sizes="160px"
            className="object-cover"
            priority
          />
        ) : (
          <span aria-hidden>{profile.name.slice(0, 1)}</span>
        )}
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
        {profile.bio}
      </p>
    </header>
  );
}
