// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-01T22:35:00+01:00",
  stanNa_en: "Tuesday, 1 Dec 2026 (after the close)",
  stanNa: "wtorek, 1 gru 2026 (po zamknięciu)",
  naglowek_en: "Wall Street rises on AI stocks: Nasdaq 100 +1.7% to 27,492, S&P 500 +0.8%. ISM manufacturing 55.4, better than expected. The dollar stronger (USD/JPY 160.9), WTI crude +4.7% to $86.2 after Middle East attacks, gold -0.6%.",
  naglowek: "Wall Street rośnie dzięki spółkom AI: Nasdaq 100 +1,7% do 27 492, S&P 500 +0,8%. ISM przemysł 55,4, lepiej od oczekiwań. Dolar mocniejszy (USD/JPY 160,9), ropa WTI +4,7% do 86,2 USD po atakach na Bliskim Wschodzie, złoto -0,6%.",
  punkty: [
    "Według Trading Economics indeksy w USA zamknęły się wyżej dzięki producentom chipów do infrastruktury AI: S&P 500 +0,8% do 7 405, Nasdaq 100 +1,7% do 27 492. DAX zamknął się wzrostem o 0,7% na 25 557.",
    "ISM przemysł w USA wyniósł w listopadzie 55,4 (konsensus 55, poprzednio 55,5); rosły nowe zamówienia i zatrudnienie, a indeks cen spadł do 70,2, najniżej od stycznia.",
    "Indeks dolara wzrósł do 104,8, najwyżej od marca 2025, przy oczekiwaniach na podwyżkę stóp Fed. EUR/USD 1,0856, GBP/USD 1,3011, USD/JPY 160,86 (+0,8%).",
    "Ropa WTI zyskała 4,7% do 86,2 USD po atakach na Bliskim Wschodzie. Złoto -0,6% do 3 606 USD pod presją dolara i rentowności, srebro 43,15. Bitcoin około 60 250 USD.",
    "Według Trading Economics ropa WTI zamknęła się nad 83,95 (poziom unieważnienia szkicu spadkowego), a USD/JPY nad 160 (górna granica szkicu neutralnego); oba szkice rozliczymy rano po świecach CNBC. W nocy PKB Australii za III kw. (01:30, prognoza 0,5% k/k), w czwartek ISM usługi, w piątek raport z rynku pracy."
  ],
  punkty_en: [
    "According to Trading Economics US indices closed higher on AI-infrastructure chipmakers: S&P 500 +0.8% to 7,405, Nasdaq 100 +1.7% to 27,492. The DAX closed 0.7% higher at 25,557.",
    "US ISM manufacturing came in at 55.4 in November (consensus 55, previously 55.5); new orders and employment rose, and the prices index fell to 70.2, the lowest since January.",
    "The dollar index rose to 104.8, its highest since March 2025, on Fed hike expectations. EUR/USD 1.0856, GBP/USD 1.3011, USD/JPY 160.86 (+0.8%).",
    "WTI crude gained 4.7% to $86.2 after Middle East attacks. Gold -0.6% to $3,606 under pressure from the dollar and yields, silver 43.15. Bitcoin around $60,250.",
    "According to Trading Economics WTI closed above 83.95 (the bearish draft's invalidation level) and USD/JPY above 160 (the neutral draft's upper bound); both drafts will be settled in the morning after the CNBC candles. Overnight Australia's Q3 GDP (01:30, forecast 0.5% q/q), ISM services on Thursday, the jobs report on Friday."
  ],
  instrumenty: {
    sp500: { kurs: 7405, zmiana: 0.82, tydzien: 2.83, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 7 416 tuż nad ceną, unieważnienie 7 153.", notka_en: "Close (Trading Economics). Bullish draft: 7,416 target just above the price, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27492, zmiana: 1.58, tydzien: 4.87, notka: "Nasdaq 100, zamknięcie (Trading Economics). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Nasdaq 100, close (Trading Economics). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3606.05, zmiana: -0.63, tydzien: 1.42, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0856, zmiana: -0.31, tydzien: -0.99, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3011, zmiana: -0.25, tydzien: -0.78, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 160.86, zmiana: 0.85, tydzien: 1.01, notka: "Kurs nad 160, górną granicą szkicu neutralnego; rozliczenie rano po świecy CNBC.", notka_en: "The rate is above 160, the neutral draft's upper bound; settlement in the morning after the CNBC candle.", zrodlo: 2 },
    xagusd: { kurs: 43.15, zmiana: 0.4, tydzien: 5.48, notka: "Szkic wzrostowy: cel 45, unieważnienie 40,77.", notka_en: "Bullish draft: target $45, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0794, zmiana: 0.0, tydzien: 0.42, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0092, unieważnienie 4,0864.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0092, invalidation 4.0864.", zrodlo: 5 },
    wti: { kurs: 86.24, zmiana: 4.66, tydzien: 5.11, notka: "Najbliższy kontrakt. Zamknięcie nad 83,95, poziomem unieważnienia szkicu spadkowego; rozliczenie rano po świecy CNBC.", notka_en: "Front-month contract. Closed above 83.95, the bearish draft's invalidation level; settlement in the morning after the CNBC candle.", zrodlo: 3 },
    dax: { kurs: 25557, zmiana: 0.72, tydzien: 2.16, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Close (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 60255, zmiana: 2.46, tydzien: 0.86, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 2 gru", wydarzenia: ["Australia: PKB za III kw. (01:30)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Prices Remain Under Pressure (1 gru 2026)", nazwa_en: "Trading Economics: Gold Prices Remain Under Pressure (1 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Stocks Rise on Tuesday (1 gru 2026)", nazwa_en: "Trading Economics: US Stocks Rise on Tuesday (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Extends Rally to Start December (1 gru 2026)", nazwa_en: "Trading Economics: Dollar Extends Rally to Start December (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Extends Rebound (1 gru 2026)", nazwa_en: "Trading Economics: Oil Extends Rebound (1 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: PKB Australii (kalendarz)", nazwa_en: "Trading Economics: Australia GDP (calendar)", url: "https://tradingeconomics.com/australia/gdp-growth" },
    { nazwa: "Trading Economics: The DAX Index Closes 0.72% Higher (1 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: The DAX Index Closes 0.72% Higher (1 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (1 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (1 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: US Factory Growth Beats Forecasts: ISM (1 gru 2026)", nazwa_en: "Trading Economics: US Factory Growth Beats Forecasts: ISM (1 Dec 2026)", url: "https://tradingeconomics.com/united-states/business-confidence" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
