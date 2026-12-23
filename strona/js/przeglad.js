// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-23T07:58:00+01:00",
  stanNa_en: "Wednesday, 23 Dec 2026 (morning, before the European session)",
  stanNa: "środa, 23 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "The Nikkei -1.3% to around 60,200 after a chip selloff. WTI crude -0.9% to around $83.6 as Trump ruled out an immediate strike on Iran. Gold falls for a fourth session, below $3,600. Today at 14:30 Warsaw time, the final US Q3 GDP and PCE inflation.",
  naglowek: "Nikkei -1,3% do około 60 200 pkt po wyprzedaży spółek półprzewodnikowych. Ropa WTI -0,9% do około 83,6 USD, gdy Trump wykluczył natychmiastowy atak na Iran. Złoto czwartą sesję w dół, pod 3 600 USD. Dziś o 14:30 finalny PKB za III kwartał i inflacja PCE w USA.",
  punkty: [
    "Nikkei 225 spadł o około 1,3% do około 60 200 pkt. Ciążyły obawy o ustawę zakazującą sprzedaży zaawansowanych chipów AI do Chin (Advantest -5,5%, Tokyo Electron -2,6%), choć doniesienia o sceptycyzmie Trumpa wobec niej dały chwilę ulgi. Protokół z październikowego posiedzenia BoJ pokazał szerokie poparcie dla dalszych podwyżek (Trading Economics).",
    "Indeks dolara wzrósł o około 0,15–0,2% do około 106,3, blisko 21-miesięcznego szczytu, przed dzisiejszymi danymi o inflacji PCE; rynek wycenia około 85% szans na styczniową podwyżkę stóp Fed. EUR/USD 1,0677, GBP/USD 1,2761, USD/JPY 161,7.",
    "Ropa WTI spadła o około 0,9% do 83,6 USD po tym, jak Trump wykluczył natychmiastowy atak na Iran; API podał wzrost zapasów ropy w USA o 2,5 mln baryłek. Złoto -0,1% do około 3 594 USD (czwarta sesja spadków), srebro -1,5% do 40,96. Bitcoin około 47 100 USD (Gemini).",
    "Rozliczenia szkiców: trafione złoto i srebro (spadkowe) oraz DAX i ropa WTI (wzrostowe); nietrafiony bitcoin (spadkowy). Dodano nowe szkice dla tych pięciu instrumentów.",
    "Dziś o 14:30 finalny odczyt PKB USA za III kwartał (konsensus 4,3% k/k zannualizowanego) i bazowa inflacja PCE za listopad (konsensus 3,3% r/r). Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Nikkei 225 fell about 1.3% to around 60,200. Worries about a bill banning sales of advanced AI chips to China weighed (Advantest -5.5%, Tokyo Electron -2.6%), though reports of Trump's scepticism about it brought some relief. Minutes of the BoJ's October meeting showed broad support for further hikes (Trading Economics).",
    "The dollar index rose about 0.15–0.2% to around 106.3, near a 21-month high, ahead of today's PCE inflation data; markets price about an 85% chance of a January Fed hike. EUR/USD 1.0677, GBP/USD 1.2761, USD/JPY 161.7.",
    "WTI crude fell about 0.9% to $83.6 after Trump ruled out an immediate strike on Iran; the API reported a 2.5 million barrel rise in US crude stocks. Gold -0.1% to around $3,594 (a fourth session of losses), silver -1.5% to 40.96. Bitcoin around $47,100 (Gemini).",
    "Draft settlements: hits for gold and silver (bearish) and for the DAX and WTI crude (bullish); a miss for bitcoin (bearish). New drafts were added for these five instruments.",
    "Today at 14:30 Warsaw time, the final US Q3 GDP (consensus 4.3% annualised q/q) and November core PCE inflation (consensus 3.3% y/y). Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7318.07, zmiana: 0.0, tydzien: 4.93, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 422, unieważnienie 7 181.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 7,422, invalidation 7,181.", zrodlo: 0 },
    nasdaq: { kurs: 27528.3, zmiana: 0.0, tydzien: 4.86, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 0 },
    xauusd: { kurs: 3593.7, zmiana: -0.16, tydzien: -1.74, notka: "Trading Economics, rano. Nowy szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics, morning. New bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0677, zmiana: -0.2, tydzien: 0.1, notka: "Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2761, zmiana: -0.23, tydzien: 0.05, notka: "Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 161.73, zmiana: 0.04, tydzien: -0.3, notka: "Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 40.96, zmiana: -1.49, tydzien: -3.29, notka: "Trading Economics. Nowy szkic spadkowy: cel 40,70, unieważnienie 42,32.", notka_en: "Trading Economics. New bearish draft: target 40.70, invalidation 42.32.", zrodlo: 1 },
    usdpln: { kurs: 4.1463, zmiana: 0.0, tydzien: -0.91, notka: "Wtorkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Tuesday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 83.6, zmiana: -0.88, tydzien: 6.71, notka: "Trading Economics (CFD). Nowy szkic wzrostowy: cel 85,95, unieważnienie 81,01.", notka_en: "Trading Economics (CFD). New bullish draft: target 85.95, invalidation 81.01.", zrodlo: 3 },
    dax: { kurs: 25939.9, zmiana: 0.0, tydzien: 4.5, notka: "Wtorkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 26 441, unieważnienie 25 620.", notka_en: "Tuesday's close (CNBC). New bullish draft: target 26,441, invalidation 25,620.", zrodlo: 8 },
    btcusd: { kurs: 47154, zmiana: -1.71, tydzien: 7.21, notka: "Gemini. Nowy szkic wzrostowy: cel 48 721, unieważnienie 46 626.", notka_en: "Gemini. New bullish draft: target 48,721, invalidation 46,626.", zrodlo: 6 }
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
