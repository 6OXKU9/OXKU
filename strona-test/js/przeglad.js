// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-22T13:58:00+01:00",
  stanNa_en: "Tuesday, 22 Dec 2026 (afternoon, before the US session)",
  stanNa: "wtorek, 22 gru 2026 (po południu, przed sesją w USA)",
  naglowek_en: "The DAX +0.8% to around 25,980, a fourth session of gains, on autos and banks. Nasdaq 100 futures fall about 1% after new limits on chip exports to China. WTI crude +1.7% to around $83, gold below $3,600, silver -2.9%. Tomorrow at 14:30 Warsaw time, the final US GDP and PCE inflation.",
  naglowek: "DAX +0,8% do około 25 980 pkt, czwarta sesja wzrostów, dzięki autom i bankom. Kontrakty na Nasdaq 100 tracą około 1% po nowych ograniczeniach eksportu chipów do Chin. Ropa WTI +1,7% do około 83 USD, złoto pod 3 600 USD, srebro -2,9%. Jutro o 14:30 finalny PKB i inflacja PCE w USA.",
  punkty: [
    "DAX rośnie według Trading Economics o około 0,8% do około 25 980 pkt, czwartą sesję z rzędu; w ciągu dnia dochodził do 26 072. Prowadzą auta (Volkswagen, BMW i Mercedes-Benz ponad +2%), zbrojeniówka i banki. Infineon traci 1,8% po zaostrzeniu w USA dostępu Chin do chipów AI; SAP prowadzi rozmowy o przejęciu Pigment.",
    "Kontrakty na Nasdaq 100 tracą około 1%, na S&P 500 około 0,4%, a na Dow rosną o około 0,7%. Przed sesją Nvidia i AMD tracą po 5%, Lam Research i KLA ponad 6% po nowych ograniczeniach eksportu chipów i sprzętu do ich produkcji do Chin (Trading Economics).",
    "Indeks dolara około 106,2 (bez większych zmian) pozostaje blisko najwyżej od lutego 2025 r.; w tym roku zyskał ponad 8%. EUR/USD 1,0695, GBP/USD 1,2790, USD/JPY 161,7.",
    "Ropa WTI rośnie o około 1,7% do około 83,1 USD po groźbach Iranu wobec amerykańskiej blokady jego eksportu. Złoto -1% do około 3 580 USD, czwartą sesję spada; srebro -2,9% do 40,87. Bitcoin około 45 300 USD (Gemini).",
    "W ciągu dnia DAX jest nad celem szkicu wzrostowego (25 952), srebro pod celem szkicu spadkowego (41,08), a ropa WTI blisko celu szkicu wzrostowego (83,34). Rozliczenie jutro rano na świecach dziennych. Dziś bez ważnych danych z USA; jutro o 14:30 finalny PKB za III kwartał (konsensus 4,3%) i bazowa inflacja PCE (konsensus 3,3%). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the DAX is up about 0.8% at around 25,980, a fourth straight session; intraday it reached 26,072. Autos (Volkswagen, BMW and Mercedes-Benz over +2%), defence and banks lead. Infineon falls 1.8% after the US tightened China's access to AI chips; SAP is in talks to acquire Pigment.",
    "Nasdaq 100 futures fall about 1% and S&P 500 futures about 0.4%, while Dow futures rise about 0.7%. Premarket, Nvidia and AMD drop 5% each, Lam Research and KLA over 6% after new limits on exports of chips and chipmaking equipment to China (Trading Economics).",
    "The dollar index around 106.2 (little changed) stays near its highest since February 2025; it is up more than 8% this year. EUR/USD 1.0695, GBP/USD 1.2790, USD/JPY 161.7.",
    "WTI crude rises about 1.7% to around $83.1 after Iran threatened to challenge the US blockade of its exports. Gold -1% to around $3,580, a fourth session of losses; silver -2.9% to 40.87. Bitcoin around $45,300 (Gemini).",
    "Intraday, the DAX is above the target of its bullish draft (25,952), silver below the target of its bearish draft (41.08), and WTI crude close to its bullish target (83.34). Settlement tomorrow morning on daily candles. No major US data today; tomorrow at 14:30 Warsaw time, the final Q3 GDP (consensus 4.3%) and core PCE inflation (consensus 3.3%). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7349.16, zmiana: 0.0, tydzien: 6.61, notka: "Poniedziałkowe zamknięcie (CNBC); kontrakty około -0,4%. Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Monday's close (CNBC); futures about -0.4%. Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27897.9, zmiana: 0.0, tydzien: 8.43, notka: "Poniedziałkowe zamknięcie (CNBC); kontrakty około -1%. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Monday's close (CNBC); futures about -1%. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3577.9, zmiana: -1.12, tydzien: -3.38, notka: "Trading Economics. Szkic spadkowy: cel 3 571 (cena blisko), unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,571 (price close to it), invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0695, zmiana: -0.02, tydzien: -0.62, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.279, zmiana: 0.15, tydzien: -0.4, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.66, zmiana: 0.01, tydzien: -0.09, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 40.87, zmiana: -2.86, tydzien: -4.44, notka: "Trading Economics. Szkic spadkowy: cel 41,08 (cena pod nim w ciągu dnia), unieważnienie 43,88.", notka_en: "Trading Economics. Bearish draft: target 41.08 (price below it intraday), invalidation 43.88.", zrodlo: 1 },
    usdpln: { kurs: 4.1342, zmiana: 0.0, tydzien: -0.17, notka: "Poniedziałkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Monday's close (CNBC). New bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 83.06, zmiana: 2.23, tydzien: 9.17, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 83,34 (cena blisko), unieważnienie 80,13.", notka_en: "Trading Economics (CFD). Bullish draft: target 83.34 (price close to it), invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25979.5, zmiana: 0.75, tydzien: 3.33, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 952 (cena nad nim), unieważnienie 25 156.", notka_en: "Trading Economics, intraday. Bullish draft: target 25,952 (price above it), invalidation 25,156.", zrodlo: 8 },
    btcusd: { kurs: 45266, zmiana: 0.6, tydzien: 2.32, notka: "Gemini. Szkic spadkowy: cel 43 774, unieważnienie 47 438.", notka_en: "Gemini. Bearish draft: target 43,774, invalidation 47,438.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (21 gru 2026)", nazwa_en: "Trading Economics: gold and silver (21 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Chinach (LPR, 21 gru 2026)", nazwa_en: "Trading Economics: China interest rate (LPR, 21 Dec 2026)", url: "https://tradingeconomics.com/china/interest-rate" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (22 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (22 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
