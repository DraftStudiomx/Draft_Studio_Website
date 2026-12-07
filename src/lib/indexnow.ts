/*
  IndexNow — tells Bing (and Yandex, Seznam, Naver) right away when a URL is new or changed.
  Bing feeds ChatGPT search, so this speeds up AI visibility too.
  The key is public by design: it is also served at /<key>.txt to prove site ownership.
*/
export const INDEXNOW_KEY = "b756f9e16fe2cd5d3d99ae80e687110f";
const HOST = "draftstudio.mx";

export async function submitIndexNow(urls: string[]): Promise<number> {
  const urlList = Array.from(new Set(urls)).filter((u) => u.startsWith(`https://${HOST}`));
  if (!urlList.length) return 0;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  return res.status;
}
