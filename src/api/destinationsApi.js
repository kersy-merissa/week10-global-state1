export async function fetchDestinations() {
  const response = await fetch("https://restcountries.com/v3.1/region/africa");

  if (!response.ok) {
    throw new Error("Failed to load destinations from server.");
  }

  const countries = await response.json();
  const tripTypes = ["Nature & Wildlife", "Culture & Heritage", "Adventure & Lakes"];

  const sorted = countries.sort((a, b) =>
    a.cca3 === "RWA" ? -1 : b.cca3 === "RWA" ? 1 : a.name.common.localeCompare(b.name.common)
  );

  return sorted.slice(0, 15).map((country, index) => ({
    id: country.cca3,
    name: country.cca3 === "RWA" ? "Rwanda (Kigali & Volcanoes)" : country.name.common,
    region: country.subregion || "Africa",
    type: tripTypes[index % tripTypes.length],
    costRwf: country.cca3 === "RWA" ? 85000 : (index + 2) * 35000,
    flag: country.flags?.svg || "",
  }));
}
