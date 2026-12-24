// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-24T22:35:00+01:00",
  stanNa_en: "Thursday, 24 Dec 2026 (after the shortened US session)",
  stanNa: "czwartek, 24 gru 2026 (po skróconej sesji w USA)",
  naglowek_en: "Wall Street ends the shortened Christmas Eve session higher: S&P 500 about +0.7% to 7,428, Dow +0.8%, Nasdaq 100 +0.5%. The dollar -0.2%, WTI crude -0.8% to around $80.6, gold +0.4%. Bitcoin touched $49,950. US and European exchanges are closed tomorrow.",
  naglowek: "Wall Street kończy skróconą wigilijną sesję wzrostami: S&P 500 około +0,7% do 7 428, Dow +0,8%, Nasdaq 100 +0,5%. Dolar -0,2%, ropa WTI -0,8% do około 80,6 USD, złoto +0,4%. Bitcoin dotknął 49 950 USD. Jutro giełdy w USA i Europie zamknięte.",
  punkty: [
    "Według Trading Economics S&P 500 wzrósł na skróconej sesji o około 0,7% do około 7 428, Dow o 0,8% do 50 484, a Nasdaq 100 o 0,5% do 27 975. Wzrosty wspierało odbicie spółek związanych z AI i przedłużenie rozejmu handlowego USA i Chin o pół roku.",
    "Indeks dolara spadł o około 0,2% do 106,1. EUR/USD 1,0701 (+0,2%), GBP/USD 1,2789 (+0,3%), USD/JPY 161,9.",
    "Ropa WTI spadła drugi dzień, o około 0,8% do 80,6 USD; EIA podała wzrost zapasów ropy o 0,8 mln baryłek. Złoto +0,4% do około 3 639 USD przy słabszym dolarze, srebro +0,8% do 42,45.",
    "Bitcoin dotknął w ciągu dnia 49 950 USD i notowany jest około 48 400 USD (Gemini).",
    "Ruchy dnia mogą rozstrzygnąć kilka szkiców: S&P 500 jest nad celem szkicu wzrostowego (7 422), bitcoin przekroczył cel 48 721, a ropa WTI jest pod poziomem unieważnienia swojego szkicu (81,01). Rozliczenie przy następnej porannej aktualizacji na świecach dziennych. 25 grudnia giełdy w USA i w Niemczech są zamknięte. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 rose about 0.7% in the shortened session to around 7,428, the Dow 0.8% to 50,484 and the Nasdaq 100 0.5% to 27,975. A rebound in AI-linked stocks and the six-month extension of the US-China trade truce supported the gains.",
    "The dollar index fell about 0.2% to 106.1. EUR/USD 1.0701 (+0.2%), GBP/USD 1.2789 (+0.3%), USD/JPY 161.9.",
    "WTI crude fell for a second day, about 0.8% to $80.6; the EIA reported a 0.8 million barrel rise in crude stocks. Gold +0.4% to around $3,639 on a weaker dollar, silver +0.8% to 42.45.",
    "Bitcoin touched $49,950 intraday and trades around $48,400 (Gemini).",
    "The day's moves may decide several drafts: the S&P 500 is above the target of its bullish draft (7,422), bitcoin crossed its 48,721 target, and WTI crude is below the invalidation level of its draft (81.01). Settlement at the next morning update on daily candles. On 25 December US and German exchanges are closed. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7428.4, zmiana: 0.68, tydzien: 3.22, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 422 (cena nad nim), unieważnienie 7 181.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,422 (price above it), invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27975.4, zmiana: 0.4, tydzien: 2.08, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Trading Economics, after the session. Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3638.6, zmiana: 0.36, tydzien: -1.49, notka: "Trading Economics. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0701, zmiana: 0.25, tydzien: -0.21, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2789, zmiana: 0.31, tydzien: 0.02, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.94, zmiana: 0.07, tydzien: 0.27, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.45, zmiana: 0.82, tydzien: -2.09, notka: "Trading Economics. Nowy szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. New bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1488, zmiana: 0.0, tydzien: 0.12, notka: "Środowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Wednesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.6, zmiana: -0.85, tydzien: -1.12, notka: "Trading Economics (CFD). Szkic wzrostowy: cel 85,95, unieważnienie 81,01 (cena pod nim).", notka_en: "Trading Economics (CFD). Bullish draft: target 85.95, invalidation 81.01 (price below it).", zrodlo: 3 },
    dax: { kurs: 26305.6, zmiana: 0.0, tydzien: 4.49, notka: "Środowe zamknięcie (CNBC); giełda zamknięta do 28 grudnia. Szkic wzrostowy: cel 26 441, unieważnienie 25 620.", notka_en: "Wednesday's close (CNBC); the exchange is closed until 28 December. Bullish draft: target 26,441, invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 48440, zmiana: 3.06, tydzien: 8.2, notka: "Gemini. Szkic wzrostowy: cel 48 721 (przekroczony w ciągu dnia), unieważnienie 46 626.", notka_en: "Gemini. Bullish draft: target 48,721 (crossed intraday), invalidation 46,626.", zrodlo: 6 }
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
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (24 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (24 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
