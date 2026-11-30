// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-11-30T13:55:00+01:00",
  stanNa_en: "Monday, 30 Nov 2026 (before the US session)",
  stanNa: "poniedziałek, 30 lis 2026 (przed sesją w USA)",
  naglowek_en: "The DAX +0.3% to 25,525 on AI optimism, US futures rise (Nasdaq 100 +0.8%). The dollar strengthens to 104.3, EUR/USD 1.0905. Gold $3,651, WTI crude $83.8. No major US data today.",
  naglowek: "DAX +0,3% do 25 525 na fali optymizmu wokół AI, kontrakty w USA rosną (Nasdaq 100 +0,8%). Dolar umacnia się do 104,3, EUR/USD 1,0905. Złoto 3 651 USD, ropa WTI 83,8 USD. Dziś bez ważnych danych z USA.",
  punkty: [
    "Nikkei zamknął sesję wzrostem o 2,3% do 60 071 pkt, trzecia wzrostowa sesja z rzędu na fali optymizmu wokół AI, mimo nieoczekiwanego spadku produkcji przemysłowej w Japonii w październiku. Kospi zyskał około 4%; giełdy w Australii, Hongkongu i Chinach też na plusie.",
    "Oficjalny PMI przemysłu w Chinach (NBS) wzrósł w listopadzie do 49,4 z 49,3, zgodnie z konsensusem. To drugi miesiąc poniżej 50; produkcja wróciła powyżej 50 (50,5), ale oczekiwania firm spadły do 10-miesięcznego minimum.",
    "Według Trading Economics kontrakty na Nasdaq 100 rosną o 0,8%, na S&P 500 o 0,5%, przed przesłuchaniem szefa Nvidii w Kongresie. DAX zyskuje około 0,3% do 25 525, prowadzony przez spółki związane z AI, m.in. Infineon.",
    "Indeks dolara rośnie do 104,3, blisko najwyższego poziomu od marca 2025, przy zakładach na dalsze podwyżki stóp Fed. EUR/USD 1,0905, GBP/USD 1,3061, USD/JPY 159,66. Złoto 3 651 USD (+0,2%), srebro 43,8. Ropa WTI 83,8 USD (+0,9%), w listopadzie traci blisko 20%; wynik niedzielnego spotkania OPEC+ nadal niepotwierdzony w źródłach. Bitcoin około 59 400 USD.",
    "Żaden poziom otwartych szkiców nie został dziś wyraźnie przebity; ropa WTI wróciła pod 83,95, srebro oddaliło się od celu 45. Wstępnego odczytu CPI w Polsce za listopad nie ma jeszcze w czytanych źródłach (prognoza 3,2–3,3% r/r, poprzednio 3,5%). Dziś bez ważnych danych z USA; jutro o 16:00 ISM przemysł."
  ],
  punkty_en: [
    "The Nikkei closed 2.3% higher at 60,071, a third straight gain on AI optimism, despite an unexpected drop in Japan's October industrial production. The Kospi rose about 4%; Australia, Hong Kong and China were also higher.",
    "China's official NBS manufacturing PMI rose to 49.4 in November from 49.3, in line with consensus. It is the second month below 50; output returned above 50 (50.5), but business expectations fell to a ten-month low.",
    "According to Trading Economics Nasdaq 100 futures rise 0.8% and S&P 500 futures 0.5%, ahead of Nvidia's CEO testifying to Congress. The DAX gains about 0.3% to 25,525, led by AI-linked names such as Infineon.",
    "The dollar index rises to 104.3, near its highest since March 2025, on bets of further Fed hikes. EUR/USD 1.0905, GBP/USD 1.3061, USD/JPY 159.66. Gold $3,651 (+0.2%), silver 43.8. WTI crude $83.8 (+0.9%), down nearly 20% in November; the outcome of Sunday's OPEC+ meeting is still unconfirmed in sources. Bitcoin around $59,400.",
    "No level of the open drafts was clearly breached today; WTI is back below 83.95 and silver has moved away from its 45 target. Poland's November flash CPI is not yet in the sources read (forecast 3.2–3.3% y/y, previously 3.5%). No major US data today; ISM manufacturing tomorrow at 16:00."
  ],
  instrumenty: {
    sp500: { kurs: 7328, zmiana: 0.42, tydzien: 1.26, notka: "CFD przed sesją (Trading Economics). Szkic wzrostowy: cel 7 416, unieważnienie 7 153.", notka_en: "Pre-market CFD (Trading Economics). Bullish draft: target 7,416, invalidation 7,153.", zrodlo: 1 },
    nasdaq: { kurs: 26929, zmiana: 0.76, tydzien: 0.68, notka: "Nasdaq 100, CFD przed sesją (Trading Economics). Szkic spadkowy: cel 24 911, unieważnienie 27 019.", notka_en: "Nasdaq 100, pre-market CFD (Trading Economics). Bearish draft: target 24,911, invalidation 27,019.", zrodlo: 1 },
    xauusd: { kurs: 3650.75, zmiana: -0.01, tydzien: 0.46, notka: "Szkic wzrostowy: cel 3 723, unieważnienie 3 500.", notka_en: "Bullish draft: target 3,723, invalidation 3,500.", zrodlo: 0 },
    eurusd: { kurs: 1.0905, zmiana: -0.27, tydzien: 0.04, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.3061, zmiana: -0.26, tydzien: 0.23, notka: "Szkic spadkowy: cel 1,2965, unieważnienie 1,3144.", notka_en: "Bearish draft: target 1.2965, invalidation 1.3144.", zrodlo: 2 },
    usdjpy: { kurs: 159.66, zmiana: 0.07, tydzien: 0.42, notka: "Szkic neutralny: kurs w zakresie 157,21–160.", notka_en: "Neutral draft: the rate is within the 157.21–160 range.", zrodlo: 2 },
    xagusd: { kurs: 43.79, zmiana: 0.12, tydzien: 1.55, notka: "Szkic wzrostowy: cel 45, unieważnienie 40,77.", notka_en: "Bullish draft: target $45, invalidation $40.77.", zrodlo: 0 },
    usdpln: { kurs: 4.0794, zmiana: 0.0, tydzien: 0.11, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0092, unieważnienie 4,0864.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0092, invalidation 4.0864.", zrodlo: 5 },
    wti: { kurs: 83.83, zmiana: 0.9, tydzien: 4.57, notka: "Najbliższy kontrakt. Znów poniżej 83,95, poziomu unieważnienia szkicu spadkowego; liczy się zamknięcie.", notka_en: "Front-month contract. Back below 83.95, the bearish draft's invalidation level; the close is what counts.", zrodlo: 3 },
    dax: { kurs: 25525, zmiana: 0.33, tydzien: 0.74, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 25 946, unieważnienie 24 698.", notka_en: "Trading Economics, during the session. Bullish draft: target 25,946, invalidation 24,698.", zrodlo: 5 },
    btcusd: { kurs: 59397, zmiana: -0.92, tydzien: -2.93, notka: "Gemini. Szkic spadkowy: cel 57 208, unieważnienie 62 562.", notka_en: "Gemini. Bearish draft: target $57,208, invalidation $62,562.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Wt 1 gru", wydarzenia: ["USA: ISM przemysł (16:00)"] },
    { dzien: "Czw 3 gru", wydarzenia: ["USA: ISM usługi (16:00)"] },
    { dzien: "Pt 4 gru", wydarzenia: ["USA: raport z rynku pracy (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: Gold Extends Gains Amid Equity Rally (30 lis 2026)", nazwa_en: "Trading Economics: Gold Extends Gains Amid Equity Rally (30 Nov 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: US Futures Advance on Renewed AI Optimism (30 lis 2026)", nazwa_en: "Trading Economics: US Futures Advance on Renewed AI Optimism (30 Nov 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: Dollar Strengthens on Hawkish Fed Bets (30 lis 2026)", nazwa_en: "Trading Economics: Dollar Strengthens on Hawkish Fed Bets (30 Nov 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: Oil Set for Sharp Monthly Decline (30 lis 2026)", nazwa_en: "Trading Economics: Oil Set for Sharp Monthly Decline (30 Nov 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: Nikkei zamyka sesję wyżej (30 lis 2026)", nazwa_en: "Trading Economics: Nikkei closes higher (30 Nov 2026)", url: "https://tradingeconomics.com/japan/stock-market" },
    { nazwa: "Trading Economics: DAX Starts Week Higher (30 lis 2026); USD/PLN: zamknięcie CNBC", nazwa_en: "Trading Economics: DAX Starts Week Higher (30 Nov 2026); USD/PLN: CNBC close", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "Gemini: notowanie BTC/USD (30 lis 2026)", nazwa_en: "Gemini: BTC/USD quote (30 Nov 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: PMI przemysłu w Chinach (NBS, listopad 2026)", nazwa_en: "Trading Economics: China NBS manufacturing PMI (November 2026)", url: "https://tradingeconomics.com/china/business-confidence" },
    { nazwa: "Trading Economics: inflacja CPI w Polsce (prognoza)", nazwa_en: "Trading Economics: Poland CPI inflation (forecast)", url: "https://tradingeconomics.com/poland/inflation-cpi" },
    { nazwa: "Wells Fargo (ActionForex): Economics Week Ahead (26 lis 2026)", nazwa_en: "Wells Fargo (ActionForex): Economics Week Ahead (26 Nov 2026)", url: "https://www.actionforex.com/contributors/fundamental-analysis/662125-economics-week-ahead-35/" }
  ]
};
