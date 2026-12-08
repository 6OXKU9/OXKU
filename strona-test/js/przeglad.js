// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-08T07:55:00+01:00",
  stanNa_en: "Tuesday, 8 Dec 2026 (morning)",
  stanNa: "wtorek, 8 gru 2026 (rano)",
  naglowek_en: "Japan's Q3 GDP fell 0.2% q/q, and China's trade surplus ($117.5B) came in below forecasts. The Nikkei still rose 0.5%, Nasdaq 100 futures rebound nearly 1%. We settled three drafts.",
  naglowek: "PKB Japonii w III kw. spadł o 0,2% k/k, a nadwyżka handlowa Chin (117,5 mld USD) była niższa od prognoz. Nikkei mimo to +0,5%, kontrakty na Nasdaq 100 odbijają o blisko 1%. Rozliczyliśmy trzy szkice.",
  punkty: [
    "Finalny odczyt PKB Japonii za III kw. pokazał spadek o 0,2% k/k (-0,8% w ujęciu rocznym) przy oczekiwanej stagnacji. Nadwyżka handlowa Chin w listopadzie wyniosła 117,54 mld USD przy konsensusie 122 mld; eksport wzrósł o 30,2% r/r, import o 41,8%.",
    "Nikkei odrobił poranne straty i zamknął się wzrostem o 0,48% do 59 911 pkt, z SoftBankiem +7,2%. Według Trading Economics kontrakty na Nasdaq 100 rosną o blisko 1%, na S&P 500 o 0,4%, przy odbiciu spółek AI po poniedziałkowej wyprzedaży.",
    "Indeks dolara przy 104,7 przed środową decyzją Fed. EUR/USD 1,0872, GBP/USD 1,2993, USD/JPY 160,55.",
    "Złoto +0,1% do 3 784 USD, srebro +1,2% do 45,84. Ropa WTI -0,3% do 81,3 USD, trzeci dzień spadków przy dużej podaży. Bitcoin około 47 600 USD (Coinbase).",
    "Na świecach z poniedziałku rozliczyliśmy trzy szkice: S&P 500 trafiony (cel 7 211 osiągnięty), ropa nietrafiona (zamknięcie pod 82,28), a EUR/USD minął 10 sesji bez rozstrzygnięcia (123 rozliczone, 65 trafionych). Dla tych instrumentów są nowe szkice. W środę decyzja Fed, w czwartek inflacja CPI w USA."
  ],
  punkty_en: [
    "Japan's final Q3 GDP showed a 0.2% q/q fall (-0.8% annualised) against expected stagnation. China's November trade surplus was $117.54B against a $122B consensus; exports rose 30.2% y/y and imports 41.8%.",
    "The Nikkei recovered its morning losses and closed 0.48% higher at 59,911, with SoftBank +7.2%. According to Trading Economics Nasdaq 100 futures rise nearly 1% and S&P 500 futures 0.4% as AI stocks rebound after Monday's sell-off.",
    "The dollar index near 104.7 ahead of Wednesday's Fed decision. EUR/USD 1.0872, GBP/USD 1.2993, USD/JPY 160.55.",
    "Gold +0.1% to $3,784, silver +1.2% to 45.84. WTI crude -0.3% to $81.3, a third day of losses amid ample supply. Bitcoin around $47,600 (Coinbase).",
    "On Monday's candles we settled three drafts: the S&P 500 was a hit (its 7,211 target was reached), crude a miss (close below 82.28), and EUR/USD passed 10 sessions without a resolution (123 settled, 65 hits). There are new drafts for these instruments. The Fed decides on Wednesday, US CPI inflation follows on Thursday."
  ],
  instrumenty: {
    sp500: { kurs: 7251, zmiana: 0.39, tydzien: -1.28, notka: "Poniedziałkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (+0,4%). Nowy szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Monday's close (CNBC) adjusted for the futures move (+0.4%). New bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26700, zmiana: 0.93, tydzien: -1.35, notka: "Poniedziałkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (blisko +1%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Monday's close (CNBC) adjusted for the futures move (near +1%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3784.4, zmiana: 0.09, tydzien: 4.36, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0872, zmiana: 0.01, tydzien: -0.08, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.2993, zmiana: -0.02, tydzien: -0.35, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.55, zmiana: 0.12, tydzien: 0.6, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.84, zmiana: 1.19, tydzien: 6.66, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0689, zmiana: 0.0, tydzien: -0.7, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Monday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 81.32, zmiana: -0.33, tydzien: -1.31, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25799.4, zmiana: 0.0, tydzien: 1.68, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Monday's close (CNBC). Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 5 },
    btcusd: { kurs: 47600, zmiana: 0.42, tydzien: -20.05, notka: "Coinbase. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Coinbase. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 9 gru", wydarzenia: ["USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (8 gru 2026)", nazwa_en: "Trading Economics: gold (8 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (8 gru 2026)", nazwa_en: "Trading Economics: US stock market (8 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (8 gru 2026)", nazwa_en: "Trading Economics: US dollar (8 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (8 gru 2026)", nazwa_en: "Trading Economics: crude oil (8 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei 225 (8 gru 2026)", nazwa_en: "Trading Economics: Nikkei 225 (8 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Coinbase: notowanie BTC/USD (8 gru 2026)", nazwa_en: "Coinbase: BTC/USD quote (8 Dec 2026)", url: "https://www.coinbase.com/price/bitcoin" },
    { nazwa: "Trading Economics: PKB Japonii (III kw. 2026, finalny)", nazwa_en: "Trading Economics: Japan GDP (Q3 2026, final)", url: "https://tradingeconomics.com/japan/gdp-growth" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: bilans handlowy Chin (listopad 2026)", nazwa_en: "Trading Economics: China trade balance (November 2026)", url: "https://tradingeconomics.com/china/balance-of-trade" }
  ]
};
