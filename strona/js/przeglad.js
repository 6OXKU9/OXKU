// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-08T22:35:00+01:00",
  stanNa_en: "Tuesday, 8 Dec 2026 (after the US session)",
  stanNa: "wtorek, 8 gru 2026 (po sesji w USA)",
  naglowek_en: "AI stocks rebounded: Nasdaq 100 +0.9%, S&P 500 +0.4–0.5%. The NFIB index fell to 95.2, the lowest since October 2024. The Fed decides tomorrow at 20:00; markets price about a 95% chance of a hike to 4.00–4.25%.",
  naglowek: "Spółki AI odbiły: Nasdaq 100 +0,9%, S&P 500 +0,4–0,5%. Indeks NFIB spadł do 95,2, najniżej od października 2024 r. Jutro o 20:00 decyzja Fed; rynek wycenia w około 95% podwyżkę stóp do 4,00–4,25%.",
  punkty: [
    "Według Trading Economics S&P 500 wzrósł o około 0,4–0,5% do około 7 246, Nasdaq 100 o 0,9% do 26 649, Dow o 0,7%. Odbiły spółki AI i półprzewodniki, a także Microsoft, Meta i Amazon.",
    "Indeks optymizmu małych firm NFIB spadł w listopadzie do 95,2 z 97,8 przy oczekiwanych 98,5, najniżej od października 2024 r. DAX zamknął się spadkiem o 0,26% do około 25 730; Thyssenkrupp stracił po ostrzeżeniu o przepływach gotówki.",
    "Indeks dolara +0,1% do 104,7. EUR/USD 1,0863, GBP/USD 1,3014, USD/JPY 160,77. Jutro o 20:00 decyzja Fed: Trading Economics oczekuje podwyżki stóp o 25 pb do 4,00–4,25%.",
    "Złoto -0,6% do 3 757 USD, srebro -0,5% do 45,08 w oczekiwaniu na Fed i czwartkową inflację CPI. Ropa WTI +0,9% do 82,3 USD przy ryzyku żeglugi w cieśninie Ormuz. Bitcoin około 47 500 USD (Gemini).",
    "W nocy inflacja CPI w Chinach (2:30, konsensus 0,6% r/r). Szkice rozliczymy jutro rano na świecach dziennych; dziś żaden nie przebił wyraźnie swoich poziomów."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 rose about 0.4–0.5% to around 7,246, the Nasdaq 100 0.9% to 26,649 and the Dow 0.7%. AI and chip stocks rebounded, along with Microsoft, Meta and Amazon.",
    "The NFIB small business optimism index fell to 95.2 in November from 97.8 against an expected 98.5, the lowest since October 2024. The DAX closed 0.26% lower at around 25,730; Thyssenkrupp fell after a cash-flow warning.",
    "The dollar index +0.1% to 104.7. EUR/USD 1.0863, GBP/USD 1.3014, USD/JPY 160.77. The Fed decides tomorrow at 20:00: Trading Economics expects a 25bp hike to 4.00–4.25%.",
    "Gold -0.6% to $3,757, silver -0.5% to 45.08 ahead of the Fed and Thursday's CPI inflation. WTI crude +0.9% to $82.3 on shipping risk in the Strait of Hormuz. Bitcoin around $47,500 (Gemini).",
    "China CPI inflation is due overnight (2:30, consensus 0.6% y/y). Drafts will be settled tomorrow morning on daily candles; none clearly broke its levels today."
  ],
  instrumenty: {
    sp500: { kurs: 7246, zmiana: 0.32, tydzien: -1.34, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Trading Economics, after the session. Bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26649, zmiana: 0.74, tydzien: -1.54, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Trading Economics, after the session. Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3757.1, zmiana: -0.63, tydzien: 3.61, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0863, zmiana: -0.07, tydzien: -0.17, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.3014, zmiana: 0.15, tydzien: -0.18, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.77, zmiana: 0.26, tydzien: 0.74, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.08, zmiana: -0.48, tydzien: 4.89, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0689, zmiana: 0.0, tydzien: -0.7, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Monday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.3, zmiana: 0.87, tydzien: -0.12, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25732, zmiana: -0.26, tydzien: 1.41, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Close according to Trading Economics. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 47503, zmiana: 0.22, tydzien: -20.22, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 9 gru", wydarzenia: ["Chiny: inflacja CPI (2:30)", "USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (8 gru 2026)", nazwa_en: "Trading Economics: gold (8 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (8 gru 2026)", nazwa_en: "Trading Economics: US stock market (8 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (8 gru 2026)", nazwa_en: "Trading Economics: US dollar (8 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (8 gru 2026)", nazwa_en: "Trading Economics: crude oil (8 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (8 gru 2026)", nazwa_en: "Trading Economics: DAX (8 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (8 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (8 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: indeks NFIB w USA (listopad 2026)", nazwa_en: "Trading Economics: US NFIB index (November 2026)", url: "https://tradingeconomics.com/united-states/nfib-business-optimism-index" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: stopy procentowe w USA (kalendarz)", nazwa_en: "Trading Economics: US interest rate (calendar)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
