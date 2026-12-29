// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-29T13:58:00+01:00",
  stanNa_en: "Tuesday, 29 Dec 2026 (before the US session)",
  stanNa: "wtorek, 29 gru 2026 (przed sesją w USA)",
  naglowek_en: "The DAX +0.3% to around 26,530, a seventh straight gain. US futures slightly lower, the dollar around 106.4, gold around $3,590, WTI around $80. Tomorrow at 20:00 Warsaw time, the Fed minutes.",
  naglowek: "DAX +0,3% do około 26 530 pkt, siódma sesja wzrostów z rzędu. Kontrakty w USA lekko w dół, dolar około 106,4, złoto około 3 590 USD, ropa WTI około 80 USD. Jutro o 20:00 protokół z posiedzenia Fed.",
  punkty: [
    "DAX zyskuje około 0,3% do około 26 530 pkt, najwyżej od połowy listopada i siódmą sesję z rzędu. Prowadzą technologia, przemysł i banki: Rheinmetall +1,9%, Siemens Energy +1,3%, Deutsche Bank +1,1%; Lufthansa −0,6% po zawieszeniu lotów do Hawany (Trading Economics).",
    "Kontrakty na indeksy w USA lekko w dół (S&P 500 około −0,2%, Nasdaq 100 około −0,3%) po słabszym poniedziałku, przy napięciach po nalotach na Kubę i ustawie ograniczającej eksport chipów AI do Chin.",
    "Indeks dolara około 106,4, blisko najwyżej od lutego 2025. EUR/USD 1,0674, GBP/USD 1,2792, USD/JPY 162,8.",
    "Ropa WTI około 80 USD, złoto około 3 590 USD (−0,1%; po porannym wzroście ponad 3 620), srebro +1,2% do 42,34. Bitcoin około 48 300 USD (Gemini).",
    "Dziś brak ważnych danych z USA; jutro o 20:00 protokół z grudniowego posiedzenia Fed. Żaden poziom szkiców nie został dziś przebity. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The DAX is up about 0.3% to around 26,530, its highest since mid-November and a seventh straight gain. Tech, industrials and banks lead: Rheinmetall +1.9%, Siemens Energy +1.3%, Deutsche Bank +1.1%; Lufthansa −0.6% after suspending Havana flights (Trading Economics).",
    "US index futures slightly lower (S&P 500 about −0.2%, Nasdaq 100 about −0.3%) after a weaker Monday, amid tension after the airstrikes on Cuba and a bill restricting AI-chip exports to China.",
    "The dollar index around 106.4, near its highest since February 2025. EUR/USD 1.0674, GBP/USD 1.2792, USD/JPY 162.8.",
    "WTI around $80, gold around $3,590 (−0.1%; after rising above $3,620 in the morning), silver +1.2% to 42.34. Bitcoin around $48,300 (Gemini).",
    "No major US data today; tomorrow at 20:00 Warsaw time, the minutes of the Fed's December meeting. No draft level was breached today. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7418.97, zmiana: 0.0, tydzien: 1.38, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Monday's close (CNBC). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 27924.6, zmiana: 0.0, tydzien: 1.44, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Monday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3589.92, zmiana: -0.1, tydzien: -0.26, notka: "Trading Economics, w południe. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics, midday. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0674, zmiana: 0.06, tydzien: -0.22, notka: "Trading Economics. Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Trading Economics. Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2792, zmiana: 0.16, tydzien: 0.02, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 162.77, zmiana: 0.01, tydzien: 0.68, notka: "Trading Economics. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Trading Economics. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.34, zmiana: 1.14, tydzien: 1.83, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1518, zmiana: 0.0, tydzien: 0.13, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Monday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.0, zmiana: 0.14, tydzien: -5.15, notka: "Trading Economics (CFD). Szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Trading Economics (CFD). Bearish draft: target 78.59, invalidation 82.73.", zrodlo: 3 },
    dax: { kurs: 26530, zmiana: 0.29, tydzien: 2.27, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "Trading Economics, intraday. Bullish draft: target 26,797, invalidation 26,116.", zrodlo: 8 },
    btcusd: { kurs: 48336, zmiana: -1.28, tydzien: 0.75, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (29 gru 2026)", nazwa_en: "Trading Economics: US stock market (29 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (29 gru 2026)", nazwa_en: "Trading Economics: gold and silver (29 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (29 gru 2026)", nazwa_en: "Trading Economics: US dollar (29 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (29 gru 2026)", nazwa_en: "Trading Economics: crude oil (29 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (29 gru 2026)", nazwa_en: "Trading Economics: Germany stock market (29 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (29 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (29 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
