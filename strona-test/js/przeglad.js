// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-14T07:55:00+01:00",
  stanNa_en: "Monday, 14 Dec 2026 (morning, before the European session)",
  stanNa: "poniedziałek, 14 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "Nikkei +1.9% on a tech rebound; WTI crude bounces 1% to $78 after Friday's 5.8% drop. The dollar near its highest since March 2025. Three drafts settled: crude and bitcoin hits, DAX a miss.",
  naglowek: "Nikkei +1,9% na odbiciu technologii; ropa WTI odbija o 1% do 78 USD po piątkowym spadku o 5,8%. Dolar blisko najwyższego poziomu od marca 2025 r. Rozliczono trzy szkice: ropa i bitcoin trafione, DAX nietrafiony.",
  punkty: [
    "W Tokio Nikkei 225 zyskał około 1,9% do około 58 650 pkt (Trading Economics). Odbiły spółki technologiczne i związane z AI: SoftBank wzrósł o ponad 7%, rosły też Advantest, Lasertec i Ibiden. Tańsza ropa poprawiła nastroje w importujących ją gospodarkach Azji.",
    "W piątek S&P 500 zamknął się na 7 066,17 (+0,3%), a Nasdaq 100 na 26 312,8 (+1,3%) według świec CNBC; w skali tygodnia S&P 500 stracił około 3,2%. DAX zamknął się na 25 315,6. Kontrakty w USA rano rosną (Trading Economics, bez poziomów).",
    "Indeks dolara 105,56, blisko najwyższego poziomu od marca 2025 r., bo rynek oczekuje dalszych podwyżek stóp Fed. EUR/USD 1,0780, GBP/USD 1,2909, USD/JPY 161,59. W tym tygodniu decyzja EBC; rynek oczekuje podwyżki o 25 pb.",
    "Ropa WTI odbija o 1,1% do 78,06 USD po piątkowym spadku do najniższego poziomu od sierpnia. Złoto około 3 708 USD (-0,5%), srebro 43,18 (-1,4%). Bitcoin około 47 500 USD (Gemini).",
    "Na świecach z 11 grudnia rozliczyliśmy trzy szkice: spadkowe na ropę WTI i bitcoina trafione, wzrostowy na DAX nietrafiony. Dla tych instrumentów są nowe szkice. We wtorek o 3:00 dane z Chin (produkcja i sprzedaż), a o 14:30 inflacja PPI w USA."
  ],
  punkty_en: [
    "In Tokyo the Nikkei 225 gained about 1.9% to around 58,650 (Trading Economics). Tech and AI-linked stocks rebounded: SoftBank rose more than 7%, and Advantest, Lasertec and Ibiden also gained. Cheaper oil lifted sentiment in Asia's oil-importing economies.",
    "On Friday the S&P 500 closed at 7,066.17 (+0.3%) and the Nasdaq 100 at 26,312.8 (+1.3%) per CNBC candles; on the week the S&P 500 lost about 3.2%. The DAX closed at 25,315.6. US futures rise this morning (Trading Economics, no levels given).",
    "The dollar index is at 105.56, near its highest since March 2025, as markets expect more Fed hikes. EUR/USD 1.0780, GBP/USD 1.2909, USD/JPY 161.59. The ECB decides this week; markets expect a 25bp hike.",
    "WTI crude bounces 1.1% to $78.06 after Friday's fall to the lowest since August. Gold around $3,708 (-0.5%), silver 43.18 (-1.4%). Bitcoin around $47,500 (Gemini).",
    "On the 11 December candles we settled three drafts: the bearish WTI and bitcoin drafts were hits, the bullish DAX draft a miss. These instruments have new drafts. On Tuesday at 3:00 Warsaw time China releases output and retail sales, and US PPI inflation follows at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7066.17, zmiana: 0.0, tydzien: -3.16, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Friday's close (CNBC). Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 26312.8, zmiana: 0.0, tydzien: -2.17, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Friday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3708.4, zmiana: -0.56, tydzien: -2.15, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.078, zmiana: -0.02, tydzien: -0.42, notka: "Szkic wzrostowy: cel 1,0897, unieważnienie 1,0752.", notka_en: "Bullish draft: target 1.0897, invalidation 1.0752.", zrodlo: 2 },
    gbpusd: { kurs: 1.2909, zmiana: -0.09, tydzien: -0.59, notka: "Szkic wzrostowy: cel 1,3053, unieważnienie 1,2899.", notka_en: "Bullish draft: target 1.3053, invalidation 1.2899.", zrodlo: 2 },
    usdjpy: { kurs: 161.59, zmiana: 0.13, tydzien: 0.55, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.18, zmiana: -1.38, tydzien: -6.6, notka: "Szkic spadkowy: cel 42,22, unieważnienie 44,38.", notka_en: "Bearish draft: target 42.22, invalidation 44.38.", zrodlo: 3 },
    usdpln: { kurs: 4.1378, zmiana: 0.0, tydzien: 0.79, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 78.06, zmiana: 1.11, tydzien: -6.12, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). New bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25315.6, zmiana: 0.0, tydzien: -2.32, notka: "Piątkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Friday's close (CNBC). New bearish draft: target 24,891, invalidation 25,649.", zrodlo: 5 },
    btcusd: { kurs: 47481, zmiana: -1.02, tydzien: 0.17, notka: "Gemini. Nowy szkic spadkowy: cel 45 617, unieważnienie 51 134.", notka_en: "Gemini. New bearish draft: target 45,617, invalidation 51,134.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w Japonii (14 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (14 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (14 gru 2026)", nazwa_en: "Trading Economics: US dollar (14 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (14 gru 2026)", nazwa_en: "Trading Economics: crude oil, gold and silver (14 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (11 gru 2026)", nazwa_en: "Trading Economics: DAX (11 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (14 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (14 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: produkcja przemysłowa w Chinach (kalendarz)", nazwa_en: "Trading Economics: China industrial production (calendar)", url: "https://tradingeconomics.com/china/industrial-production" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" }
  ]
};
