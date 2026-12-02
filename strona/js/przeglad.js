// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-02T13:55:00+01:00",
  stanNa_en: "Wednesday, 2 Dec 2026 (before the US session)",
  stanNa: "środa, 2 gru 2026 (przed sesją w USA)",
  naglowek_en: "Nasdaq 100 futures lose about 1% after Nvidia's CEO testified to Congress. The DAX +0.65% to 25,724. USD/JPY 161.4, WTI crude $87.9, gold +0.9% to $3,639. Australia's GDP weaker than expected. ADP data at 14:15.",
  naglowek: "Kontrakty na Nasdaq 100 tracą około 1% po wystąpieniu szefa Nvidii w Kongresie. DAX +0,65% do 25 724. USD/JPY 161,4, ropa WTI 87,9 USD, złoto +0,9% do 3 639 USD. PKB Australii słabszy od oczekiwań. O 14:15 dane ADP.",
  punkty: [
    "PKB Australii wzrósł w III kw. o 0,3% k/k (oczekiwano 0,5%), a w ujęciu rocznym tempo spadło do 1,9%. Nikkei zamknął się wzrostem o 0,44% do około 60 623 pkt.",
    "Według Trading Economics kontrakty na Nasdaq 100 tracą około 1% po wystąpieniu Jensena Huanga w Kongresie, które zwiększyło niepewność wokół sektora AI. DAX rośnie drugi dzień, o 0,65% do 25 724, dzięki spółkom przemysłowym.",
    "Indeks dolara bez zmian przy 104,8 po trzech wzrostowych sesjach. EUR/USD 1,0862, GBP/USD 1,3026, USD/JPY 161,38 (+0,3%).",
    "Ropa WTI rośnie o 1,7% do 87,9 USD po kolejnych atakach na tankowce w cieśninie Ormuz. Złoto +0,9% do 3 639 USD, srebro +1,5% do 43,85. Bitcoin około 59 800 USD.",
    "Żaden poziom otwartych szkiców nie został dziś wyraźnie przebity. O 14:15 dane ADP o zatrudnieniu (konsensus 80 tys., poprzednio 86 tys.), jutro ISM usługi, w piątek raport z rynku pracy. Rano rozliczyliśmy ropę, USD/JPY i USD/PLN (110 rozliczonych, 57 trafionych)."
  ],
  punkty_en: [
    "Australia's GDP grew 0.3% q/q in Q3 (0.5% expected), and annual growth slowed to 1.9%. The Nikkei closed 0.44% higher at about 60,623.",
    "According to Trading Economics Nasdaq 100 futures lose about 1% after Jensen Huang's congressional testimony raised uncertainty around the AI sector. The DAX rises for a second day, 0.65% to 25,724, on industrials.",
    "The dollar index is flat near 104.8 after three up sessions. EUR/USD 1.0862, GBP/USD 1.3026, USD/JPY 161.38 (+0.3%).",
    "WTI crude rises 1.7% to $87.9 after further attacks on tankers in the Strait of Hormuz. Gold +0.9% to $3,639, silver +1.5% to 43.85. Bitcoin around $59,800.",
    "No level of the open drafts was clearly breached today. ADP employment at 14:15 (consensus 80K, previously 86K), ISM services tomorrow, the jobs report on Friday. This morning we settled crude, USD/JPY and USD/PLN (110 settled, 57 hits)."
  ],
  instrumenty: {
    sp500: { kurs: 7405, zmiana: 0.0, tydzien: 3.09, notka: "Wtorkowe zamknięcie (Trading Economics). Szkic wzrostowy: cel 7 416 tuż nad ceną, unieważnienie 7 153.", notka_en: "Tuesday's close (Trading Economics). Bullish draft: 7,416 target just above the price, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27217, zmiana: -1.0, tydzien: 4.49, notka: "Wtorkowe zamknięcie (Trading Economics) skorygowane o ruch kontraktów (około -1%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Tuesday's close (Trading Economics) adjusted for the futures move (about -1%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3638.88, zmiana: 0.91, tydzien: 1.41, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0862, zmiana: 0.06, tydzien: -0.99, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3026, zmiana: 0.08, tydzien: -0.66, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 161.38, zmiana: 0.35, tydzien: 1.39, notka: "Nowy szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "New bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.85, zmiana: 1.55, tydzien: 5.93, notka: "Szkic wzrostowy: cel 45, unieważnienie 40,77.", notka_en: "Bullish draft: target $45, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0877, zmiana: 0.0, tydzien: 0.45, notka: "Wtorkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Tuesday's close (CNBC). New bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 87.86, zmiana: 1.68, tydzien: 5.0, notka: "Najbliższy kontrakt. Nowy szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. New bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25724, zmiana: 0.65, tydzien: 4.14, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Trading Economics, during the session. Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 59834, zmiana: 0.35, tydzien: -0.91, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 2 gru", wydarzenia: ["USA: zatrudnienie ADP (14:15)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Holds Decline (2 gru 2026)", nazwa_en: "Trading Economics: Gold Holds Decline (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Futures Drop After Huang Testimony (2 gru 2026)", nazwa_en: "Trading Economics: US Futures Drop After Huang Testimony (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Index Little Changed (2 gru 2026)", nazwa_en: "Trading Economics: Dollar Index Little Changed (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Extends Gains on Middle East Attacks (2 gru 2026)", nazwa_en: "Trading Economics: Oil Extends Gains on Middle East Attacks (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Australia Q3 GDP Growth Below Estimates (2 gru 2026)", nazwa_en: "Trading Economics: Australia Q3 GDP Growth Below Estimates (2 Dec 2026)", url: "https://tradingeconomics.com/australia/gdp-growth" },
    { nazwa: "Trading Economics: DAX Rises for 2nd Day (2 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX Rises for 2nd Day (2 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (2 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (2 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: zatrudnienie ADP w USA (kalendarz)", nazwa_en: "Trading Economics: US ADP employment change (calendar)", url: "https://tradingeconomics.com/united-states/adp-employment-change" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
