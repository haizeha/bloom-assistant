// 꽃집에서 흔히 쓰는 이름 → 더 정확한 사진이 있는 Wikipedia 페이지
// 사진이 이상한 꽃이 있으면 여기에 한 줄씩 추가하면 돼요
const SEARCH_TERMS = {
  rose: 'Hybrid tea rose',
  lily: 'Lilium',
};

export async function fetchFlowerImage(name) {
  try {
    const key = name.trim().toLowerCase();
    const searchName = SEARCH_TERMS[key] || key;
    const title = encodeURIComponent(searchName.replace(/ /g, '_'));

    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
    if (!res.ok) return null;

    const json = await res.json();
    return json.thumbnail?.source || null;
  } catch (err) {
    console.error('Image fetch error:', err);
    return null;
  }
}