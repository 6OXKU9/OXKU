// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-29T22:35:00+01:00",
  stanNa_en: "Tuesday, 29 Dec 2026 (evening, after the US session)",
  stanNa: "wtorek, 29 gru 2026 (wieczór, po sesji w USA)",
  naglowek_en: "S&P 500 −0.3%, Nasdaq 100 −0.6% on worries about curbs on AI companies. The dollar at a 22-month high (DXY around 106.8), gold −1.5% to around $3,540, WTI −1.4% to $78.7. Tomorrow at 20:00 Warsaw time, the Fed minutes.",
  naglowek: "S&P 500 −0,3%, Nasdaq 100 −0,6% przy obawach o ograniczenia dla spółek AI. Dolar najmocniejszy od 22 miesięcy (DXY około 106,8), złoto −1,5% do około 3 540 USD, ropa WTI −1,4% do 78,7 USD. Jutro o 20:00 protokół z posiedzenia Fed.",
  punkty: [
    "Wall Street zamknęła się na minusie: S&P 500 około −0,3% (7 391), Nasdaq 100 −0,6% (27 718), Dow bez zmian. Alphabet −1,6% po doniesieniach o wycieku kodu Gemini, Micron −4,5%, Nvidia −1,2% przy zaostrzaniu przez Kongres ograniczeń eksportu chipów (Trading Economics, CFD).",
    "DAX zakończył dzień wzrostem o około 0,2% do około 26 518 pkt, siódmą sesję z rzędu na plusie.",
    "Indeks dolara wzrósł o około 0,35% do około 106,8, najwyżej od 22 miesięcy, przy popycie na bezpieczne aktywa po nalotach USA na Kubę i wyższych rentownościach. EUR/USD 1,0628 (−0,4%), GBP/USD 1,2732, USD/JPY 162,7.",
    "Złoto spadło o około 1,5% do około 3 540 USD, najniżej od listopada, a srebro o 1,8% do 41,11. Ropa WTI −1,4% do 78,7 USD. Bitcoin około 48 000 USD (Gemini), w ciągu dnia dotknął 47 105.",
    "Złoto zeszło poniżej celu spadkowego szkicu (3 563), a EUR/USD i ropa są blisko poziomów swoich szkiców; rozliczenia zrobi poranna aktualizacja na świecach dziennych. Jutro o 20:00 protokół z grudniowego posiedzenia Fed."
  ],
  punkty_en: [
    "Wall Street closed lower: S&P 500 about −0.3% (7,391), Nasdaq 100 −0.6% (27,718), the Dow flat. Alphabet −1.6% on reports of a Gemini source-code leak, Micron −4.5%, Nvidia −1.2% as Congress tightened chip export curbs (Trading Economics, CFD).",
    "The DAX ended the day up about 0.2% at around 26,518, a seventh straight gain.",
    "The dollar index rose about 0.35% to around 106.8, a 22-month high, on safe-haven demand after US strikes on Cuba and higher yields. EUR/USD 1.0628 (−0.4%), GBP/USD 1.2732, USD/JPY 162.7.",
    "Gold fell about 1.5% to around $3,540, its lowest since November, and silver 1.8% to 41.11. WTI −1.4% to $78.7. Bitcoin around $48,000 (Gemini), touching 47,105 intraday.",
    "Gold fell below the bearish draft's target (3,563), and EUR/USD and oil are near their draft levels; the morning update will settle them on daily candles. Tomorrow at 20:00 Warsaw time, the minutes of the Fed's December meeting."
  ],
  instrumenty: {
    sp500: { kurs: 7390.62, zmiana: -0.38, tydzien: 0.99, notka: "Trading Economics (CFD), zamknięcie. Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Trading Economics (CFD), close. Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 0 },
    nasdaq: { kurs: 27718.12, zmiana: -0.74, tydzien: 0.69, notka: "Trading Economics (CFD), zamknięcie. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics (CFD), close. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3540.2, zmiana: -1.48, tydzien: -1.64, notka: "Trading Economics, wieczór. Szkic spadkowy: cel 3 563 (cena poniżej, rozliczenie rano), unieważnienie 3 688.", notka_en: "Trading Economics, evening. Bearish draft: target 3,563 (price below it, settled in the morning), invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0628, zmiana: -0.37, tydzien: -0.65, notka: "Trading Economics. Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Trading Economics. Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2732, zmiana: -0.31, tydzien: -0.45, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 162.73, zmiana: -0.01, tydzien: 0.66, notka: "Trading Economics. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Trading Economics. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 41.11, zmiana: -1.8, tydzien: -1.13, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1518, zmiana: 0.0, tydzien: 0.13, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Monday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 78.71, zmiana: -1.48, tydzien: -6.68, notka: "Trading Economics (CFD). Szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Trading Economics (CFD). Bearish draft: target 78.59, invalidation 82.73.", zrodlo: 3 },
    dax: { kurs: 26518, zmiana: 0.24, tydzien: 2.23, notka: "Trading Economics, zamknięcie. Szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "Trading Economics, close. Bullish draft: target 26,797, invalidation 26,116.", zrodlo: 8 },
    btcusd: { kurs: 47973, zmiana: -2.02, tydzien: -0.01, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (29 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: gold and silver (29 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (29 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil (29 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (29 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (29 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (29 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (29 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
