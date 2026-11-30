export const siteConfig = {
  name: "ORBIT",
  title: "ORBIT — Motion components in orbit.",
  tagline: "Motion components in orbit.",
  description:
    "Explore, customize, and install open-source motion components for React.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  /** 미설정 시 GitHub 링크는 UI에서 렌더하지 않는다. */
  github: process.env.NEXT_PUBLIC_GITHUB_URL,
};
