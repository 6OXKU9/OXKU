// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-18T22:35:00+01:00",
  stanNa_en: "Friday, 18 Dec 2026 (after the US session)",
  stanNa: "piątek, 18 gru 2026 (po sesji w USA)",
  naglowek_en: "Wall Street ends the week higher: S&P 500 about +1.5%, Nasdaq 100 +1.5% (up 2.9% and 5% on the week). US consumer sentiment beat expectations (56.4). The dollar +0.4% and an eighth straight weekly gain, gold at a two-week low.",
  naglowek: "Wall Street kończy tydzień wzrostami: S&P 500 około +1,5%, Nasdaq 100 +1,5% (w tygodniu +2,9% i +5%). Nastroje konsumentów w USA lepsze od oczekiwań (56,4). Dolar +0,4% i ósmy z rzędu tydzień wzrostów, złoto na dwutygodniowym minimum.",
  punkty: [
    "Według Trading Economics S&P 500 wzrósł o około 1,5% do około 7 307, Nasdaq 100 o 1,5% do 27 834, a Dow o około 1,3% do 49 625. W tygodniu S&P 500 zyskał 2,9%, a Nasdaq 100 5%. Wspierały je optymizm wokół AI i porozumienie USA i Chin o współpracy w sprawie chipów; Micron stracił 6,2% po słabej prognozie przychodów.",
    "Finalny odczyt nastrojów konsumentów Uniwersytetu Michigan wyniósł 56,4 wobec 55,7 wstępnie i konsensusu 55,8. Roczne oczekiwania inflacyjne spadły do 3,5%, długoterminowe do 3,2%.",
    "DAX zamknął się wzrostem o około 1,1–1,3% do około 25 465 pkt (notowania rozbieżne); w tygodniu +0,6%. Rosły Infineon i Adidas, MTU Aero Engines stracił prawie 8%.",
    "Indeks dolara wzrósł o około 0,4% do 106,4, ósmy tydzień z rzędu, najdłuższa seria od lipca 2023 r.; rynek wycenia około 85% szans na podwyżkę stóp Fed w styczniu. EUR/USD około 1,067, GBP/USD 1,2773, USD/JPY 161,8. Złoto -1,1% do około 3 652 USD (minimum od dwóch tygodni), srebro -1,5% do 42,72. Ropa WTI około 81,5 USD, w tygodniu prawie +6%. Bitcoin około 45 500 USD (Gemini).",
    "Zamknięcia mogą rozstrzygnąć kilka szkiców: S&P 500 i Nasdaq 100 są nad celami szkiców wzrostowych (7 288 i 27 747), a DAX zamknął się nad poziomem unieważnienia szkicu spadkowego (25 345). Złoto kończy 10. sesję szkicu wzrostowego bez dotknięcia celu. Rozliczenie w poniedziałek rano na świecach dziennych. W nocy z niedzieli na poniedziałek o 2:15 stopy LPR w Chinach; w środę o 14:30 finalny PKB USA za III kwartał."
  ],
  punkty_en: [
    "According to Trading Economics the S&P 500 rose about 1.5% to around 7,307, the Nasdaq 100 1.5% to 27,834 and the Dow about 1.3% to 49,625. On the week the S&P 500 gained 2.9% and the Nasdaq 100 5%. AI optimism and a US-China agreement to cooperate on chips supported them; Micron fell 6.2% after a weak revenue outlook.",
    "The final University of Michigan consumer sentiment reading came in at 56.4, versus 55.7 preliminary and a 55.8 consensus. Year-ahead inflation expectations fell to 3.5%, long-run to 3.2%.",
    "The DAX closed about 1.1–1.3% higher at around 25,465 (quotes diverge); up 0.6% on the week. Infineon and Adidas rose, while MTU Aero Engines fell almost 8%.",
    "The dollar index rose about 0.4% to 106.4, its eighth straight weekly gain and the longest streak since July 2023; markets price about an 85% chance of a Fed hike in January. EUR/USD around 1.067, GBP/USD 1.2773, USD/JPY 161.8. Gold -1.1% to around $3,652 (a two-week low), silver -1.5% to 42.72. WTI crude around $81.5, up almost 6% on the week. Bitcoin around $45,500 (Gemini).",
    "Closes may decide several drafts: the S&P 500 and Nasdaq 100 are above the targets of their bullish drafts (7,288 and 27,747), and the DAX closed above the invalidation level of its bearish draft (25,345). Gold ends the 10th session of its bullish draft without touching the target. Settlement on Monday morning on daily candles. China's LPR at 2:15 Warsaw time overnight into Monday; the final US Q3 GDP on Wednesday at 14:30."
  ],
  instrumenty: {
    sp500: { kurs: 7306.8, zmiana: 1.53, tydzien: 3.41, notka: "Trading Economics, po sesji (przybliżone). Szkic wzrostowy: cel 7 288 (cena nad nim), unieważnienie 7 055.", notka_en: "Trading Economics, after the session (approximate). Bullish draft: target 7,288 (price above it), invalidation 7,055.", zrodlo: 0 },
    nasdaq: { kurs: 27834.1, zmiana: 1.56, tydzien: 5.78, notka: "Trading Economics, po sesji. Szkic wzrostowy: cel 27 747 (cena nad nim), unieważnienie 26 716.", notka_en: "Trading Economics, after the session. Bullish draft: target 27,747 (price above it), invalidation 26,716.", zrodlo: 0 },
    xauusd: { kurs: 3652.1, zmiana: -1.13, tydzien: -2.07, notka: "Trading Economics. Szkic wzrostowy: cel 3 855, unieważnienie 3 631; 10. sesja zakończona.", notka_en: "Trading Economics. Bullish draft: target 3,855, invalidation 3,631; 10th session completed.", zrodlo: 3 },
    eurusd: { kurs: 1.0668, zmiana: -0.51, tydzien: -1.06, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2773, zmiana: -0.1, tydzien: -1.15, notka: "Nowy szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "New bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.82, zmiana: 0.19, tydzien: 0.27, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.72, zmiana: -1.47, tydzien: -2.43, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1437, zmiana: 0.0, tydzien: 0.14, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 81.53, zmiana: 0.02, tydzien: 5.61, notka: "Trading Economics (CFD). Nowy szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). New bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25465, zmiana: 1.15, tydzien: 0.59, notka: "Zamknięcie według Trading Economics (notowania rozbieżne). Szkic spadkowy: cel 24 557, unieważnienie 25 345 (zamknięcie nad nim).", notka_en: "Close according to Trading Economics (quotes diverge). Bearish draft: target 24,557, invalidation 25,345 (closed above it).", zrodlo: 8 },
    btcusd: { kurs: 45547, zmiana: 1.73, tydzien: -2.96, notka: "Gemini. Szkic spadkowy: cel 42 450, unieważnienie 46 131.", notka_en: "Gemini. Bearish draft: target 42,450, invalidation 46,131.", zrodlo: 6 }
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
