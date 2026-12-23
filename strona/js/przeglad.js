// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-23T13:58:00+01:00",
  stanNa_en: "Wednesday, 23 Dec 2026 (afternoon, before the US session)",
  stanNa: "środa, 23 gru 2026 (po południu, przed sesją w USA)",
  naglowek_en: "The DAX +1.7% to around 26,390, its highest in over a month, in the last session before the Christmas break. WTI crude -2.8% to around $82 after Trump said there were no plans to strike Iran. The dollar +0.2% ahead of PCE inflation data at 14:30 Warsaw time.",
  naglowek: "DAX +1,7% do około 26 390 pkt, najwyżej od ponad miesiąca, na ostatniej sesji przed przerwą świąteczną. Ropa WTI -2,8% do około 82 USD po słowach Trumpa o braku planów ataku na Iran. Dolar +0,2% przed danymi o inflacji PCE o 14:30.",
  punkty: [
    "DAX zyskuje według Trading Economics około 1,7% do około 26 390 pkt, najwyżej od ponad miesiąca, na ostatniej sesji przed przerwą świąteczną. Prowadzą banki (Commerzbank +1,8%, Deutsche Bank +1,7%), rosną też auta i spółki technologiczne; nastroje poprawia tańsza ropa.",
    "Kontrakty na indeksy w USA są bez większych zmian, a spółki półprzewodnikowe nadal pod presją (Trading Economics). Rynek oczekuje, że bazowa inflacja PCE wzrosła w listopadzie do 3,4%.",
    "Indeks dolara wzrósł o około 0,2% do 106,3, blisko 21-miesięcznego szczytu; rentowność 10-letnich obligacji USA jest powyżej 5%. EUR/USD 1,0677, GBP/USD 1,2761, USD/JPY 161,8.",
    "Ropa WTI spadła o około 2,8% do 82 USD po słowach Trumpa, że nie ma natychmiastowych planów wznowienia ataków na Iran. Złoto około 3 600 USD (bez zmian), srebro -0,6% do 41,34. Bitcoin około 47 300 USD (Gemini).",
    "Żaden otwarty szkic nie został dziś wyraźnie rozstrzygnięty; DAX zbliża się do celu szkicu wzrostowego (26 441). O 14:30 finalny PKB USA za III kwartał (konsensus 4,3%) i bazowa inflacja PCE (konsensus 3,3%, według części prognoz 3,4%). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the DAX gains about 1.7% to around 26,390, its highest in over a month, in the last session before the Christmas break. Banks lead (Commerzbank +1.8%, Deutsche Bank +1.7%), autos and tech also rise; cheaper oil lifts sentiment.",
    "US index futures are little changed, and chipmakers remain under pressure (Trading Economics). Markets expect core PCE inflation to have risen to 3.4% in November.",
    "The dollar index rose about 0.2% to 106.3, near a 21-month high; the 10-year US Treasury yield is above 5%. EUR/USD 1.0677, GBP/USD 1.2761, USD/JPY 161.8.",
    "WTI crude fell about 2.8% to $82 after Trump said there were no immediate plans to resume strikes on Iran. Gold around $3,600 (flat), silver -0.6% to 41.34. Bitcoin around $47,300 (Gemini).",
    "No open draft was clearly decided today; the DAX is approaching the target of its bullish draft (26,441). At 14:30 Warsaw time, the final US Q3 GDP (consensus 4.3%) and core PCE inflation (consensus 3.3%, some forecasts 3.4%). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7318.07, zmiana: 0.0, tydzien: 4.93, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27528.3, zmiana: 0.0, tydzien: 4.86, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3600.2, zmiana: 0.03, tydzien: -1.57, notka: "Trading Economics. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0677, zmiana: -0.2, tydzien: 0.1, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2761, zmiana: -0.23, tydzien: 0.05, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.78, zmiana: 0.07, tydzien: -0.27, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 41.34, zmiana: -0.58, tydzien: -2.39, notka: "Trading Economics. Szkic spadkowy: cel 40,70, unieważnienie 42,32.", notka_en: "Trading Economics. Bearish draft: target 40.70, invalidation 42.32.", zrodlo: 1 },
    usdpln: { kurs: 4.1463, zmiana: 0.0, tydzien: -0.91, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 81.95, zmiana: -2.83, tydzien: 4.61, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 85,95, unieważnienie 81,01 (cena blisko).", notka_en: "Trading Economics (CFD). Bullish draft: target 85.95, invalidation 81.01 (price close to it).", zrodlo: 3 },
    dax: { kurs: 26392.4, zmiana: 1.74, tydzien: 6.32, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 441 (cena blisko), unieważnienie 25 620.", notka_en: "Trading Economics, intraday. Bullish draft: target 26,441 (price close to it), invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 47291, zmiana: -1.43, tydzien: 7.52, notka: "Gemini. Szkic wzrostowy: cel 48 721, unieważnienie 46 626.", notka_en: "Gemini. Bullish draft: target 48,721, invalidation 46,626.", zrodlo: 6 }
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
    { nazwa: "Trading Economics: stopy procentowe w Chinach (LPR, 21 gru 2026)", nazwa_en: "Trading Economics: China interest rate (LPR, 21 Dec 2026)", url: "https://tradingeconomics.com/china/interest-rate" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (23 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (23 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
