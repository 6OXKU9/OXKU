// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-14T22:35:00+01:00",
  stanNa_en: "Monday, 14 Dec 2026 (after the US session)",
  stanNa: "poniedziałek, 14 gru 2026 (po sesji w USA)",
  naglowek_en: "Wall Street down again: S&P 500 about -1%, Nasdaq 100 -1.4%. The dollar at its highest since March 2025, silver -4.3% to 41.90, gold -1.7%. WTI crude +0.5%. China data overnight, US PPI inflation tomorrow.",
  naglowek: "Wall Street znów w dół: S&P 500 około -1%, Nasdaq 100 -1,4%. Dolar najwyżej od marca 2025 r., srebro -4,3% do 41,90, złoto -1,7%. Ropa WTI +0,5%. W nocy dane z Chin, jutro inflacja PPI w USA.",
  punkty: [
    "Według Trading Economics S&P 500 stracił około 0,9–1,2% do około 7 000, Nasdaq 100 około 1,4% do 26 039, a Dow około 0,9%. Traciły spółki związane z AI na obawach o wydatki inwestycyjne przy zaostrzonych warunkach finansowania; inwestorzy czekają na wyniki Oracle. Notowania są przybliżone (CFD), rozliczenie na świecach CNBC.",
    "DAX zakończył dzień w pobliżu piątkowego zamknięcia; notowania Trading Economics są rozbieżne (od około 25 205 do 25 439 pkt). Zyskiwały Bayer i producenci samochodów przed szczytem G20 i decyzjami banków centralnych w tym tygodniu.",
    "Indeks dolara wzrósł o 0,4% do 105,92, najwyżej od marca 2025 r., przed danymi o inflacji PPI, sprzedaży detalicznej i produkcji w USA. EUR/USD 1,0743 (-0,4%), GBP/USD 1,2845 (-0,6%), USD/JPY 161,77.",
    "Srebro spadło o 4,3% do 41,90 USD, a złoto o 1,7% do około 3 663. Ropa WTI zyskała 0,5% do 77,58 USD po piątkowym spadku do czteromiesięcznego minimum. Bitcoin około 46 300 USD (Gemini).",
    "Srebro jest pod celem 42,22 szkicu spadkowego; rozliczenie jutro rano na świecach dziennych. We wtorek o 3:00 Chiny podają produkcję przemysłową i sprzedaż detaliczną za listopad, a o 14:30 USA inflację PPI."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 lost about 0.9–1.2% to around 7,000, the Nasdaq 100 about 1.4% to 26,039 and the Dow about 0.9%. AI-linked stocks fell on worries about capital spending under tighter financing conditions; investors await Oracle's results. Quotes are approximate (CFD); settlement uses CNBC candles.",
    "The DAX ended the day near Friday's close; Trading Economics quotes diverge (from about 25,205 to 25,439). Bayer and carmakers gained ahead of the G20 summit and this week's central bank decisions.",
    "The dollar index rose 0.4% to 105.92, the highest since March 2025, ahead of US PPI inflation, retail sales and industrial production data. EUR/USD 1.0743 (-0.4%), GBP/USD 1.2845 (-0.6%), USD/JPY 161.77.",
    "Silver fell 4.3% to $41.90 and gold 1.7% to around 3,663. WTI crude gained 0.5% to $77.58 after Friday's fall to a four-month low. Bitcoin around $46,300 (Gemini).",
    "Silver is below the 42.22 target of its bearish draft; settlement tomorrow morning on daily candles. On Tuesday at 3:00 Warsaw time China releases November industrial production and retail sales, and at 14:30 the US publishes PPI inflation."
  ],
  instrumenty: {
    sp500: { kurs: 7000, zmiana: -0.94, tydzien: -4.07, notka: "Trading Economics, po sesji (przybliżone). Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Trading Economics, after the session (approximate). Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 0 },
    nasdaq: { kurs: 26039, zmiana: -1.04, tydzien: -3.18, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Trading Economics, after the session. Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 0 },
    xauusd: { kurs: 3662.8, zmiana: -1.79, tydzien: -3.36, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0743, zmiana: -0.36, tydzien: -0.77, notka: "Szkic wzrostowy: cel 1,0897, unieważnienie 1,0752.", notka_en: "Bullish draft: target 1.0897, invalidation 1.0752.", zrodlo: 2 },
    gbpusd: { kurs: 1.2845, zmiana: -0.59, tydzien: -1.09, notka: "Szkic wzrostowy: cel 1,3053, unieważnienie 1,2899.", notka_en: "Bullish draft: target 1.3053, invalidation 1.2899.", zrodlo: 2 },
    usdjpy: { kurs: 161.77, zmiana: 0.24, tydzien: 0.67, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 41.9, zmiana: -4.3, tydzien: -9.37, notka: "Szkic spadkowy: cel 42,22 (cena pod nim), unieważnienie 44,38.", notka_en: "Bearish draft: target 42.22 (price below it), invalidation 44.38.", zrodlo: 3 },
    usdpln: { kurs: 4.1378, zmiana: 0.0, tydzien: 0.79, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.58, zmiana: 0.49, tydzien: -6.7, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). New bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25205, zmiana: -0.44, tydzien: -2.75, notka: "Trading Economics, notowania rozbieżne (25 205–25 439). Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Trading Economics, quotes diverge (25,205–25,439). Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 4 },
    btcusd: { kurs: 46278, zmiana: -3.52, tydzien: -2.37, notka: "Gemini. Nowy szkic spadkowy: cel 45 617, unieważnienie 51 134.", notka_en: "Gemini. New bearish draft: target 45,617, invalidation 51,134.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (14 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (14 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (14 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (14 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (14 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (14 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (14 gru 2026)", nazwa_en: "Trading Economics: DAX (14 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (14 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (14 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: produkcja przemysłowa w Chinach (kalendarz)", nazwa_en: "Trading Economics: China industrial production (calendar)", url: "https://tradingeconomics.com/china/industrial-production" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" }
  ]
};
