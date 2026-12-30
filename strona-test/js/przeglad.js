// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-30T22:35:00+01:00",
  stanNa_en: "Wednesday, 30 Dec 2026 (evening, after the US session)",
  stanNa: "środa, 30 gru 2026 (wieczór, po sesji w USA)",
  naglowek_en: "Hawkish Fed minutes: almost all members see a need for further hikes. S&P 500 −0.8%, Nasdaq 100 −0.7%, the dollar around 107, gold −0.6% to around $3,520, WTI −2.1% to $77.3. The DAX ended the year up about 8.5%.",
  naglowek: "Jastrzębi protokół Fed: niemal wszyscy członkowie widzą potrzebę dalszych podwyżek. S&P 500 −0,8%, Nasdaq 100 −0,7%, dolar około 107, złoto −0,6% do około 3 520 USD, ropa WTI −2,1% do 77,3 USD. DAX zakończył rok wzrostem o około 8,5%.",
  punkty: [
    "Protokół z grudniowego posiedzenia Fed pokazał, że niemal wszyscy członkowie FOMC uznali dalsze podwyżki stóp za prawdopodobnie potrzebne. Rynek wycenia podwyżkę w styczniu i możliwą kolejną w marcu lub kwietniu (Trading Economics).",
    "Wall Street zamknęła się wyraźnie niżej: S&P 500 −0,8% (7 327), Nasdaq 100 −0,7% (27 533), Dow −0,9%. Nvidia −2,5%, Meta −2,3%; zyskiwały spółki cyberbezpieczeństwa (Trading Economics, CFD).",
    "DAX zamknął ostatnią sesję roku wzrostem o około 0,4% do około 26 585 pkt; w grudniu zyskał 4,8%, a w całym 2026 około 8,5%. Indeks dolara wzrósł do około 107, blisko najwyżej od 22 miesięcy; EUR/USD 1,0598, GBP/USD 1,2699, USD/JPY 162,4.",
    "Złoto spadło o około 0,6% do około 3 520 USD, najniżej od ponad miesiąca, srebro −1,8% do 40,42. Ropa WTI −2,1% do 77,3 USD po wzroście zapasów o 4,96 mln baryłek według EIA. Bitcoin około 48 450 USD (Gemini).",
    "Srebro zeszło poniżej celu spadkowego szkicu (40,69), a ropa była przy celu swojego (76,78); rozliczenia zrobi poranna aktualizacja na świecach dziennych. Jutro ostatni dzień roku, giełda we Frankfurcie jest zamknięta."
  ],
  punkty_en: [
    "The minutes of the Fed's December meeting showed almost all FOMC members saw further rate hikes as likely needed. Markets price a January hike and a possible further move in March or April (Trading Economics).",
    "Wall Street closed clearly lower: S&P 500 −0.8% (7,327), Nasdaq 100 −0.7% (27,533), the Dow −0.9%. Nvidia −2.5%, Meta −2.3%; cybersecurity stocks gained (Trading Economics, CFD).",
    "The DAX closed the year's final session up about 0.4% at around 26,585; it gained 4.8% in December and about 8.5% in 2026. The dollar index rose to around 107, near a 22-month high; EUR/USD 1.0598, GBP/USD 1.2699, USD/JPY 162.4.",
    "Gold fell about 0.6% to around $3,520, its lowest in more than a month, silver −1.8% to 40.42. WTI −2.1% to $77.3 after a 4.96 million-barrel stock build per the EIA. Bitcoin around $48,450 (Gemini).",
    "Silver fell below the bearish draft's target (40.69), and oil was at its own (76.78); the morning update will settle them on daily candles. Tomorrow is the last day of the year; the Frankfurt exchange is closed."
  ],
  instrumenty: {
    sp500: { kurs: 7326.91, zmiana: -0.9, tydzien: -0.7, notka: "Trading Economics (CFD), zamknięcie. Szkic wzrostowy: cel 7 516, unieważnienie 7 302 (zamknięcie).", notka_en: "Trading Economics (CFD), close. Bullish draft: target 7,516, invalidation 7,302 (close).", zrodlo: 0 },
    nasdaq: { kurs: 27533.08, zmiana: -0.8, tydzien: -1.19, notka: "Trading Economics (CFD), zamknięcie. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics (CFD), close. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3521.63, zmiana: -0.56, tydzien: -2.87, notka: "Trading Economics, w południe. Szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "Trading Economics, midday. Bearish draft: target 3,503, invalidation 3,623.", zrodlo: 1 },
    eurusd: { kurs: 1.0598, zmiana: -0.24, tydzien: -0.71, notka: "Trading Economics. Szkic wzrostowy nietrafiony; nowego brak (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. Bullish draft missed; no new one (no sourced support level).", zrodlo: 4 },
    gbpusd: { kurs: 1.2699, zmiana: -0.21, tydzien: -0.4, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711 (zamknięcie).", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711 (close).", zrodlo: 2 },
    usdjpy: { kurs: 162.37, zmiana: -0.24, tydzien: 0.33, notka: "Trading Economics. Szkic bez rozstrzygnięcia; nowego brak (brak poziomu oporu ze źródeł).", notka_en: "Trading Economics. Draft unresolved; no new one (no sourced resistance level).", zrodlo: 2 },
    xagusd: { kurs: 40.42, zmiana: -1.78, tydzien: -4.0, notka: "Trading Economics. Szkic spadkowy: cel 40,69 (cena poniżej, rozliczenie rano), unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69 (price below, settled in the morning), invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1698, zmiana: 0.0, tydzien: 0.51, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 77.27, zmiana: -2.1, tydzien: -4.95, notka: "Trading Economics (CFD). Szkic spadkowy: cel 76,78, unieważnienie 81,43.", notka_en: "Trading Economics (CFD). Bearish draft: target 76.78, invalidation 81.43.", zrodlo: 3 },
    dax: { kurs: 26585, zmiana: 0.34, tydzien: 1.06, notka: "Trading Economics, zamknięcie roku. Szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "Trading Economics, year-end close. Bullish draft: target 26,797, invalidation 26,116.", zrodlo: 8 },
    btcusd: { kurs: 48455, zmiana: 0.89, tydzien: 3.09, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: gold and silver (30 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (30 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil (30 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (30 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (30 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
