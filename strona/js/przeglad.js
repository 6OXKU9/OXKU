// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-09T13:55:00+01:00",
  stanNa_en: "Wednesday, 9 Dec 2026 (before the US session)",
  stanNa: "środa, 9 gru 2026 (przed sesją w USA)",
  naglowek_en: "Ahead of the Fed decision (20:00) Nasdaq 100 futures lose 0.8% on AI worries, while the DAX rises 0.3–0.6% helped by TUI. The dollar near 104.7, bitcoin rebounds to about $49,400.",
  naglowek: "Przed decyzją Fed (20:00) kontrakty na Nasdaq 100 tracą 0,8% na obawach o spółki AI, a DAX rośnie o 0,3–0,6% dzięki TUI. Dolar przy 104,7, bitcoin odbija do około 49 400 USD.",
  punkty: [
    "DAX odbija o 0,3–0,6% do 25 850–25 915 po słabszym wtorku. Rosną turystyka i zbrojeniówka: TUI zyskuje ponad 13% po wynikach rocznych i dywidendzie, Renk 2,5%. Spółki technologiczne są pod presją.",
    "Według Trading Economics kontrakty na Nasdaq 100 tracą 0,8%, a na S&P 500 i Dow około 0,4%, przy obawach o spółki AI, kontroli wokół Nvidii i przerwach w działaniu usług Apple, Claude i Cloudflare.",
    "Indeks dolara stabilny przy 104,7. EUR/USD 1,0873, GBP/USD 1,3037, USD/JPY 161,25. O 15:45 Bank Kanady, o 20:00 Fed; rynek wycenia w około 95% podwyżkę o 25 pb, część źródeł wspomina też o 50 pb.",
    "Złoto +0,45% do 3 776 USD, srebro +0,5% do 45,28; oba metale zmierzają do najgorszego roku od dawna. Ropa WTI stabilna przy 82,4 USD po atakach na statki w cieśninie Ormuz; o 16:30 dane EIA (konsensus +1,5 mln baryłek). Bitcoin odbija do około 49 400 USD (Gemini).",
    "Żaden szkic nie przebił dziś wyraźnie swoich poziomów. Jutro o 14:30 inflacja CPI w USA."
  ],
  punkty_en: [
    "The DAX rebounds 0.3–0.6% to 25,850–25,915 after a weaker Tuesday. Travel and defence lead: TUI gains more than 13% on full-year results and a dividend, Renk 2.5%. Tech stocks are under pressure.",
    "According to Trading Economics Nasdaq 100 futures lose 0.8%, and S&P 500 and Dow futures about 0.4%, on AI worries, scrutiny of Nvidia and service outages at Apple, Claude and Cloudflare.",
    "The dollar index steady near 104.7. EUR/USD 1.0873, GBP/USD 1.3037, USD/JPY 161.25. The Bank of Canada decides at 15:45 and the Fed at 20:00; markets price about a 95% chance of a 25bp hike, and some sources also mention 50bp.",
    "Gold +0.45% to $3,776, silver +0.5% to 45.28; both metals are heading for their worst year in a long time. WTI crude steady near $82.4 after attacks on ships in the Strait of Hormuz; EIA data at 16:30 (consensus +1.5M barrels). Bitcoin rebounds to about $49,400 (Gemini).",
    "No draft clearly broke its levels today. US CPI inflation is due tomorrow at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7228, zmiana: -0.4, tydzien: -2.38, notka: "Wtorkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,4%). Szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Tuesday's close (CNBC) adjusted for the futures move (-0.4%). Bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26478, zmiana: -0.8, tydzien: -3.8, notka: "Wtorkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,8%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Tuesday's close (CNBC) adjusted for the futures move (-0.8%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3776.4, zmiana: 0.48, tydzien: 4.72, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0873, zmiana: 0.09, tydzien: 0.16, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.3037, zmiana: 0.18, tydzien: 0.16, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 161.25, zmiana: 0.31, tydzien: 0.27, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.28, zmiana: 0.53, tydzien: 4.86, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0983, zmiana: 0.0, tydzien: 0.26, notka: "Wtorkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Tuesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.41, zmiana: 0.15, tydzien: -4.63, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25870, zmiana: 0.43, tydzien: 1.22, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Trading Economics, during the session. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 49366, zmiana: 4.4, tydzien: -17.21, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 9 gru", wydarzenia: ["Kanada: decyzja banku centralnego (15:45)", "USA: zapasy ropy EIA (16:30)", "USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (9 gru 2026)", nazwa_en: "Trading Economics: gold (9 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (9 gru 2026)", nazwa_en: "Trading Economics: US stock market (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (9 gru 2026)", nazwa_en: "Trading Economics: US dollar (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (9 gru 2026)", nazwa_en: "Trading Economics: crude oil (9 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (9 gru 2026)", nazwa_en: "Trading Economics: DAX (9 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (9 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (9 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: zapasy ropy w USA (EIA, kalendarz)", nazwa_en: "Trading Economics: US crude oil stocks (EIA, calendar)", url: "https://tradingeconomics.com/united-states/crude-oil-stocks-change" },
    { nazwa: "Trading Economics: stopy procentowe w Kanadzie (kalendarz)", nazwa_en: "Trading Economics: Canada interest rate (calendar)", url: "https://tradingeconomics.com/canada/interest-rate" },
    { nazwa: "Trading Economics: stopy procentowe w USA (kalendarz)", nazwa_en: "Trading Economics: US interest rate (calendar)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
