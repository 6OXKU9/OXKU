// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-16T07:55:00+01:00",
  stanNa_en: "Wednesday, 16 Dec 2026 (morning, before the European session)",
  stanNa: "środa, 16 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "Nikkei -0.3% after weak Japanese exports; the dollar +0.3% to 106.0. Two drafts settled: S&P 500 a hit, USD/JPY without a resolution. UK CPI inflation at 8:00 (consensus 3.7%).",
  naglowek: "Nikkei -0,3% po słabym eksporcie Japonii; dolar +0,3% do 106,0. Rozliczono dwa szkice: S&P 500 trafiony, USD/JPY bez rozstrzygnięcia. O 8:00 inflacja CPI w Wielkiej Brytanii (konsensus 3,7%).",
  punkty: [
    "W Tokio Nikkei 225 stracił około 0,3% do około 58 050 pkt (Trading Economics). Ciążyła wyprzedaż spółek związanych z AI na obawach o wyższe stopy oraz słaby eksport Japonii w listopadzie; deficyt handlowy był według Trading Economics największy od stycznia 2025 r.",
    "We wtorek S&P 500 zamknął się na 6 893,46 (-1,3%), a Nasdaq 100 na 25 728,5 (-0,9%) według świec CNBC, po wyższej od oczekiwań bazowej inflacji PPI i spadku Nvidii po nowych ograniczeniach eksportu. DAX zamknął się na 25 141,8 (-0,9%).",
    "Indeks dolara rośnie o 0,3% do 106,04 na oczekiwaniach dalszych podwyżek stóp Fed. EUR/USD 1,0739, GBP/USD 1,2814, USD/JPY 162,00. O 8:00 Wielka Brytania podaje inflację CPI za listopad (poprzednio 3,6%, konsensus 3,7%).",
    "Złoto około 3 681 USD (-0,6%), srebro 42,32 (-1,0%). Ropa WTI zyskuje 0,5% do 76,45 USD, bo poprawia się przepływ ropy przez Cieśninę Ormuz. Bitcoin około 44 400 USD (Gemini).",
    "Na świecach z 15 grudnia rozliczyliśmy dwa szkice: spadkowy na S&P 500 trafiony (spadek do 6 893,32), a wzrostowy na USD/JPY minął po 10 sesjach bez rozstrzygnięcia. Dla obu instrumentów są nowe szkice."
  ],
  punkty_en: [
    "In Tokyo the Nikkei 225 lost about 0.3% to around 58,050 (Trading Economics). AI-linked selling on higher-rate worries and weak Japanese exports in November weighed; according to Trading Economics the trade deficit was the largest since January 2025.",
    "On Tuesday the S&P 500 closed at 6,893.46 (-1.3%) and the Nasdaq 100 at 25,728.5 (-0.9%) per CNBC candles, after hotter-than-expected core PPI inflation and a fall in Nvidia on new export curbs. The DAX closed at 25,141.8 (-0.9%).",
    "The dollar index rises 0.3% to 106.04 on expectations of more Fed hikes. EUR/USD 1.0739, GBP/USD 1.2814, USD/JPY 162.00. At 8:00 Warsaw time the UK publishes November CPI inflation (previous 3.6%, consensus 3.7%).",
    "Gold around $3,681 (-0.6%), silver 42.32 (-1.0%). WTI crude gains 0.5% to $76.45 as crude flows through the Strait of Hormuz improve. Bitcoin around $44,400 (Gemini).",
    "On the 15 December candles we settled two drafts: the bearish S&P 500 draft was a hit (a fall to 6,893.32), and the bullish USD/JPY draft expired after 10 sessions without a resolution. Both instruments have new drafts."
  ],
  instrumenty: {
    sp500: { kurs: 6893.46, zmiana: 0.0, tydzien: -5.01, notka: "Wtorkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 7 025, unieważnienie 6 883.", notka_en: "Tuesday's close (CNBC). New bullish draft: target 7,025, invalidation 6,883.", zrodlo: 1 },
    nasdaq: { kurs: 25728.5, zmiana: 0.0, tydzien: -3.61, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3681, zmiana: -0.6, tydzien: -2.05, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0739, zmiana: -0.21, tydzien: -1.14, notka: "Szkic wzrostowy: cel 1,0849, unieważnienie 1,0736 (cena przy nim).", notka_en: "Bullish draft: target 1.0849, invalidation 1.0736 (price at it).", zrodlo: 2 },
    gbpusd: { kurs: 1.2814, zmiana: -0.22, tydzien: -1.53, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim).", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 162.0, zmiana: 0.12, tydzien: 0.78, notka: "Nowy szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "New bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.32, zmiana: -1.05, tydzien: -6.05, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1413, zmiana: 0.0, tydzien: 1.05, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 76.45, zmiana: 0.49, tydzien: -7.1, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). Bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25141.8, zmiana: 0.0, tydzien: -2.4, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 5 },
    btcusd: { kurs: 44408, zmiana: 0.38, tydzien: -6.08, notka: "Gemini. Szkic spadkowy: cel 42 884, unieważnienie 48 002.", notka_en: "Gemini. Bearish draft: target 42,884, invalidation 48,002.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w Japonii (16 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (16 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (16 gru 2026)", nazwa_en: "Trading Economics: US dollar (16 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (16 gru 2026)", nazwa_en: "Trading Economics: crude oil, gold and silver (16 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: inflacja CPI w Wielkiej Brytanii (kalendarz)", nazwa_en: "Trading Economics: UK CPI inflation (calendar)", url: "https://tradingeconomics.com/united-kingdom/inflation-cpi" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (16 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (16 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: inflacja PPI w USA (15 gru 2026)", nazwa_en: "Trading Economics: US PPI inflation (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: DAX (15 gru 2026)", nazwa_en: "Trading Economics: DAX (15 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w USA (15 gru 2026)", nazwa_en: "Trading Economics: US stock market (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" }
  ]
};
