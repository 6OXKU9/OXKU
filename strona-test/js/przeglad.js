// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-21T07:58:00+01:00",
  stanNa_en: "Monday, 21 Dec 2026 (morning, before the European session)",
  stanNa: "poniedziałek, 21 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "The Nikkei +1.6% to around 61,450, a third session of gains, on AI optimism. China held its LPR rates (3.0% and 3.5%). The dollar is steady near its highest since February 2025, WTI crude around $80.9 amid tensions around Iran. On Wednesday at 14:30 Warsaw time, the final US GDP and PCE inflation.",
  naglowek: "Nikkei +1,6% do około 61 450 pkt, trzecia sesja wzrostów, na fali optymizmu wokół AI. Chiny utrzymały stopy LPR (3,0% i 3,5%). Dolar stabilny blisko najwyżej od lutego 2025 r., ropa WTI około 80,9 USD przy napięciach wokół Iranu. W środę o 14:30 finalny PKB i inflacja PCE w USA.",
  punkty: [
    "Nikkei 225 wzrósł o około 1,6% do około 61 450 pkt, trzecią sesję z rzędu, po piątkowych wzrostach na Wall Street. SoftBank zyskał ponad 7%, rosły też spółki półprzewodnikowe i banki (Trading Economics).",
    "Ludowy Bank Chin utrzymał stopy LPR na rekordowo niskich poziomach: 1-roczną 3,0% i 5-letnią 3,5%, zgodnie z oczekiwaniami, 19. miesiąc z rzędu.",
    "Indeks dolara około 106,3 (bez większych zmian) utrzymuje się blisko najwyższego poziomu od lutego 2025 r.; rynek wycenia około 84% szans na podwyżkę stóp Fed w styczniu. EUR/USD 1,0682, GBP/USD 1,2777, USD/JPY 161,9.",
    "Ropa WTI około 80,9 USD (+0,2–0,3%) po zaostrzeniu ataków Iranu na statki i ataku Huti na saudyjski port Dżazan. Złoto stabilne około 3 656 USD po spadkach z ubiegłego tygodnia, srebro 42,93. Bitcoin około 45 900 USD (Gemini).",
    "Rozliczenia szkiców: trafione S&P 500 i Nasdaq 100 (wzrostowe), nietrafione DAX i bitcoin (spadkowe), złoto bez rozstrzygnięcia po 10 sesjach. Dodano nowe szkice dla tych instrumentów. W tym tygodniu najważniejsze są środowe dane z USA o 14:30: finalny PKB za III kwartał (konsensus 4,3%) i bazowa inflacja PCE (konsensus 3,3%). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Nikkei 225 rose about 1.6% to around 61,450, a third straight session, after Friday's Wall Street gains. SoftBank gained more than 7%, and chipmakers and banks also rose (Trading Economics).",
    "The People's Bank of China held its LPR rates at record lows: the 1-year at 3.0% and the 5-year at 3.5%, as expected, for the 19th month in a row.",
    "The dollar index around 106.3 (little changed) stays near its highest since February 2025; markets price about an 84% chance of a Fed hike in January. EUR/USD 1.0682, GBP/USD 1.2777, USD/JPY 161.9.",
    "WTI crude around $80.9 (+0.2–0.3%) after Iran stepped up attacks on ships and the Houthis targeted Saudi Arabia's Jazan port. Gold steady around $3,656 after last week's losses, silver 42.93. Bitcoin around $45,900 (Gemini).",
    "Draft settlements: hits for the S&P 500 and Nasdaq 100 (bullish), misses for the DAX and bitcoin (bearish), and gold without a resolution after 10 sessions. New drafts were added for these instruments. This week the key US data come on Wednesday at 14:30 Warsaw time: the final Q3 GDP (consensus 4.3%) and core PCE inflation (consensus 3.3%). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7301.33, zmiana: 0.0, tydzien: 4.53, notka: "Piątkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Friday's close (CNBC). New bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27826.8, zmiana: 0.0, tydzien: 7.23, notka: "Piątkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Friday's close (CNBC). New bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3656.1, zmiana: -0.03, tydzien: -0.26, notka: "Trading Economics, rano. Nowy szkic spadkowy: cel 3 614, unieważnienie 3 712.", notka_en: "Trading Economics, morning. New bearish draft: target 3,614, invalidation 3,712.", zrodlo: 1 },
    eurusd: { kurs: 1.0682, zmiana: 0.16, tydzien: -0.55, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2777, zmiana: 0.05, tydzien: -0.54, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.89, zmiana: 0.07, tydzien: 0.04, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.93, zmiana: 0.1, tydzien: 2.38, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 1 },
    usdpln: { kurs: 4.1464, zmiana: 0.0, tydzien: -0.16, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 80.86, zmiana: -0.48, tydzien: 4.31, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). Bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25464.9, zmiana: 0.0, tydzien: 0.42, notka: "Piątkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 25 952, unieważnienie 25 156.", notka_en: "Friday's close (CNBC). New bullish draft: target 25,952, invalidation 25,156.", zrodlo: 8 },
    btcusd: { kurs: 45877, zmiana: -1.13, tydzien: 0.38, notka: "Gemini. Nowy szkic spadkowy: cel 43 774, unieważnienie 47 438.", notka_en: "Gemini. New bearish draft: target 43,774, invalidation 47,438.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (21 gru 2026)", nazwa_en: "Trading Economics: gold and silver (21 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Chinach (LPR, 21 gru 2026)", nazwa_en: "Trading Economics: China interest rate (LPR, 21 Dec 2026)", url: "https://tradingeconomics.com/china/interest-rate" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (17 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (17 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
