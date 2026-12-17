// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-17T13:55:00+01:00",
  stanNa_en: "Thursday, 17 Dec 2026 (before the US session)",
  stanNa: "czwartek, 17 gru 2026 (przed sesją w USA)",
  naglowek_en: "The Bank of England unexpectedly held rates at 4.00% (5 to 4). DAX +1.4% on a tech rally, the dollar -0.35%. WTI crude +2.7% to $80.5 after tanker attacks. ECB decision at 14:15.",
  naglowek: "Bank Anglii niespodziewanie utrzymał stopy na 4,00% (5 do 4). DAX +1,4% na rajdzie technologii, dolar -0,35%. Ropa WTI +2,7% do 80,5 USD po atakach na tankowce. O 14:15 decyzja EBC.",
  punkty: [
    "DAX zyskuje około 1,4% do około 25 160 pkt (Trading Economics) na fali entuzjazmu wokół inwestycji w AI, przed decyzją EBC o 14:15 (konsensus: podwyżka do 2,90%). Rano Nikkei wzrósł o około 2,8%.",
    "W środę S&P 500 zamknął się na 6 974,08 (+1,2%), a Nasdaq 100 na 26 252,7 (+2,0%) według świec CNBC. DAX spadł o 1,3% do 24 823,4.",
    "Bank Anglii utrzymał stopę na 4,00% stosunkiem głosów 5 do 4, wbrew oczekiwaniom rynku na podwyżkę; czterech członków głosowało za 4,25%. Indeks dolara traci 0,35% do 106,25. EUR/USD 1,0706 (+0,4%), GBP/USD 1,2752, USD/JPY 161,72. Kontrakty w USA rosną (Trading Economics, bez poziomów).",
    "Ropa WTI drożeje o 2,7% do 80,47 USD po atakach na tankowce w Zatoce Perskiej i Cieśninie Ormuz; cena jest nad poziomem unieważnienia 79,69 nowego szkicu spadkowego (decyduje zamknięcie dnia). Złoto +0,7% do około 3 684 USD, srebro +2,7% do 43,50. Bitcoin około 45 650 USD (Gemini).",
    "Na świecach z 15 i 16 grudnia rozliczyliśmy pięć szkiców: spadkowe na ropę WTI, DAX i bitcoina trafione, wzrostowy na EUR/USD i spadkowy na USD/PLN nietrafione. Dla tych instrumentów są nowe szkice. Brakuje środowej świecy GBP/USD; szkic na tę parę rozliczymy po jej pobraniu."
  ],
  punkty_en: [
    "The DAX gains about 1.4% to around 25,160 (Trading Economics) on renewed enthusiasm for AI investment, ahead of the ECB decision at 14:15 Warsaw time (consensus: a hike to 2.90%). Earlier the Nikkei rose about 2.8%.",
    "On Wednesday the S&P 500 closed at 6,974.08 (+1.2%) and the Nasdaq 100 at 26,252.7 (+2.0%) per CNBC candles. The DAX fell 1.3% to 24,823.4.",
    "The Bank of England held its rate at 4.00% by 5 votes to 4, against market expectations of a hike; four members voted for 4.25%. The dollar index loses 0.35% to 106.25. EUR/USD 1.0706 (+0.4%), GBP/USD 1.2752, USD/JPY 161.72. US futures rise (Trading Economics, no levels given).",
    "WTI crude rises 2.7% to $80.47 after tanker attacks in the Persian Gulf and the Strait of Hormuz; the price is above the 79.69 invalidation level of the new bearish draft (the daily close decides). Gold +0.7% to around $3,684, silver +2.7% to 43.50. Bitcoin around $45,650 (Gemini).",
    "On the 15 and 16 December candles we settled five drafts: the bearish WTI, DAX and bitcoin drafts were hits, and the bullish EUR/USD and bearish USD/PLN drafts misses. These instruments have new drafts. Wednesday's GBP/USD candle is missing; that pair's draft will be settled once it arrives."
  ],
  instrumenty: {
    sp500: { kurs: 6974.08, zmiana: 0.0, tydzien: -3.91, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 025, unieważnienie 6 883.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 7,025, invalidation 6,883.", zrodlo: 1 },
    nasdaq: { kurs: 26252.7, zmiana: 0.0, tydzien: -2.23, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3683.6, zmiana: 0.71, tydzien: -3.86, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0706, zmiana: 0.38, tydzien: -1.67, notka: "Nowy szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "New bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2752, zmiana: -0.7, tydzien: -2.29, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim). Zmiana dzienna liczona od 15 gru.", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838 (price below it). Daily change measured from 15 Dec.", zrodlo: 2 },
    usdjpy: { kurs: 161.72, zmiana: -0.31, tydzien: 0.43, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 43.5, zmiana: 2.71, tydzien: -7.43, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88 (cena blisko niego).", notka_en: "Bearish draft: target 41.08, invalidation 43.88 (price near it).", zrodlo: 3 },
    usdpln: { kurs: 4.1845, zmiana: 0.0, tydzien: 2.67, notka: "Środowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Wednesday's close (CNBC). New bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 80.47, zmiana: 2.72, tydzien: -1.88, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,57, unieważnienie 79,69 (cena nad nim w ciągu dnia).", notka_en: "Trading Economics (CFD). Bearish draft: target 75.57, invalidation 79.69 (price above it intraday).", zrodlo: 3 },
    dax: { kurs: 25160, zmiana: 1.36, tydzien: -3.14, notka: "Trading Economics, w trakcie sesji. Szkic spadkowy: cel 24 557, unieważnienie 25 345.", notka_en: "Trading Economics, during the session. Bearish draft: target 24,557, invalidation 25,345.", zrodlo: 8 },
    btcusd: { kurs: 45654, zmiana: 3.8, tydzien: -9.49, notka: "Gemini. Nowy szkic spadkowy: cel 42 450, unieważnienie 46 131.", notka_en: "Gemini. New bearish draft: target 42,450, invalidation 46,131.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w Japonii (17 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (17 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w strefie euro (kalendarz)", nazwa_en: "Trading Economics: euro area interest rate (calendar)", url: "https://tradingeconomics.com/euro-area/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Wielkiej Brytanii (kalendarz)", nazwa_en: "Trading Economics: UK interest rate (calendar)", url: "https://tradingeconomics.com/united-kingdom/interest-rate" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w USA (16 gru 2026)", nazwa_en: "Trading Economics: US stock market (16 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" }
  ]
};
