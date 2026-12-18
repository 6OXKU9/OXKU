// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-18T07:58:00+01:00",
  stanNa_en: "Friday, 18 Dec 2026 (morning, before the European session)",
  stanNa: "piątek, 18 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "The Bank of Japan raised rates to 1.50%, the highest since 1995. The Nikkei +1% to around 60,400, the yen slightly firmer (USD/JPY 160.9). The dollar gives back some gains, gold and silver slip. At 16:00 Warsaw time, the final University of Michigan consumer sentiment reading.",
  naglowek: "Bank Japonii podniósł stopy do 1,50%, najwyżej od 1995 r. Nikkei +1% do około 60 400 pkt, jen lekko mocniejszy (USD/JPY 160,9). Dolar oddaje część wzrostów, złoto i srebro tanieją. O 16:00 finalny odczyt nastrojów konsumentów Uniwersytetu Michigan.",
  punkty: [
    "Bank Japonii podniósł stopę o 25 pb do 1,50% (głosowanie 7 do 2), najwyżej od 1995 r., i zasygnalizował dalsze podwyżki w 2027 r. Inflacja bazowa w Japonii wynosi 2,6%. USD/JPY spadł o około 0,4% do 160,9.",
    "Nikkei 225 wzrósł o około 1% do około 60 400 pkt dzięki odbiciu spółek związanych z AI po rajdzie w USA; wzrosty hamowała słaba prognoza Micronu (Trading Economics).",
    "Indeks dolara spadł o około 0,1% do 105,9 po realizacji zysków z 21-miesięcznych szczytów. EUR/USD 1,0736, GBP/USD 1,2802.",
    "Ropa WTI około 81,3 USD (-0,3%) po środowym skoku o 3,7%. Złoto -0,6% do około 3 672 USD, srebro -1,5% do 42,70. Bitcoin około 44 800 USD (Gemini).",
    "Rozliczenia z wczorajszych świec: S&P 500 trafiony (wzrostowy), nietrafione: ropa WTI, Nasdaq 100 (spadkowe) i GBP/USD (wzrostowy). Dodano nowe szkice dla tych instrumentów. Dziś o 16:00 finalny odczyt nastrojów Uniwersytetu Michigan (wstępnie 55,7, konsensus 55,8). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Bank of Japan raised its rate by 25bp to 1.50% (a 7 to 2 vote), the highest since 1995, and signalled further hikes in 2027. Japan's core inflation is 2.6%. USD/JPY fell about 0.4% to 160.9.",
    "The Nikkei 225 rose about 1% to around 60,400 on a rebound in AI-linked stocks after the US rally; Micron's weak outlook tempered the gains (Trading Economics).",
    "The dollar index fell about 0.1% to 105.9 as traders took profit from 21-month highs. EUR/USD 1.0736, GBP/USD 1.2802.",
    "WTI crude around $81.3 (-0.3%) after Wednesday's 3.7% jump. Gold -0.6% to around $3,672, silver -1.5% to 42.70. Bitcoin around $44,800 (Gemini).",
    "Settlements from yesterday's candles: S&P 500 hit (bullish); misses: WTI crude, Nasdaq 100 (bearish) and GBP/USD (bullish). New drafts were added for these instruments. Today at 16:00 Warsaw time, the final University of Michigan sentiment reading (preliminary 55.7, consensus 55.8). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7196.6, zmiana: 0.0, tydzien: 1.85, notka: "Zamknięcie czwartkowe (CNBC). Nowy szkic wzrostowy: cel 7 288, unieważnienie 7 055.", notka_en: "Thursday's close (CNBC). New bullish draft: target 7,288, invalidation 7,055.", zrodlo: 0 },
    nasdaq: { kurs: 27406.3, zmiana: 0.0, tydzien: 4.16, notka: "Zamknięcie czwartkowe (CNBC). Nowy szkic wzrostowy: cel 27 747, unieważnienie 26 716.", notka_en: "Thursday's close (CNBC). New bullish draft: target 27,747, invalidation 26,716.", zrodlo: 0 },
    xauusd: { kurs: 3672.4, zmiana: -0.58, tydzien: -1.53, notka: "Trading Economics, rano. Szkic wzrostowy: cel 3 855, unieważnienie 3 631; dziś 10. sesja.", notka_en: "Trading Economics, morning. Bullish draft: target 3,855, invalidation 3,631; today is the 10th session.", zrodlo: 3 },
    eurusd: { kurs: 1.0736, zmiana: 0.12, tydzien: -0.43, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2802, zmiana: 0.13, tydzien: -0.92, notka: "Nowy szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "New bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 160.86, zmiana: -0.4, tydzien: -0.32, notka: "Po decyzji Banku Japonii. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "After the Bank of Japan decision. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.7, zmiana: -1.52, tydzien: -2.47, notka: "Szkic spadkowy: cel 41,08, unieważnienie 43,88.", notka_en: "Bearish draft: target 41.08, invalidation 43.88.", zrodlo: 3 },
    usdpln: { kurs: 4.1437, zmiana: 0.0, tydzien: 0.14, notka: "Zamknięcie czwartkowe (CNBC). Szkic spadkowy: cel 4,1352, unieważnienie 4,1923.", notka_en: "Thursday's close (CNBC). Bearish draft: target 4.1352, invalidation 4.1923.", zrodlo: 5 },
    wti: { kurs: 81.27, zmiana: -0.29, tydzien: 5.27, notka: "Trading Economics (CFD). Nowy szkic wzrostowy: cel 83,34, unieważnienie 80,13.", notka_en: "Trading Economics (CFD). New bullish draft: target 83.34, invalidation 80.13.", zrodlo: 3 },
    dax: { kurs: 25175.5, zmiana: 0.0, tydzien: -0.55, notka: "Zamknięcie czwartkowe (CNBC). Szkic spadkowy: cel 24 557, unieważnienie 25 345.", notka_en: "Thursday's close (CNBC). Bearish draft: target 24,557, invalidation 25,345.", zrodlo: 8 },
    btcusd: { kurs: 44781, zmiana: 0.02, tydzien: -4.59, notka: "Gemini. Szkic spadkowy: cel 42 450, unieważnienie 46 131.", notka_en: "Gemini. Bearish draft: target 42,450, invalidation 46,131.", zrodlo: 6 }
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
