// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-11T13:55:00+01:00",
  stanNa_en: "Friday, 11 Dec 2026 (before the US session)",
  stanNa: "piątek, 11 gru 2026 (przed sesją w USA)",
  naglowek_en: "The DAX loses about 1.5%, but US futures rebound (Nasdaq 100 +0.7%). The dollar weakens 0.5%, gold +1%, silver +2%. WTI crude -5% to around $77.7, the lowest since August. UK GDP flat in October.",
  naglowek: "DAX traci około 1,5%, ale kontrakty w USA odbijają (Nasdaq 100 +0,7%). Dolar słabnie o 0,5%, złoto +1%, srebro +2%. Ropa WTI -5% do około 77,7 USD, najniżej od sierpnia. PKB Wielkiej Brytanii w październiku bez zmian.",
  punkty: [
    "DAX traci około 1,5% do około 25 200 pkt (Trading Economics) w drugim dniu globalnej wyprzedaży. Spadki prowadzą Infineon, Siemens, Siemens Energy i SAP, a Deutsche Bank traci około 3,6%. Rynek obawia się dalszego zaostrzania polityki pieniężnej i kosztu finansowania AI.",
    "Kontrakty w USA odbijają po czwartkowej wyprzedaży: na S&P 500 +0,4%, na Nasdaq 100 +0,7%, na Dow około +150 pkt (Trading Economics). W czwartek S&P 500 zamknął się na 7 046,57, a Nasdaq 100 na 25 980,1 (CNBC).",
    "Dolar słabnie: indeks około 105,15 (-0,5%), ale zmierza do siódmego tygodniowego wzrostu z rzędu. EUR/USD 1,0822 (+0,5%), GBP/USD 1,2955 (+0,3%), USD/JPY 161,18. PKB Wielkiej Brytanii w październiku wyniósł 0,0% m/m wobec konsensusu +0,1%; usługi spadły o 0,1%.",
    "Złoto zyskuje około 1% do około 3 720 USD, a srebro około 2% do 44,09. Ropa WTI spada o około 5% do około 77,7 USD, najniżej od sierpnia, bo maleją obawy o zakłócenia dostaw z Bliskiego Wschodu. Bitcoin około 46 700 USD (Gemini).",
    "Rano rozliczyliśmy sześć szkiców (S&P 500 i srebro trafione; Nasdaq 100, EUR/USD, GBP/USD i USD/PLN nietrafione). Ropa WTI jest wyraźnie pod celem 79,87 szkicu spadkowego, a DAX pod poziomem unieważnienia 25 603 szkicu wzrostowego; oba rozliczymy na świecach dziennych."
  ],
  punkty_en: [
    "The DAX loses about 1.5% to around 25,200 (Trading Economics) on the second day of a global sell-off. Infineon, Siemens, Siemens Energy and SAP lead the losses, and Deutsche Bank loses about 3.6%. Markets worry about further monetary tightening and the cost of funding AI.",
    "US futures rebound after Thursday's sell-off: S&P 500 +0.4%, Nasdaq 100 +0.7%, Dow about +150 points (Trading Economics). On Thursday the S&P 500 closed at 7,046.57 and the Nasdaq 100 at 25,980.1 (CNBC).",
    "The dollar weakens: the index is around 105.15 (-0.5%), but it is heading for a seventh straight weekly gain. EUR/USD 1.0822 (+0.5%), GBP/USD 1.2955 (+0.3%), USD/JPY 161.18. UK GDP was 0.0% m/m in October against a +0.1% consensus; services fell 0.1%.",
    "Gold gains about 1% to around $3,720 and silver about 2% to 44.09. WTI crude falls about 5% to around $77.7, the lowest since August, as fears of Middle East supply disruption ease. Bitcoin around $46,700 (Gemini).",
    "This morning we settled six drafts (S&P 500 and silver hits; Nasdaq 100, EUR/USD, GBP/USD and USD/PLN misses). WTI crude is clearly below the 79.87 target of its bearish draft, and the DAX is below the 25,603 invalidation level of its bullish draft; both will be settled on daily candles."
  ],
  instrumenty: {
    sp500: { kurs: 7046.57, zmiana: 0.0, tydzien: -4.85, notka: "Czwartkowe zamknięcie (CNBC); kontrakty około +0,4%. Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Thursday's close (CNBC); futures about +0.4%. Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 25980.1, zmiana: 0.0, tydzien: -5.91, notka: "Czwartkowe zamknięcie (CNBC); kontrakty około +0,7%. Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Thursday's close (CNBC); futures about +0.7%. Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3720, zmiana: 1.03, tydzien: -0.34, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0822, zmiana: 0.57, tydzien: 0.05, notka: "Szkic wzrostowy: cel 1,0897, unieważnienie 1,0752.", notka_en: "Bullish draft: target 1.0897, invalidation 1.0752.", zrodlo: 2 },
    gbpusd: { kurs: 1.2955, zmiana: 0.38, tydzien: -0.1, notka: "Szkic wzrostowy: cel 1,3053, unieważnienie 1,2899.", notka_en: "Bullish draft: target 1.3053, invalidation 1.2899.", zrodlo: 2 },
    usdjpy: { kurs: 161.18, zmiana: -0.27, tydzien: 0.19, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 44.09, zmiana: 2.31, tydzien: -3.23, notka: "Szkic spadkowy: cel 42,22, unieważnienie 44,38 (cena blisko niego).", notka_en: "Bearish draft: target 42.22, invalidation 44.38 (price near it).", zrodlo: 7 },
    usdpln: { kurs: 4.158, zmiana: 0.0, tydzien: 1.47, notka: "Czwartkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Thursday's close (CNBC). New bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.7, zmiana: -5.14, tydzien: -7.89, notka: "Trading Economics (CFD). Szkic spadkowy: cel 79,87 (cena pod nim), unieważnienie 84,58.", notka_en: "Trading Economics (CFD). Bearish draft: target 79.87 (price below it), invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25200, zmiana: -1.58, tydzien: -2.37, notka: "Trading Economics (notowania rozbieżne). Szkic wzrostowy: cel 26 441, unieważnienie 25 603 (cena pod nim).", notka_en: "Trading Economics (quotes diverge). Bullish draft: target 26,441, invalidation 25,603 (price below it).", zrodlo: 4 },
    btcusd: { kurs: 46684, zmiana: -0.43, tydzien: -11.5, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (11 gru 2026)", nazwa_en: "Trading Economics: gold (11 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (11 gru 2026)", nazwa_en: "Trading Economics: US stock market (11 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (11 gru 2026)", nazwa_en: "Trading Economics: US dollar (11 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (11 gru 2026)", nazwa_en: "Trading Economics: crude oil (11 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (11 gru 2026)", nazwa_en: "Trading Economics: DAX (11 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (11 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (11 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: srebro (11 gru 2026)", nazwa_en: "Trading Economics: silver (11 Dec 2026)", url: "https://tradingeconomics.com/commodity/silver" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" },
    { nazwa: "Trading Economics: inflacja PPI w USA (kalendarz)", nazwa_en: "Trading Economics: US PPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/producer-prices-change" }
  ]
};
