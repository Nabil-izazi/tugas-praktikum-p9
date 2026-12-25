import { fallbackGames } from "../data/fallbackGames.js";

const BASE_URL = "https://www.cheapshark.com/api/1.0";

const STORE_NAMES = {
  "1": "Steam",
  "2": "GamersGate",
  "3": "GreenManGaming",
  "7": "GOG",
  "8": "Origin / EA",
  "11": "Humble Store",
  "13": "Ubisoft Connect",
  "15": "Fanatical",
  "21": "WinGameStore",
  "23": "GameBillet",
  "24": "Voidu",
  "25": "Epic Games Store",
  "27": "Gamesplanet",
  "28": "Gamesload",
  "29": "2Game",
  "30": "IndieGala",
  "31": "Blizzard Shop",
  "32": "AllYouPlay",
  "33": "DLGamer",
  "34": "Noctre",
  "35": "DreamGame",
};

export function getStoreName(storeID) {
  const key = String(storeID ?? "");
  return STORE_NAMES[key] || `Toko #${key}`;
}

// Cache daftar 12 game kurasi terakhir di memori modul
let cachedGames = [];

const toNumber = (v, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

async function enrichGameFromCheapShark(baseGame) {
  if (!baseGame.steamAppID) return baseGame;
  try {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;
    const res = await fetch(
      `${BASE_URL}/deals?storeID=1&steamAppID=${encodeURIComponent(baseGame.steamAppID)}&pageSize=1`,
      controller ? { signal: controller.signal } : undefined,
    );
    if (timer) clearTimeout(timer);
    if (!res.ok) return baseGame;
    const data = await res.json();
    const deal = Array.isArray(data) && data.length > 0 ? data[0] : null;
    if (!deal) return baseGame;

    const salePrice = toNumber(deal.salePrice, baseGame.salePrice);
    const normalPrice = toNumber(deal.normalPrice, baseGame.normalPrice);
    const savings = Math.round(toNumber(deal.savings, baseGame.savings));
    const metacriticScore = toNumber(deal.metacriticScore, baseGame.metacriticScore);
    const steamRatingPercent = toNumber(deal.steamRatingPercent, baseGame.steamRatingPercent);

    return {
      ...baseGame,
      cheapsharkId: deal.gameID ? String(deal.gameID) : baseGame.cheapsharkId,
      salePrice,
      normalPrice: normalPrice > 0 ? normalPrice : baseGame.normalPrice,
      savings: normalPrice > 0 ? savings : baseGame.savings,
      metacriticScore: metacriticScore > 0 ? metacriticScore : baseGame.metacriticScore,
      steamRatingPercent:
        steamRatingPercent > 0 ? steamRatingPercent : baseGame.steamRatingPercent,
      steamRatingText: deal.steamRatingText || baseGame.steamRatingText,
      releaseDate: toNumber(deal.releaseDate) > 0 ? toNumber(deal.releaseDate) : baseGame.releaseDate,
      dealID: deal.dealID || baseGame.dealID,
      thumb: baseGame.thumb || deal.thumb || baseGame.cover,
    };
  } catch {
    return baseGame;
  }
}

function findLocal(id) {
  const key = String(id);
  return (
    cachedGames.find((g) => String(g.id) === key || String(g.cheapsharkId) === key) ||
    fallbackGames.find((g) => String(g.id) === key) ||
    null
  );
}

function toDetail(game) {
  if (!game) return null;
  const deals =
    Array.isArray(game.deals) && game.deals.length > 0
      ? game.deals
      : [
          {
            storeID: "1",
            price: game.salePrice,
            retailPrice: game.normalPrice,
            savings: game.savings,
            dealID: game.dealID || "",
          },
        ];
  return {
    ...game,
    thumb: game.thumb || game.cover || "",
    deals,
    cheapestPriceEver: game.cheapestPriceEver || null,
  };
}

export async function fetchGames() {
  try {
    const settled = await Promise.allSettled(
      fallbackGames.map((game) => enrichGameFromCheapShark(game)),
    );
    cachedGames = settled.map((res, idx) =>
      res.status === "fulfilled" ? res.value : fallbackGames[idx],
    );
  } catch (err) {
    console.warn("[gameApi] fetchGames fallback:", err?.message || err);
    cachedGames = fallbackGames;
  }
  return cachedGames;
}

export async function fetchGameById(id) {
  const key = String(id);

  if (cachedGames.length === 0) {
    await fetchGames();
  }

  const localGame = findLocal(key);
  if (!localGame) {
    return null;
  }

  const lookupId = localGame.cheapsharkId;
  if (!lookupId) {
    return toDetail(localGame);
  }

  try {
    const res = await fetch(`${BASE_URL}/games?id=${encodeURIComponent(lookupId)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || !Array.isArray(data.deals) || data.deals.length === 0) {
      return toDetail(localGame);
    }

    const deals = data.deals.map((d) => ({
      storeID: String(d.storeID),
      price: toNumber(d.price),
      retailPrice: toNumber(d.retailPrice),
      savings: Math.round(toNumber(d.savings)),
      dealID: d.dealID || "",
    }));

    const bestDeal = deals.reduce((min, d) => (min && min.price <= d.price ? min : d), null);
    const normalPrice = localGame.normalPrice ?? bestDeal?.retailPrice ?? 0;
    const salePrice = bestDeal?.price ?? localGame.salePrice ?? 0;
    const savings =
      bestDeal?.savings ??
      localGame.savings ??
      (normalPrice > 0 ? Math.round((1 - salePrice / normalPrice) * 100) : 0);

    return {
      ...localGame,
      salePrice,
      normalPrice,
      savings,
      dealID: bestDeal?.dealID || localGame.dealID || "",
      deals,
      cheapestPriceEver: data.cheapestPriceEver
        ? {
            price: toNumber(data.cheapestPriceEver.price),
            date: toNumber(data.cheapestPriceEver.date),
          }
        : localGame.cheapestPriceEver || null,
    };
  } catch (err) {
    console.warn("[gameApi] fetchGameById fallback:", err?.message || err);
    return toDetail(localGame);
  }
}
