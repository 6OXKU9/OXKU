// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-10T22:35:00+01:00",
  stanNa_en: "Thursday, 10 Dec 2026 (after the US session)",
  stanNa: "czwartek, 10 gru 2026 (po sesji w USA)",
  naglowek_en: "A heavy sell-off: S&P 500 about -2.7–3%, Nasdaq 100 -3.2%, the Dow loses about 1,500 points. The dollar +1% to 105.7, the highest since February 2025; gold -3.7%, silver -7.2%. US CPI inflation in line with forecasts.",
  naglowek: "Silna wyprzedaż: S&P 500 około -2,7–3%, Nasdaq 100 -3,2%, Dow traci około 1 500 pkt. Dolar +1% do 105,7, najwyżej od lutego 2025 r.; złoto -3,7%, srebro -7,2%. Inflacja CPI w USA zgodna z prognozą.",
  punkty: [
    "Inflacja CPI w USA wyniosła w listopadzie 3,7% r/r, a ceny spadły o 0,1% m/m dzięki tańszej benzynie; bazowa wzrosła do 2,9% r/r, najwyżej od maja. Wszystkie odczyty były zgodne z konsensusem. Wnioski o zasiłek wzrosły do 193 tys. (konsensus 191 tys.).",
    "Według Trading Economics S&P 500 stracił około 2,7–3% do około 7 033, Nasdaq 100 3,2% do 25 906, a Dow około 1 500 pkt. Wyprzedaż objęła spółki technologiczne przy obawach o finansowanie AI i perspektywie dłużej wysokich stóp; Nvidia -5,5% po pytaniach komisji Izby Reprezentantów o przemyt chipów.",
    "Dolar wyraźnie się umocnił: indeks +1% do 105,7, najwyżej od lutego 2025 r. EUR/USD -1,2% do 1,0757, GBP/USD -1,1% do 1,2905, USD/JPY 161,72. DAX zamknął się spadkiem o około 1,4% do około 25 600.",
    "Złoto spadło o 3,7% do około 3 689 USD, a srebro o 7,2% do 43,60. Ropa WTI -0,7% do 81,4 USD. Bitcoin około 47 200 USD (Gemini).",
    "Ruchy dnia mogą rozstrzygnąć kilka szkiców: S&P 500 i srebro są poniżej swoich celów spadkowych, a Nasdaq 100, EUR/USD i GBP/USD poniżej poziomów unieważnienia szkiców wzrostowych. Rozliczenie jutro rano na świecach dziennych."
  ],
  punkty_en: [
    "US CPI inflation was 3.7% y/y in November, and prices fell 0.1% m/m on cheaper gasoline; core rose to 2.9% y/y, the highest since May. All readings matched consensus. Jobless claims rose to 193K (consensus 191K).",
    "According to Trading Economics the S&P 500 lost about 2.7–3% to around 7,033, the Nasdaq 100 3.2% to 25,906 and the Dow about 1,500 points. Tech stocks sold off on worries about AI financing and higher-for-longer rates; Nvidia -5.5% after House committee questions about chip smuggling.",
    "The dollar strengthened sharply: the index +1% to 105.7, the highest since February 2025. EUR/USD -1.2% to 1.0757, GBP/USD -1.1% to 1.2905, USD/JPY 161.72. The DAX closed about 1.4% lower at around 25,600.",
    "Gold fell 3.7% to around $3,689 and silver 7.2% to 43.60. WTI crude -0.7% to $81.4. Bitcoin around $47,200 (Gemini).",
    "The day's moves may decide several drafts: the S&P 500 and silver are below their bearish targets, and the Nasdaq 100, EUR/USD and GBP/USD are below the invalidation levels of their bullish drafts. Settlement tomorrow morning on daily candles."
  ],
  instrumenty: {
    sp500: { kurs: 7033, zmiana: -3.1, tydzien: -4.98, notka: "Trading Economics, po sesji. Szkic spadkowy: cel 7 139 (cena pod nim), unieważnienie 7 350.", notka_en: "Trading Economics, after the session. Bearish draft: target 7,139 (price below it), invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 25906, zmiana: -3.52, tydzien: -5.34, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 27 749, unieważnienie 26 167 (cena pod nim).", notka_en: "Trading Economics, after the session. Bullish draft: target 27,749, invalidation 26,167 (price below it).", zrodlo: 1 },
    xauusd: { kurs: 3689, zmiana: -3.72, tydzien: 0.77, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0757, zmiana: -1.2, tydzien: -0.74, notka: "Szkic wzrostowy: cel 1,0952, unieważnienie 1,0789 (cena pod nim).", notka_en: "Bullish draft: target 1.0952, invalidation 1.0789 (price below it).", zrodlo: 2 },
    gbpusd: { kurs: 1.2905, zmiana: -1.12, tydzien: -0.81, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949 (cena pod nim).", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949 (price below it).", zrodlo: 2 },
    usdjpy: { kurs: 161.72, zmiana: 0.43, tydzien: 0.56, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 43.6, zmiana: -7.22, tydzien: -2.07, notka: "Szkic spadkowy: cel 44,72 (cena pod nim), unieważnienie 47,69.", notka_en: "Bearish draft: target 44.72 (price below it), invalidation 47.69.", zrodlo: 0 },
    usdpln: { kurs: 4.0757, zmiana: 0.0, tydzien: -0.2, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 81.4, zmiana: -0.74, tydzien: -6.43, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25600, zmiana: -1.44, tydzien: -0.78, notka: "Zamknięcie według Trading Economics (notowania rozbieżne). Szkic wzrostowy: cel 26 441, unieważnienie 25 603 (cena przy nim).", notka_en: "Close according to Trading Economics (quotes diverge). Bullish draft: target 26,441, invalidation 25,603 (price at it).", zrodlo: 4 },
    btcusd: { kurs: 47215, zmiana: -6.39, tydzien: -19.78, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (10 gru 2026)", nazwa_en: "Trading Economics: gold (10 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (10 gru 2026)", nazwa_en: "Trading Economics: US stock market (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (10 gru 2026)", nazwa_en: "Trading Economics: US dollar (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (10 gru 2026)", nazwa_en: "Trading Economics: crude oil (10 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (10 gru 2026)", nazwa_en: "Trading Economics: DAX (10 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (10 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (10 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: inflacja CPI w USA (listopad 2026)", nazwa_en: "Trading Economics: US CPI inflation (November 2026)", url: "https://tradingeconomics.com/united-states/inflation-cpi" },
    { nazwa: "Trading Economics: wnioski o zasiłek dla bezrobotnych w USA (10 gru 2026)", nazwa_en: "Trading Economics: US jobless claims (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/jobless-claims" },
    { nazwa: "Trading Economics: decyzja Fed (9 gru 2026)", nazwa_en: "Trading Economics: Fed decision (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
