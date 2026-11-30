// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-11-30T22:35:00+01:00",
  stanNa_en: "Monday, 30 Nov 2026 (after the close)",
  stanNa: "poniedziałek, 30 lis 2026 (po zamknięciu)",
  naglowek_en: "Wall Street extends its rebound: Nasdaq 100 +1.3% to 27,027, S&P 500 +0.6% to 7,348. The dollar at a 21-month high (DXY 104.4), EUR/USD 1.0890. The DAX -0.1%, gold -0.4% to $3,629, WTI crude $82.6.",
  naglowek: "Wall Street kontynuuje odbicie: Nasdaq 100 +1,3% do 27 027, S&P 500 +0,6% do 7 348. Dolar na 21-miesięcznym szczycie (DXY 104,4), EUR/USD 1,0890. DAX -0,1%, złoto -0,4% do 3 629 USD, ropa WTI 82,6 USD.",
  punkty: [
    "Nikkei zamknął sesję wzrostem o 2,3% do 60 071 pkt, trzecia wzrostowa sesja z rzędu na fali optymizmu wokół AI, mimo nieoczekiwanego spadku produkcji przemysłowej w Japonii w październiku. Kospi zyskał około 4%; giełdy w Australii, Hongkongu i Chinach też na plusie.",
    "Oficjalny PMI przemysłu w Chinach (NBS) wzrósł w listopadzie do 49,4 z 49,3, zgodnie z konsensusem. To drugi miesiąc poniżej 50; produkcja wróciła powyżej 50 (50,5), ale oczekiwania firm spadły do 10-miesięcznego minimum.",
    "Według Trading Economics indeksy w USA zamknęły się wyżej, prowadzone przez spółki infrastruktury AI i producentów chipów: S&P 500 +0,6% do 7 348, Nasdaq 100 +1,3% do 27 027. DAX stracił około 0,1% (Trading Economics podaje 25 411); najsłabsze były MTU Aero Engines, Rheinmetall i SAP.",
    "Indeks dolara wzrósł do 104,4, najwyżej od lutego 2025, i zyskał w listopadzie blisko 2%; rynek w pełni wycenia podwyżkę stóp Fed o 25 pb w przyszłym tygodniu. EUR/USD 1,0890, GBP/USD 1,3043, USD/JPY 159,51. Złoto -0,4% do 3 629 USD, srebro -1,6% do 43,05. Ropa WTI 82,6 USD (-0,6%); Arabia Saudyjska i Irak zdementowały pogłoski o rozpadzie OPEC, a decyzję o poziomach wydobycia odłożono do czerwca 2027. Bitcoin około 58 600 USD.",
    "Nasdaq 100 zamknął się (według Trading Economics) tuż nad 27 019, poziomem unieważnienia szkicu spadkowego; rozliczenie po jutrzejszej świecy CNBC. Pozostałe szkice bez przebić. Wstępnego CPI w Polsce za listopad wciąż brak w czytanych źródłach. Jutro o 16:00 ISM przemysł w USA."
  ],
  punkty_en: [
    "The Nikkei closed 2.3% higher at 60,071, a third straight gain on AI optimism, despite an unexpected drop in Japan's October industrial production. The Kospi rose about 4%; Australia, Hong Kong and China were also higher.",
    "China's official NBS manufacturing PMI rose to 49.4 in November from 49.3, in line with consensus. It is the second month below 50; output returned above 50 (50.5), but business expectations fell to a ten-month low.",
    "According to Trading Economics US indices closed higher, led by AI infrastructure and chip names: S&P 500 +0.6% to 7,348, Nasdaq 100 +1.3% to 27,027. The DAX lost about 0.1% (Trading Economics gives 25,411); MTU Aero Engines, Rheinmetall and SAP were the weakest.",
    "The dollar index rose to 104.4, its highest since February 2025, gaining nearly 2% in November; markets fully price a 25bp Fed hike next week. EUR/USD 1.0890, GBP/USD 1.3043, USD/JPY 159.51. Gold -0.4% to $3,629, silver -1.6% to 43.05. WTI crude $82.6 (-0.6%); Saudi Arabia and Iraq denied rumours of an OPEC breakup, and the decision on output levels was postponed to June 2027. Bitcoin around $58,600.",
    "The Nasdaq 100 closed (according to Trading Economics) just above 27,019, the bearish draft's invalidation level; settlement after tomorrow's CNBC candle. The other drafts show no breaches. Poland's November flash CPI is still missing from the sources read. ISM manufacturing in the US tomorrow at 16:00."
  ],
  instrumenty: {
    sp500: { kurs: 7348, zmiana: 0.69, tydzien: 1.53, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 7 416, unieważnienie 7 153.", notka_en: "Close (Trading Economics). Bullish draft: target 7,416, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 27027, zmiana: 1.12, tydzien: 1.05, notka: "Nasdaq 100, zamknięcie (Trading Economics). Tuż nad 27 019, poziomem unieważnienia szkicu spadkowego; rozliczenie po świecy CNBC.", notka_en: "Nasdaq 100, close (Trading Economics). Just above 27,019, the bearish draft's invalidation level; settlement after the CNBC candle.", zrodlo: 1 },
    xauusd: { kurs: 3628.97, zmiana: -0.61, tydzien: -0.14, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.089, zmiana: -0.4, tydzien: -0.1, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3043, zmiana: -0.4, tydzien: 0.09, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 159.51, zmiana: -0.03, tydzien: 0.32, notka: "Szkic neutralny: kurs w zakresie 157,21–160.", notka_en: "Neutral draft: the rate is within the 157.21–160 range.", zrodlo: 2 },
    xagusd: { kurs: 43.05, zmiana: -1.57, tydzien: -0.17, notka: "Szkic wzrostowy: cel 45, unieważnienie 40,77.", notka_en: "Bullish draft: target $45, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0794, zmiana: 0.0, tydzien: 0.11, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0092, unieważnienie 4,0864.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0092, invalidation 4.0864.", zrodlo: 5 },
    wti: { kurs: 82.6, zmiana: -0.58, tydzien: 3.03, notka: "Najbliższy kontrakt. Szkic spadkowy: cel 77,78, unieważnienie 83,95.", notka_en: "Front-month contract. Bearish draft: target 77.78, invalidation 83.95.", zrodlo: 3 },
    dax: { kurs: 25411, zmiana: -0.12, tydzien: 0.29, notka: "Zamknięcie (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Close (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 58606, zmiana: -2.24, tydzien: -4.22, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Wt 1 gru", wydarzenia: ["USA: ISM przemysł (16:00)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (30 lis 2026)", nazwa_en: "Trading Economics: gold (30 Nov 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Stocks Extend Rebound (30 lis 2026)", nazwa_en: "Trading Economics: US Stocks Extend Rebound (30 Nov 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Index Hits 21-Month High (30 lis 2026)", nazwa_en: "Trading Economics: Dollar Index Hits 21-Month High (30 Nov 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Falls as OPEC Breakup Rumors Denied (30 lis 2026)", nazwa_en: "Trading Economics: Oil Falls as OPEC Breakup Rumors Denied (30 Nov 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei zamyka sesję wyżej (30 lis 2026)", nazwa_en: "Trading Economics: Nikkei closes higher (30 Nov 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: The DAX Index Closes 0.12% Lower (30 lis 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: The DAX Index Closes 0.12% Lower (30 Nov 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (30 lis 2026)", nazwa_en: "Gemini: BTC/USD quote (30 Nov 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (NBS, listopad 2026)", nazwa_en: "Trading Economics: China NBS manufacturing PMI (November 2026)", url: "https://tradingeconomics.com/china/business-confidence" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
