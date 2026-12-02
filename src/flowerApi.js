export async function fetchFlowerImage(name) {
  try {
    const title = encodeURIComponent(name.trim().replace(/ /g, '_'));
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
    if (!res.ok) return null;

    const json = await res.json();
    return json.thumbnail?.source || null;
  } catch (err) {
    console.error('Image fetch error:', err);
    return null;
  }
}