export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (영문 소문자, 숫자, 하이픈) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 또는 생략 시 이름 첫 글자로 표시 */
  image?: string;
};

export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브 코더",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "blog", title: "블로그", url: "https://velog.io" },
  { id: "instagram", title: "Instagram", url: "https://www.instagram.com" },
  { id: "youtube", title: "YouTube", url: "https://www.youtube.com" },
];
