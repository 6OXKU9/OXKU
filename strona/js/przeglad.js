// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-15T22:35:00+01:00",
  stanNa_en: "Tuesday, 15 Dec 2026 (after the US session)",
  stanNa: "wtorek, 15 gru 2026 (po sesji w USA)",
  naglowek_en: "S&P 500 -1.2–1.3% to around 6,903, Nasdaq 100 -0.9%, Dow -1.4%. Core PPI inflation hotter than expected; Nvidia falls on new export curbs. Gold +1.25%, silver +2.3%, WTI crude -2% to $76.",
  naglowek: "S&P 500 -1,2–1,3% do około 6 903, Nasdaq 100 -0,9%, Dow -1,4%. Bazowa inflacja PPI wyższa od oczekiwań; Nvidia traci na nowych ograniczeniach eksportu. Złoto +1,25%, srebro +2,3%, ropa WTI -2% do 76 USD.",
  punkty: [
    "Inflacja PPI w USA spadła w listopadzie do 5,7% r/r (konsensus 5,9%, poprzednio skorygowane 6,3%), ale bazowa wzrosła do 4,9% r/r z 4,8% i rynek odczytał ją jako wyższą od oczekiwań. Wzrosły oczekiwania na kolejne podwyżki stóp Fed.",
    "Według Trading Economics S&P 500 stracił około 1,2–1,3% do około 6 903, Nasdaq 100 około 0,9% do 25 794, a Dow około 1,4%. Nvidia spadła po nowych ograniczeniach eksportu do Azji; rano kontrakty rosły po wynikach Oracle, ale wzrosty zniknęły w trakcie sesji. Notowania są przybliżone (CFD).",
    "DAX zamknął się spadkiem o 0,9% do około 25 133 pkt (Trading Economics); nastroje ZEW w Niemczech spadły w grudniu mocniej od oczekiwań. Indeks dolara oddał 0,2% do 105,74 po ośmiu tygodniach wzrostów. EUR/USD 1,0773, GBP/USD 1,2849, USD/JPY 161,77.",
    "Złoto zyskało 1,25% do około 3 710 USD, a srebro 2,3% do 42,89. Ropa WTI spadła o około 2% do 76,01 USD, bo rynek oczekuje nadwyżki podaży, a transport przez Cieśninę Ormuz wraca do normy. Bitcoin około 45 200 USD (Gemini).",
    "S&P 500 jest pod celem 6 970 szkicu spadkowego; rozliczenie jutro rano na świecach dziennych. W tym tygodniu decyzja EBC; rynek oczekuje podwyżki o 25 pb."
  ],
  punkty_en: [
    "US PPI inflation fell to 5.7% y/y in November (consensus 5.9%, previous revised to 6.3%), but core rose to 4.9% y/y from 4.8% and markets read it as hotter than expected. Expectations of further Fed hikes rose.",
    "According to Trading Economics the S&P 500 lost about 1.2–1.3% to around 6,903, the Nasdaq 100 about 0.9% to 25,794 and the Dow about 1.4%. Nvidia fell on new export curbs to Asia; futures rose in the morning after Oracle's results, but the gains faded during the session. Quotes are approximate (CFD).",
    "The DAX closed 0.9% lower at around 25,133 (Trading Economics); German ZEW sentiment fell more than expected in December. The dollar index gave back 0.2% to 105.74 after eight weeks of gains. EUR/USD 1.0773, GBP/USD 1.2849, USD/JPY 161.77.",
    "Gold gained 1.25% to around $3,710, and silver 2.3% to 42.89. WTI crude fell about 2% to $76.01 as markets expect oversupply and shipping through the Strait of Hormuz returns to normal. Bitcoin around $45,200 (Gemini).",
    "The S&P 500 is below the 6,970 target of its bearish draft; settlement tomorrow morning on daily candles. The ECB decides this week; markets expect a 25bp hike."
  ],
  instrumenty: {
    sp500: { kurs: 6903, zmiana: -1.17, tydzien: -4.42, notka: "Trading Economics, po sesji (przybliżone). Szkic spadkowy: cel 6 970 (cena pod nim), unieważnienie 7 266.", notka_en: "Trading Economics, after the session (approximate). Bearish draft: target 6,970 (price below it), invalidation 7,266.", zrodlo: 0 },
    nasdaq: { kurs: 25794, zmiana: -0.61, tydzien: -2.5, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Trading Economics, after the session. Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 0 },
    xauusd: { kurs: 3709.5, zmiana: 1.2, tydzien: -1.89, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0773, zmiana: 0.3, tydzien: -0.9, notka: "Szkic wzrostowy: cel 1,0849, unieważnienie 1,0736.", notka_en: "Bullish draft: target 1.0849, invalidation 1.0736.", zrodlo: 2 },
    gbpusd: { kurs: 1.2849, zmiana: 0.02, tydzien: -1.12, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838.", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838.", zrodlo: 2 },
    usdjpy: { kurs: 161.77, zmiana: -0.04, tydzien: 0.89, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 42.89, zmiana: 2.28, tydzien: -5.32, notka: "Nowy szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "New bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1532, zmiana: 0.0, tydzien: 2.07, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Monday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 76.01, zmiana: -1.95, tydzien: -6.84, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). Bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25133, zmiana: -0.89, tydzien: -2.58, notka: "Zamknięcie według Trading Economics. Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Close according to Trading Economics. Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 8 },
    btcusd: { kurs: 45211, zmiana: -1.08, tydzien: -4.62, notka: "Gemini. Nowy szkic spadkowy: cel 42 884, unieważnienie 48 002.", notka_en: "Gemini. New bearish draft: target 42,884, invalidation 48,002.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (15 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (15 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (15 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (15 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (15 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (15 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: inflacja PPI w USA (15 gru 2026)", nazwa_en: "Trading Economics: US PPI inflation (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (15 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (15 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: DAX (15 gru 2026)", nazwa_en: "Trading Economics: DAX (15 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" }
  ]
};
