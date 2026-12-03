// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-03T22:35:00+01:00",
  stanNa_en: "Thursday, 3 Dec 2026 (after the close)",
  stanNa: "czwartek, 3 gru 2026 (po zamknięciu)",
  naglowek_en: "Bitcoin plunged intraday to $50,100, its lowest in over a year, now around 54,200. Gold +2.1% to $3,738, silver +3.4% to 46. Strong US data: ISM services 55.8, jobless claims 181K; the dollar at 105. Nasdaq 100 +0.9%, WTI crude -3.2% to $84.3.",
  naglowek: "Bitcoin runął w ciągu dnia do 50 100 USD, najniżej od ponad roku, teraz około 54 200. Złoto +2,1% do 3 738 USD, srebro +3,4% do 46. Mocne dane z USA: ISM usługi 55,8, wnioski o zasiłek 181 tys.; dolar 105. Nasdaq 100 +0,9%, ropa WTI -3,2% do 84,3 USD.",
  punkty: [
    "Według Trading Economics S&P 500 zamknął się blisko zera (około 7 410), a Nasdaq 100 zyskał 0,9% do 27 632 dzięki spółkom cyberbezpieczeństwa i producentom chipów; banki traciły na obawach o bezpieczeństwo szyfrowania. DAX zamknął się na 25 815 (+0,05%).",
    "ISM usługi wzrósł w listopadzie do 55,8 (oczekiwano 54,5), najwyżej od 9 miesięcy, choć zatrudnienie spadło do 48,9. Wnioski o zasiłek dla bezrobotnych spadły do 181 tys. (konsensus 195 tys.), najniżej od 57 lat.",
    "Indeks dolara wzrósł piątą sesję z rzędu do 105, najwyżej od marca 2025; rynek wycenia podwyżkę stóp Fed o 25 pb w przyszłym tygodniu. EUR/USD 1,0816, GBP/USD 1,2968, USD/JPY 160,85.",
    "Bitcoin spadł w ciągu dnia do 50 100 USD (Gemini), po czym odbił do około 54 200; zawirowania na rynku kryptowalut zwiększyły popyt na bezpieczne aktywa. Złoto +2,1% do 3 738 USD, srebro +3,4% do 46, najwyżej od dwóch tygodni. Ropa WTI -3,2% do 84,3 USD po wzroście zapasów w USA.",
    "Złoto (cel 3 723), srebro (cel 45) i nowy szkic spadkowy dla bitcoina (cel 55 111) przekroczyły cele; rozliczymy je rano po świecach CNBC i Coinbase. GBP/USD 1,2968 tuż nad celem 1,2965. Jutro o 14:30 raport z rynku pracy (konsensus +90 tys., stopa bezrobocia 4,1%)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 closed near flat (about 7,410), and the Nasdaq 100 gained 0.9% to 27,632 on cybersecurity and chip stocks; banks fell on encryption security worries. The DAX closed at 25,815 (+0.05%).",
    "ISM services rose to 55.8 in November (54.5 expected), a 9-month high, although employment fell to 48.9. Initial jobless claims fell to 181K (consensus 195K), a 57-year low.",
    "The dollar index rose for a fifth session to 105, its highest since March 2025; markets price a 25bp Fed hike next week. EUR/USD 1.0816, GBP/USD 1.2968, USD/JPY 160.85.",
    "Bitcoin fell intraday to $50,100 (Gemini) before rebounding to about 54,200; crypto turmoil lifted safe-haven demand. Gold +2.1% to $3,738, silver +3.4% to 46, a two-week high. WTI crude -3.2% to $84.3 after a US inventory build.",
    "Gold (target 3,723), silver (target 45) and the new bearish bitcoin draft (target 55,111) moved past their targets; we will settle them in the morning after the CNBC and Coinbase candles. GBP/USD at 1.2968, just above its 1.2965 target. The jobs report tomorrow at 14:30 (consensus +90K, unemployment rate 4.1%)."
  ],
  instrumenty: {
    sp500: { kurs: 7410, zmiana: 0.12, tydzien: 3.16, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 7 516, unieważnienie 7 305.", notka_en: "Close (Trading Economics). Bullish draft: target 7,516, invalidation 7,305.", zrodlo: 1 },
    nasdaq: { kurs: 27632, zmiana: 0.97, tydzien: 6.09, notka: "Nasdaq 100, zamknięcie (Trading Economics). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Nasdaq 100, close (Trading Economics). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3737.69, zmiana: 2.1, tydzien: 4.78, notka: "Powyżej celu 3 723 szkicu wzrostowego; rozliczenie rano po świecy CNBC.", notka_en: "Above the bullish draft's 3,723 target; settlement in the morning after the CNBC candle.", zrodlo: 0 },
    eurusd: { kurs: 1.0816, zmiana: -0.19, tydzien: -1.38, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.2968, zmiana: -0.33, tydzien: -1.08, notka: "Blisko celu 1,2965 szkicu spadkowego; unieważnienie 1,3144.", notka_en: "Close to the bearish draft's 1.2965 target; invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 160.85, zmiana: 0.02, tydzien: 1.0, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 46.01, zmiana: 3.34, tydzien: 6.06, notka: "Powyżej celu 45 szkicu wzrostowego; rozliczenie rano po świecy CNBC.", notka_en: "Above the bullish draft's 45 target; settlement in the morning after the CNBC candle.", zrodlo: 0 },
    usdpln: { kurs: 4.0838, zmiana: 0.0, tydzien: 0.05, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 84.3, zmiana: -3.09, tydzien: 0.74, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25815, zmiana: 0.05, tydzien: 2.38, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Close (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 54220, zmiana: -7.88, tydzien: -10.37, notka: "Gemini. Minimum dnia 50 100, poniżej celu 55 111 szkicu spadkowego; rozliczenie rano po świecy Coinbase.", notka_en: "Gemini. The day's low of 50,100 is below the bearish draft's 55,111 target; settlement in the morning after the Coinbase candle.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Silver Climbs to Two-Week High (3 gru 2026)", nazwa_en: "Trading Economics: Silver Climbs to Two-Week High (3 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Stocks Mixed as Cybersecurity Fears Hit Financials (3 gru 2026)", nazwa_en: "Trading Economics: US Stocks Mixed as Cybersecurity Fears Hit Financials (3 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Rises for 5th Session (3 gru 2026)", nazwa_en: "Trading Economics: Dollar Rises for 5th Session (3 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Crude Oil Prices Extend Losses (3 gru 2026)", nazwa_en: "Trading Economics: Crude Oil Prices Extend Losses (3 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: ISM usługi w USA (listopad 2026)", nazwa_en: "Trading Economics: US ISM services (November 2026)", url: "https://tradingeconomics.com/united-states/non-manufacturing-pmi" },
    { nazwa: "Trading Economics: The DAX Index Closes 0.05% Higher (3 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: The DAX Index Closes 0.05% Higher (3 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (3 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (3 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: wnioski o zasiłek (3 gru 2026) i NFP (kalendarz)", nazwa_en: "Trading Economics: jobless claims (3 Dec 2026) and NFP (calendar)", url: "https://tradingeconomics.com/united-states/non-farm-payrolls" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
