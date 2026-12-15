// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-15T07:55:00+01:00",
  stanNa_en: "Tuesday, 15 Dec 2026 (morning, before the European session)",
  stanNa: "wtorek, 15 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "Nikkei -0.5–0.7% after Wall Street losses; China output 4.6% y/y, below forecasts. Bitcoin falls to around $43,800. Four drafts settled: silver and bitcoin hits, EUR/USD and GBP/USD misses. US PPI inflation at 14:30.",
  naglowek: "Nikkei -0,5–0,7% za spadkami na Wall Street; produkcja w Chinach 4,6% r/r, poniżej prognoz. Bitcoin spada do około 43 800 USD. Rozliczono cztery szkice: srebro i bitcoin trafione, EUR/USD i GBP/USD nietrafione. O 14:30 inflacja PPI w USA.",
  punkty: [
    "W Tokio Nikkei 225 stracił około 0,5–0,7% do około 58 300–58 400 pkt (Trading Economics). Spadały spółki technologiczne na obawach o boom AI i dalsze podwyżki stóp w USA; inwestorzy przenosili się do obligacji. Produkcja przemysłowa w Chinach wzrosła w listopadzie o 4,6% r/r wobec konsensusu 5,0%; sprzedaż detaliczna również rozczarowała.",
    "W poniedziałek S&P 500 zamknął się na 6 984,58 (-1,2%), a Nasdaq 100 na 25 951,6 (-1,4%) według świec CNBC. DAX zamknął się na 25 358,3 (+0,2%).",
    "Indeks dolara około 105,95–106,06, najwyżej od marca 2025 r., po jastrzębim Fed. EUR/USD 1,0724, GBP/USD 1,2835, USD/JPY 161,88. O 14:30 USA publikują inflację PPI za listopad (poprzednio 6,5% r/r).",
    "Złoto odbija o 0,9% do około 3 695 USD, a srebro o 1,5% do 42,55. Ropa WTI 77,83 USD (+0,4%), blisko najniższego poziomu od sierpnia, bo rynek oczekuje dużej nadwyżki podaży w 2027 r. Bitcoin spadł do około 43 800 USD (Gemini).",
    "Na świecach z 14 grudnia rozliczyliśmy cztery szkice: spadkowe na srebro i bitcoina trafione, wzrostowe na EUR/USD i GBP/USD nietrafione. Dla tych instrumentów są nowe szkice; szkice wzrostowe na pary z dolarem są kontrariańskie i mają ciasne unieważnienia."
  ],
  punkty_en: [
    "In Tokyo the Nikkei 225 lost about 0.5–0.7% to around 58,300–58,400 (Trading Economics). Tech stocks fell on AI-boom worries and further US rate hikes; investors moved into bonds. China's industrial production rose 4.6% y/y in November against a 5.0% consensus; retail sales also disappointed.",
    "On Monday the S&P 500 closed at 6,984.58 (-1.2%) and the Nasdaq 100 at 25,951.6 (-1.4%) per CNBC candles. The DAX closed at 25,358.3 (+0.2%).",
    "The dollar index is around 105.95–106.06, the highest since March 2025, after a hawkish Fed. EUR/USD 1.0724, GBP/USD 1.2835, USD/JPY 161.88. At 14:30 Warsaw time the US publishes November PPI inflation (previous 6.5% y/y).",
    "Gold rebounds 0.9% to around $3,695, and silver 1.5% to 42.55. WTI crude $77.83 (+0.4%), near the lowest since August as markets expect a large supply surplus in 2027. Bitcoin fell to around $43,800 (Gemini).",
    "On the 14 December candles we settled four drafts: bearish silver and bitcoin hits, bullish EUR/USD and GBP/USD misses. These instruments have new drafts; the bullish dollar-pair drafts are contrarian with tight invalidations."
  ],
  instrumenty: {
    sp500: { kurs: 6984.58, zmiana: 0.0, tydzien: -3.29, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Monday's close (CNBC). Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 25951.6, zmiana: 0.0, tydzien: -1.9, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Monday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3695.5, zmiana: 0.82, tydzien: -2.26, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0724, zmiana: -0.16, tydzien: -1.35, notka: "Nowy szkic wzrostowy: cel 1,0849, unieważnienie 1,0736 (cena pod nim).", notka_en: "New bullish draft: target 1.0849, invalidation 1.0736 (price below it).", zrodlo: 2 },
    gbpusd: { kurs: 1.2835, zmiana: -0.09, tydzien: -1.23, notka: "Nowy szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim).", notka_en: "New bullish draft: target 1.3018, invalidation 1.2838 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 161.88, zmiana: 0.03, tydzien: 0.95, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 42.55, zmiana: 1.47, tydzien: -6.07, notka: "Nowy szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "New bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1532, zmiana: 0.0, tydzien: 2.07, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Monday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.83, zmiana: 0.4, tydzien: -4.61, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). Bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25358.3, zmiana: 0.0, tydzien: -1.71, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Monday's close (CNBC). Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 5 },
    btcusd: { kurs: 43816, zmiana: -4.13, tydzien: -7.56, notka: "Gemini. Nowy szkic spadkowy: cel 42 884, unieważnienie 48 002.", notka_en: "Gemini. New bearish draft: target 42,884, invalidation 48,002.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w Japonii (15 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (15 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (15 gru 2026)", nazwa_en: "Trading Economics: US dollar (15 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (15 gru 2026)", nazwa_en: "Trading Economics: crude oil, gold and silver (15 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: produkcja przemysłowa w Chinach (15 gru 2026)", nazwa_en: "Trading Economics: China industrial production (15 Dec 2026)", url: "https://tradingeconomics.com/china/industrial-production" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (15 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (15 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" },
    { nazwa: "Trading Economics: srebro", nazwa_en: "Trading Economics: silver", url: "https://tradingeconomics.com/commodity/silver" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" }
  ]
};
