// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-28T22:35:00+01:00",
  stanNa_en: "Monday, 28 Dec 2026 (after the US session)",
  stanNa: "poniedziałek, 28 gru 2026 (po sesji w USA)",
  naglowek_en: "Wall Street slightly lower after the holidays: S&P 500 about -0.2%, Nasdaq 100 -0.3%, on chip export worries and US airstrikes on Cuba. The DAX +0.5% to around 26,440, a sixth session of gains. The dollar +0.35% near a 21-month high, gold -1.2%.",
  naglowek: "Wall Street lekko w dół po świętach: S&P 500 około -0,2%, Nasdaq 100 -0,3%, przy obawach o ograniczenia eksportu chipów i nalotach USA na Kubę. DAX +0,5% do około 26 440, szósta sesja wzrostów. Dolar +0,35% blisko 21-miesięcznego szczytu, złoto -1,2%.",
  punkty: [
    "Według Trading Economics S&P 500 spadł o około 0,2% do około 7 421, Nasdaq 100 o 0,3% do 27 931, a Dow o około 0,2% do 50 510. Ciążyły obawy o ograniczenia eksportu chipów do Chin (tracił m.in. Micron), naloty USA na Kubę i oczekiwania na podwyżki stóp Fed w 2027 r.",
    "DAX zamknął się wzrostem o około 0,5% do około 26 439 pkt, szóstą sesję z rzędu. Prowadziły Rheinmetall (+3,7%), Commerzbank (+2,3%) i Fresenius Medical Care (+1,4%); traciły Porsche, Volkswagen i BMW.",
    "Indeks dolara wzrósł o około 0,35% do 106,4, blisko najwyżej od lutego 2025 r., przy popycie na bezpieczne aktywa po ataku na Kubę. EUR/USD 1,0667, GBP/USD 1,2773, USD/JPY 162,7.",
    "Ropa WTI spadła trzecią sesję, o około 0,9% do 80,3 USD, przy braku poważnych zakłóceń dostaw i oczekiwanej nadwyżce ropy w przyszłym roku. Złoto -1,2% do około 3 595 USD, srebro -1,3% do 41,91. Bitcoin około 48 800 USD (Gemini).",
    "DAX zamknął się tuż pod celem szkicu wzrostowego (26 441); rozliczenie jutro rano na świecach dziennych CNBC. Jutro brak ważnych danych w kalendarzu; w środę o 20:00 protokół z grudniowego posiedzenia Fed. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 fell about 0.2% to around 7,421, the Nasdaq 100 0.3% to 27,931 and the Dow about 0.2% to 50,510. Worries about chip export limits to China (Micron among the decliners), US airstrikes on Cuba and expectations of Fed hikes in 2027 weighed.",
    "The DAX closed about 0.5% higher at around 26,439, a sixth straight session. Rheinmetall (+3.7%), Commerzbank (+2.3%) and Fresenius Medical Care (+1.4%) led; Porsche, Volkswagen and BMW fell.",
    "The dollar index rose about 0.35% to 106.4, near its highest since February 2025, on safe-haven demand after the strike on Cuba. EUR/USD 1.0667, GBP/USD 1.2773, USD/JPY 162.7.",
    "WTI crude fell for a third session, about 0.9% to $80.3, with no major supply disruptions and an expected oil surplus next year. Gold -1.2% to around $3,595, silver -1.3% to 41.91. Bitcoin around $48,800 (Gemini).",
    "The DAX closed just below the target of its bullish draft (26,441); settlement tomorrow morning on CNBC daily candles. No major data tomorrow; on Wednesday at 20:00 Warsaw time, the minutes of the Fed's December meeting. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7420.9, zmiana: -0.13, tydzien: 0.98, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 0 },
    nasdaq: { kurs: 27931.4, zmiana: -0.26, tydzien: 0.12, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics, after the session. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3595.1, zmiana: -1.14, tydzien: -0.64, notka: "Trading Economics. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0667, zmiana: -0.27, tydzien: -0.28, notka: "Trading Economics. Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Trading Economics. Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2773, zmiana: -0.2, tydzien: 0.02, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 162.72, zmiana: 0.49, tydzien: 0.66, notka: "Trading Economics. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Trading Economics. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 41.91, zmiana: -1.27, tydzien: -0.39, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.123, zmiana: 0.0, tydzien: -0.27, notka: "Ostatnie zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Latest close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.25, zmiana: -0.84, tydzien: -2.06, notka: "Trading Economics (CFD). Szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Trading Economics (CFD). Bearish draft: target 78.59, invalidation 82.73.", zrodlo: 3 },
    dax: { kurs: 26439, zmiana: 0.51, tydzien: 2.53, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 26 441 (cena tuż pod nim), unieważnienie 25 620.", notka_en: "Close according to Trading Economics. Bullish draft: target 26,441 (price just below it), invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 48786, zmiana: -0.94, tydzien: 8.42, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (28 gru 2026)", nazwa_en: "Trading Economics: US stock market (28 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (28 gru 2026)", nazwa_en: "Trading Economics: gold and silver (28 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (28 gru 2026)", nazwa_en: "Trading Economics: US dollar (28 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (28 gru 2026)", nazwa_en: "Trading Economics: crude oil (28 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (28 gru 2026)", nazwa_en: "Trading Economics: Germany stock market (28 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (28 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (28 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
