// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-16T13:55:00+01:00",
  stanNa_en: "Wednesday, 16 Dec 2026 (before the US session)",
  stanNa: "środa, 16 gru 2026 (przed sesją w USA)",
  naglowek_en: "DAX -0.6–0.8% to around 25,000 after a weaker German PMI; the ECB decides tomorrow. The dollar +0.5% to 106.3, GBP/USD -0.6% after lower UK inflation. WTI crude +1.6–1.9%, gold -1.2%.",
  naglowek: "DAX -0,6–0,8% do około 25 000 po słabszym PMI w Niemczech; jutro decyzja EBC. Dolar +0,5% do 106,3, GBP/USD -0,6% po niższej inflacji w Wielkiej Brytanii. Ropa WTI +1,6–1,9%, złoto -1,2%.",
  punkty: [
    "DAX traci około 0,6–0,8% do około 24 950–25 000 pkt (Trading Economics). Wstępny PMI za grudzień pokazał większe od oczekiwań spowolnienie w niemieckim sektorze prywatnym, a rynek oczekuje jutro podwyżki stóp EBC. Rano Nikkei stracił około 0,3% po słabym eksporcie Japonii.",
    "We wtorek S&P 500 zamknął się na 6 893,46 (-1,3%), a Nasdaq 100 na 25 728,5 (-0,9%) według świec CNBC, po wyższej od oczekiwań bazowej inflacji PPI i spadku Nvidii po nowych ograniczeniach eksportu. DAX zamknął się na 25 141,8 (-0,9%).",
    "Indeks dolara rośnie o 0,5% do 106,29, blisko najwyższego poziomu od marca 2025 r. Inflacja CPI w Wielkiej Brytanii wyniosła w listopadzie 3,6% r/r (konsensus 3,7%), a bazowa 2,8%, co osłabiło funta. EUR/USD 1,0708, GBP/USD 1,2763, USD/JPY 162,04.",
    "Ropa WTI zyskuje 1,6–1,9% do około 77,4 USD, bo poprawia się przepływ ropy przez Cieśninę Ormuz. Złoto traci 1,2% do około 3 660 USD, a srebro 1,1% do 42,30. Bitcoin około 44 100 USD (Gemini).",
    "Rano rozliczyliśmy dwa szkice (S&P 500 trafiony, USD/JPY bez rozstrzygnięcia). EUR/USD i GBP/USD są pod poziomami unieważnienia szkiców wzrostowych, a DAX blisko celu 24 891 szkicu spadkowego; rozliczenie na świecach dziennych."
  ],
  punkty_en: [
    "The DAX loses about 0.6–0.8% to around 24,950–25,000 (Trading Economics). The flash December PMI showed a sharper-than-expected slowdown in German private-sector activity, and markets expect an ECB rate hike tomorrow. Earlier the Nikkei lost about 0.3% after weak Japanese exports.",
    "On Tuesday the S&P 500 closed at 6,893.46 (-1.3%) and the Nasdaq 100 at 25,728.5 (-0.9%) per CNBC candles, after hotter-than-expected core PPI inflation and a fall in Nvidia on new export curbs. The DAX closed at 25,141.8 (-0.9%).",
    "The dollar index rises 0.5% to 106.29, near its highest since March 2025. UK CPI inflation was 3.6% y/y in November (consensus 3.7%), with core at 2.8%, which weakened the pound. EUR/USD 1.0708, GBP/USD 1.2763, USD/JPY 162.04.",
    "WTI crude gains 1.6–1.9% to around $77.4 as crude flows through the Strait of Hormuz improve. Gold loses 1.2% to around $3,660, and silver 1.1% to 42.30. Bitcoin around $44,100 (Gemini).",
    "This morning we settled two drafts (S&P 500 a hit, USD/JPY without a resolution). EUR/USD and GBP/USD are below the invalidation levels of their bullish drafts, and the DAX is near the 24,891 target of its bearish draft; settlement uses daily candles."
  ],
  instrumenty: {
    sp500: { kurs: 6893.46, zmiana: 0.0, tydzien: -5.01, notka: "Wtorkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 7 025, unieważnienie 6 883.", notka_en: "Tuesday's close (CNBC). New bullish draft: target 7,025, invalidation 6,883.", zrodlo: 1 },
    nasdaq: { kurs: 25728.5, zmiana: 0.0, tydzien: -3.61, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3659.5, zmiana: -1.18, tydzien: -2.63, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0708, zmiana: -0.5, tydzien: -1.43, notka: "Szkic wzrostowy: cel 1,0849, unieważnienie 1,0736 (cena pod nim).", notka_en: "Bullish draft: target 1.0849, invalidation 1.0736 (price below it).", zrodlo: 2 },
    gbpusd: { kurs: 1.2763, zmiana: -0.62, tydzien: -1.92, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim).", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 162.04, zmiana: 0.15, tydzien: 0.8, notka: "Nowy szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "New bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.3, zmiana: -1.09, tydzien: -6.09, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1413, zmiana: 0.0, tydzien: 1.05, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.4, zmiana: 1.74, tydzien: -5.94, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). Bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 24998, zmiana: -0.57, tydzien: -2.95, notka: "Trading Economics, w trakcie sesji (24 950–25 000). Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Trading Economics, during the session (24,950–25,000). Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 8 },
    btcusd: { kurs: 44122, zmiana: -0.26, tydzien: -6.69, notka: "Gemini. Szkic spadkowy: cel 42 884, unieważnienie 48 002.", notka_en: "Gemini. Bearish draft: target 42,884, invalidation 48,002.", zrodlo: 6 }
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
    { nazwa: "Trading Economics: DAX (16 gru 2026)", nazwa_en: "Trading Economics: DAX (16 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w USA (15 gru 2026)", nazwa_en: "Trading Economics: US stock market (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" }
  ]
};
