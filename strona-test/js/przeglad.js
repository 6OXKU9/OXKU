// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-22T22:35:00+01:00",
  stanNa_en: "Tuesday, 22 Dec 2026 (after the US session)",
  stanNa: "wtorek, 22 gru 2026 (po sesji w USA)",
  naglowek_en: "Chipmakers drag Wall Street lower after new limits on chip exports to China: Nasdaq 100 about -1.3%, S&P 500 -0.4%. WTI crude +3.4% to around $84.4. The DAX +0.6%, a fourth session of gains. Tomorrow at 14:30 Warsaw time, the final US GDP and PCE inflation.",
  naglowek: "Spółki półprzewodnikowe ciągną Wall Street w dół po nowych ograniczeniach eksportu chipów do Chin: Nasdaq 100 około -1,3%, S&P 500 -0,4%. Ropa WTI +3,4% do około 84,4 USD. DAX +0,6%, czwarta sesja wzrostów. Jutro o 14:30 finalny PKB i inflacja PCE w USA.",
  punkty: [
    "Według Trading Economics S&P 500 spadł o około 0,4% do około 7 317, Nasdaq 100 o 1,3% do 27 540, a Dow zamknął się prawie bez zmian (49 774). Tracili producenci chipów: Nvidia, AMD, Micron i Lam Research, po przyjęciu przez Kongres ograniczeń eksportu do Chin; Nvidii zaszkodziło też obniżenie ratingu przez S&P do AA-.",
    "DAX zamknął się wzrostem o około 0,6–0,7% do 25 951–25 960 pkt, czwartą sesję z rzędu. Prowadziły Daimler Truck, Porsche i Commerzbank; Infineon stracił około 2%.",
    "Indeks dolara około 106,1 (bez większych zmian), blisko najwyżej od lutego 2025 r.; rynek wycenia około 85% szans na styczniową podwyżkę stóp Fed. EUR/USD 1,0702, GBP/USD 1,2793, USD/JPY 161,7.",
    "Ropa WTI wzrosła o około 3,4% do 84,4 USD po atakach na statki w pobliżu Iraku, Omanu, ZEA i na Morzu Czerwonym oraz groźbach Iranu wobec amerykańskiej blokady. Złoto -0,5% do około 3 600 USD, trzecią sesję spada; srebro -1,4% do 41,48. Bitcoin odbił do około 47 600 USD (Gemini).",
    "Ruchy dnia mogą rozstrzygnąć kilka szkiców: ropa WTI jest nad celem szkicu wzrostowego (83,34), DAX w ciągu dnia przekroczył cel 25 952, srebro schodziło pod cel 41,08, a bitcoin jest nad poziomem unieważnienia szkicu spadkowego (47 438). Rozliczenie jutro rano na świecach dziennych. Jutro o 14:30 finalny PKB za III kwartał (konsensus 4,3%) i bazowa inflacja PCE (konsensus 3,3%). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 fell about 0.4% to around 7,317, the Nasdaq 100 1.3% to 27,540, and the Dow closed nearly flat (49,774). Chipmakers lost ground: Nvidia, AMD, Micron and Lam Research, after Congress approved export limits to China; Nvidia was also hit by an S&P downgrade to AA-.",
    "The DAX closed about 0.6–0.7% higher at 25,951–25,960, a fourth straight session. Daimler Truck, Porsche and Commerzbank led; Infineon fell about 2%.",
    "The dollar index around 106.1 (little changed), near its highest since February 2025; markets price about an 85% chance of a January Fed hike. EUR/USD 1.0702, GBP/USD 1.2793, USD/JPY 161.7.",
    "WTI crude rose about 3.4% to $84.4 after attacks on ships near Iraq, Oman, the UAE and in the Red Sea, and Iran's threats against the US blockade. Gold -0.5% to around $3,600, a third session of losses; silver -1.4% to 41.48. Bitcoin rebounded to around $47,600 (Gemini).",
    "The day's moves may decide several drafts: WTI crude is above the target of its bullish draft (83.34), the DAX crossed its 25,952 target intraday, silver dipped below its 41.08 target, and bitcoin is above the invalidation level of its bearish draft (47,438). Settlement tomorrow morning on daily candles. Tomorrow at 14:30 Warsaw time, the final Q3 GDP (consensus 4.3%) and core PCE inflation (consensus 3.3%). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7316.7, zmiana: -0.44, tydzien: 6.14, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27540.4, zmiana: -1.28, tydzien: 7.04, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics, after the session. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3599.3, zmiana: -0.53, tydzien: -2.81, notka: "Trading Economics. Szkic spadkowy: cel 3 571, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,571, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0702, zmiana: 0.05, tydzien: -0.56, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2793, zmiana: 0.17, tydzien: -0.38, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.66, zmiana: 0.01, tydzien: -0.09, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 41.48, zmiana: -1.41, tydzien: -3.01, notka: "Trading Economics. Szkic spadkowy: cel 41,08 (cena schodziła pod niego), unieważnienie 43,88.", notka_en: "Trading Economics. Bearish draft: target 41.08 (price dipped below it), invalidation 43.88.", zrodlo: 1 },
    usdpln: { kurs: 4.1342, zmiana: 0.0, tydzien: -0.17, notka: "Poniedziałkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Monday's close (CNBC). New bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 84.42, zmiana: 3.9, tydzien: 10.96, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 83,34 (cena nad nim), unieważnienie 80,13.", notka_en: "Trading Economics (CFD). Bullish draft: target 83.34 (price above it), invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25955, zmiana: 0.65, tydzien: 3.23, notka: "Zamknięcie według Trading Economics (notowania rozbieżne). Szkic wzrostowy: cel 25 952 (przekroczony w ciągu dnia), unieważnienie 25 156.", notka_en: "Close according to Trading Economics (quotes diverge). Bullish draft: target 25,952 (crossed intraday), invalidation 25,156.", zrodlo: 8 },
    btcusd: { kurs: 47565, zmiana: 5.71, tydzien: 7.52, notka: "Gemini. Szkic spadkowy: cel 43 774, unieważnienie 47 438 (cena nad nim).", notka_en: "Gemini. Bearish draft: target 43,774, invalidation 47,438 (price above it).", zrodlo: 6 }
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
