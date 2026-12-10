// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-10T13:55:00+01:00",
  stanNa_en: "Thursday, 10 Dec 2026 (before the US session)",
  stanNa: "czwartek, 10 gru 2026 (przed sesją w USA)",
  naglowek_en: "Ahead of US CPI inflation (14:30) Nasdaq 100 futures lose about 1%, the DAX -0.5–0.7%. The SNB held rates at 0%. The dollar firms to 104.8, gold -1.3%, silver -3%.",
  naglowek: "Przed inflacją CPI w USA (14:30) kontrakty na Nasdaq 100 tracą około 1%, DAX -0,5–0,7%. SNB utrzymał stopy na 0%. Dolar umacnia się do 104,8, złoto -1,3%, srebro -3%.",
  punkty: [
    "SNB utrzymał stopę procentową na 0%, zgodnie z oczekiwaniami, i powtórzył gotowość do interwencji na rynku walutowym. Prognozuje inflację 0,7% w 2026 r. i 0,9% w 2027 r.; frank osłabił się po decyzji.",
    "DAX traci 0,5–0,7% do około 25 790–25 840 po trzytygodniowym maksimum, przy sygnałach kolejnych podwyżek stóp Fed w 2027 r. i słabości spółek technologicznych; SAP -2,8%, BMW, Mercedes i VW około -1,7%.",
    "Według Trading Economics kontrakty na S&P 500 tracą 0,7%, a na Nasdaq 100 około 1%, przy nowych obawach o inwestycje w AI. Broadcom zyskuje 1,8% przed sesją po lepszych wynikach. Indeks dolara +0,16% do 104,8; EUR/USD 1,0864, GBP/USD 1,3020, USD/JPY 161,17.",
    "Złoto -1,3% do 3 782 USD, srebro -3,1% do 45,54 przy perspektywie dłużej wysokich stóp. Ropa WTI +0,5% do 82,4 USD. Bitcoin około 48 250 USD (Gemini).",
    "O 14:30 inflacja CPI w USA za listopad (konsensus 3,7% r/r) i wnioski o zasiłek (konsensus 191 tys.). Żaden szkic nie przebił dziś wyraźnie swoich poziomów."
  ],
  punkty_en: [
    "The SNB held its policy rate at 0%, as expected, and repeated its readiness to intervene in the currency market. It forecasts inflation of 0.7% in 2026 and 0.9% in 2027; the franc weakened after the decision.",
    "The DAX loses 0.5–0.7% to around 25,790–25,840 after a three-week high, on signals of more Fed hikes in 2027 and tech weakness; SAP -2.8%, BMW, Mercedes and VW about -1.7%.",
    "According to Trading Economics S&P 500 futures lose 0.7% and Nasdaq 100 futures about 1% on renewed worries about AI investment. Broadcom gains 1.8% pre-market after beating estimates. The dollar index +0.16% to 104.8; EUR/USD 1.0864, GBP/USD 1.3020, USD/JPY 161.17.",
    "Gold -1.3% to $3,782, silver -3.1% to 45.54 on the prospect of higher-for-longer rates. WTI crude +0.5% to $82.4. Bitcoin around $48,250 (Gemini).",
    "US November CPI inflation (consensus 3.7% y/y) and jobless claims (consensus 191K) are due at 14:30. No draft clearly broke its levels today."
  ],
  instrumenty: {
    sp500: { kurs: 7207, zmiana: -0.7, tydzien: -2.62, notka: "Środowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,7%). Szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Wednesday's close (CNBC) adjusted for the futures move (-0.7%). Bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26584, zmiana: -1.0, tydzien: -2.86, notka: "Środowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-1%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Wednesday's close (CNBC) adjusted for the futures move (-1%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3782.2, zmiana: -1.29, tydzien: 3.32, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0864, zmiana: -0.22, tydzien: 0.25, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.302, zmiana: -0.24, tydzien: 0.07, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 161.17, zmiana: 0.09, tydzien: 0.22, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.54, zmiana: -3.09, tydzien: 2.29, notka: "Nowy szkic spadkowy: cel 44,72, unieważnienie 47,69.", notka_en: "New bearish draft: target 44.72, invalidation 47.69.", zrodlo: 0 },
    usdpln: { kurs: 4.0757, zmiana: 0.0, tydzien: -0.2, notka: "Środowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Wednesday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.4, zmiana: 0.48, tydzien: -5.28, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25800, zmiana: -0.67, tydzien: -0.0, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Trading Economics, during the session. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 48253, zmiana: -4.33, tydzien: -18.02, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)", "USA: wnioski o zasiłek (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (10 gru 2026)", nazwa_en: "Trading Economics: gold (10 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (10 gru 2026)", nazwa_en: "Trading Economics: US stock market (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (10 gru 2026)", nazwa_en: "Trading Economics: US dollar (10 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (10 gru 2026)", nazwa_en: "Trading Economics: crude oil (10 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (10 gru 2026)", nazwa_en: "Trading Economics: DAX (10 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (10 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (10 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: inflacja CPI w USA (kalendarz)", nazwa_en: "Trading Economics: US CPI inflation (calendar)", url: "https://tradingeconomics.com/united-states/inflation-cpi" },
    { nazwa: "Trading Economics: decyzja SNB (10 gru 2026)", nazwa_en: "Trading Economics: SNB decision (10 Dec 2026)", url: "https://tradingeconomics.com/switzerland/interest-rate" },
    { nazwa: "Trading Economics: decyzja Fed (9 gru 2026)", nazwa_en: "Trading Economics: Fed decision (9 Dec 2026)", url: "https://tradingeconomics.com/united-states/interest-rate" }
  ]
};
