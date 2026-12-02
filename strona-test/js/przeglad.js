// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-02T22:35:00+01:00",
  stanNa_en: "Wednesday, 2 Dec 2026 (after the close)",
  stanNa: "środa, 2 gru 2026 (po zamknięciu)",
  naglowek_en: "Wall Street mixed: S&P 500 near flat, Nasdaq 100 -0.6% as chipmakers led by Nvidia sold off. The DAX +1% to 25,812. ADP 76K, below expectations. Gold +1.4% to $3,658, silver +3% to 44.5, WTI crude $87.5.",
  naglowek: "Wall Street mieszana: S&P 500 blisko zera, Nasdaq 100 -0,6% po przecenie producentów chipów z Nvidią na czele. DAX +1% do 25 812. ADP 76 tys., poniżej oczekiwań. Złoto +1,4% do 3 658 USD, srebro +3% do 44,5, ropa WTI 87,5 USD.",
  punkty: [
    "PKB Australii wzrósł w III kw. o 0,3% k/k (oczekiwano 0,5%), a w ujęciu rocznym tempo spadło do 1,9%. Nikkei zamknął się wzrostem o 0,44% do około 60 623 pkt.",
    "Według Trading Economics S&P 500 zamknął się blisko zera (około 7 393), a Nasdaq 100 stracił 0,6% do 27 323, przy przecenie producentów chipów z Nvidią na czele po wystąpieniu jej szefa w Kongresie. DAX zyskał 1% do 25 812, prowadzony przez Airbusa.",
    "Zatrudnienie ADP wzrosło w listopadzie o 76 tys. (oczekiwano 80 tys., październik skorygowany do 67 tys.). Indeks dolara wzrósł do 104,9, najwyżej od marca 2025. EUR/USD 1,0837, GBP/USD 1,3012, USD/JPY 160,83.",
    "Złoto odbiło o 1,4% do 3 658 USD, srebro o 3,1% do 44,5. Ropa WTI 87,5 USD (+1,2%), choć zapasy w USA wzrosły o 3,3 mln baryłek (EIA). Bitcoin około 59 400 USD.",
    "Srebro znów zbliżyło się do celu 45 szkicu wzrostowego; rano sprawdzimy maksimum dnia na świecy CNBC. Pozostałe szkice bez przebić. Jutro o 16:00 ISM usługi (poprzednio 54,5), w piątek o 14:30 raport z rynku pracy."
  ],
  punkty_en: [
    "Australia's GDP grew 0.3% q/q in Q3 (0.5% expected), and annual growth slowed to 1.9%. The Nikkei closed 0.44% higher at about 60,623.",
    "According to Trading Economics the S&P 500 closed near flat (about 7,393), and the Nasdaq 100 fell 0.6% to 27,323 as chipmakers led by Nvidia sold off after its CEO's congressional testimony. The DAX gained 1% to 25,812, led by Airbus.",
    "ADP employment rose by 76K in November (80K expected, October revised to 67K). The dollar index rose to 104.9, its highest since March 2025. EUR/USD 1.0837, GBP/USD 1.3012, USD/JPY 160.83.",
    "Gold rebounded 1.4% to $3,658, silver 3.1% to 44.5. WTI crude $87.5 (+1.2%), although US inventories rose by 3.3 million barrels (EIA). Bitcoin around $59,400.",
    "Silver again neared the 45 target of its bullish draft; we will check the day's high on the CNBC candle in the morning. The other drafts show no breaches. ISM services tomorrow at 16:00 (previously 54.5), the jobs report on Friday at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7393, zmiana: -0.16, tydzien: 2.93, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 7 416 tuż nad ceną, unieważnienie 7 153.", notka_en: "Close (Trading Economics). Bullish draft: 7,416 target just above the price, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27323, zmiana: -0.61, tydzien: 4.9, notka: "Nasdaq 100, zamknięcie (Trading Economics). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Nasdaq 100, close (Trading Economics). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3658.37, zmiana: 1.45, tydzien: 1.95, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0837, zmiana: -0.18, tydzien: -1.22, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3012, zmiana: -0.03, tydzien: -0.76, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 160.83, zmiana: 0.01, tydzien: 1.04, notka: "Nowy szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "New bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 44.5, zmiana: 3.05, tydzien: 7.5, notka: "Szkic wzrostowy: cel 45 tuż nad ceną, unieważnienie 40,77.", notka_en: "Bullish draft: $45 target just above the price, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0877, zmiana: 0.0, tydzien: 0.45, notka: "Wtorkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Tuesday's close (CNBC). New bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 87.5, zmiana: 1.26, tydzien: 4.57, notka: "Najbliższy kontrakt. Nowy szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. New bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25812, zmiana: 0.99, tydzien: 4.49, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Close (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 59403, zmiana: -0.37, tydzien: -1.62, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Tries to Recover From Previous Losses (2 gru 2026)", nazwa_en: "Trading Economics: Gold Tries to Recover From Previous Losses (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Stocks Mostly Higher (2 gru 2026)", nazwa_en: "Trading Economics: US Stocks Mostly Higher (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Index Rises to 20-Month High (2 gru 2026)", nazwa_en: "Trading Economics: Dollar Index Rises to 20-Month High (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Hovers Near $87 as Stocks Build Cap Price Gains (2 gru 2026)", nazwa_en: "Trading Economics: Oil Hovers Near $87 as Stocks Build Cap Price Gains (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Australia Q3 GDP Growth Below Estimates (2 gru 2026)", nazwa_en: "Trading Economics: Australia Q3 GDP Growth Below Estimates (2 Dec 2026)", url: "https://tradingeconomics.com/australia/gdp-growth" },
    { nazwa: "Trading Economics: The DAX Index Closes 0.99% Higher (2 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: The DAX Index Closes 0.99% Higher (2 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (2 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (2 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: US Private Sector Adds Fewer Jobs Than Expected (2 gru 2026)", nazwa_en: "Trading Economics: US Private Sector Adds Fewer Jobs Than Expected (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/adp-employment-change" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
