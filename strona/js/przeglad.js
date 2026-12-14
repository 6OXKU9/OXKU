// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-14T13:55:00+01:00",
  stanNa_en: "Monday, 14 Dec 2026 (before the US session)",
  stanNa: "poniedziałek, 14 gru 2026 (przed sesją w USA)",
  naglowek_en: "A calmer start to the week: DAX +0.2%, the dollar +0.25% near a 21-month high. WTI crude bounces about 1% to $77.9, silver -1.4%. Markets await a week of central bank decisions.",
  naglowek: "Spokojniejszy początek tygodnia: DAX +0,2%, dolar +0,25% blisko 21-miesięcznego maksimum. Ropa WTI odbija o około 1% do 77,9 USD, srebro -1,4%. Rynek czeka na tydzień decyzji banków centralnych.",
  punkty: [
    "DAX zyskuje około 0,2% do około 25 365 pkt (Trading Economics). Inwestorzy czekają na pracowity tydzień ze szczytem G20 i kilkoma decyzjami banków centralnych, w tym EBC, po których oczekiwane są podwyżki stóp. Rano w Tokio Nikkei zyskał około 1,9% na odbiciu spółek technologicznych.",
    "W piątek S&P 500 zamknął się na 7 066,17 (+0,3%), a Nasdaq 100 na 26 312,8 (+1,3%) według świec CNBC; w skali tygodnia S&P 500 stracił około 3,2%. DAX zamknął się na 25 315,6. Kontrakty w USA rano rosną (Trading Economics, bez poziomów).",
    "Indeks dolara rośnie o 0,25% do 105,77, blisko 21-miesięcznego maksimum, bo rynek oczekuje dalszych podwyżek stóp Fed. EUR/USD 1,0758, GBP/USD 1,2877, USD/JPY 161,88.",
    "Ropa WTI odbija o 0,9% do 77,93 USD po piątkowym spadku do czteromiesięcznego minimum; obawy o nadwyżkę podaży równoważy ryzyko na Bliskim Wschodzie. Złoto około 3 707 USD (-0,5%), srebro 43,16 (-1,4%). Bitcoin około 46 800 USD (Gemini).",
    "Na świecach z 11 grudnia rozliczyliśmy trzy szkice: spadkowe na ropę WTI i bitcoina trafione, wzrostowy na DAX nietrafiony. Dla tych instrumentów są nowe szkice. We wtorek o 3:00 dane z Chin (produkcja i sprzedaż), a o 14:30 inflacja PPI w USA."
  ],
  punkty_en: [
    "The DAX gains about 0.2% to around 25,365 (Trading Economics). Investors await a busy week with the G20 summit and several central bank decisions, including the ECB, expected to raise rates. Earlier in Tokyo the Nikkei gained about 1.9% on a tech rebound.",
    "On Friday the S&P 500 closed at 7,066.17 (+0.3%) and the Nasdaq 100 at 26,312.8 (+1.3%) per CNBC candles; on the week the S&P 500 lost about 3.2%. The DAX closed at 25,315.6. US futures rise this morning (Trading Economics, no levels given).",
    "The dollar index rises 0.25% to 105.77, near a 21-month high, as markets expect more Fed hikes. EUR/USD 1.0758, GBP/USD 1.2877, USD/JPY 161.88.",
    "WTI crude bounces 0.9% to $77.93 after Friday's fall to a four-month low; worries about a supply glut are balanced by Middle East risks. Gold around $3,707 (-0.5%), silver 43.16 (-1.4%). Bitcoin around $46,800 (Gemini).",
    "On the 11 December candles we settled three drafts: the bearish WTI and bitcoin drafts were hits, the bullish DAX draft a miss. These instruments have new drafts. On Tuesday at 3:00 Warsaw time China releases output and retail sales, and US PPI inflation follows at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7066.17, zmiana: 0.0, tydzien: -3.16, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Friday's close (CNBC). Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 26312.8, zmiana: 0.0, tydzien: -2.17, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Friday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3707.4, zmiana: -0.59, tydzien: -2.18, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0758, zmiana: -0.22, tydzien: -0.63, notka: "Szkic wzrostowy: cel 1,0897, unieważnienie 1,0752.", notka_en: "Bullish draft: target 1.0897, invalidation 1.0752.", zrodlo: 2 },
    gbpusd: { kurs: 1.2877, zmiana: -0.34, tydzien: -0.84, notka: "Szkic wzrostowy: cel 1,3053, unieważnienie 1,2899.", notka_en: "Bullish draft: target 1.3053, invalidation 1.2899.", zrodlo: 2 },
    usdjpy: { kurs: 161.88, zmiana: 0.31, tydzien: 0.73, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.16, zmiana: -1.42, tydzien: -6.65, notka: "Szkic spadkowy: cel 42,22, unieważnienie 44,38.", notka_en: "Bearish draft: target 42.22, invalidation 44.38.", zrodlo: 3 },
    usdpln: { kurs: 4.1378, zmiana: 0.0, tydzien: 0.79, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.93, zmiana: 0.95, tydzien: -6.28, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). New bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25365, zmiana: 0.2, tydzien: -2.13, notka: "Trading Economics, w trakcie sesji. Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Trading Economics, during the session. Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 4 },
    btcusd: { kurs: 46833, zmiana: -2.37, tydzien: -1.19, notka: "Gemini. Nowy szkic spadkowy: cel 45 617, unieważnienie 51 134.", notka_en: "Gemini. New bearish draft: target 45,617, invalidation 51,134.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w Japonii (14 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (14 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (14 gru 2026)", nazwa_en: "Trading Economics: US dollar (14 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (14 gru 2026)", nazwa_en: "Trading Economics: crude oil, gold and silver (14 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (14 gru 2026)", nazwa_en: "Trading Economics: DAX (14 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (14 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (14 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: produkcja przemysłowa w Chinach (kalendarz)", nazwa_en: "Trading Economics: China industrial production (calendar)", url: "https://tradingeconomics.com/china/industrial-production" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" }
  ]
};
