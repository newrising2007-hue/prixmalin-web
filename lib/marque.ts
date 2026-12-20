// 20 déc. 2026 — SEO données structurées : marque du produit (champ "brand" du JSON-LD).
// products.json n'a pas de champ marque ; on la déduit du titre. Si aucune marque
// connue n'est trouvée, on n'en met pas (jamais de marque inventée).
const MARQUES: Array<[RegExp, string]> = [
  [/\bhyperx\b/i, "HyperX"],
  [/\blogitech\b/i, "Logitech"],
  [/\bsteelseries\b/i, "SteelSeries"],
  [/\brazer\b/i, "Razer"],
  [/\bcorsair\b/i, "Corsair"],
  [/\basus\b|\brog\b/i, "ASUS"],
  [/\bsamsung\b/i, "Samsung"],
  [/\belgato\b/i, "Elgato"],
  [/\bemeet\b/i, "EMEET"],
  [/\bnintendo\b/i, "Nintendo"],
  [/\bplayvital\b/i, "PlayVital"],
  [/\bdualsense\b|\bplaystation\b/i, "PlayStation"],
  [/\bxbox\b/i, "Xbox"],
  [/\bjbl\b/i, "JBL"],
  [/\bz-edge\b/i, "Z-Edge"],
  [/\bhyxn\b/i, "HYXN"],
  [/\bhmseng\b/i, "Hmseng"],
  [/\bdowinx\b/i, "Dowinx"],
  [/\bwotsta\b/i, "WOTSTA"],
  [/\bmimoglad\b/i, "Mimoglad"],
  [/\bsukida\b/i, "SUKIDA"],
  [/\bchengdao\b/i, "CHENGDAO"],
  [/\bnew bee\b/i, "New Bee"],
  [/\blg\b/i, "LG"],
  [/\bugreen\b/i, "UGREEN"],
  [/\bthermaltake\b/i, "Thermaltake"],
  [/\blian li\b/i, "Lian Li"],
  [/\bhyte\b/i, "HYTE"],
  [/\bphanteks\b/i, "Phanteks"],
  [/\bacer\b/i, "Acer"],
  [/\bcrua\b/i, "CRUA"],
  [/\bsihoo\b/i, "SIHOO"],
  [/\bflexispot\b/i, "FLEXISPOT"],
  [/\bgamesir\b/i, "GameSir"],
  [/\beasysmx\b/i, "EasySMX"],
  [/\bmanba\b/i, "Manba"],
  [/\bturtle beach\b/i, "Turtle Beach"],
  [/\b8bitdo\b/i, "8BitDo"],
  [/\bcherry\b/i, "Cherry"],
  [/\bavermedia\b/i, "AVerMedia"],
  [/\bgigabyte\b/i, "Gigabyte"],
  [/\bfractal\b/i, "Fractal Design"],
];

export function marqueDuTitre(titre: string | undefined | null): string | null {
  if (!titre) return null;
  for (const [re, nom] of MARQUES) if (re.test(titre)) return nom;
  return null;
}
