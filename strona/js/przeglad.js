// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-17T22:35:00+01:00",
  stanNa_en: "Thursday, 17 Dec 2026 (after the US session)",
  stanNa: "czwartek, 17 gru 2026 (po sesji w USA)",
  naglowek_en: "A strong US rally: S&P 500 about +2.9%, Nasdaq 100 +4.4%, Nvidia +12%. The ECB raised rates to 2.90%, the Bank of England held. The dollar -0.5%, WTI crude +3.7% to $81.3. The Bank of Japan decides overnight.",
  naglowek: "Silny rajd w USA: S&P 500 około +2,9%, Nasdaq 100 +4,4%, Nvidia +12%. EBC podniósł stopy do 2,90%, Bank Anglii je utrzymał. Dolar -0,5%, ropa WTI +3,7% do 81,3 USD. W nocy decyzja Banku Japonii.",
  punkty: [
    "Według Trading Economics S&P 500 zyskał około 2,9% do około 7 192, Nasdaq 100 około 4,4% do 27 296, a Dow około 2% do 49 013. Rajd prowadziły spółki półprzewodnikowe i związane z AI; Nvidia wzrosła o około 12%. Notowania są przybliżone (CFD), rozliczenie na świecach CNBC.",
    "EBC podniósł stopy o 25 pb, trzeci raz w tym roku: stopa główna 2,90%, depozytowa 2,75%. Podniósł też prognozy inflacji do 3,1% na 2026 i 2027 r. Bank Anglii wbrew oczekiwaniom utrzymał stopę na 4,00% (5 do 4). DAX zamknął się wzrostem o około 1,6% do około 25 212 pkt.",
    "Dolar osłabł o 0,5% do 106,06; rynek nadal wycenia około 83% szans na podwyżkę stóp Fed w styczniu (Trading Economics). EUR/USD 1,0726 (+0,6%), GBP/USD 1,2793 (+0,3%), USD/JPY 161,54 (-0,4%).",
    "Ropa WTI wzrosła o 3,7% do około 81,3 USD po kolejnych atakach Iranu na statki handlowe. Złoto +1,2% do około 3 701 USD, srebro +2,7% do 43,50. Bitcoin około 45 900 USD (Gemini).",
    "Ruchy dnia mogą rozstrzygnąć kilka szkiców: S&P 500 jest nad celem 7 025 szkicu wzrostowego, a Nasdaq 100 i ropa WTI nad poziomami unieważnienia szkiców spadkowych. Rozliczenie jutro rano na świecach dziennych. W nocy o 4:00 decyzja Banku Japonii (konsensus: podwyżka do 1,50%)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 gained about 2.9% to around 7,192, the Nasdaq 100 about 4.4% to 27,296 and the Dow about 2% to 49,013. Chipmakers and AI-linked stocks led the rally; Nvidia rose about 12%. Quotes are approximate (CFD); settlement uses CNBC candles.",
    "The ECB raised rates by 25bp, its third hike this year: the main rate to 2.90% and the deposit rate to 2.75%. It also raised its inflation projections to 3.1% for 2026 and 2027. The Bank of England unexpectedly held at 4.00% (5 to 4). The DAX closed about 1.6% higher at around 25,212.",
    "The dollar weakened 0.5% to 106.06; markets still price about an 83% chance of a Fed hike in January (Trading Economics). EUR/USD 1.0726 (+0.6%), GBP/USD 1.2793 (+0.3%), USD/JPY 161.54 (-0.4%).",
    "WTI crude rose 3.7% to around $81.3 after further Iranian strikes on commercial vessels. Gold +1.2% to around $3,701, silver +2.7% to 43.50. Bitcoin around $45,900 (Gemini).",
    "The day's moves may decide several drafts: the S&P 500 is above the 7,025 target of its bullish draft, and the Nasdaq 100 and WTI crude are above the invalidation levels of their bearish drafts. Settlement tomorrow morning on daily candles. The Bank of Japan decides at 4:00 Warsaw time (consensus: a hike to 1.50%)."
  ],
  instrumenty: {
    sp500: { kurs: 7192, zmiana: 3.12, tydzien: 2.06, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 025 (cena nad nim), unieważnienie 6 883.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,025 (price above it), invalidation 6,883.", zrodlo: 0 },
    nasdaq: { kurs: 27296, zmiana: 3.97, tydzien: 5.07, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 24 971, unieważnienie 26 863 (cena nad nim).", notka_en: "Trading Economics, after the session. Bearish draft: target 24,971, invalidation 26,863 (price above it).", zrodlo: 0 },
    xauusd: { kurs: 3700.7, zmiana: 1.18, tydzien: 0.51, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 3 },
    eurusd: { kurs: 1.0726, zmiana: 0.56, tydzien: -0.33, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2793, zmiana: 0.31, tydzien: -0.88, notka: "Szkic wzrostowy: cel 1,3018, unieważnienie 1,2838 (cena pod nim).", notka_en: "Bullish draft: target 1.3018, invalidation 1.2838 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 161.54, zmiana: -0.42, tydzien: -0.04, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 43.5, zmiana: 2.71, tydzien: 0.94, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88 (cena blisko niego).", notka_en: "Bearish draft: target 41.08, invalidation 43.88 (price near it).", zrodlo: 3 },
    usdpln: { kurs: 4.1845, zmiana: 0.0, tydzien: 0.64, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 81.34, zmiana: 3.83, tydzien: -0.7, notka: "Trading Economics (CFD). Szkic spadkowy: cel 75,57, unieważnienie 79,69 (cena nad nim).", notka_en: "Trading Economics (CFD). Bearish draft: target 75.57, invalidation 79.69 (price above it).", zrodlo: 3 },
    dax: { kurs: 25212, zmiana: 1.57, tydzien: -1.53, notka: "Zamknięcie według Trading Economics (notowania rozbieżne). Szkic spadkowy: cel 24 557, unieważnienie 25 345.", notka_en: "Close according to Trading Economics (quotes diverge). Bearish draft: target 24,557, invalidation 25,345.", zrodlo: 8 },
    btcusd: { kurs: 45888, zmiana: 4.33, tydzien: -2.12, notka: "Gemini. Szkic spadkowy: cel 42 450, unieważnienie 46 131.", notka_en: "Gemini. Bearish draft: target 42,450, invalidation 46,131.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: stopy procentowe w strefie euro (17 gru 2026)", nazwa_en: "Trading Economics: euro area interest rate (17 Dec 2026)", url: "https://tradingeconomics.com/euro-area/interest-rate" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: stopy procentowe w Wielkiej Brytanii (17 gru 2026)", nazwa_en: "Trading Economics: UK interest rate (17 Dec 2026)", url: "https://tradingeconomics.com/united-kingdom/interest-rate" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (17 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (17 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
