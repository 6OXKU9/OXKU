// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-09T07:55:00+01:00",
  stanNa_en: "Wednesday, 9 Dec 2026 (morning)",
  stanNa: "środa, 9 gru 2026 (rano)",
  naglowek_en: "Fed decision day (20:00): markets price about a 95% chance of a hike to 4.00–4.25%. Nikkei -1.1% on an AI sell-off, US futures -0.3%. China inflation in line with forecasts (0.6% y/y).",
  naglowek: "Dzień decyzji Fed (20:00): rynek wycenia w około 95% podwyżkę stóp do 4,00–4,25%. Nikkei -1,1% na wyprzedaży spółek AI, kontrakty w USA -0,3%. Inflacja w Chinach zgodna z prognozą (0,6% r/r).",
  punkty: [
    "Inflacja CPI w Chinach spadła w listopadzie do 0,6% r/r z 0,7%, zgodnie z konsensusem; m/m ceny spadły o 0,2%, a żywność potaniała o 3,7% r/r. Inflacja producencka PPI zwolniła do 5,3% z 5,7%.",
    "Nikkei stracił około 1,1% do 59 350 pkt na wyprzedaży spółek technologicznych i AI: Tokyo Electron -6,1%, Kioxia -4,4%. Według Trading Economics kontrakty na S&P 500, Nasdaq 100 i Dow tracą około 0,3% przed decyzją Fed.",
    "Indeks dolara przy 104,8, blisko najwyżej od marca 2025 r. EUR/USD 1,0861, GBP/USD 1,3012, USD/JPY 161,12. Dziś o 15:45 Bank Kanady (oczekiwana podwyżka do 2,75%), o 20:00 Fed (oczekiwana podwyżka do 4,00–4,25%).",
    "Złoto przy 3 756 USD, srebro około 45,3. Ropa WTI -0,3% do 82,1 USD; według API zapasy w USA wzrosły o około 2,2 mln baryłek, dane EIA o 16:30. Bitcoin około 47 500 USD.",
    "Na wtorkowych świecach żaden szkic nie osiągnął celu ani poziomu unieważnienia, więc nic nie rozliczyliśmy. Jutro o 14:30 inflacja CPI w USA."
  ],
  punkty_en: [
    "China's CPI inflation fell to 0.6% y/y in November from 0.7%, in line with consensus; prices fell 0.2% m/m and food was 3.7% cheaper y/y. Producer price inflation (PPI) slowed to 5.3% from 5.7%.",
    "The Nikkei lost about 1.1% to 59,350 as tech and AI stocks sold off: Tokyo Electron -6.1%, Kioxia -4.4%. According to Trading Economics S&P 500, Nasdaq 100 and Dow futures lose about 0.3% ahead of the Fed decision.",
    "The dollar index near 104.8, close to its highest since March 2025. EUR/USD 1.0861, GBP/USD 1.3012, USD/JPY 161.12. The Bank of Canada decides at 15:45 today (hike to 2.75% expected), the Fed at 20:00 (hike to 4.00–4.25% expected).",
    "Gold near $3,756, silver around 45.3. WTI crude -0.3% to $82.1; according to API US stocks rose by about 2.2M barrels, with EIA data at 16:30. Bitcoin around $47,500.",
    "On Tuesday's candles no draft reached its target or invalidation level, so nothing was settled. US CPI inflation is due tomorrow at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7235, zmiana: -0.3, tydzien: -2.29, notka: "Wtorkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,3%). Szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Tuesday's close (CNBC) adjusted for the futures move (-0.3%). Bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26611, zmiana: -0.3, tydzien: -3.32, notka: "Wtorkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,3%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Tuesday's close (CNBC) adjusted for the futures move (-0.3%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3756, zmiana: -0.06, tydzien: 4.15, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0861, zmiana: -0.02, tydzien: 0.05, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.3012, zmiana: -0.01, tydzien: -0.03, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 161.12, zmiana: 0.23, tydzien: 0.19, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.27, zmiana: 0.5, tydzien: 4.84, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0983, zmiana: 0.0, tydzien: 0.26, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.08, zmiana: -0.26, tydzien: -5.01, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25759, zmiana: 0.0, tydzien: 0.78, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 5 },
    btcusd: { kurs: 47561, zmiana: 0.59, tydzien: -20.24, notka: "Coinbase. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Coinbase. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 9 gru", wydarzenia: ["Kanada: decyzja banku centralnego (15:45)", "USA: zapasy ropy EIA (16:30)", "USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (9 gru 2026)", nazwa_en: "Trading Economics: gold (9 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (9 gru 2026)", nazwa_en: "Trading Economics: US stock market (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (9 gru 2026)", nazwa_en: "Trading Economics: US dollar (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (9 gru 2026)", nazwa_en: "Trading Economics: crude oil (9 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei 225 (9 gru 2026)", nazwa_en: "Trading Economics: Nikkei 225 (9 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Coinbase: notowanie BTC/USD (9 gru 2026)", nazwa_en: "Coinbase: BTC/USD quote (9 Dec 2026)", url: "https://www.coinbase.com/price/bitcoin" },
    { nazwa: "Trading Economics: inflacja CPI w Chinach (listopad 2026)", nazwa_en: "Trading Economics: China CPI inflation (November 2026)", url: "https://tradingeconomics.com/china/inflation-cpi" },
    { nazwa: "Trading Economics: stopy procentowe w Kanadzie (kalendarz)", nazwa_en: "Trading Economics: Canada interest rate (calendar)", url: "https://tradingeconomics.com/canada/interest-rate" },
    { nazwa: "Trading Economics: stopy procentowe w USA (kalendarz)", nazwa_en: "Trading Economics: US interest rate (calendar)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
