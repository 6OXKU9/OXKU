// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-30T13:58:00+01:00",
  stanNa_en: "Wednesday, 30 Dec 2026 (before the US session)",
  stanNa: "środa, 30 gru 2026 (przed sesją w USA)",
  naglowek_en: "The DAX +0.4% to around 26,600, a ninth straight gain. WTI −2.7% to around $76.8, the dollar around 106.9, gold around $3,530. US futures little changed ahead of the Fed minutes at 20:00 Warsaw time.",
  naglowek: "DAX +0,4% do około 26 600 pkt, dziewiąta sesja wzrostów z rzędu. Ropa WTI −2,7% do około 76,8 USD, dolar około 106,9, złoto około 3 530 USD. Kontrakty w USA bez większych zmian przed protokołem Fed o 20:00.",
  punkty: [
    "DAX zyskuje około 0,4% do około 26 600 pkt, najwyżej od połowy listopada, dziewiątą sesję z rzędu. W 2026 indeks rośnie o ponad 8%. Inwestorzy przesuwają się w stronę europejskich spółek przemysłowych, finansowych i z sektora ochrony zdrowia (Trading Economics).",
    "Kontrakty na indeksy w USA bez większych zmian przed protokołem z grudniowego posiedzenia Fed o 20:00.",
    "Indeks dolara około 106,9, blisko najwyżej od 22 miesięcy. EUR/USD 1,0607, GBP/USD 1,2715, USD/JPY 162,5.",
    "Ropa WTI spada o około 2,7% do około 76,8 USD, piątą sesję z rzędu, po zgłoszonym przez API dużym wzroście zapasów. Złoto −0,4% do około 3 530 USD, srebro −0,8% do 40,81. Bitcoin około 48 600 USD (Gemini).",
    "Ropa jest przy celu nowego szkicu spadkowego (76,78), a srebro blisko celu swojego (40,69); rozliczenia zrobi poranna aktualizacja na świecach dziennych. Dziś brak ważnych danych z USA. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The DAX is up about 0.4% to around 26,600, its highest since mid-November, a ninth straight gain. The index is up more than 8% in 2026. Investors are shifting towards European industrials, financials and healthcare (Trading Economics).",
    "US index futures little changed ahead of the minutes of the Fed's December meeting at 20:00 Warsaw time.",
    "The dollar index around 106.9, near a 22-month high. EUR/USD 1.0607, GBP/USD 1.2715, USD/JPY 162.5.",
    "WTI crude is down about 2.7% to around $76.8, a fifth straight session, after the API reported a large stock build. Gold −0.4% to around $3,530, silver −0.8% to 40.81. Bitcoin around $48,600 (Gemini).",
    "Oil is at the target of the new bearish draft (76.78), and silver near its own (40.69); the morning update will settle them on daily candles. No major US data today. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7393.4, zmiana: 0.0, tydzien: 0.2, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 27755.8, zmiana: 0.0, tydzien: -0.39, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3528.9, zmiana: -0.36, tydzien: -2.67, notka: "Trading Economics, w południe. Szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "Trading Economics, midday. Bearish draft: target 3,503, invalidation 3,623.", zrodlo: 1 },
    eurusd: { kurs: 1.0607, zmiana: -0.16, tydzien: -0.63, notka: "Trading Economics. Szkic wzrostowy nietrafiony; nowego brak (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. Bullish draft missed; no new one (no sourced support level).", zrodlo: 4 },
    gbpusd: { kurs: 1.2715, zmiana: -0.09, tydzien: -0.27, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711 (zamknięcie).", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711 (close).", zrodlo: 2 },
    usdjpy: { kurs: 162.52, zmiana: -0.15, tydzien: 0.43, notka: "Trading Economics. Szkic bez rozstrzygnięcia; nowego brak (brak poziomu oporu ze źródeł).", notka_en: "Trading Economics. Draft unresolved; no new one (no sourced resistance level).", zrodlo: 2 },
    xagusd: { kurs: 40.81, zmiana: -0.83, tydzien: -3.07, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1698, zmiana: 0.0, tydzien: 0.51, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 76.79, zmiana: -2.71, tydzien: -5.54, notka: "Trading Economics (CFD). Szkic spadkowy: cel 76,78 (cena przy celu), unieważnienie 81,43.", notka_en: "Trading Economics (CFD). Bearish draft: target 76.78 (price at target), invalidation 81.43.", zrodlo: 3 },
    dax: { kurs: 26598.8, zmiana: 0.4, tydzien: 1.11, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "Trading Economics, intraday. Bullish draft: target 26,797, invalidation 26,116.", zrodlo: 8 },
    btcusd: { kurs: 48638, zmiana: 1.27, tydzien: 3.48, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (30 gru 2026)", nazwa_en: "Trading Economics: US stock market (30 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (30 gru 2026)", nazwa_en: "Trading Economics: gold and silver (30 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (30 gru 2026)", nazwa_en: "Trading Economics: US dollar (30 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (30 gru 2026)", nazwa_en: "Trading Economics: crude oil (30 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (30 gru 2026)", nazwa_en: "Trading Economics: Germany stock market (30 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (30 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (30 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
