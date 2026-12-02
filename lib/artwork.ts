/** Lower-case, no accents, no "(feat. …)" or "[…]", punctuation folded to single spaces. */
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\(.*?\)|\[.*?\]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** The list under `key` in a JSON response, or an empty list on any network or HTTP error. */
async function fetchList<T>(url: string, key: "results" | "data"): Promise<T[]> {
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    return ((await res.json()) as Record<string, T[] | undefined>)[key] ?? [];
  } catch {
    return [];
  }
}

type ItunesResult = {
  wrapperType?: string;
  artistId?: number;
  artistName?: string;
  trackName?: string;
  collectionName?: string;
  artworkUrl100?: string;
};

const itunes = (endpoint: "search" | "lookup", params: Record<string, string>) =>
  fetchList<ItunesResult>(`https://itunes.apple.com/${endpoint}?${new URLSearchParams(params)}`, "results");

type DeezerTrack = { title?: string; artist?: { name?: string }; album?: { cover_xl?: string } };

/**
 * Deezer's catalog, as a last resort when Apple's lookups find nothing. Its API sends no CORS
 * headers, so this only runs on the server: the now-playing route.
 */
async function fromDeezer(title: string, artist: string, wantTitle: string, wantArtist: string) {
  const tracks = await fetchList<DeezerTrack>(
    `https://api.deezer.com/search?${new URLSearchParams({ q: `${artist} ${title}`, limit: "25" })}`,
    "data",
  );
  // Deezer names only the main artist, where Apple can list several ("A & B").
  const sameArtist = (name: string) => {
    const found = normalize(name);
    return !!found && (found.includes(wantArtist) || wantArtist.includes(found));
  };
  const hit = tracks.find((t) => normalize(t.title ?? "") === wantTitle && sameArtist(t.artist?.name ?? ""));
  return hit?.album?.cover_xl ?? null;
}

/**
 * Finds a song's cover in Apple's public catalog (iTunes Search API, no key). Only an exact title (or
 * album) and artist match counts, so a wrong cover is never shown.
 *
 * The keyword search misses many songs that Apple Music has (singles, COLORS shows, recent albums),
 * so when it fails the song is looked for in the artist's own catalog, found by artist ID. On the
 * server, Deezer's catalog is the last resort.
 */
export async function findArtwork({ title, artist, album }: { title: string; artist: string; album?: string }) {
  const wantTitle = normalize(title);
  const wantArtist = normalize(artist);
  const wantAlbum = album ? normalize(album) : "";
  const byArtist = (r: ItunesResult) => normalize(r.artistName ?? "").includes(wantArtist);
  const sameSong = (r: ItunesResult) =>
    normalize(r.trackName ?? "") === wantTitle || (!!wantAlbum && normalize(r.collectionName ?? "") === wantAlbum);
  const cover = (r?: ItunesResult) => r?.artworkUrl100?.replace("100x100bb", "600x600bb") ?? null;

  for (const country of ["fr", "us"]) {
    const songs = await itunes("search", { term: `${artist} ${title}`, entity: "song", limit: "25", country });
    const found = songs.find((r) => normalize(r.trackName ?? "") === wantTitle && byArtist(r));
    if (found) return cover(found);

    // Apple can credit several artists ("A & B"): any artist named in the credit is a candidate.
    const artists = await itunes("search", { term: artist, entity: "musicArtist", limit: "5", country });
    const ids = artists
      .filter((a) => a.artistId && normalize(a.artistName ?? "") && wantArtist.includes(normalize(a.artistName ?? "")))
      .slice(0, 2)
      .map((a) => String(a.artistId));
    for (const id of ids) {
      const catalog = await itunes("lookup", { id, entity: "song", limit: "200", country });
      const hit = catalog.find((r) => r.wrapperType === "track" && sameSong(r));
      if (hit) return cover(hit);
    }
  }

  if (typeof window !== "undefined") return null;
  return fromDeezer(title, artist, wantTitle, wantArtist);
}
