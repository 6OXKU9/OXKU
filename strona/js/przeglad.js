// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-11-30T07:55:00+01:00",
  stanNa_en: "Monday, 30 Nov 2026 (before the European session)",
  stanNa: "poniedziałek, 30 lis 2026 (przed sesją w Europie)",
  naglowek_en: "Asia rises after Wall Street: Nikkei +2.3%, Kospi about +4%. US futures edge higher (Nasdaq 100 +0.8%). China's manufacturing PMI at 49.4. The dollar near 104, gold $3,667, silver 44.5, WTI crude +1.7% to $84.5. Polish flash CPI due today.",
  naglowek: "Azja rośnie za Wall Street: Nikkei +2,3%, Kospi około +4%. Kontrakty w USA lekko w górę (Nasdaq 100 +0,8%). PMI przemysłu w Chinach 49,4. Dolar przy 104, złoto 3 667 USD, srebro 44,5, ropa WTI +1,7% do 84,5 USD. Dziś wstępny CPI w Polsce.",
  punkty: [
    "Nikkei zamknął sesję wzrostem o 2,3% do 60 071 pkt, trzecia wzrostowa sesja z rzędu na fali optymizmu wokół AI, mimo nieoczekiwanego spadku produkcji przemysłowej w Japonii w październiku. Kospi zyskał około 4%; giełdy w Australii, Hongkongu i Chinach też na plusie.",
    "Oficjalny PMI przemysłu w Chinach (NBS) wzrósł w listopadzie do 49,4 z 49,3, zgodnie z konsensusem. To drugi miesiąc poniżej 50; produkcja wróciła powyżej 50 (50,5), ale oczekiwania firm spadły do 10-miesięcznego minimum.",
    "Według Trading Economics kontrakty na Nasdaq 100 rosną o 0,8%, na S&P 500 o 0,5%, po piątkowym odbiciu. W tym tygodniu rynek czeka na wystąpienia Jensena Huanga w Kongresie i piątkowy raport z rynku pracy. DAX w notowaniach CFD przed otwarciem około 25 620.",
    "Indeks dolara powyżej 104, blisko najwyższego poziomu od marca 2025; rynek w pełni wycenia grudniową podwyżkę stóp Fed o 25 pb. EUR/USD 1,0916, GBP/USD 1,3081, USD/JPY 159,68. Złoto +0,6% do 3 667 USD, srebro +1,7% do 44,5. Ropa WTI +1,7% do 84,5 USD, choć w listopadzie traci blisko 20%; wynik niedzielnego spotkania OPEC+ nie jest jeszcze potwierdzony w źródłach. Bitcoin około 60 000 USD.",
    "Piątkowe świece nie rozliczyły żadnego szkicu: ropa WTI zamknęła się na 83,08, poniżej poziomu unieważnienia 83,95, choć dziś znów jest nad nim. Srebro (maksimum 44,59) zbliża się do celu 45. Dziś o 10:00 wstępny CPI w Polsce (prognoza Trading Economics 3,2% r/r, poprzednio 3,5%), jutro ISM przemysł."
  ],
  punkty_en: [
    "The Nikkei closed 2.3% higher at 60,071, a third straight gain on AI optimism, despite an unexpected drop in Japan's October industrial production. The Kospi rose about 4%; Australia, Hong Kong and China were also higher.",
    "China's official NBS manufacturing PMI rose to 49.4 in November from 49.3, in line with consensus. It is the second month below 50; output returned above 50 (50.5), but business expectations fell to a ten-month low.",
    "According to Trading Economics Nasdaq 100 futures rise 0.8% and S&P 500 futures 0.5% after Friday's rebound. This week the market awaits Jensen Huang's congressional hearings and Friday's jobs report. The DAX trades around 25,620 in pre-open CFD quotes.",
    "The dollar index above 104, near its highest since March 2025; markets fully price a 25bp Fed hike in December. EUR/USD 1.0916, GBP/USD 1.3081, USD/JPY 159.68. Gold +0.6% to $3,667, silver +1.7% to 44.5. WTI crude +1.7% to $84.5, though down nearly 20% in November; the outcome of Sunday's OPEC+ meeting is not yet confirmed in sources. Bitcoin around $60,000.",
    "Friday's candles settled no draft: WTI closed at 83.08, below the 83.95 invalidation level, though it is above it again today. Silver (high 44.59) is closing in on its 45 target. Polish flash CPI at 10:00 today (Trading Economics forecast 3.2% y/y, previously 3.5%), ISM manufacturing tomorrow."
  ],
  instrumenty: {
    sp500: { kurs: 7334, zmiana: 0.5, tydzien: 1.34, notka: "Piątkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (+0,5%). Szkic wzrostowy: cel 7 416, unieważnienie 7 153.", notka_en: "Friday's close (CNBC) adjusted for the futures move (+0.5%). Bullish draft: target 7,416, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 26940, zmiana: 0.8, tydzien: 0.72, notka: "Piątkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (+0,8%). Szkic spadkowy: cel 24 911, unieważnienie 27 019.", notka_en: "Friday's close (CNBC) adjusted for the futures move (+0.8%). Bearish draft: target 24,911, invalidation 27,019.", zrodlo: 1 },
    xauusd: { kurs: 3667.49, zmiana: 0.45, tydzien: 0.92, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0916, zmiana: -0.16, tydzien: 0.14, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3081, zmiana: -0.11, tydzien: 0.38, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 159.68, zmiana: 0.08, tydzien: 0.43, notka: "Szkic neutralny: kurs w zakresie 157,21–160.", notka_en: "Neutral draft: the rate is within the 157.21–160 range.", zrodlo: 2 },
    xagusd: { kurs: 44.47, zmiana: 1.67, tydzien: 3.12, notka: "Szkic wzrostowy: cel 45 tuż nad ceną, unieważnienie 40,77.", notka_en: "Bullish draft: $45 target just above the price, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0794, zmiana: 0.0, tydzien: 0.11, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0092, unieważnienie 4,0864.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0092, invalidation 4.0864.", zrodlo: 5 },
    wti: { kurs: 84.54, zmiana: 1.76, tydzien: 5.45, notka: "Najbliższy kontrakt. Piątek zamknięty pod 83,95, dziś znów nad tym poziomem unieważnienia szkicu spadkowego; liczy się zamknięcie.", notka_en: "Front-month contract. Friday closed below 83.95, today above this bearish-draft invalidation level again; the close is what counts.", zrodlo: 3 },
    dax: { kurs: 25622, zmiana: 0.71, tydzien: 1.12, notka: "CFD przed otwarciem (Trading Economics). Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Pre-open CFD (Trading Economics). Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 60037, zmiana: 0.15, tydzien: -1.88, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Pon 30 lis", wydarzenia: ["Polska: wstępny CPI (10:00)"] },
    { dzien: "Wt 1 gru", wydarzenia: ["USA: ISM przemysł (16:00)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto powyżej 3 650 USD (30 lis 2026)", nazwa_en: "Trading Economics: gold above $3,650 (30 Nov 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: kontrakty w USA rosną (30 lis 2026)", nazwa_en: "Trading Economics: US futures edge higher (30 Nov 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar powyżej 104 (30 lis 2026)", nazwa_en: "Trading Economics: dollar above 104 (30 Nov 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa w górę, miesięczny spadek blisko 20% (30 lis 2026)", nazwa_en: "Trading Economics: crude rises, near 20% monthly fall (30 Nov 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei zamyka sesję wyżej (30 lis 2026)", nazwa_en: "Trading Economics: Nikkei closes higher (30 Nov 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX (30 lis 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX (30 Nov 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (30 lis 2026)", nazwa_en: "Gemini: BTC/USD quote (30 Nov 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (NBS, listopad 2026)", nazwa_en: "Trading Economics: China NBS manufacturing PMI (November 2026)", url: "https://tradingeconomics.com/china/business-confidence" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
