// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-17T07:55:00+01:00",
  stanNa_en: "Thursday, 17 Dec 2026 (morning, before the European session)",
  stanNa: "czwartek, 17 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "Nikkei +2.8% on an AI and chip rally. Today the Bank of England (13:00) and the ECB (14:15, a hike to 2.90% expected). Five drafts settled: crude, DAX and bitcoin hits, EUR/USD and USD/PLN misses.",
  naglowek: "Nikkei +2,8% na rajdzie spółek AI i chipów. Dziś Bank Anglii (13:00) i EBC (14:15, oczekiwana podwyżka do 2,90%). Rozliczono pięć szkiców: ropa, DAX i bitcoin trafione, EUR/USD i USD/PLN nietrafione.",
  punkty: [
    "W Tokio Nikkei 225 zyskał około 2,8% do około 59 650–59 770 pkt (Trading Economics). Rosły spółki technologiczne i związane z AI po doniesieniach, że Anthropic chce kupić chipy Nvidii za około 17 mld USD, oraz po porozumieniu Trumpa i Xi w sprawie półprzewodników. Kospi zyskał około 1,7%.",
    "W środę S&P 500 zamknął się na 6 974,08 (+1,2%), a Nasdaq 100 na 26 252,7 (+2,0%) według świec CNBC. DAX spadł o 1,3% do 24 823,4.",
    "Indeks dolara oddaje 0,1% do 106,48, wciąż blisko najwyższego poziomu od marca 2025 r. EUR/USD 1,0679, GBP/USD 1,2770, USD/JPY 162,10. O 13:00 decyzja Banku Anglii (stopa 4,00%, oczekiwany podział głosów 5 do 4 za podwyżką), a o 14:15 EBC (konsensus: podwyżka do 2,90%).",
    "Ropa WTI zyskuje 1,6% do 79,59 USD po atakach na tankowce w Zatoce Perskiej i Cieśninie Ormuz. Złoto +0,7% do około 3 682 USD, srebro +2,1% do 43,23. Bitcoin odbił do około 45 100 USD (Gemini).",
    "Na świecach z 15 i 16 grudnia rozliczyliśmy pięć szkiców: spadkowe na ropę WTI, DAX i bitcoina trafione, wzrostowy na EUR/USD i spadkowy na USD/PLN nietrafione. Dla tych instrumentów są nowe szkice. Brakuje środowej świecy GBP/USD; szkic na tę parę rozliczymy po jej pobraniu."
  ],
  punkty_en: [
    "In Tokyo the Nikkei 225 gained about 2.8% to around 59,650–59,770 (Trading Economics). Tech and AI-linked stocks rose after reports that Anthropic plans to buy about $17B of Nvidia chips and a Trump–Xi agreement on semiconductors. The Kospi gained about 1.7%.",
    "On Wednesday the S&P 500 closed at 6,974.08 (+1.2%) and the Nasdaq 100 at 26,252.7 (+2.0%) per CNBC candles. The DAX fell 1.3% to 24,823.4.",
    "The dollar index gives back 0.1% to 106.48, still near its highest since March 2025. EUR/USD 1.0679, GBP/USD 1.2770, USD/JPY 162.10. The Bank of England decides at 13:00 Warsaw time (rate 4.00%, expected vote split 5 to 4 for a hike), and the ECB at 14:15 (consensus: a hike to 2.90%).",
    "WTI crude gains 1.6% to $79.59 after tanker attacks in the Persian Gulf and the Strait of Hormuz. Gold +0.7% to around $3,682, silver +2.1% to 43.23. Bitcoin rebounded to around $45,100 (Gemini).",
    "On the 15 and 16 December candles we settled five drafts: the bearish WTI, DAX and bitcoin drafts were hits, and the bullish EUR/USD and bearish USD/PLN drafts misses. These instruments have new drafts. Wednesday's GBP/USD candle is missing; that pair's draft will be settled once it arrives."
  ],
  instrumenty: {
    sp500: { kurs: 6974.08, zmiana: 0.0, tydzien: -3.91, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 025, unieważnienie 6 883.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 7,025, invalidation 6,883.", zrodlo: 1 },
    nasdaq: { kurs: 26252.7, zmiana: 0.0, tydzien: -2.23, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3682.2, zmiana: 0.68, tydzien: -3.9, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0679, zmiana: 0.12, tydzien: -1.92, notka: "Nowy szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "New bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.277, zmiana: -0.56, tydzien: -2.15, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim). Zmiana dzienna liczona od 15 gru.", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838 (price below it). Daily change measured from 15 Dec.", zrodlo: 2 },
    usdjpy: { kurs: 162.1, zmiana: -0.07, tydzien: 0.67, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 43.23, zmiana: 2.07, tydzien: -8.0, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1845, zmiana: 0.0, tydzien: 2.67, notka: "Środowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Wednesday's close (CNBC). New bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 79.59, zmiana: 1.6, tydzien: -2.95, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,57, unieważnienie 79,69 (cena blisko niego).", notka_en: "Trading Economics (CFD). New bearish draft: target 75.57, invalidation 79.69 (price near it).", zrodlo: 3 },
    dax: { kurs: 24823.4, zmiana: 0.0, tydzien: -4.43, notka: "Środowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 24 557, unieważnienie 25 345.", notka_en: "Wednesday's close (CNBC). New bearish draft: target 24,557, invalidation 25,345.", zrodlo: 5 },
    btcusd: { kurs: 45107, zmiana: 2.56, tydzien: -10.57, notka: "Gemini. Nowy szkic spadkowy: cel 42 450, unieważnienie 46 131.", notka_en: "Gemini. New bearish draft: target 42,450, invalidation 46,131.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w Japonii (17 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (17 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "CNBC: świece dzienne S&P 500", nazwa_en: "CNBC: S&P 500 daily candles", url: "https://www.cnbc.com/quotes/.SPX" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w strefie euro (kalendarz)", nazwa_en: "Trading Economics: euro area interest rate (calendar)", url: "https://tradingeconomics.com/euro-area/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Wielkiej Brytanii (kalendarz)", nazwa_en: "Trading Economics: UK interest rate (calendar)", url: "https://tradingeconomics.com/united-kingdom/interest-rate" },
    { nazwa: "Trading Economics: DAX (16 gru 2026)", nazwa_en: "Trading Economics: DAX (16 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w USA (16 gru 2026)", nazwa_en: "Trading Economics: US stock market (16 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" }
  ]
};
