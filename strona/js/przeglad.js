// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-18T13:58:00+01:00",
  stanNa_en: "Friday, 18 Dec 2026 (afternoon, before the US session)",
  stanNa: "piątek, 18 gru 2026 (po południu, przed sesją w USA)",
  naglowek_en: "The DAX gains about 0.4–0.9% to 25,265–25,390. US futures slip (Nasdaq 100 about -0.7%, S&P 500 -0.4%) after Micron's weak outlook. The dollar heads for an eighth straight weekly gain. At 16:00 Warsaw time, the final University of Michigan sentiment reading.",
  naglowek: "DAX rośnie o około 0,4–0,9% do 25 265–25 390 pkt. Kontrakty w USA tracą (Nasdaq 100 około -0,7%, S&P 500 -0,4%) po słabej prognozie Micronu. Dolar zmierza do ósmego z rzędu tygodnia wzrostów. O 16:00 finalny odczyt nastrojów Uniwersytetu Michigan.",
  punkty: [
    "DAX zyskuje według Trading Economics od około 0,4% (25 265 pkt) do 0,9% (25 390 pkt); notowania są rozbieżne. Wspiera go stabilizacja ropy i trawienie decyzji banków centralnych, w tym czwartkowej podwyżki EBC. Rosną Adidas, Bayer i BASF, traci Zalando (-1,6%).",
    "Kontrakty na indeksy w USA są pod kreską po środowym rajdzie: Nasdaq 100 około -0,7%, S&P 500 około -0,4%. Micron traci przed sesją prawie 6% mimo lepszych wyników, a Nvidia, Intel i AMD około 2% (Trading Economics).",
    "Indeks dolara około 106,1 (+0,1%) zmierza do ósmego z rzędu tygodnia wzrostów, najdłuższej serii od lipca 2023 r. Rynek wycenia około 85% szans na podwyżkę stóp Fed w styczniu. EUR/USD 1,0711, GBP/USD 1,2796, USD/JPY około 161,5 (jen oddał część zysków po podwyżce Banku Japonii).",
    "Ropa WTI około 80,8 USD (-0,9%), ale zmierza do tygodniowego wzrostu o prawie 5% po atakach na statki w Zatoce Perskiej. Złoto -1% do około 3 658 USD, srebro -1,7% do 42,63. Bitcoin około 44 400 USD (Gemini).",
    "Żaden otwarty szkic nie został dziś wyraźnie rozstrzygnięty; DAX jest w ciągu dnia nad poziomem unieważnienia szkicu spadkowego (25 345), ale liczy się dopiero zamknięcie dnia. O 16:00 finalny odczyt nastrojów Uniwersytetu Michigan (wstępnie 55,7, konsensus 55,8). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "According to Trading Economics the DAX is up between about 0.4% (25,265) and 0.9% (25,390); quotes diverge. Stabilising oil and digestion of central bank decisions, including Thursday's ECB hike, support it. Adidas, Bayer and BASF gain, while Zalando falls 1.6%.",
    "US index futures are lower after Thursday's rally: the Nasdaq 100 about -0.7%, the S&P 500 about -0.4%. Micron falls almost 6% premarket despite beating estimates, while Nvidia, Intel and AMD drop about 2% (Trading Economics).",
    "The dollar index around 106.1 (+0.1%) heads for an eighth straight weekly gain, the longest streak since July 2023. Markets price about an 85% chance of a Fed hike in January. EUR/USD 1.0711, GBP/USD 1.2796, USD/JPY around 161.5 (the yen gave back some gains after the Bank of Japan hike).",
    "WTI crude around $80.8 (-0.9%), yet heading for a weekly gain of almost 5% after attacks on ships in the Persian Gulf. Gold -1% to around $3,658, silver -1.7% to 42.63. Bitcoin around $44,400 (Gemini).",
    "No open draft was clearly decided today; the DAX trades intraday above the invalidation level of its bearish draft (25,345), but only the daily close counts. At 16:00 Warsaw time, the final University of Michigan sentiment reading (preliminary 55.7, consensus 55.8). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7196.6, zmiana: 0.0, tydzien: 1.85, notka: "Czwartkowe zamknięcie (CNBC); kontrakty około -0,4%. Szkic wzrostowy: cel 7 288, unieważnienie 7 055.", notka_en: "Thursday's close (CNBC); futures about -0.4%. Bullish draft: target 7,288, invalidation 7,055.", zrodlo: 0 },
    nasdaq: { kurs: 27406.3, zmiana: 0.0, tydzien: 4.16, notka: "Czwartkowe zamknięcie (CNBC); kontrakty około -0,7%. Szkic wzrostowy: cel 27 747, unieważnienie 26 716.", notka_en: "Thursday's close (CNBC); futures about -0.7%. Bullish draft: target 27,747, invalidation 26,716.", zrodlo: 0 },
    xauusd: { kurs: 3657.8, zmiana: -0.97, tydzien: -1.92, notka: "Trading Economics. Szkic wzrostowy: cel 3 855, unieważnienie 3 631; dziś 10. sesja.", notka_en: "Trading Economics. Bullish draft: target 3,855, invalidation 3,631; today is the 10th session.", zrodlo: 3 },
    eurusd: { kurs: 1.0711, zmiana: -0.11, tydzien: -0.66, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2796, zmiana: 0.08, tydzien: -0.97, notka: "Nowy szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "New bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.49, zmiana: -0.01, tydzien: 0.07, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.63, zmiana: -1.68, tydzien: -2.63, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1437, zmiana: 0.0, tydzien: 0.14, notka: "Zamknięcie czwartkowe (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 80.79, zmiana: -0.88, tydzien: 4.65, notka: "Trading Economics (CFD). Nowy szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). New bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25391.6, zmiana: 0.86, tydzien: 0.3, notka: "Trading Economics, w trakcie sesji. Szkic spadkowy: cel 24 557, unieważnienie 25 345 (cena nad nim w ciągu dnia).", notka_en: "Trading Economics, intraday. Bearish draft: target 24,557, invalidation 25,345 (price above it intraday).", zrodlo: 8 },
    btcusd: { kurs: 44393, zmiana: -0.84, tydzien: -5.41, notka: "Gemini. Szkic spadkowy: cel 42 450, unieważnienie 46 131.", notka_en: "Gemini. Bearish draft: target 42,450, invalidation 46,131.", zrodlo: 6 }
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
