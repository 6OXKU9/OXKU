// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-11T22:35:00+01:00",
  stanNa_en: "Friday, 11 Dec 2026 (after the US session)",
  stanNa: "piątek, 11 gru 2026 (po sesji w USA)",
  naglowek_en: "A tech rebound: Nasdaq 100 +1.3%, S&P 500 about +0.5%, Dow -0.3%. WTI crude -6% to $77, the lowest since August. Gold +1.1%, silver +1.5%. DAX -1.4%. The dollar ends a seventh straight weekly gain.",
  naglowek: "Odbicie technologii: Nasdaq 100 +1,3%, S&P 500 około +0,5%, Dow -0,3%. Ropa WTI -6% do 77 USD, najniżej od sierpnia. Złoto +1,1%, srebro +1,5%. DAX -1,4%. Dolar zamyka siódmy tydzień wzrostów.",
  punkty: [
    "Według Trading Economics S&P 500 zyskał około 0,3–0,5% do około 7 083, a Nasdaq 100 1,3% do 26 338; Dow stracił około 0,25% do 49 114. Odbiły spółki półprzewodnikowe po czwartkowej wyprzedaży, a spadek cen ropy złagodził obawy o inflację. W skali tygodnia S&P 500 stracił około 2,6%. Notowania są przybliżone (CFD), rozliczenie na świecach CNBC.",
    "DAX zamknął się spadkiem o 1,4% do 25 246 pkt (Trading Economics). Traciły banki, spółki finansowe, technologiczne i przemysłowe; tańsza ropa pomogła producentom samochodów. Rynek oczekuje podwyżki stóp EBC o 25 pb w przyszłym tygodniu.",
    "Indeks dolara oddał 0,2% do 105,5, ale w skali tygodnia wzrósł o około 0,7%, siódmy raz z rzędu. EUR/USD 1,0786, GBP/USD 1,2919, USD/JPY 161,38. PKB Wielkiej Brytanii w październiku wyniósł 0,0% m/m wobec konsensusu +0,1%.",
    "Ropa WTI spadła o 6% do 77,01 USD (Brent 84,53), najniżej od sierpnia, na nadziejach na deeskalację wokół Iranu. Złoto zyskało 1,1% do około 3 726 USD, a srebro 1,5% do 43,74. Bitcoin około 46 700 USD (Gemini).",
    "Szkic spadkowy na ropę WTI prawdopodobnie trafił (cena pod celem 79,87), a DAX zamknął się pod poziomem unieważnienia 25 603 szkicu wzrostowego. Rozliczenie w poniedziałek rano na świecach dziennych. We wtorek w nocy dane z Chin (produkcja i sprzedaż), a o 14:30 inflacja PPI w USA."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 gained about 0.3–0.5% to around 7,083 and the Nasdaq 100 1.3% to 26,338; the Dow lost about 0.25% to 49,114. Chipmakers rebounded after Thursday's sell-off, and lower oil prices eased inflation worries. On the week the S&P 500 lost about 2.6%. Quotes are approximate (CFD); settlement uses CNBC candles.",
    "The DAX closed 1.4% lower at 25,246 (Trading Economics). Banks, financials, tech and industrials fell; cheaper oil helped carmakers. Markets expect a 25bp ECB hike next week.",
    "The dollar index gave back 0.2% to 105.5, but rose about 0.7% on the week, its seventh straight weekly gain. EUR/USD 1.0786, GBP/USD 1.2919, USD/JPY 161.38. UK GDP was 0.0% m/m in October against a +0.1% consensus.",
    "WTI crude fell 6% to $77.01 (Brent 84.53), the lowest since August, on hopes of de-escalation around Iran. Gold gained 1.1% to around $3,726 and silver 1.5% to 43.74. Bitcoin around $46,700 (Gemini).",
    "The bearish WTI draft has probably hit (price below the 79.87 target), and the DAX closed below the 25,603 invalidation level of its bullish draft. Settlement on Monday morning on daily candles. Early Tuesday brings China data (output and retail sales), and US PPI inflation at 14:30 Warsaw time."
  ],
  instrumenty: {
    sp500: { kurs: 7083, zmiana: 0.52, tydzien: -4.36, notka: "Trading Economics, po sesji (przybliżone). Szkic spadkowy: cel 6 970, unieważnienie 7 266.", notka_en: "Trading Economics, after the session (approximate). Bearish draft: target 6,970, invalidation 7,266.", zrodlo: 1 },
    nasdaq: { kurs: 26338, zmiana: 1.38, tydzien: -4.61, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 24 971, unieważnienie 26 863.", notka_en: "Trading Economics, after the session. Bearish draft: target 24,971, invalidation 26,863.", zrodlo: 1 },
    xauusd: { kurs: 3726, zmiana: 1.2, tydzien: -0.18, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0786, zmiana: 0.23, tydzien: -0.29, notka: "Szkic wzrostowy: cel 1,0897, unieważnienie 1,0752.", notka_en: "Bullish draft: target 1.0897, invalidation 1.0752.", zrodlo: 2 },
    gbpusd: { kurs: 1.2919, zmiana: 0.1, tydzien: -0.38, notka: "Szkic wzrostowy: cel 1,3053, unieważnienie 1,2899.", notka_en: "Bullish draft: target 1.3053, invalidation 1.2899.", zrodlo: 2 },
    usdjpy: { kurs: 161.38, zmiana: -0.14, tydzien: 0.32, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.74, zmiana: 1.5, tydzien: -4.0, notka: "Szkic spadkowy: cel 42,22, unieważnienie 44,38.", notka_en: "Bearish draft: target 42.22, invalidation 44.38.", zrodlo: 7 },
    usdpln: { kurs: 4.158, zmiana: 0.0, tydzien: 1.47, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1127, unieważnienie 4,1659.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.1127, invalidation 4.1659.", zrodlo: 5 },
    wti: { kurs: 77.01, zmiana: -5.98, tydzien: -8.71, notka: "Trading Economics (CFD). Szkic spadkowy: cel 79,87 (cena pod nim), unieważnienie 84,58.", notka_en: "Trading Economics (CFD). Bearish draft: target 79.87 (price below it), invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25246, zmiana: -1.4, tydzien: -2.2, notka: "Zamknięcie według Trading Economics. Szkic wzrostowy: cel 26 441, unieważnienie 25 603 (zamknięcie pod nim).", notka_en: "Close according to Trading Economics. Bullish draft: target 26,441, invalidation 25,603 (close below it).", zrodlo: 4 },
    btcusd: { kurs: 46661, zmiana: -0.48, tydzien: -11.55, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (11 gru 2026, wieczór)", nazwa_en: "Trading Economics: gold (11 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (11 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (11 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (11 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (11 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (11 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil (11 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (11 gru 2026)", nazwa_en: "Trading Economics: DAX (11 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (11 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (11 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: srebro (11 gru 2026, wieczór)", nazwa_en: "Trading Economics: silver (11 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/silver" },
    { nazwa: "Trading Economics: miesięczny PKB Wielkiej Brytanii (11 gru 2026)", nazwa_en: "Trading Economics: UK monthly GDP (11 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/monthly-gdp-mom" },
    { nazwa: "Trading Economics: produkcja przemysłowa w Chinach (kalendarz)", nazwa_en: "Trading Economics: China industrial production (calendar)", url: "https://tradingeconomics.com/china/industrial-production" }
  ]
};
