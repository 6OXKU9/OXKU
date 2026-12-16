// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-16T22:35:00+01:00",
  stanNa_en: "Wednesday, 16 Dec 2026 (after the US session)",
  stanNa: "środa, 16 gru 2026 (po sesji w USA)",
  naglowek_en: "A chip rebound: Nasdaq 100 +2%, S&P 500 +1.1–1.3% after a Trump–Xi agreement on semiconductors. The dollar +0.8% to 106.6 after strong retail sales. DAX -1.3%, WTI crude +3.6%. ECB decision tomorrow.",
  naglowek: "Odbicie chipów: Nasdaq 100 +2%, S&P 500 +1,1–1,3% po porozumieniu Trump–Xi w sprawie półprzewodników. Dolar +0,8% do 106,6 po mocnej sprzedaży detalicznej. DAX -1,3%, ropa WTI +3,6%. Jutro decyzja EBC.",
  punkty: [
    "Według Trading Economics S&P 500 zyskał około 1,1–1,3% do około 6 971, Nasdaq 100 około 2% do 26 235, a Dow około 0,4%. Po dwóch spadkowych sesjach prowadziły spółki półprzewodnikowe (Nvidia +3,4%, Micron +7,9%, AMD +9,3%) po porozumieniu Trumpa i Xi o współpracy w sprawie chipów. Notowania są przybliżone (CFD).",
    "Dolar umocnił się o 0,8% do 106,60 po mocnej listopadowej sprzedaży detalicznej w USA i wyższej inflacji PPI, które wspierają oczekiwania dalszych podwyżek stóp Fed. EUR/USD spadł o 0,9% do 1,0667, GBP/USD o 0,7% do 1,2754; USD/JPY 162,21.",
    "DAX zamknął się spadkiem o około 1,3% do około 24 800 pkt (Trading Economics, notowania rozbieżne) po słabszym od oczekiwań PMI w Niemczech. Jutro o 14:15 decyzja EBC; konsensus zakłada podwyżkę stóp o 25 pb do 2,90%.",
    "Ropa WTI wzrosła o 3,6% do 78,79 USD na zagrożeniach dla infrastruktury energetycznej na Bliskim Wschodzie i w Rosji; zapasy w USA spadły według EIA o 2,07 mln baryłek. Złoto straciło 1,3% do około 3 656 USD, a srebro 1,1% do 42,29. Bitcoin spadł w ciągu dnia do 42 473 USD, wieczorem około 43 900 (Gemini).",
    "Kilka szkiców może się jutro rozstrzygnąć: DAX i bitcoin zeszły poniżej celów szkiców spadkowych, a EUR/USD i GBP/USD są pod poziomami unieważnienia szkiców wzrostowych. Rozliczenie rano na świecach dziennych."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 gained about 1.1–1.3% to around 6,971, the Nasdaq 100 about 2% to 26,235 and the Dow about 0.4%. After two down sessions chipmakers led (Nvidia +3.4%, Micron +7.9%, AMD +9.3%) after a Trump–Xi agreement to cooperate on chips. Quotes are approximate (CFD).",
    "The dollar strengthened 0.8% to 106.60 after strong US November retail sales and hotter PPI inflation, which support expectations of more Fed hikes. EUR/USD fell 0.9% to 1.0667, GBP/USD 0.7% to 1.2754; USD/JPY 162.21.",
    "The DAX closed about 1.3% lower at around 24,800 (Trading Economics, quotes diverge) after a weaker-than-expected German PMI. The ECB decides tomorrow at 14:15 Warsaw time; consensus expects a 25bp hike to 2.90%.",
    "WTI crude rose 3.6% to $78.79 on threats to energy infrastructure in the Middle East and Russia; US stocks fell 2.07M barrels according to the EIA. Gold lost 1.3% to around $3,656, and silver 1.1% to 42.29. Bitcoin fell intraday to $42,473 and was around 43,900 in the evening (Gemini).",
    "Several drafts may be decided tomorrow: the DAX and bitcoin fell below the targets of their bearish drafts, and EUR/USD and GBP/USD are below the invalidation levels of their bullish drafts. Settlement in the morning on daily candles."
  ],
  instrumenty: {
    sp500: { kurs: 6971, zmiana: 1.12, tydzien: -3.94, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 025, unieważnienie 6 883.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,025, invalidation 6,883.", zrodlo: 0 },
    nasdaq: { kurs: 26235, zmiana: 1.97, tydzien: -1.71, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Trading Economics, after the session. Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 0 },
    xauusd: { kurs: 3656, zmiana: -1.28, tydzien: -2.72, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0667, zmiana: -0.88, tydzien: -1.8, notka: "Szkic wzrostowy: cel 1,0849, unieważnienie 1,0736 (cena pod nim).", notka_en: "Bullish draft: target 1.0849, invalidation 1.0736 (price below it).", zrodlo: 2 },
    gbpusd: { kurs: 1.2754, zmiana: -0.69, tydzien: -1.99, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim).", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 162.21, zmiana: 0.25, tydzien: 0.91, notka: "Nowy szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "New bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.29, zmiana: -1.12, tydzien: -6.11, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1413, zmiana: 0.0, tydzien: 1.05, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 78.79, zmiana: 3.56, tydzien: -4.25, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). Bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 24800, zmiana: -1.36, tydzien: -3.72, notka: "Trading Economics, notowania rozbieżne. Szkic spadkowy: cel 24 891 (cena pod nim), unieważnienie 25 649.", notka_en: "Trading Economics, quotes diverge. Bearish draft: target 24,891 (price below it), invalidation 25,649.", zrodlo: 8 },
    btcusd: { kurs: 43869, zmiana: -0.83, tydzien: -7.22, notka: "Gemini. Szkic spadkowy: cel 42 884 (minimum dnia pod nim), unieważnienie 48 002.", notka_en: "Gemini. Bearish draft: target 42,884 (the day's low below it), invalidation 48,002.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (16 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (16 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (16 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (16 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (16 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (16 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w strefie euro (kalendarz)", nazwa_en: "Trading Economics: euro area interest rate (calendar)", url: "https://tradingeconomics.com/euro-area/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (16 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (16 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: inflacja PPI w USA (15 gru 2026)", nazwa_en: "Trading Economics: US PPI inflation (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: DAX (16 gru 2026)", nazwa_en: "Trading Economics: DAX (16 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w USA (15 gru 2026)", nazwa_en: "Trading Economics: US stock market (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" }
  ]
};
