// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-15T13:55:00+01:00",
  stanNa_en: "Tuesday, 15 Dec 2026 (before the US session)",
  stanNa: "wtorek, 15 gru 2026 (przed sesją w USA)",
  naglowek_en: "The DAX loses 0.3–0.6% ahead of central bank decisions; US futures rise after Oracle's results. Gold +1.2%, silver +2.6%, the dollar near 106. US PPI inflation at 14:30.",
  naglowek: "DAX traci 0,3–0,6% przed decyzjami banków centralnych; kontrakty w USA rosną po wynikach Oracle. Złoto +1,2%, srebro +2,6%, dolar przy 106. O 14:30 inflacja PPI w USA.",
  punkty: [
    "DAX traci około 0,3–0,6% do około 25 200–25 270 pkt (Trading Economics), pod presją spółek technologicznych i banków oraz ostrożności przed decyzjami banków centralnych w tym tygodniu. Według nagłówka Trading Economics nastroje w niemieckiej gospodarce (ZEW) wyraźnie pogorszyły się w grudniu. Rano Nikkei stracił około 0,5–0,7%.",
    "W poniedziałek S&P 500 zamknął się na 6 984,58 (-1,2%), a Nasdaq 100 na 25 951,6 (-1,4%) według świec CNBC. Kontrakty w USA rosną po lepszych od oczekiwań wynikach Oracle (Trading Economics, bez poziomów).",
    "Indeks dolara około 106,0 (+0,1%), blisko najwyższego poziomu od marca 2025 r.; rynek wycenia prawdopodobną podwyżkę stóp Fed w styczniu. EUR/USD 1,0735, GBP/USD 1,2827, USD/JPY 161,99. O 14:30 USA publikują inflację PPI za listopad (poprzednio 6,5% r/r).",
    "Złoto zyskuje 1,2% do około 3 708 USD, a srebro 2,6% do 43,01. Ropa WTI około 77,2 USD (-0,4%), blisko najniższego poziomu od sierpnia, bo rynek oczekuje nadwyżki podaży. Bitcoin odbił do około 45 800 USD po nocnym spadku do 43 464 (Gemini).",
    "Na świecach z 14 grudnia rozliczyliśmy cztery szkice: spadkowe na srebro i bitcoina trafione, wzrostowe na EUR/USD i GBP/USD nietrafione. Dla tych instrumentów są nowe szkice; szkice wzrostowe na pary z dolarem są kontrariańskie i mają ciasne unieważnienia."
  ],
  punkty_en: [
    "The DAX loses about 0.3–0.6% to around 25,200–25,270 (Trading Economics), weighed down by tech stocks and banks and caution ahead of this week's central bank decisions. According to a Trading Economics headline, German economic sentiment (ZEW) fell sharply in December. Earlier the Nikkei lost about 0.5–0.7%.",
    "On Monday the S&P 500 closed at 6,984.58 (-1.2%) and the Nasdaq 100 at 25,951.6 (-1.4%) per CNBC candles. US futures rise after Oracle beat expectations (Trading Economics, no levels given).",
    "The dollar index is around 106.0 (+0.1%), near its highest since March 2025; markets price a likely Fed hike in January. EUR/USD 1.0735, GBP/USD 1.2827, USD/JPY 161.99. At 14:30 Warsaw time the US publishes November PPI inflation (previous 6.5% y/y).",
    "Gold gains 1.2% to around $3,708, and silver 2.6% to 43.01. WTI crude around $77.2 (-0.4%), near the lowest since August as markets expect a supply surplus. Bitcoin rebounded to around $45,800 after an overnight fall to 43,464 (Gemini).",
    "On the 14 December candles we settled four drafts: bearish silver and bitcoin hits, bullish EUR/USD and GBP/USD misses. These instruments have new drafts; the bullish dollar-pair drafts are contrarian with tight invalidations."
  ],
  instrumenty: {
    sp500: { kurs: 6984.58, zmiana: 0.0, tydzien: -3.29, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Monday's close (CNBC). Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 25951.6, zmiana: 0.0, tydzien: -1.9, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Monday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3707.8, zmiana: 1.16, tydzien: -1.93, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0735, zmiana: -0.06, tydzien: -1.25, notka: "Nowy szkic wzrostowy: cel 1,0849, unieważnienie 1,0736 (cena pod nim).", notka_en: "New bullish draft: target 1.0849, invalidation 1.0736 (price below it).", zrodlo: 2 },
    gbpusd: { kurs: 1.2827, zmiana: -0.15, tydzien: -1.29, notka: "Nowy szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim).", notka_en: "New bullish draft: target 1.3018, invalidation 1.2838 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 161.99, zmiana: 0.1, tydzien: 1.02, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.01, zmiana: 2.57, tydzien: -5.05, notka: "Nowy szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "New bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1532, zmiana: 0.0, tydzien: 2.07, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Monday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.19, zmiana: -0.43, tydzien: -5.39, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,68, unieważnienie 79,07.", notka_en: "Trading Economics (CFD). Bearish draft: target 75.68, invalidation 79.07.", zrodlo: 3 },
    dax: { kurs: 25204, zmiana: -0.61, tydzien: -2.31, notka: "Trading Economics, w trakcie sesji. Szkic spadkowy: cel 24 891, unieważnienie 25 649.", notka_en: "Trading Economics, during the session. Bearish draft: target 24,891, invalidation 25,649.", zrodlo: 8 },
    btcusd: { kurs: 45806, zmiana: 0.23, tydzien: -3.36, notka: "Gemini. Nowy szkic spadkowy: cel 42 884, unieważnienie 48 002.", notka_en: "Gemini. New bearish draft: target 42,884, invalidation 48,002.", zrodlo: 6 }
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
    { nazwa: "Trading Economics: DAX (15 gru 2026)", nazwa_en: "Trading Economics: DAX (15 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" }
  ]
};
