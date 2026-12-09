// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-09T22:35:00+01:00",
  stanNa_en: "Wednesday, 9 Dec 2026 (after the US session)",
  stanNa: "środa, 9 gru 2026 (po sesji w USA)",
  naglowek_en: "The Fed raised rates by 25bp to 4.00–4.25% and signals at least two more hikes in 2027. US stocks recovered their losses, while silver rose 4.4% to $47 and gold 1.9% to 3,829. The Bank of Canada also hiked.",
  naglowek: "Fed podniósł stopy o 25 pb do 4,00–4,25% i sygnalizuje co najmniej dwie podwyżki w 2027 r. Giełdy w USA odrobiły spadki, a srebro wzrosło o 4,4% do 47 USD, złoto o 1,9% do 3 829. Bank Kanady też podniósł stopy.",
  punkty: [
    "Fed jednogłośnie podniósł stopy o 25 pb do 4,00–4,25%, drugi raz w tym roku, zgodnie z oczekiwaniami. Projekcje zakładają co najmniej dwie kolejne podwyżki w 2027 r.; inflacja PCE ma wynieść 3,7% w 2026 r. i 2,4% w 2027 r. Bank Kanady podniósł stopę o 25 pb do 2,75%.",
    "Według Trading Economics S&P 500 zamknął się niemal bez zmian (około -0,1%) do 7 262, Nasdaq 100 wzrósł o 0,6% do 26 831, Dow spadł o 0,3%; po decyzji indeksy traciły nawet około 1%. DAX wzrósł o 0,8% do około 25 970, najwyżej od 17 listopada.",
    "Dolar po decyzji dotknął 105,2, najwyżej od marca 2025 r., ale potem oddał zyski: indeks -0,14% do 104,6. EUR/USD 1,0891, GBP/USD 1,3052, USD/JPY 161,12.",
    "Srebro wzrosło o 4,4% do 47,04 USD, powyżej poziomu unieważnienia 46,82 szkicu spadkowego; złoto +1,9% do 3 829. Zapasy ropy w USA wzrosły piąty tydzień z rzędu, o 2,36 mln baryłek; WTI bez zmian przy 82,3 USD. Bitcoin dotknął 52 420 USD, teraz około 50 200 (Gemini).",
    "Jeśli dzienne zamknięcia potwierdzą ruch, szkice spadkowe na srebrze i bitcoinie będą nietrafione; rozliczenie jutro rano na świecach dziennych. Jutro o 14:30 inflacja CPI w USA (konsensus 3,7% r/r)."
  ],
  punkty_en: [
    "The Fed unanimously raised rates by 25bp to 4.00–4.25%, its second hike this year, as expected. Projections show at least two more hikes in 2027; PCE inflation is seen at 3.7% in 2026 and 2.4% in 2027. The Bank of Canada raised its rate by 25bp to 2.75%.",
    "According to Trading Economics the S&P 500 closed nearly flat (about -0.1%) at 7,262, the Nasdaq 100 rose 0.6% to 26,831 and the Dow fell 0.3%; after the decision the indices were down as much as about 1%. The DAX rose 0.8% to around 25,970, its highest since 17 November.",
    "The dollar touched 105.2 after the decision, its highest since March 2025, but then gave back gains: the index -0.14% to 104.6. EUR/USD 1.0891, GBP/USD 1.3052, USD/JPY 161.12.",
    "Silver rose 4.4% to $47.04, above the bearish draft's 46.82 invalidation level; gold +1.9% to 3,829. US crude stocks rose for a fifth week, by 2.36M barrels; WTI flat near $82.3. Bitcoin touched $52,420, now around 50,200 (Gemini).",
    "If daily closes confirm the move, the bearish silver and bitcoin drafts will be misses; settlement tomorrow morning on daily candles. US CPI inflation is due tomorrow at 14:30 (consensus 3.7% y/y)."
  ],
  instrumenty: {
    sp500: { kurs: 7262, zmiana: 0.07, tydzien: -1.92, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Trading Economics, after the session. Bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26831, zmiana: 0.52, tydzien: -2.52, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Trading Economics, after the session. Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3829, zmiana: 1.88, tydzien: 6.18, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0891, zmiana: 0.26, tydzien: 0.32, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.3052, zmiana: 0.3, tydzien: 0.28, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 161.12, zmiana: 0.23, tydzien: 0.19, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 47.04, zmiana: 4.43, tydzien: 8.94, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82 (cena nad nim).", notka_en: "Bearish draft: target 42.22, invalidation 46.82 (price above it).", zrodlo: 0 },
    usdpln: { kurs: 4.0983, zmiana: 0.0, tydzien: 0.26, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.31, zmiana: 0.02, tydzien: -4.74, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25970, zmiana: 0.82, tydzien: 1.61, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Close according to Trading Economics. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 50189, zmiana: 6.14, tydzien: -15.83, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730 (maksimum dnia 52 420 nad nim; liczy się zamknięcie).", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730 (the day's high of 52,420 is above it; the close is what counts).", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (9 gru 2026)", nazwa_en: "Trading Economics: gold (9 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (9 gru 2026)", nazwa_en: "Trading Economics: US stock market (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (9 gru 2026)", nazwa_en: "Trading Economics: US dollar (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (9 gru 2026)", nazwa_en: "Trading Economics: crude oil (9 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (9 gru 2026)", nazwa_en: "Trading Economics: DAX (9 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (9 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (9 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Kanadzie (9 gru 2026)", nazwa_en: "Trading Economics: Canada interest rate (9 Dec 2026)", url: "https://tradingeconomics.com/canada/interest-rate" },
    { nazwa: "Trading Economics: zapasy ropy w USA (EIA, 9 gru 2026)", nazwa_en: "Trading Economics: US crude oil stocks (EIA, 9 Dec 2026)", url: "https://tradingeconomics.com/united-states/crude-oil-stocks-change" },
    { nazwa: "Trading Economics: decyzja Fed (9 gru 2026)", nazwa_en: "Trading Economics: Fed decision (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
