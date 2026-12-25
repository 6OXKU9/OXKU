// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-25T22:35:00+01:00",
  stanNa_en: "Friday, 25 Dec 2026 (evening; Christmas Day, US and European exchanges closed)",
  stanNa: "piątek, 25 gru 2026 (wieczór; Boże Narodzenie, giełdy w USA i Europie zamknięte)",
  naglowek_en: "Christmas Day: US and European exchanges were closed today. Bitcoin touched $50,644 and trades around $49,500 in the evening. US exchanges reopen on Monday, and German ones also on 28 December.",
  naglowek: "Boże Narodzenie: giełdy w USA i Europie były dziś zamknięte. Bitcoin dotknął 50 644 USD, a wieczorem notowany jest około 49 500 USD. Giełdy w USA otworzą się w poniedziałek, w Niemczech również 28 grudnia.",
  punkty: [
    "Nikkei 225 spadł o około 0,7% do około 60 200 pkt przy niskich obrotach, bo większość rynków regionu była zamknięta. Spółki półprzewodnikowe traciły po zapowiedzi Trumpa, że podpisze ustawę zaostrzającą kontrolę eksportu chipów AI do Chin. Inwestorzy ważyli też szybszą grudniową inflację w Tokio i rekordowy budżet Japonii na 2027 r. (Trading Economics).",
    "Giełdy w USA i w Niemczech są dziś zamknięte; handel na rynku walutowym i surowcowym jest ograniczony, dlatego przy walutach, złocie, srebrze i ropie podajemy czwartkowe zamknięcia (CNBC).",
    "Bitcoin, notowany także w święta, dotknął w ciągu doby 50 644 USD, powyżej celu szkicu wzrostowego (49 926), a wieczorem cofnął się do około 49 500 USD (Gemini). Rozliczenie przy porannej aktualizacji na świecach dziennych.",
    "Rozliczenia szkiców: trafione S&P 500 i bitcoin (wzrostowe), nietrafiona ropa WTI (wzrostowy). Dodano nowe szkice: wzrostowe dla S&P 500 i bitcoina, spadkowy dla ropy WTI.",
    "Dziś nie było żadnych danych z USA ani z Europy. W nocy giełda w Tokio działa normalnie; giełdy w USA i w Niemczech otworzą się w poniedziałek 28 grudnia."
  ],
  punkty_en: [
    "The Nikkei 225 fell about 0.7% to around 60,200 in thin trade, as most regional markets were closed. Chipmakers fell after Trump said he would sign the bill tightening AI chip export controls on China. Investors also weighed faster December inflation in Tokyo and Japan's record budget for 2027 (Trading Economics).",
    "US and German exchanges are closed today; currency and commodity trading is thin, so for currencies, gold, silver and oil we show Thursday's closes (CNBC).",
    "Bitcoin, which trades through the holidays, touched $50,644 over the past day, above the target of its bullish draft (49,926), and eased to around $49,500 in the evening (Gemini). Settlement at the morning update on daily candles.",
    "Draft settlements: hits for the S&P 500 and bitcoin (bullish), a miss for WTI crude (bullish). New drafts were added: bullish for the S&P 500 and bitcoin, bearish for WTI crude.",
    "There was no US or European data today. The Tokyo exchange trades normally overnight; US and German exchanges reopen on Monday, 28 December."
  ],
  instrumenty: {
    sp500: { kurs: 7430.93, zmiana: 0.0, tydzien: 1.78, notka: "Czwartkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Thursday's close (CNBC). New bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 28003.5, zmiana: 0.0, tydzien: 0.63, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Thursday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3636.49, zmiana: 0.0, tydzien: -0.57, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Thursday's close (CNBC). Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 5 },
    eurusd: { kurs: 1.0703, zmiana: 0.0, tydzien: 0.36, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Thursday's close (CNBC). Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 5 },
    gbpusd: { kurs: 1.279, zmiana: 0.0, tydzien: 0.15, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Thursday's close (CNBC). Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 5 },
    usdjpy: { kurs: 161.94, zmiana: 0.0, tydzien: 0.1, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Thursday's close (CNBC). Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 5 },
    xagusd: { kurs: 42.451, zmiana: 0.0, tydzien: -1.02, notka: "Czwartkowe zamknięcie (CNBC). Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Thursday's close (CNBC). Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 5 },
    usdpln: { kurs: 4.1283, zmiana: 0.0, tydzien: -0.44, notka: "Czwartkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Thursday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.93, zmiana: 0.0, tydzien: -0.39, notka: "Czwartkowe zamknięcie (CNBC). Nowy szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Thursday's close (CNBC). New bearish draft: target 78.59, invalidation 82.73.", zrodlo: 5 },
    dax: { kurs: 26305.6, zmiana: 0.0, tydzien: 3.3, notka: "Środowe zamknięcie (CNBC); giełda zamknięta do 28 grudnia. Szkic wzrostowy: cel 26 441, unieważnienie 25 620.", notka_en: "Wednesday's close (CNBC); the exchange is closed until 28 December. Bullish draft: target 26,441, invalidation 25,620.", zrodlo: 5 },
    btcusd: { kurs: 49475, zmiana: 0.6, tydzien: 8.27, notka: "Gemini. Szkic wzrostowy: cel 49 926 (cena nad nim), unieważnienie 46 850.", notka_en: "Gemini. Bullish draft: target 49,926 (price above it), invalidation 46,850.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (21 gru 2026)", nazwa_en: "Trading Economics: gold and silver (21 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (17 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa, złoto i srebro (17 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil, gold and silver (17 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: DAX (17 gru 2026)", nazwa_en: "Trading Economics: DAX (17 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (25 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (25 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
