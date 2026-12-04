// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-04T22:35:00+01:00",
  stanNa_en: "Friday, 4 Dec 2026 (after the US session)",
  stanNa: "piątek, 4 gru 2026 (po sesji w USA)",
  naglowek_en: "US payrolls fell by 6K in November (consensus +90K). Nasdaq 100 -2.6% on an AI sell-off, S&P 500 -1.5%. Gold +1.4% to around $3,780, bitcoin below $49K.",
  naglowek: "Zatrudnienie w USA spadło w listopadzie o 6 tys. (konsensus +90 tys.). Nasdaq 100 -2,6% na wyprzedaży spółek AI, S&P 500 -1,5%. Złoto +1,4% do około 3 780 USD, bitcoin poniżej 49 tys. USD.",
  punkty: [
    "Raport z rynku pracy USA rozczarował: zatrudnienie poza rolnictwem spadło o 6 tys. przy konsensusie +90 tys., a dane za wrzesień i październik obniżono łącznie o 78 tys. Stopa bezrobocia spadła do 4,0%, ale głównie przez odpływ ludzi z rynku pracy (aktywność 61,8%). Płace wzrosły o 0,2% m/m.",
    "Według Trading Economics Nasdaq 100 stracił 2,6% do około 26 840, S&P 500 około 1,5% do około 7 290, Dow 0,7%. Wyprzedaż objęła spółki AI po doniesieniach, że OpenAI nie osiągnęło celu przychodów: Nvidia około -7,7%, Broadcom -7,8%, AMD około -8%. DAX zamknął się wzrostem o około 0,4% do około 25 910 dzięki Rheinmetall i spółkom zbrojeniowym.",
    "Słabe dane osłabiły dolara: indeks około 104,9, EUR/USD 1,0829, GBP/USD 1,2990, USD/JPY 160,67. Trading Economics podaje, że rynek wciąż wycenia w około 88% podwyżkę stóp Fed o 25 pb na posiedzeniu 9 grudnia.",
    "Złoto według Trading Economics wzrosło o około 1,4% do około 3 780 USD, srebro o około 1,3% do około 46,1. Notowania w ciągu dnia były rozbieżne, a złoto jest przy poziomie unieważnienia 3 775 szkicu spadkowego. Ropa WTI -1,4% do około 83,1 USD po czwartym tygodniowym wzroście zapasów w USA. Bitcoin spadł do około 48 300 USD (Gemini, minimum 47 410).",
    "Rozliczenie szkiców po świecach dziennych nastąpi w poniedziałek rano. Zamknięcia pod poziomami unieważnienia sugerują nietrafienie szkiców wzrostowych na S&P 500 i bitcoina; DAX był blisko celu 25 946. W przyszłym tygodniu decyzja Fed (9 gru) i inflacja CPI w USA (10 gru)."
  ],
  punkty_en: [
    "The US jobs report disappointed: nonfarm payrolls fell by 6K against a +90K consensus, and September and October were revised down by a combined 78K. The unemployment rate fell to 4.0%, but mainly because people left the labour force (participation 61.8%). Wages rose 0.2% m/m.",
    "According to Trading Economics the Nasdaq 100 lost 2.6% to around 26,840, the S&P 500 about 1.5% to around 7,290 and the Dow 0.7%. AI stocks sold off after reports that OpenAI missed its revenue target: Nvidia about -7.7%, Broadcom -7.8%, AMD about -8%. The DAX closed about 0.4% higher at around 25,910, helped by Rheinmetall and defence stocks.",
    "The weak data weighed on the dollar: the index near 104.9, EUR/USD 1.0829, GBP/USD 1.2990, USD/JPY 160.67. Trading Economics says markets still price about an 88% chance of a 25bp Fed hike at the 9 December meeting.",
    "Gold rose about 1.4% to around $3,780 according to Trading Economics, silver about 1.3% to around 46.1. Intraday quotes diverged, and gold sits at the bearish draft's 3,775 invalidation level. WTI crude fell 1.4% to around $83.1 after a fourth weekly US inventory build. Bitcoin fell to around $48,300 (Gemini, low 47,410).",
    "Drafts will be settled from daily candles on Monday morning. Closes below the invalidation levels point to misses for the bullish S&P 500 and bitcoin drafts; the DAX came close to its 25,946 target. Next week brings the Fed decision (9 Dec) and US CPI inflation (10 Dec)."
  ],
  instrumenty: {
    sp500: { kurs: 7287, zmiana: -1.61, tydzien: -0.14, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 7 516, unieważnienie 7 305 (cena pod nim).", notka_en: "Trading Economics, after the session. Bullish draft: target 7,516, invalidation 7,305 (price below it).", zrodlo: 1 },
    nasdaq: { kurs: 26837, zmiana: -2.8, tydzien: 0.41, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Trading Economics, after the session. Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3784, zmiana: 1.37, tydzien: 3.64, notka: "Trading Economics (CFD, notowania rozbieżne). Szkic spadkowy: cel 3 571, unieważnienie 3 775 (cena przy nim).", notka_en: "Trading Economics (CFD, quotes diverge). Bearish draft: target 3,571, invalidation 3,775 (price at it).", zrodlo: 0 },
    eurusd: { kurs: 1.0829, zmiana: 0.11, tydzien: -0.96, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.299, zmiana: 0.17, tydzien: -0.8, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.67, zmiana: -0.12, tydzien: 0.7, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 46.15, zmiana: 1.29, tydzien: 5.51, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0979, zmiana: 0.0, tydzien: 0.45, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 83.1, zmiana: -1.49, tydzien: 0.02, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25914, zmiana: 0.39, tydzien: 1.86, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 25 946 blisko ceny, unieważnienie 24 698.", notka_en: "Close according to Trading Economics. Bullish draft: 25,946 target close to the price, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 48290, zmiana: -8.46, tydzien: -19.33, notka: "Gemini. Cena pod poziomem unieważnienia 50 730 szkicu wzrostowego.", notka_en: "Gemini. Price below the bullish draft's 50,730 invalidation level.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 9 gru", wydarzenia: ["USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (4 gru 2026)", nazwa_en: "Trading Economics: gold (4 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (4 gru 2026)", nazwa_en: "Trading Economics: US stock market (4 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (4 gru 2026)", nazwa_en: "Trading Economics: US dollar (4 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (4 gru 2026)", nazwa_en: "Trading Economics: crude oil (4 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: DAX (4 gru 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX (4 Dec 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (4 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (4 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: zatrudnienie poza rolnictwem w USA, listopad 2026", nazwa_en: "Trading Economics: US nonfarm payrolls, November 2026", url: "https://tradingeconomics.com/united-states/non-farm-payrolls" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
