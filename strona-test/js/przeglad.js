// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-28T13:58:00+01:00",
  stanNa_en: "Monday, 28 Dec 2026 (afternoon, before the US session)",
  stanNa: "poniedziałek, 28 gru 2026 (po południu, przed sesją w USA)",
  naglowek_en: "The DAX +0.4% to around 26,410, a sixth session of gains and a six-week high. US futures fall (Nasdaq 100 about -0.8%) after the chip law took effect and US airstrikes on Cuba. The dollar +0.3%, gold -1.3% to around $3,592.",
  naglowek: "DAX +0,4% do około 26 410 pkt, szósta sesja wzrostów i najwyżej od sześciu tygodni. Kontrakty w USA tracą (Nasdaq 100 około -0,8%) po wejściu w życie ustawy o chipach i amerykańskich nalotach na Kubę. Dolar +0,3%, złoto -1,3% do około 3 592 USD.",
  punkty: [
    "DAX rośnie według Trading Economics o około 0,4% do 26 404–26 419 pkt, szóstą sesję z rzędu, najwyżej od sześciu tygodni; do listopadowego rekordu 26 772 brakuje około 1,3%. Prowadzi Rheinmetall (+3%), tracą BMW, Mercedes-Benz, Volkswagen i Porsche. Obroty są niskie, giełda w Londynie ma dziś święto.",
    "Kontrakty na S&P 500 tracą około 0,4–0,5%, na Nasdaq 100 około 0,8–1%. Trump pozwolił, by ustawa ograniczająca dostęp Chin do chipów AI weszła w życie; Nvidia, Intel i Micron tracą przed sesją po około 3%. Niepewność zwiększyły amerykańskie naloty na cele wojskowe na Kubie (Trading Economics).",
    "Indeks dolara wzrósł o około 0,3% do 106,4 przy popycie na bezpieczne aktywa po ataku na Kubę. EUR/USD 1,0674, GBP/USD 1,2769, USD/JPY 162,7.",
    "Ropa WTI około 80,9 USD (bez większych zmian) przy kolejnych pożarach tankowców w Cieśninie Ormuz. Złoto -1,3% do około 3 592 USD, blisko 15-miesięcznego minimum; srebro -1,9% do 41,65. Bitcoin około 48 300 USD (Gemini).",
    "Żaden otwarty szkic nie został dziś wyraźnie rozstrzygnięty; DAX jest tuż pod celem szkicu wzrostowego (26 441). Dziś brak ważnych danych z USA; w środę o 20:00 protokół z grudniowego posiedzenia Fed. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the DAX is up about 0.4% at 26,404–26,419, a sixth straight session and a six-week high; it is about 1.3% short of November's record of 26,772. Rheinmetall leads (+3%), while BMW, Mercedes-Benz, Volkswagen and Porsche fall. Volumes are thin with London closed for a holiday.",
    "S&P 500 futures fall about 0.4–0.5%, Nasdaq 100 futures about 0.8–1%. Trump let the law limiting China's access to AI chips take effect; Nvidia, Intel and Micron drop about 3% each premarket. US airstrikes on military sites in Cuba added to the uncertainty (Trading Economics).",
    "The dollar index rose about 0.3% to 106.4 on safe-haven demand after the strike on Cuba. EUR/USD 1.0674, GBP/USD 1.2769, USD/JPY 162.7.",
    "WTI crude around $80.9 (little changed) amid further tanker fires in the Strait of Hormuz. Gold -1.3% to around $3,592, near a 15-month low; silver -1.9% to 41.65. Bitcoin around $48,300 (Gemini).",
    "No open draft was clearly decided today; the DAX is just below the target of its bullish draft (26,441). No major US data today; on Wednesday at 20:00 Warsaw time, the minutes of the Fed's December meeting. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7430.93, zmiana: 0.0, tydzien: 1.11, notka: "Czwartkowe zamknięcie (CNBC); kontrakty około -0,5%. Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Thursday's close (CNBC); futures about -0.5%. Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 28003.5, zmiana: 0.0, tydzien: 0.38, notka: "Czwartkowe zamknięcie (CNBC); kontrakty około -0,8%. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Thursday's close (CNBC); futures about -0.8%. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3592, zmiana: -1.22, tydzien: -0.73, notka: "Trading Economics. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0674, zmiana: -0.21, tydzien: -0.22, notka: "Trading Economics. Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Trading Economics. Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2769, zmiana: -0.23, tydzien: -0.02, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 162.74, zmiana: 0.51, tydzien: 0.67, notka: "Trading Economics. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Trading Economics. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 41.65, zmiana: -1.89, tydzien: -1.01, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.123, zmiana: 0.0, tydzien: -0.27, notka: "Ostatnie zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Latest close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.9, zmiana: -0.04, tydzien: -1.27, notka: "Trading Economics (CFD). Szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Trading Economics (CFD). Bearish draft: target 78.59, invalidation 82.73.", zrodlo: 3 },
    dax: { kurs: 26419.1, zmiana: 0.43, tydzien: 2.45, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 441 (cena tuż pod nim), unieważnienie 25 620.", notka_en: "Trading Economics, intraday. Bullish draft: target 26,441 (price just below it), invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 48289, zmiana: -1.95, tydzien: 7.32, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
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
