// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-23T22:35:00+01:00",
  stanNa_en: "Wednesday, 23 Dec 2026 (after the US session)",
  stanNa: "środa, 23 gru 2026 (po sesji w USA)",
  naglowek_en: "US core PCE inflation rose to 3.4%, a three-year high; Q3 GDP was confirmed at 4.3%. Even so, the S&P 500 +0.8%, Nasdaq 100 +1.2%. WTI crude -3.5% to around $81.3 after Trump's comments on Iran. A shortened US session tomorrow, a Christmas break in Europe.",
  naglowek: "Bazowa inflacja PCE w USA wzrosła do 3,4%, najwyżej od trzech lat; PKB za III kwartał potwierdzony na 4,3%. Mimo to S&P 500 +0,8%, Nasdaq 100 +1,2%. Ropa WTI -3,5% do około 81,3 USD po słowach Trumpa o Iranie. Jutro skrócona sesja w USA, w Europie przerwa świąteczna.",
  punkty: [
    "Bazowa inflacja PCE wzrosła w listopadzie do 3,4% r/r z 3,3%, zgodnie z konsensusem, najwyżej od trzech lat; m/m wzrosła o 0,2%. Ogólna PCE spadła do 3,8% z 3,9%. Finalny odczyt PKB za III kwartał potwierdził wzrost o 4,3% (zannualizowany).",
    "Według Trading Economics S&P 500 wzrósł o około 0,8% do około 7 379, Nasdaq 100 o 1,2% do 27 878, a Dow o około 0,6% do 50 109.",
    "DAX zamknął się wzrostem o około 1,7% do około 26 390 pkt, najwyżej od ponad miesiąca, na ostatniej sesji przed przerwą świąteczną; prowadziły banki.",
    "Indeks dolara wzrósł o około 0,2% do 106,3 po danych o inflacji; rynek wycenia około 85% szans na styczniową podwyżkę stóp Fed. EUR/USD 1,0677, GBP/USD 1,2752, USD/JPY 161,8. Ropa WTI spadła o około 3,5% do 81,3 USD, gdy Trump odłożył plany natychmiastowej akcji wobec Iranu. Złoto +0,6% do około 3 620 USD, srebro +1% do 42,00. Bitcoin około 46 800 USD (Gemini).",
    "DAX zbliżył się do celu szkicu wzrostowego (26 441), a ropa WTI do poziomu unieważnienia swojego szkicu (81,01). Rozliczenie jutro rano na świecach dziennych. Jutro skrócona sesja w USA, giełdy w Niemczech zamknięte do 28 grudnia. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "Core PCE inflation rose to 3.4% y/y in November from 3.3%, in line with consensus and a three-year high; it rose 0.2% m/m. Headline PCE eased to 3.8% from 3.9%. The final Q3 GDP reading confirmed annualised growth of 4.3%.",
    "According to Trading Economics the S&P 500 rose about 0.8% to around 7,379, the Nasdaq 100 1.2% to 27,878 and the Dow about 0.6% to 50,109.",
    "The DAX closed about 1.7% higher at around 26,390, its highest in over a month, in the last session before the Christmas break; banks led.",
    "The dollar index rose about 0.2% to 106.3 after the inflation data; markets price about an 85% chance of a January Fed hike. EUR/USD 1.0677, GBP/USD 1.2752, USD/JPY 161.8. WTI crude fell about 3.5% to $81.3 as Trump deferred plans for immediate action against Iran. Gold +0.6% to around $3,620, silver +1% to 42.00. Bitcoin around $46,800 (Gemini).",
    "The DAX neared the target of its bullish draft (26,441), and WTI crude neared the invalidation level of its draft (81.01). Settlement tomorrow morning on daily candles. A shortened US session tomorrow; German exchanges are closed until 28 December. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7378.6, zmiana: 0.83, tydzien: 5.8, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27877.8, zmiana: 1.27, tydzien: 6.19, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics, after the session. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3621.6, zmiana: 0.62, tydzien: -0.98, notka: "Trading Economics. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0677, zmiana: -0.2, tydzien: 0.1, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2752, zmiana: -0.3, tydzien: -0.02, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.82, zmiana: 0.09, tydzien: -0.25, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.0, zmiana: 1.01, tydzien: -0.84, notka: "Trading Economics. Szkic spadkowy: cel 40,70, unieważnienie 42,32.", notka_en: "Trading Economics. Bearish draft: target 40.70, invalidation 42.32.", zrodlo: 1 },
    usdpln: { kurs: 4.1463, zmiana: 0.0, tydzien: -0.91, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 81.3, zmiana: -3.6, tydzien: 3.78, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 85,95, unieważnienie 81,01 (cena blisko).", notka_en: "Trading Economics (CFD). Bullish draft: target 85.95, invalidation 81.01 (price close to it).", zrodlo: 3 },
    dax: { kurs: 26392.4, zmiana: 1.74, tydzien: 6.32, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 26 441 (cena blisko), unieważnienie 25 620.", notka_en: "Close according to Trading Economics. Bullish draft: target 26,441 (price close to it), invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 46823, zmiana: -2.4, tydzien: 6.46, notka: "Gemini. Szkic wzrostowy: cel 48 721, unieważnienie 46 626.", notka_en: "Gemini. Bullish draft: target 48,721, invalidation 46,626.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (21 gru 2026)", nazwa_en: "Trading Economics: gold and silver (21 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: bazowa inflacja PCE w USA (23 gru 2026)", nazwa_en: "Trading Economics: US core PCE inflation (23 Dec 2026)", url: "https://tradingeconomics.com/united-states/core-pce-price-index-annual-change" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (23 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (23 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
