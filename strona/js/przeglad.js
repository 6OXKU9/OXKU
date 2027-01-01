// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2027-01-01T22:35:00+01:00",
  stanNa_en: "Friday, 1 Jan 2027 (evening, New Year's Day, markets closed)",
  stanNa: "piątek, 1 sty 2027 (wieczór, Nowy Rok, rynki zamknięte)",
  naglowek_en: "New Year's Day: exchanges in Europe, the US and Japan are closed today. 2026 ended with the S&P 500 down about 1% in the final session, the dollar at a 22-month high and WTI around $80.9. Bitcoin fell to around $47,900.",
  naglowek: "Nowy Rok: giełdy w Europie, USA i Japonii są dziś zamknięte. Rok 2026 zakończył się spadkiem S&P 500 o około 1% w ostatniej sesji, dolarem najmocniejszym od 22 miesięcy i ropą WTI około 80,9 USD. Bitcoin spadł do około 47 900 USD.",
  punkty: [
    "Dziś Nowy Rok: giełdy w Europie i USA są zamknięte, nie ma też publikacji danych. Notowania poniżej to zamknięcia z 31 grudnia (CNBC).",
    "S&P 500 zamknął rok na 7 265,61, a Nasdaq 100 na 27 264,4, po czterech sesjach spadków; w całym 2026 S&P 500 zyskał około 6%, Nasdaq 100 około 8% (Trading Economics).",
    "Dolar zakończył rok z wzrostem ponad 9%, najlepszym od 2015 roku, po jastrzębim protokole Fed. EUR/USD 1,0540, GBP/USD 1,2670, USD/JPY 162,97, USD/PLN 4,2031.",
    "Ropa WTI zamknęła rok na 80,87 USD (+40% w 2026), złoto na 3 577 USD (−17,5%), srebro na 42,21. Bitcoin spadł wieczorem do około 47 900 USD (Gemini), poniżej poziomu unieważnienia szkicu 49 054; liczy się zamknięcie dnia, rozliczenie zrobi kolejna poranna aktualizacja.",
    "Rozliczenie: wzrostowy szkic S&P 500 jest nietrafiony (zamknięcie 7 265,61 pod 7 301,82). Dodano nowy szkic spadkowy dla S&P 500. Pozostałe szkice bez zmian; handel na giełdach wraca w poniedziałek 4 stycznia."
  ],
  punkty_en: [
    "It is New Year's Day: exchanges in Europe and the US are closed, and no data is published. The quotes below are 31 December closes (CNBC).",
    "The S&P 500 closed the year at 7,265.61 and the Nasdaq 100 at 27,264.4, after four losing sessions; over 2026 the S&P 500 gained about 6% and the Nasdaq 100 about 8% (Trading Economics).",
    "The dollar ended the year up more than 9%, its best since 2015, after the hawkish Fed minutes. EUR/USD 1.0540, GBP/USD 1.2670, USD/JPY 162.97, USD/PLN 4.2031.",
    "WTI crude closed the year at $80.87 (+40% in 2026), gold at $3,577 (−17.5%), silver at 42.21. Bitcoin fell to around $47,900 in the evening (Gemini), below the draft's 49,054 invalidation level; the daily close counts, and the next morning update will settle it.",
    "Settlement: the bullish S&P 500 draft missed (close 7,265.61 below 7,301.82). A new bearish S&P 500 draft was added. The other drafts are unchanged; trading resumes on Monday, 4 January."
  ],
  instrumenty: {
    sp500: { kurs: 7265.61, zmiana: 0.0, tydzien: -2.22, notka: "Zamknięcie 31 grudnia (CNBC). Nowy szkic spadkowy: cel 7 181, unieważnienie 7 367.", notka_en: "31 December close (CNBC). New bearish draft: target 7,181, invalidation 7,367.", zrodlo: 5 },
    nasdaq: { kurs: 27264.4, zmiana: 0.0, tydzien: -2.64, notka: "Zamknięcie 31 grudnia (CNBC). Szkic wzrostowy: cel 28 296, unieważnienie 27 246.", notka_en: "31 December close (CNBC). Bullish draft: target 28,296, invalidation 27,246.", zrodlo: 5 },
    xauusd: { kurs: 3577.33, zmiana: 0.0, tydzien: -1.63, notka: "Zamknięcie 31 grudnia (CNBC). Szkic spadkowy: cel 3 503, unieważnienie 3 623.", notka_en: "31 December close (CNBC). Bearish draft: target 3,503, invalidation 3,623.", zrodlo: 5 },
    eurusd: { kurs: 1.054, zmiana: 0.0, tydzien: -1.46, notka: "Zamknięcie 31 grudnia (CNBC). Brak szkicu (brak poziomu wsparcia ze źródeł).", notka_en: "31 December close (CNBC). No draft (no sourced support level).", zrodlo: 5 },
    gbpusd: { kurs: 1.267, zmiana: 0.0, tydzien: -1.01, notka: "Zamknięcie 31 grudnia (CNBC). Brak szkicu (brak poziomu wsparcia ze źródeł).", notka_en: "31 December close (CNBC). No draft (no sourced support level).", zrodlo: 5 },
    usdjpy: { kurs: 162.97, zmiana: 0.0, tydzien: 0.65, notka: "Zamknięcie 31 grudnia (CNBC). Brak szkicu (brak poziomu oporu ze źródeł).", notka_en: "31 December close (CNBC). No draft (no sourced resistance level).", zrodlo: 5 },
    xagusd: { kurs: 42.205, zmiana: 0.0, tydzien: -0.58, notka: "Zamknięcie 31 grudnia (CNBC). Szkic spadkowy: cel 38,18, unieważnienie 42,315.", notka_en: "31 December close (CNBC). Bearish draft: target 38.18, invalidation 42.315.", zrodlo: 5 },
    usdpln: { kurs: 4.2031, zmiana: 0.0, tydzien: 1.94, notka: "Zamknięcie 31 grudnia (CNBC). Brak szkicu (brak poziomu oporu ze źródeł).", notka_en: "31 December close (CNBC). No draft (no sourced resistance level).", zrodlo: 5 },
    wti: { kurs: 80.87, zmiana: 0.0, tydzien: -0.07, notka: "Zamknięcie 31 grudnia (CNBC). Szkic spadkowy: cel 75,57, unieważnienie 81,18.", notka_en: "31 December close (CNBC). Bearish draft: target 75.57, invalidation 81.18.", zrodlo: 5 },
    dax: { kurs: 26585.1, zmiana: 0.0, tydzien: 1.06, notka: "Zamknięcie 30 grudnia (CNBC). Szkic wzrostowy: cel 26 797, unieważnienie 26 116.", notka_en: "30 December close (CNBC). Bullish draft: target 26,797, invalidation 26,116.", zrodlo: 5 },
    btcusd: { kurs: 47874, zmiana: -2.92, tydzien: -4.01, notka: "Gemini. Szkic wzrostowy: cel 53 528, unieważnienie 49 054 (cena poniżej, liczy się zamknięcie).", notka_en: "Gemini. Bullish draft: target 53,528, invalidation 49,054 (price below, the close counts).", zrodlo: 6 }
  },
  kalendarz: [

  ],
  zrodla: [
    { nazwa: "Trading Economics: giełda w USA (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: US stock market (31 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: złoto i srebro (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: gold and silver (31 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: dolar amerykański (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: US dollar (31 Dec 2026, evening)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (31 gru 2026, wieczór)", nazwa_en: "Trading Economics: crude oil (31 Dec 2026, evening)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: euro (30 gru 2026)", nazwa_en: "Trading Economics: euro (30 Dec 2026)", url: "https://tradingeconomics.com/euro-area/currency" },
    { nazwa: "CNBC: zamknięcia dzienne instrumentów (m.in. USD/PLN, DAX, waluty i surowce)", nazwa_en: "CNBC: daily closes of the instruments (incl. USD/PLN, DAX, currencies and commodities)", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (17 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (17 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: dolar amerykański i rozejm handlowy USA–Chiny (24 gru 2026)", nazwa_en: "Trading Economics: US dollar and the US-China trade truce (24 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: giełda w Niemczech (30 gru 2026, wieczór)", nazwa_en: "Trading Economics: Germany stock market (30 Dec 2026, evening)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (31 gru 2026)", nazwa_en: "Trading Economics: China manufacturing PMI (31 Dec 2026)", url: "https://tradingeconomics.com/china/business-confidence" }
  ]
};
