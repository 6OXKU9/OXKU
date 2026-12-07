// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-07T13:55:00+01:00",
  stanNa_en: "Monday, 7 Dec 2026 (before the US session)",
  stanNa: "poniedziałek, 7 gru 2026 (przed sesją w USA)",
  naglowek_en: "German factory orders fell 3.1% in October (consensus +1.0%). DAX -0.25% to around 25,850, Nasdaq 100 futures -0.7%, Nvidia -3% pre-market. The dollar weakens, EUR/USD 1.087; gold -1% to $3,758.",
  naglowek: "Zamówienia w niemieckim przemyśle spadły w październiku o 3,1% (konsensus +1,0%). DAX -0,25% do około 25 850, kontrakty na Nasdaq 100 -0,7%, Nvidia -3% przed sesją. Dolar słabnie, EUR/USD 1,087; złoto -1% do 3 758 USD.",
  punkty: [
    "Zamówienia w niemieckim przemyśle spadły w październiku o 3,1% m/m przy konsensusie +1,0%, a wrzesień podniesiono do +4,9%. Spadki w motoryzacji (-7,9%) i budowie maszyn (-8,6%); zamówienia krajowe -10,5%, zagraniczne +2,1%.",
    "DAX traci około 0,25% do 25 850 po słabszym starcie, przy spadkach Infineonu i Siemens Energy; motoryzacja i farmacja rosną. Kontrakty na S&P 500 są blisko zera, na Nasdaq 100 tracą 0,7%, Nvidia około 3% przed sesją po opóźnionym raporcie kwartalnym.",
    "Indeks dolara spada o 0,26% do 104,6. EUR/USD rośnie o 0,4% do 1,0870, GBP/USD 1,2994, USD/JPY 160,36. Rynek wycenia w około 95% podwyżkę stóp Fed o 25 pb w środę.",
    "Złoto -1% do 3 758 USD, realizacja zysków przed Fed; srebro -2,3% do 45,15. Ropa WTI około 83,0 USD, nieco niżej. Bitcoin około 46 900 USD (Gemini) po porannym odbiciu do 48 730.",
    "Na dziś nie ma ważnych danych z USA. W tym tygodniu decyzja Fed (śr 20:00) i inflacja CPI w USA (czw 14:30), a w nocy PKB Japonii i bilans handlowy Chin. Żaden szkic nie przebił dziś wyraźnie swoich poziomów."
  ],
  punkty_en: [
    "German factory orders fell 3.1% m/m in October against a +1.0% consensus, and September was revised up to +4.9%. Falls in autos (-7.9%) and mechanical engineering (-8.6%); domestic orders -10.5%, foreign +2.1%.",
    "The DAX loses about 0.25% to 25,850 after a weaker start, with Infineon and Siemens Energy down; autos and pharma rise. S&P 500 futures are near flat and Nasdaq 100 futures lose 0.7%, with Nvidia down about 3% pre-market after a delayed quarterly filing.",
    "The dollar index falls 0.26% to 104.6. EUR/USD rises 0.4% to 1.0870, GBP/USD 1.2994, USD/JPY 160.36. Markets price about a 95% chance of a 25bp Fed hike on Wednesday.",
    "Gold -1% to $3,758 on profit-taking ahead of the Fed; silver -2.3% to 45.15. WTI crude around $83.0, slightly lower. Bitcoin around $46,900 (Gemini) after a morning rebound to 48,730.",
    "No major US data today. This week brings the Fed decision (Wed 20:00) and US CPI inflation (Thu 14:30), with Japan GDP and China's trade balance overnight. No draft clearly broke its levels today."
  ],
  instrumenty: {
    sp500: { kurs: 7290, zmiana: -0.1, tydzien: -0.1, notka: "Piątkowe zamknięcie (CNBC), kontrakty blisko zera. Nowy szkic spadkowy: cel 7 211, unieważnienie 7 372.", notka_en: "Friday's close (CNBC), futures near flat. New bearish draft: target 7,211, invalidation 7,372.", zrodlo: 1 },
    nasdaq: { kurs: 26707, zmiana: -0.7, tydzien: -0.07, notka: "Piątkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (-0,7%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Friday's close (CNBC) adjusted for the futures move (-0.7%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3757.6, zmiana: -0.86, tydzien: 2.92, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.087, zmiana: 0.41, tydzien: -0.59, notka: "Szkic spadkowy: cel 1,0762, unieważnienie 1,1023.", notka_en: "Bearish draft: target 1.0762, invalidation 1.1023.", zrodlo: 2 },
    gbpusd: { kurs: 1.2994, zmiana: 0.06, tydzien: -0.77, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.36, zmiana: -0.21, tydzien: 0.51, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.15, zmiana: -2.34, tydzien: 3.23, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.1055, zmiana: 0.0, tydzien: 0.64, notka: "Piątkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Friday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 83.0, zmiana: -0.18, tydzien: -0.1, notka: "Najbliższy kontrakt. Szkic wzrostowy: cel 89,15, unieważnienie 82,28.", notka_en: "Front-month contract. Bullish draft: target 89.15, invalidation 82.28.", zrodlo: 3 },
    dax: { kurs: 25852, zmiana: -0.25, tydzien: 1.61, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Trading Economics, during the session. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 46820, zmiana: 1.9, tydzien: -21.89, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Wt 8 gru", wydarzenia: ["Japonia: PKB za III kw. (0:50)", "Chiny: bilans handlowy (4:00)"] },
    { dzien: "Śr 9 gru", wydarzenia: ["USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (7 gru 2026)", nazwa_en: "Trading Economics: gold (7 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (7 gru 2026)", nazwa_en: "Trading Economics: US stock market (7 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (7 gru 2026)", nazwa_en: "Trading Economics: US dollar (7 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (7 gru 2026)", nazwa_en: "Trading Economics: crude oil (7 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (7 gru 2026)", nazwa_en: "Trading Economics: DAX (7 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "USD/PLN: zamknięcie CNBC", nazwa_en: "USD/PLN: CNBC close", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (7 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (7 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: zamówienia w niemieckim przemyśle (październik 2026)", nazwa_en: "Trading Economics: German factory orders (October 2026)", url: "https://tradingeconomics.com/germany/factory-orders" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: bilans handlowy Chin (kalendarz)", nazwa_en: "Trading Economics: China trade balance (calendar)", url: "https://tradingeconomics.com/china/balance-of-trade" }
  ]
};
