// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-01T13:55:00+01:00",
  stanNa_en: "Tuesday, 1 Dec 2026 (before the US session)",
  stanNa: "wtorek, 1 gru 2026 (przed sesją w USA)",
  naglowek_en: "US futures rise for a third session: Nasdaq 100 more than +1%. The DAX +0.7% to 25,562, gold +1.1% to $3,668, silver +3% to 44.3. The Nasdaq 100 closed Monday above 27,019, so the bearish draft was settled as a miss; the new draft is bullish. ISM manufacturing at 16:00.",
  naglowek: "Kontrakty w USA rosną trzecią sesję: Nasdaq 100 ponad +1%. DAX +0,7% do 25 562, złoto +1,1% do 3 668 USD, srebro +3% do 44,3. Nasdaq 100 zamknął poniedziałek nad 27 019, więc szkic spadkowy rozliczono jako nietrafiony; nowy szkic jest wzrostowy. O 16:00 ISM przemysł.",
  punkty: [
    "Nikkei zamknął sesję wzrostem o 0,6% do 60 425 pkt, czwarty dzień z rzędu na fali odbicia spółek AI; aktywność w japońskim przemyśle w listopadzie rosła szybciej. ASX 200 +0,8%, natomiast giełdy w Chinach (-0,6%) i Hongkongu (-0,6%) traciły.",
    "Według Trading Economics kontrakty w USA rosną trzecią sesję z rzędu dzięki spółkom infrastruktury AI: S&P 500 około +0,7%, Nasdaq 100 ponad +1%. DAX zyskuje 0,7% do 25 562, prowadzony przez banki i technologie; poniedziałek zakończył na 25 374 (CNBC).",
    "Indeks dolara cofa się o 0,2% do 104,2, ale pozostaje blisko najwyższego poziomu od początku 2025. EUR/USD 1,0918, GBP/USD 1,3067, USD/JPY 159,79.",
    "Złoto +1,1% do 3 668 USD przed danymi z rynku pracy, srebro +3,2% do 44,3. Ropa WTI +1,9% do 83,9 USD na napięciach na Bliskim Wschodzie. Bitcoin około 60 300 USD.",
    "Świeca CNBC potwierdziła poniedziałkowe zamknięcie Nasdaq 100 na 27 065,40, powyżej poziomu unieważnienia 27 018,90: szkic spadkowy rozliczono jako nietrafiony (107 rozliczonych, 57 trafionych). Nowy szkic jest wzrostowy z celem 27 749. Srebro w poniedziałek dotarło do 44,98, tuż pod celem 45. O 16:00 ISM przemysł (konsensus 55, poprzednio 55,5)."
  ],
  punkty_en: [
    "The Nikkei closed 0.6% higher at 60,425, a fourth straight gain on the AI rebound; Japanese manufacturing activity grew faster in November. The ASX 200 +0.8%, while China (-0.6%) and Hong Kong (-0.6%) fell.",
    "According to Trading Economics US futures rise for a third straight session on AI infrastructure stocks: S&P 500 about +0.7%, Nasdaq 100 more than +1%. The DAX gains 0.7% to 25,562, led by banks and tech; it ended Monday at 25,374 (CNBC).",
    "The dollar index eases 0.2% to 104.2 but stays near its highest since early 2025. EUR/USD 1.0918, GBP/USD 1.3067, USD/JPY 159.79.",
    "Gold +1.1% to $3,668 ahead of labour data, silver +3.2% to 44.3. WTI crude +1.9% to $83.9 on Middle East tensions. Bitcoin around $60,300.",
    "The CNBC candle confirmed Monday's Nasdaq 100 close at 27,065.40, above the 27,018.90 invalidation level: the bearish draft was settled as a miss (107 settled, 57 hits). The new draft is bullish with a 27,749 target. Silver reached 44.98 on Monday, just below its 45 target. ISM manufacturing at 16:00 (consensus 55, previously 55.5)."
  ],
  instrumenty: {
    sp500: { kurs: 7384, zmiana: 0.53, tydzien: 2.54, notka: "CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 7 416, unieważnienie 7 153.", notka_en: "Pre-market CFD (Trading Economics). Bullish draft: target 7,416, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27257, zmiana: 0.71, tydzien: 3.98, notka: "Nasdaq 100, CFD przed sesją (Trading Economics). Nowy szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Nasdaq 100, pre-market CFD (Trading Economics). New bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3668.47, zmiana: 1.09, tydzien: 3.17, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0918, zmiana: 0.26, tydzien: -0.42, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3067, zmiana: 0.18, tydzien: -0.35, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 159.79, zmiana: 0.18, tydzien: 0.34, notka: "Szkic neutralny: kurs w zakresie 157,21–160.", notka_en: "Neutral draft: the rate is within the 157.21–160 range.", zrodlo: 2 },
    xagusd: { kurs: 44.33, zmiana: 3.15, tydzien: 8.36, notka: "Szkic wzrostowy: cel 45 tuż nad ceną (poniedziałkowe maksimum 44,98), unieważnienie 40,77.", notka_en: "Bullish draft: $45 target just above the price (Monday's high 44.98), invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0794, zmiana: 0.0, tydzien: 0.42, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0092, unieważnienie 4,0864.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0092, invalidation 4.0864.", zrodlo: 5 },
    wti: { kurs: 83.94, zmiana: 1.87, tydzien: 2.3, notka: "Najbliższy kontrakt. Znów nad 83,95, poziomem unieważnienia szkicu spadkowego; liczy się zamknięcie.", notka_en: "Front-month contract. Above 83.95 again, the bearish draft's invalidation level; the close is what counts.", zrodlo: 3 },
    dax: { kurs: 25562, zmiana: 0.74, tydzien: 2.18, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Trading Economics, during the session. Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 60258, zmiana: 2.47, tydzien: 0.87, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Wt 1 gru", wydarzenia: ["USA: ISM przemysł (16:00)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Rises Ahead of Key US Employment Data (1 gru 2026)", nazwa_en: "Trading Economics: Gold Rises Ahead of Key US Employment Data (1 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Futures Rebound Further (1 gru 2026)", nazwa_en: "Trading Economics: US Futures Rebound Further (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Strengthens on Hawkish Fed Expectations (1 gru 2026)", nazwa_en: "Trading Economics: Dollar Strengthens on Hawkish Fed Expectations (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Rises on Persistent Middle East Tensions (1 gru 2026)", nazwa_en: "Trading Economics: Oil Rises on Persistent Middle East Tensions (1 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei (1 gru 2026)", nazwa_en: "Trading Economics: Nikkei (1 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX Starts December on a Positive Note (1 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX Starts December on a Positive Note (1 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (1 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (1 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: ISM przemysł w USA (listopad 2026)", nazwa_en: "Trading Economics: US ISM manufacturing (November 2026)", url: "https://tradingeconomics.com/united-states/business-confidence" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
