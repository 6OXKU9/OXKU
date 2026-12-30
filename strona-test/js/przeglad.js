// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-30T07:58:00+01:00",
  stanNa_en: "Wednesday, 30 Dec 2026 (morning, before the European session)",
  stanNa: "środa, 30 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "The Nikkei +0.4% to around 61,020 in the year's final session (+18% in 2026). The dollar near a 22-month high, gold around $3,540–3,570, WTI around $78 after a large stock build. Today at 20:00 Warsaw time, the Fed minutes.",
  naglowek: "Nikkei +0,4% do około 61 020 pkt na ostatniej sesji roku (+18% w 2026). Dolar blisko najwyżej od 22 miesięcy, złoto około 3 540–3 570 USD, ropa WTI około 78 USD po dużym wzroście zapasów. Dziś o 20:00 protokół z posiedzenia Fed.",
  punkty: [
    "Nikkei 225 wzrósł o około 0,4% do około 61 020 pkt na ostatniej sesji roku i zyskał w 2026 około 18%, czwarty rok z rzędu na plusie. Prowadziły spółki motoryzacyjne, a akcje producentów chipów traciły na obawach o amerykańskie ograniczenia eksportu (Trading Economics).",
    "Dolar pozostaje blisko najwyżej od 22 miesięcy. EUR/USD około 1,0625, najniżej od marca 2025, USD/JPY około 162,5 (jen traci w tym roku blisko 4%).",
    "Ropa WTI spadła o około 1,2% do około 78 USD po tym, jak API podał wzrost zapasów w USA o 8,5 mln baryłek, największy od sierpnia. Złoto w przedziale 3 540–3 570 USD (dane Trading Economics są niespójne), srebro około 41,6. Bitcoin około 48 600 USD (Gemini).",
    "Rozliczenia: trafiły spadkowe szkice złota (minimum 3 537,84 poniżej celu 3 563) i ropy (78,16 poniżej 78,59); nietrafiony jest wzrostowy szkic EUR/USD (zamknięcie 1,0624 pod 1,0662), a USD/JPY bez rozstrzygnięcia po 10 sesjach. Dodano nowe spadkowe szkice złota i ropy.",
    "Dla EUR/USD i USD/JPY nowych szkiców nie dodano, bo kursy są na skraju półrocznego zakresu danych i po jednej stronie brakuje poziomu ze źródeł dalej niż 1% od ceny. Dziś o 20:00 protokół z grudniowego posiedzenia Fed."
  ],
  punkty_en: [
    "The Nikkei 225 rose about 0.4% to around 61,020 in the year's final session and gained about 18% in 2026, a fourth straight annual rise. Automakers led, while chipmakers fell on worries about US export curbs (Trading Economics).",
    "The dollar stays near a 22-month high. EUR/USD around 1.0625, its lowest since March 2025, USD/JPY around 162.5 (the yen is down nearly 4% this year).",
    "WTI crude fell about 1.2% to around $78 after the API reported an 8.5 million-barrel rise in US stocks, the largest since August. Gold in a $3,540–3,570 range (Trading Economics figures conflict), silver around 41.6. Bitcoin around $48,600 (Gemini).",
    "Settlements: the bearish gold (low 3,537.84 below the 3,563 target) and oil (78.16 below 78.59) drafts were hits; the bullish EUR/USD draft missed (close 1.0624 below 1.0662), and USD/JPY ended unresolved after 10 sessions. New bearish gold and oil drafts were added.",
    "No new EUR/USD or USD/JPY drafts were added, because the rates are at the edge of the six-month data range and one side lacks a sourced level more than 1% from the price. Today at 20:00 Warsaw time, the minutes of the Fed's December meeting."
  ],
  instrumenty: {
    sp500: { kurs: 7393.4, zmiana: 0.0, tydzien: 0.2, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 27755.8, zmiana: 0.0, tydzien: -0.39, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3567.7, zmiana: 0.74, tydzien: -1.6, notka: "Trading Economics, rano. Nowy szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "Trading Economics, morning. New bearish draft: target 3,503, invalidation 3,623.", zrodlo: 1 },
    eurusd: { kurs: 1.0625, zmiana: 0.01, tydzien: -0.46, notka: "Trading Economics. Szkic wzrostowy nietrafiony; nowego brak (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. Bullish draft missed; no new one (no sourced support level).", zrodlo: 4 },
    gbpusd: { kurs: 1.2726, zmiana: 0.0, tydzien: -0.19, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 5 },
    usdjpy: { kurs: 162.51, zmiana: -0.15, tydzien: 0.42, notka: "Trading Economics. Szkic bez rozstrzygnięcia; nowego brak (brak poziomu oporu ze źródeł).", notka_en: "Trading Economics. Draft unresolved; no new one (no sourced resistance level).", zrodlo: 2 },
    xagusd: { kurs: 41.58, zmiana: 1.04, tydzien: -1.24, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1698, zmiana: 0.0, tydzien: 0.51, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 77.99, zmiana: -1.19, tydzien: -4.06, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 76,78, unieważnienie 81,43.", notka_en: "Trading Economics (CFD). New bearish draft: target 76.78, invalidation 81.43.", zrodlo: 3 },
    dax: { kurs: 26493.6, zmiana: 0.0, tydzien: 0.71, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 26,797, invalidation 26,116.", zrodlo: 5 },
    btcusd: { kurs: 48578, zmiana: 1.14, tydzien: 3.35, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (29 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (30 gru 2026)", nazwa_en: "Trading Economics: gold and silver (30 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: jen japoński (30 gru 2026)", nazwa_en: "Trading Economics: Japanese yen (30 Dec 2026)", url: "https://tradingeconomics.com/japan/currency" },
    { nazwa: "Trading Economics: ropa naftowa (30 gru 2026)", nazwa_en: "Trading Economics: crude oil (30 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (29 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (30 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (30 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
