// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-31T22:35:00+01:00",
  stanNa_en: "Thursday, 31 Dec 2026 (evening, after the year's final session)",
  stanNa: "czwartek, 31 gru 2026 (wieczór, po ostatniej sesji roku)",
  naglowek_en: "The year's final session: S&P 500 about −1%, a fourth straight fall, but about +6% in 2026. The dollar around 107.4, its best year since 2015. WTI +5.6% to $80.6 (+40% on the year), gold +1.4% to $3,575 (−17.5% on the year). Markets closed on 1 January.",
  naglowek: "Ostatnia sesja roku: S&P 500 około −1%, czwarty spadek z rzędu, ale w 2026 około +6%. Dolar około 107,4, najlepszy rok od 2015. Ropa WTI +5,6% do 80,6 USD (+40% w roku), złoto +1,4% do 3 575 USD (−17,5% w roku). 1 stycznia rynki zamknięte.",
  punkty: [
    "Wall Street zakończyła rok czwartą sesją spadków: S&P 500 około −1% (około 7 255–7 262), Nasdaq 100 −1,1%, Dow około −0,9%. W całym 2026 S&P 500 zyskał około 6%, Nasdaq 100 około 8%, a Dow około 2% (Trading Economics, CFD).",
    "Indeks dolara wzrósł o około 0,4% do około 107,4, najwyżej od 22 miesięcy; w roku zyskał ponad 9%, najwięcej od 2015, przy jastrzębim Fed. EUR/USD 1,0544, GBP/USD 1,2666, USD/JPY 162,9.",
    "Ropa WTI wzrosła o około 5,6% do 80,6 USD na obawach o nowe ataki USA na Iran; w 2026 zyskała ponad 40%, najwięcej od pięciu lat.",
    "Złoto +1,4% do około 3 575 USD, ale w roku straciło około 17,5%, najwięcej od 2013. Srebro +4,5% do 42,28 (−41% w roku). Bitcoin oddał część wzrostów i jest około 49 000 USD (Gemini).",
    "S&P 500 zamknął się poniżej poziomu unieważnienia szkicu (7 302), srebro jest tuż pod oporem 42,315, a bitcoin blisko poziomu unieważnienia 49 054. Rozliczenia zrobi poranna aktualizacja na świecach dziennych. 1 stycznia giełdy są zamknięte."
  ],
  punkty_en: [
    "Wall Street ended the year with a fourth straight losing session: S&P 500 about −1% (around 7,255–7,262), Nasdaq 100 −1.1%, Dow about −0.9%. Over 2026 the S&P 500 gained about 6%, the Nasdaq 100 about 8% and the Dow about 2% (Trading Economics, CFD).",
    "The dollar index rose about 0.4% to around 107.4, a 22-month high; it gained more than 9% on the year, the most since 2015, on a hawkish Fed. EUR/USD 1.0544, GBP/USD 1.2666, USD/JPY 162.9.",
    "WTI crude rose about 5.6% to $80.6 on worries about new US strikes on Iran; it gained more than 40% in 2026, the most in five years.",
    "Gold +1.4% to around $3,575, but down about 17.5% on the year, the most since 2013. Silver +4.5% to 42.28 (−41% on the year). Bitcoin gave back some gains and is around $49,000 (Gemini).",
    "The S&P 500 closed below the draft's invalidation level (7,302), silver is just below the 42.315 resistance, and bitcoin is near its 49,054 invalidation level. The morning update will settle them on daily candles. Exchanges are closed on 1 January."
  ],
  instrumenty: {
    sp500: { kurs: 7254.59, zmiana: -1.05, tydzien: -2.37, notka: "Trading Economics (CFD), zamknięcie. Szkic wzrostowy: unieważnienie 7 302 (zamknięcie poniżej, rozliczenie rano).", notka_en: "Trading Economics (CFD), close. Bullish draft: invalidation 7,302 (closed below, settled in the morning).", zrodlo: 0 },
    nasdaq: { kurs: 27219.16, zmiana: -1.22, tydzien: -2.8, notka: "Trading Economics (CFD), zamknięcie. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics (CFD), close. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3575.31, zmiana: 1.43, tydzien: -1.68, notka: "Trading Economics, zamknięcie. Szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "Trading Economics, close. Bearish draft: target 3,503, invalidation 3,623.", zrodlo: 1 },
    eurusd: { kurs: 1.0544, zmiana: -0.51, tydzien: -1.49, notka: "Trading Economics. Brak szkicu (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. No draft (no sourced support level).", zrodlo: 2 },
    gbpusd: { kurs: 1.2666, zmiana: -0.28, tydzien: -0.97, notka: "Trading Economics. Szkic wzrostowy nietrafiony; nowego brak (brak poziomu wsparcia ze źródeł).", notka_en: "Trading Economics. Bullish draft missed; no new one (no sourced support level).", zrodlo: 2 },
    usdjpy: { kurs: 162.94, zmiana: 0.31, tydzien: 0.62, notka: "Trading Economics. Brak szkicu (brak poziomu oporu ze źródeł).", notka_en: "Trading Economics. No draft (no sourced resistance level).", zrodlo: 2 },
    xagusd: { kurs: 42.28, zmiana: 4.54, tydzien: -0.4, notka: "Trading Economics. Nowy szkic spadkowy: cel 38,18, unieważnienie 42,315.", notka_en: "Trading Economics. New bearish draft: target 38.18, invalidation 42.315.", zrodlo: 1 },
    usdpln: { kurs: 4.1918, zmiana: 0.0, tydzien: 1.54, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy trafił; nowego brak (brak poziomu oporu ze źródeł).", notka_en: "Wednesday's close (CNBC). Bullish draft hit; no new one (no sourced resistance level).", zrodlo: 5 },
    wti: { kurs: 80.6, zmiana: 5.55, tydzien: -0.41, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 75,57, unieważnienie 81,18.", notka_en: "Trading Economics (CFD). New bearish draft: target 75.57, invalidation 81.18.", zrodlo: 3 },
    dax: { kurs: 26585.1, zmiana: 0.0, tydzien: 1.06, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 26 797, unieważnienie 26 116. Dziś giełda zamknięta.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 26,797, invalidation 26,116. The exchange is closed today.", zrodlo: 5 },
    btcusd: { kurs: 49145, zmiana: -1.61, tydzien: -0.07, notka: "Gemini. Nowy szkic wzrostowy: cel 53 528, unieważnienie 49 054.", notka_en: "Gemini. New bullish draft: target 53,528, invalidation 49,054.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (31 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: gold and silver (31 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (31 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil (31 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (31 gru 2026)", nazwa_en: "Trading Economics: China manufacturing PMI (31 Dec 2026)", url: "https://tradingeconomics.com/china/business-confidence" }
  ]
};
