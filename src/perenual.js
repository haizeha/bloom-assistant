const KEY = import.meta.env.VITE_PERENUAL_KEY;

export async function fetchFlowerImage(name) {
  try {
    const url = `https://perenual.com/api/v2/species-list?key=${KEY}&q=${encodeURIComponent(name)}`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const json = await res.json();

    for (const plant of json.data || []) {
      const img = plant.default_image;
      const imageUrl = img?.small_url || img?.regular_url || img?.thumbnail;
      if (imageUrl && imageUrl.startsWith('http')) return imageUrl;
    }
    return null;
  } catch (err) {
    console.error('Perenual error:', err);
    return null;
  }
}