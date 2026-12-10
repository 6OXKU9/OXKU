// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-10T07:55:00+01:00",
  stanNa_en: "Thursday, 10 Dec 2026 (morning)",
  stanNa: "czwartek, 10 gru 2026 (rano)",
  naglowek_en: "The day after the Fed hike: Nikkei +0.9% on an AI rebound, gold -1.4% to $3,780, silver -3% to 45.6. The SNB decides at 9:30 today, US CPI inflation is due at 14:30. The silver draft was settled as a miss.",
  naglowek: "Dzień po podwyżce stóp Fed: Nikkei +0,9% na odbiciu spółek AI, złoto -1,4% do 3 780 USD, srebro -3% do 45,6. Dziś o 9:30 SNB, o 14:30 inflacja CPI w USA. Szkic na srebrze rozliczony jako nietrafiony.",
  punkty: [
    "Nikkei wzrósł o 0,94% do 59 915 pkt, w ciągu dnia powyżej 60 200, przy odbiciu spółek technologicznych i AI; Nvidia zyskała około 2% po publikacji opóźnionego raportu. Prowadził SoftBank.",
    "Wczoraj Fed podniósł stopy o 25 pb do 4,00–4,25% i zapowiada kolejne podwyżki w 2027 r.; S&P 500 zamknął się niemal bez zmian. Kierunek kontraktów w USA jest dziś rano niejasny: Trading Economics podaje sprzeczne informacje.",
    "Indeks dolara przy 104,6. EUR/USD 1,0882, GBP/USD 1,3036, USD/JPY 160,93; jen stabilizuje się przy obawach o interwencję. O 9:30 decyzja SNB (oczekiwane 0,00%).",
    "Złoto traci 1,4% do 3 780 USD, a srebro 3% do 45,6 po wczorajszym skoku. Ropa WTI przy 82,1 USD przy dużej podaży. Bitcoin około 48 600 USD (Coinbase).",
    "Srebro zamknęło się w środę na 46,99, powyżej poziomu unieważnienia 46,82, więc szkic spadkowy jest nietrafiony (124 rozliczone, 65 trafionych); nowy szkic spadkowy ma cel 44,72. O 14:30 inflacja CPI w USA (konsensus 3,7% r/r) i wnioski o zasiłek (konsensus 191 tys.)."
  ],
  punkty_en: [
    "The Nikkei rose 0.94% to 59,915, above 60,200 intraday, as tech and AI stocks rebounded; Nvidia gained about 2% after releasing its delayed filing. SoftBank led.",
    "Yesterday the Fed raised rates by 25bp to 4.00–4.25% and signals more hikes in 2027; the S&P 500 closed nearly flat. The direction of US futures this morning is unclear: Trading Economics gives conflicting information.",
    "The dollar index near 104.6. EUR/USD 1.0882, GBP/USD 1.3036, USD/JPY 160.93; the yen stabilises amid intervention concerns. The SNB decides at 9:30 (0.00% expected).",
    "Gold loses 1.4% to $3,780 and silver 3% to 45.6 after yesterday's jump. WTI crude near $82.1 amid ample supply. Bitcoin around $48,600 (Coinbase).",
    "Silver closed Wednesday at 46.99, above the 46.82 invalidation level, so the bearish draft is a miss (124 settled, 65 hits); the new bearish draft targets 44.72. US CPI inflation (consensus 3.7% y/y) and jobless claims (consensus 191K) are due at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7258, zmiana: -0.0, tydzien: -1.94, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26852, zmiana: -0.0, tydzien: -1.88, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3780.4, zmiana: -1.33, tydzien: 3.27, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0882, zmiana: -0.06, tydzien: 0.42, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.3036, zmiana: -0.11, tydzien: 0.19, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.93, zmiana: -0.06, tydzien: 0.07, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.58, zmiana: -3.0, tydzien: 2.38, notka: "Nowy szkic spadkowy: cel 44,72, unieważnienie 47,69.", notka_en: "New bearish draft: target 44.72, invalidation 47.69.", zrodlo: 0 },
    usdpln: { kurs: 4.0757, zmiana: 0.0, tydzien: -0.2, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.1, zmiana: 0.11, tydzien: -5.62, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25975, zmiana: -0.0, tydzien: 0.67, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 5 },
    btcusd: { kurs: 48605, zmiana: -3.64, tydzien: -17.42, notka: "Coinbase. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Coinbase. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Czw 10 gru", wydarzenia: ["Szwajcaria: decyzja SNB (9:30)", "USA: inflacja CPI (14:30)", "USA: wnioski o zasiłek (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (10 gru 2026)", nazwa_en: "Trading Economics: gold (10 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (10 gru 2026)", nazwa_en: "Trading Economics: US stock market (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (10 gru 2026)", nazwa_en: "Trading Economics: US dollar (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (10 gru 2026)", nazwa_en: "Trading Economics: crude oil (10 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei 225 (10 gru 2026)", nazwa_en: "Trading Economics: Nikkei 225 (10 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Coinbase: notowanie BTC/USD (10 gru 2026)", nazwa_en: "Coinbase: BTC/USD quote (10 Dec 2026)", url: "https://www.coinbase.com/price/bitcoin" },
    { nazwa: "Trading Economics: inflacja CPI w USA (kalendarz)", nazwa_en: "Trading Economics: US CPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/inflation-cpi" },
    { nazwa: "Trading Economics: stopy procentowe w Szwajcarii (kalendarz)", nazwa_en: "Trading Economics: Switzerland interest rate (calendar)", url: "https://tradingeconomics.com/switzerland/interest-rate" },
    { nazwa: "Trading Economics: decyzja Fed (9 gru 2026)", nazwa_en: "Trading Economics: Fed decision (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
