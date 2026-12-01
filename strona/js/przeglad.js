// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-01T07:55:00+01:00",
  stanNa_en: "Tuesday, 1 Dec 2026 (before the European session)",
  stanNa: "wtorek, 1 gru 2026 (przed sesją w Europie)",
  naglowek_en: "The Nikkei +0.6% to 60,425, a fourth straight gain; China and Hong Kong lower. US futures edge higher ahead of Nvidia's CEO testifying to Congress. WTI crude +2% to $84 after attacks on vessels in the Strait of Hormuz. ISM manufacturing at 16:00 today.",
  naglowek: "Nikkei +0,6% do 60 425, czwarta wzrostowa sesja; w Chinach i Hongkongu spadki. Kontrakty w USA lekko w górę przed wystąpieniem szefa Nvidii w Kongresie. Ropa WTI +2% do 84 USD po atakach na statki w cieśninie Ormuz. Dziś o 16:00 ISM przemysł.",
  punkty: [
    "Nikkei zamknął sesję wzrostem o 0,6% do 60 425 pkt, czwarty dzień z rzędu na fali odbicia spółek AI; aktywność w japońskim przemyśle w listopadzie rosła szybciej. ASX 200 +0,8%, natomiast giełdy w Chinach (-0,6%) i Hongkongu (-0,6%) traciły.",
    "Według Trading Economics kontrakty w USA lekko rosną przed wystąpieniem Jensena Huanga w Kongresie. W poniedziałek S&P 500 zyskał 0,6% do 7 348, a Nasdaq 100 1,3% do 27 027. DAX zakończył poniedziałek spadkiem o 0,1% do 25 411, a listopad stratą około 1,8%; w CFD przed otwarciem około 25 480.",
    "Indeks dolara przy 104,4, blisko najwyższego poziomu od początku 2025; rynek wycenia około 92% szans na podwyżkę stóp Fed o 25 pb w przyszłym tygodniu. EUR/USD 1,0889, GBP/USD 1,3049, USD/JPY 159,89.",
    "Ropa WTI rośnie o 2% do 84,0 USD po dwóch spadkowych sesjach, po doniesieniach o atakach na statki w cieśninie Ormuz. Złoto 3 633 USD (+0,2%), srebro 43,55 (+1,3%). Bitcoin około 60 300 USD.",
    "Świece CNBC z poniedziałku nie są jeszcze w danych do wykresów, więc rozliczenie Nasdaq (zamknięcie według Trading Economics tuż nad 27 019, poziomem unieważnienia szkicu spadkowego) przesuwa się na kolejną aktualizację. Ropa WTI znów nad 83,95. Dziś o 16:00 ISM przemysł (konsensus 55, poprzednio 55,5), w czwartek ISM usługi, w piątek raport z rynku pracy."
  ],
  punkty_en: [
    "The Nikkei closed 0.6% higher at 60,425, a fourth straight gain on the AI rebound; Japanese manufacturing activity grew faster in November. The ASX 200 +0.8%, while China (-0.6%) and Hong Kong (-0.6%) fell.",
    "According to Trading Economics US futures edge higher ahead of Jensen Huang's congressional appearance. On Monday the S&P 500 gained 0.6% to 7,348 and the Nasdaq 100 1.3% to 27,027. The DAX ended Monday 0.1% lower at 25,411 and November down about 1.8%; around 25,480 in pre-open CFD quotes.",
    "The dollar index near 104.4, close to its highest since early 2025; markets price about a 92% chance of a 25bp Fed hike next week. EUR/USD 1.0889, GBP/USD 1.3049, USD/JPY 159.89.",
    "WTI crude rises 2% to $84.0 after two down sessions, on reports of attacks on vessels in the Strait of Hormuz. Gold $3,633 (+0.2%), silver 43.55 (+1.3%). Bitcoin around $60,300.",
    "Monday's CNBC candles are not yet in the chart data, so the Nasdaq settlement (Trading Economics close just above 27,019, the bearish draft's invalidation level) moves to the next update. WTI is above 83.95 again. ISM manufacturing at 16:00 today (consensus 55, previously 55.5), ISM services on Thursday, the jobs report on Friday."
  ],
  instrumenty: {
    sp500: { kurs: 7344, zmiana: -0.05, tydzien: 1.98, notka: "CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 7 416, unieważnienie 7 153.", notka_en: "Pre-market CFD (Trading Economics). Bullish draft: target 7,416, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27027, zmiana: 0.0, tydzien: 3.1, notka: "Nasdaq 100, CFD (Trading Economics). Poniedziałkowe zamknięcie tuż nad 27 019, poziomem unieważnienia szkicu spadkowego; rozliczenie po świecy CNBC.", notka_en: "Nasdaq 100, CFD (Trading Economics). Monday's close just above 27,019, the bearish draft's invalidation level; settlement after the CNBC candle.", zrodlo: 1 },
    xauusd: { kurs: 3633.39, zmiana: 0.12, tydzien: 2.19, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0889, zmiana: -0.01, tydzien: -0.68, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3049, zmiana: 0.05, tydzien: -0.49, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 159.89, zmiana: 0.24, tydzien: 0.4, notka: "Szkic neutralny: kurs w zakresie 157,21–160.", notka_en: "Neutral draft: the rate is within the 157.21–160 range.", zrodlo: 2 },
    xagusd: { kurs: 43.55, zmiana: 1.16, tydzien: 6.45, notka: "Szkic wzrostowy: cel 45, unieważnienie 40,77.", notka_en: "Bullish draft: target $45, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0794, zmiana: 0.0, tydzien: 0.42, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0092, unieważnienie 4,0864.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0092, invalidation 4.0864.", zrodlo: 5 },
    wti: { kurs: 84.05, zmiana: 1.76, tydzien: 2.44, notka: "Najbliższy kontrakt. Znów nad 83,95, poziomem unieważnienia szkicu spadkowego; liczy się zamknięcie.", notka_en: "Front-month contract. Above 83.95 again, the bearish draft's invalidation level; the close is what counts.", zrodlo: 3 },
    dax: { kurs: 25479, zmiana: 0.27, tydzien: 1.84, notka: "CFD przed otwarciem (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Pre-open CFD (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 60258, zmiana: 2.47, tydzien: 0.87, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Wt 1 gru", wydarzenia: ["USA: ISM przemysł (16:00)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto i srebro (1 gru 2026)", nazwa_en: "Trading Economics: gold and silver (1 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: kontrakty w USA (1 gru 2026)", nazwa_en: "Trading Economics: US futures (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar (1 gru 2026)", nazwa_en: "Trading Economics: dollar (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa rośnie po atakach w cieśninie Ormuz (1 gru 2026)", nazwa_en: "Trading Economics: oil rises after Hormuz attacks (1 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei (1 gru 2026)", nazwa_en: "Trading Economics: Nikkei (1 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX (1 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX (1 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (1 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (1 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: ISM przemysł w USA (listopad 2026)", nazwa_en: "Trading Economics: US ISM manufacturing (November 2026)", url: "https://tradingeconomics.com/united-states/business-confidence" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
