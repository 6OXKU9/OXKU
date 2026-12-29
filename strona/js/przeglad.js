// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-29T07:58:00+01:00",
  stanNa_en: "Tuesday, 29 Dec 2026 (morning, before the European session)",
  stanNa: "wtorek, 29 gru 2026 (rano, przed sesją w Europie)",
  naglowek_en: "The Nikkei +1% to around 60,550 on a tech rebound. The dollar steady around 106.4, gold +0.7% to around $3,619, WTI crude +0.8% to $80.5. Tomorrow at 20:00 Warsaw time, the minutes of the Fed's December meeting.",
  naglowek: "Nikkei +1% do około 60 550 pkt dzięki odbiciu spółek technologicznych. Dolar stabilny około 106,4, złoto +0,7% do około 3 619 USD, ropa WTI +0,8% do 80,5 USD. Jutro o 20:00 protokół z grudniowego posiedzenia Fed.",
  punkty: [
    "Nikkei 225 wzrósł o około 1% do około 60 550 pkt, kończąc dwie sesje spadków, mimo obaw o ograniczenia eksportu chipów do Chin. Prowadziły spółki technologiczne: Lasertec +6,9%, Advantest +3,8%, Tokyo Electron +3,6% (Trading Economics).",
    "Indeks dolara około 106,4 (bez większych zmian), gdy słabnie popyt na bezpieczne aktywa po nalotach USA na Kubę. Fed podniósł w grudniu stopy o 25 pb do 4,00–4,25%. EUR/USD 1,0666, GBP/USD 1,2773, USD/JPY 162,7.",
    "Ropa WTI wzrosła o około 0,8% do 80,5 USD po trzech sesjach spadków, przy kolejnych atakach na tankowce i impasie w rozmowach USA z Iranem. Złoto +0,7% do około 3 619 USD, srebro +1,6% do 42,52. Bitcoin około 48 900 USD (Gemini).",
    "Rozliczenie: wzrostowy szkic DAX trafił (28 grudnia indeks doszedł do 26 474). Dodano nowy szkic wzrostowy dla DAX.",
    "Dziś brak ważnych danych w kalendarzu; jutro o 20:00 protokół z grudniowego posiedzenia Fed. Notowania z Trading Economics są przybliżone (CFD)."
  ],
  punkty_en: [
    "The Nikkei 225 rose about 1% to around 60,550, ending two sessions of losses despite worries about chip export limits to China. Tech stocks led: Lasertec +6.9%, Advantest +3.8%, Tokyo Electron +3.6% (Trading Economics).",
    "The dollar index around 106.4 (little changed) as safe-haven demand eases after US airstrikes on Cuba. The Fed raised rates by 25bp to 4.00–4.25% in December. EUR/USD 1.0666, GBP/USD 1.2773, USD/JPY 162.7.",
    "WTI crude rose about 0.8% to $80.5 after three sessions of losses, amid further tanker attacks and stalled US-Iran talks. Gold +0.7% to around $3,619, silver +1.6% to 42.52. Bitcoin around $48,900 (Gemini).",
    "Settlement: the bullish DAX draft was a hit (on 28 December the index reached 26,474). A new bullish DAX draft was added.",
    "No major data today; tomorrow at 20:00 Warsaw time, the minutes of the Fed's December meeting. Trading Economics quotes are approximate (CFD)."
  ],
  instrumenty: {
    sp500: { kurs: 7418.97, zmiana: 0.0, tydzien: 1.38, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 7 516, unieważnienie 7 302.", notka_en: "Monday's close (CNBC). Bullish draft: target 7,516, invalidation 7,302.", zrodlo: 5 },
    nasdaq: { kurs: 27924.6, zmiana: 0.0, tydzien: 1.44, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "Monday's close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3618.75, zmiana: 0.7, tydzien: 0.54, notka: "Trading Economics, rano. Szkic spadkowy: cel 3 563, unieważnienie 3 688.", notka_en: "Trading Economics, morning. Bearish draft: target 3,563, invalidation 3,688.", zrodlo: 1 },
    eurusd: { kurs: 1.0666, zmiana: -0.02, tydzien: -0.3, notka: "Trading Economics. Szkic wzrostowy: cel 1,0778, unieważnienie 1,0662.", notka_en: "Trading Economics. Bullish draft: target 1.0778, invalidation 1.0662.", zrodlo: 2 },
    gbpusd: { kurs: 1.2773, zmiana: 0.02, tydzien: -0.13, notka: "Trading Economics. Szkic wzrostowy: cel 1,2927, unieważnienie 1,2711.", notka_en: "Trading Economics. Bullish draft: target 1.2927, invalidation 1.2711.", zrodlo: 2 },
    usdjpy: { kurs: 162.73, zmiana: -0.01, tydzien: 0.66, notka: "Trading Economics. Szkic wzrostowy: cel 163,73, unieważnienie 160,13.", notka_en: "Trading Economics. Bullish draft: target 163.73, invalidation 160.13.", zrodlo: 2 },
    xagusd: { kurs: 42.52, zmiana: 1.57, tydzien: 2.26, notka: "Trading Economics. Szkic spadkowy: cel 40,69, unieważnienie 43,24.", notka_en: "Trading Economics. Bearish draft: target 40.69, invalidation 43.24.", zrodlo: 1 },
    usdpln: { kurs: 4.1518, zmiana: 0.0, tydzien: 0.13, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic wzrostowy: cel 4,1923, unieważnienie 4,0702.", notka_en: "Monday's close (CNBC). Bullish draft: target 4.1923, invalidation 4.0702.", zrodlo: 5 },
    wti: { kurs: 80.51, zmiana: 0.78, tydzien: -4.54, notka: "Trading Economics (CFD). Szkic spadkowy: cel 78,59, unieważnienie 82,73.", notka_en: "Trading Economics (CFD). Bearish draft: target 78.59, invalidation 82.73.", zrodlo: 3 },
    dax: { kurs: 26454.6, zmiana: 0.0, tydzien: 1.98, notka: "Poniedziałkowe zamknięcie (CNBC). Nowy szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "Monday's close (CNBC). New bullish draft: target 26,797, invalidation 26,116.", zrodlo: 5 },
    btcusd: { kurs: 48890, zmiana: -0.15, tydzien: 1.9, notka: "Gemini. Szkic wzrostowy: cel 50 681, unieważnienie 47 107.", notka_en: "Gemini. Bullish draft: target 50,681, invalidation 47,107.", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (28 gru 2026)", nazwa_en: "Trading Economics: US stock market (28 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (29 gru 2026)", nazwa_en: "Trading Economics: gold and silver (29 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (29 gru 2026)", nazwa_en: "Trading Economics: US dollar (29 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (29 gru 2026)", nazwa_en: "Trading Economics: crude oil (29 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: stopy procentowe w Japonii (kalendarz)", nazwa_en: "Trading Economics: Japan interest rate (calendar)", url: "https://tradingeconomics.com/japan/interest-rate" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (28 gru 2026)", nazwa_en: "Trading Economics: Germany stock market (28 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: giełda w Japonii (29 gru 2026)", nazwa_en: "Trading Economics: Japan stock market (29 Dec 2026)", url: "https://tradingeconomics.com/japan/stock-market" }
  ]
};
