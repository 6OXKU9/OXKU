// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-02T07:55:00+01:00",
  stanNa_en: "Wednesday, 2 Dec 2026 (before the European session)",
  stanNa: "środa, 2 gru 2026 (przed sesją w Europie)",
  naglowek_en: "The Nikkei +0.4%, US futures flat after Tuesday's gains; Marvell -5% weighs on the Nasdaq. The dollar near 105, USD/JPY 160.8. WTI crude above $87. Three drafts (crude, USD/JPY, USD/PLN) were settled as misses; new drafts are ready.",
  naglowek: "Nikkei +0,4%, kontrakty w USA bez zmian po wtorkowych wzrostach; Marvell -5% ciąży Nasdaq. Dolar blisko 105, USD/JPY 160,8. Ropa WTI nad 87 USD. Rozliczono trzy szkice (ropa, USD/JPY, USD/PLN) jako nietrafione; nowe szkice są gotowe.",
  punkty: [
    "Nikkei zamknął się wzrostem o 0,44% do około 60 623 pkt, prowadzony przez Lasertec, Casio i Hino Motors. Dane o PKB Australii za III kw. nie są jeszcze widoczne w czytanych źródłach (prognoza 0,5% k/k).",
    "Według Trading Economics kontrakty w USA są blisko zera po wtorkowych wzrostach (S&P 500 +0,8%, Nasdaq 100 +1,7%); kontrakty na Nasdaq 100 tracą 0,2% po spadku Marvella o ponad 5% na słabej prognozie sprzedaży. DAX w CFD przed otwarciem około 25 570 po wtorkowym zamknięciu na 25 557.",
    "Indeks dolara zbliża się do 105, najwyżej od marca 2025, po mocnych danych JOLTS i ISM; rynek wycenia około 88% szans na grudniową podwyżkę stóp Fed. EUR/USD 1,0862, GBP/USD 1,3016, USD/JPY 160,79. Wstępna inflacja w strefie euro spadła w listopadzie do 3,7% (oczekiwano 3,9%), bazowa do 2,4%.",
    "Ropa WTI trzyma się powyżej 87 USD po wtorkowym wzroście, na fali ataków na tankowce w cieśninie Ormuz. Złoto 3 611 USD, blisko trzeciego spadku z rzędu, srebro 43,5. Bitcoin około 59 800 USD.",
    "Wtorkowe świece CNBC rozliczyły trzy szkice jako nietrafione: ropa WTI (zamknięcie 86,41 nad 83,95), USD/JPY (160,81 nad 160) i USD/PLN (poniedziałkowe 4,0975 nad 4,0864). Mamy 110 rozliczonych analiz, 57 trafionych. Nowe szkice: ropa wzrostowo (cel 89,15), USD/JPY wzrostowo (162,83), USD/PLN spadkowo (4,0114). Jutro ISM usługi, w piątek raport z rynku pracy."
  ],
  punkty_en: [
    "The Nikkei closed 0.44% higher at about 60,623, led by Lasertec, Casio and Hino Motors. Australia's Q3 GDP is not yet visible in the sources read (forecast 0.5% q/q).",
    "According to Trading Economics US futures are near flat after Tuesday's gains (S&P 500 +0.8%, Nasdaq 100 +1.7%); Nasdaq 100 futures lose 0.2% after Marvell fell more than 5% on a weak sales outlook. The DAX around 25,570 in pre-open CFD quotes after Tuesday's 25,557 close.",
    "The dollar index nears 105, its highest since March 2025, after strong JOLTS and ISM data; markets price about an 88% chance of a December Fed hike. EUR/USD 1.0862, GBP/USD 1.3016, USD/JPY 160.79. Euro area flash inflation fell to 3.7% in November (3.9% expected), core to 2.4%.",
    "WTI crude holds above $87 after Tuesday's jump, on attacks on tankers in the Strait of Hormuz. Gold $3,611, near a third straight decline, silver 43.5. Bitcoin around $59,800.",
    "Tuesday's CNBC candles settled three drafts as misses: WTI crude (close 86.41 above 83.95), USD/JPY (160.81 above 160) and USD/PLN (Monday's 4.0975 above 4.0864). We have 110 settled analyses, 57 hits. New drafts: crude bullish (target 89.15), USD/JPY bullish (162.83), USD/PLN bearish (4.0114). ISM services tomorrow, the jobs report on Friday."
  ],
  instrumenty: {
    sp500: { kurs: 7400, zmiana: -0.07, tydzien: 3.02, notka: "Wtorkowe zamknięcie (Trading Economics), kontrakty bez zmian. Szkic wzrostowy: cel 7 416 tuż nad ceną, unieważnienie 7 153.", notka_en: "Tuesday's close (Trading Economics), futures flat. Bullish draft: 7,416 target just above the price, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27437, zmiana: -0.2, tydzien: 5.34, notka: "Wtorkowe zamknięcie (Trading Economics) skorygowane o ruch kontraktów (-0,2%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Tuesday's close (Trading Economics) adjusted for the futures move (-0.2%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3610.62, zmiana: 0.12, tydzien: 0.62, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0862, zmiana: 0.06, tydzien: -0.99, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3016, zmiana: 0.0, tydzien: -0.73, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 160.79, zmiana: -0.01, tydzien: 1.02, notka: "Nowy szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "New bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.47, zmiana: 0.67, tydzien: 5.01, notka: "Szkic wzrostowy: cel 45, unieważnienie 40,77.", notka_en: "Bullish draft: target $45, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0877, zmiana: 0.0, tydzien: 0.45, notka: "Wtorkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Tuesday's close (CNBC). New bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 87.14, zmiana: 0.84, tydzien: 4.13, notka: "Najbliższy kontrakt. Nowy szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. New bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25567, zmiana: 0.03, tydzien: 3.5, notka: "CFD przed otwarciem (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Pre-open CFD (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 59834, zmiana: 0.35, tydzien: -0.91, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 2 gru", wydarzenia: ["Australia: PKB za III kw. (01:30)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto poniżej 3 600 USD, trzeci spadek (2 gru 2026)", nazwa_en: "Trading Economics: gold below $3,600, third decline (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: kontrakty w USA bez zmian, Marvell (2 gru 2026)", nazwa_en: "Trading Economics: US futures flat, Marvell (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar w stronę 105 (2 gru 2026)", nazwa_en: "Trading Economics: dollar toward 105 (2 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa nad 86 USD (2 gru 2026)", nazwa_en: "Trading Economics: oil above $86 (2 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei (2 gru 2026)", nazwa_en: "Trading Economics: Nikkei (2 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX (2 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX (2 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (2 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (2 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: wstępna inflacja w strefie euro (listopad 2026)", nazwa_en: "Trading Economics: euro area flash inflation (November 2026)", url: "https://tradingeconomics.com/euro-area/inflation-cpi" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
