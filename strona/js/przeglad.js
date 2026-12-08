// PRZEGLĄD RYNKU AI. Plik nadpisywany przez Claude przy każdej aktualizacji.
// Każda liczba ma źródło. Gdy dana nie została potwierdzona w źródle, pole zostaje puste (null) i strona pokazuje „brak danych”.
window.PRZEGLAD = {
  aktualizacja: "2026-12-08T13:55:00+01:00",
  stanNa_en: "Tuesday, 8 Dec 2026 (before the US session)",
  stanNa: "wtorek, 8 gru 2026 (przed sesją w USA)",
  naglowek_en: "AI stocks rebound: Nasdaq 100 futures rise nearly 1%, the DAX slightly higher. The dollar near 104.9, close to a 21-month high, ahead of tomorrow's Fed decision. WTI crude +1% to $82.4 after tanker attacks.",
  naglowek: "Spółki AI odbijają: kontrakty na Nasdaq 100 rosną o blisko 1%, DAX nieco wyżej. Dolar przy 104,9, blisko najwyżej od 21 miesięcy, przed jutrzejszą decyzją Fed. Ropa WTI +1% do 82,4 USD po atakach na tankowce.",
  punkty: [
    "Koniunktura NAB w Australii spadła w listopadzie do -19 z -15, a ocena bieżących warunków do -11 z -2. Rano PKB Japonii za III kw. spadł o 0,2% k/k, a nadwyżka handlowa Chin (117,5 mld USD) była niższa od prognoz.",
    "DAX rośnie nieznacznie, do około 25 820–25 840, przy odbiciu spółek technologicznych (Infineon +2%); Thyssenkrupp traci ponad 5% po ostrzeżeniu o przepływach gotówki. Według Trading Economics kontrakty na Nasdaq 100 rosną o blisko 1%, na S&P 500 o 0,4%, po czterech sesjach spadków Nvidii (łącznie ponad 16%).",
    "Dolar się umacnia: indeks +0,27% do 104,9, blisko najwyżej od 21 miesięcy. EUR/USD 1,0838, GBP/USD 1,2981, USD/JPY 160,66. Dziś zaczyna się dwudniowe posiedzenie Fed; rynek wycenia w około 95% podwyżkę o 25 pb.",
    "Złoto -0,3% do 3 770 USD, blisko trzytygodniowego maksimum; Chiny kupują złoto 25. miesiąc z rzędu. Srebro +0,3% do 45,43. Ropa WTI +1% do 82,4 USD po atakach na tankowce w cieśninie Ormuz i u wybrzeży Omanu. Bitcoin około 47 700 USD (Gemini).",
    "Dziś po południu nie ma ważnych danych z USA. Jutro o 20:00 decyzja Fed, w czwartek o 14:30 inflacja CPI w USA. Żaden szkic nie przebił dziś wyraźnie swoich poziomów."
  ],
  punkty_en: [
    "Australia's NAB business confidence fell to -19 in November from -15, and current conditions to -11 from -2. Earlier Japan's Q3 GDP fell 0.2% q/q, and China's trade surplus ($117.5B) came in below forecasts.",
    "The DAX edges up to around 25,820–25,840 as tech stocks rebound (Infineon +2%); Thyssenkrupp loses more than 5% after a cash-flow warning. According to Trading Economics Nasdaq 100 futures rise nearly 1% and S&P 500 futures 0.4%, after four sessions of Nvidia losses (over 16% in total).",
    "The dollar strengthens: the index +0.27% to 104.9, close to a 21-month high. EUR/USD 1.0838, GBP/USD 1.2981, USD/JPY 160.66. The Fed's two-day meeting starts today; markets price about a 95% chance of a 25bp hike.",
    "Gold -0.3% to $3,770, near a three-week high; China buys gold for a 25th straight month. Silver +0.3% to 45.43. WTI crude +1% to $82.4 after tanker attacks in the Strait of Hormuz and off Oman. Bitcoin around $47,700 (Gemini).",
    "No major US data this afternoon. The Fed decides tomorrow at 20:00, and US CPI inflation follows on Thursday at 14:30. No draft clearly broke its levels today."
  ],
  instrumenty: {
    sp500: { kurs: 7251, zmiana: 0.39, tydzien: -1.28, notka: "Poniedziałkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (+0,4%). Nowy szkic spadkowy: cel 7 139, unieważnienie 7 350.", notka_en: "Monday's close (CNBC) adjusted for the futures move (+0.4%). New bearish draft: target 7,139, invalidation 7,350.", zrodlo: 1 },
    nasdaq: { kurs: 26700, zmiana: 0.93, tydzien: -1.35, notka: "Poniedziałkowe zamknięcie (CNBC) skorygowane o ruch kontraktów (blisko +1%). Szkic wzrostowy: cel 27 749, unieważnienie 26 167.", notka_en: "Monday's close (CNBC) adjusted for the futures move (near +1%). Bullish draft: target 27,749, invalidation 26,167.", zrodlo: 1 },
    xauusd: { kurs: 3769.8, zmiana: -0.29, tydzien: 3.96, notka: "Szkic wzrostowy: cel 3 855, unieważnienie 3 631.", notka_en: "Bullish draft: target 3,855, invalidation 3,631.", zrodlo: 0 },
    eurusd: { kurs: 1.0838, zmiana: -0.3, tydzien: -0.4, notka: "Nowy szkic wzrostowy: cel 1,0952, unieważnienie 1,0789.", notka_en: "New bullish draft: target 1.0952, invalidation 1.0789.", zrodlo: 2 },
    gbpusd: { kurs: 1.2981, zmiana: -0.11, tydzien: -0.44, notka: "Szkic wzrostowy: cel 1,3095, unieważnienie 1,2949.", notka_en: "Bullish draft: target 1.3095, invalidation 1.2949.", zrodlo: 2 },
    usdjpy: { kurs: 160.66, zmiana: 0.19, tydzien: 0.67, notka: "Szkic wzrostowy: cel 162,83, unieważnienie 158,40.", notka_en: "Bullish draft: target 162.83, invalidation 158.40.", zrodlo: 2 },
    xagusd: { kurs: 45.43, zmiana: 0.29, tydzien: 5.71, notka: "Szkic spadkowy: cel 42,22, unieważnienie 46,82.", notka_en: "Bearish draft: target 42.22, invalidation 46.82.", zrodlo: 0 },
    usdpln: { kurs: 4.0689, zmiana: 0.0, tydzien: -0.7, notka: "Poniedziałkowe zamknięcie (CNBC). Szkic spadkowy: cel 4,0114, unieważnienie 4,1127.", notka_en: "Monday's close (CNBC). Bearish draft: target 4.0114, invalidation 4.1127.", zrodlo: 5 },
    wti: { kurs: 82.4, zmiana: 0.99, tydzien: 0.0, notka: "Trading Economics (CFD). Nowy szkic spadkowy: cel 79,87, unieważnienie 84,58.", notka_en: "Trading Economics (CFD). New bearish draft: target 79.87, invalidation 84.58.", zrodlo: 3 },
    dax: { kurs: 25830, zmiana: 0.12, tydzien: 1.8, notka: "Trading Economics, w trakcie sesji. Szkic wzrostowy: cel 26 441, unieważnienie 25 603.", notka_en: "Trading Economics, during the session. Bullish draft: target 26,441, invalidation 25,603.", zrodlo: 4 },
    btcusd: { kurs: 47708, zmiana: 0.65, tydzien: -19.87, notka: "Gemini. Szkic spadkowy: cel 45 871, unieważnienie 50 730.", notka_en: "Gemini. Bearish draft: target 45,871, invalidation 50,730.", zrodlo: 6 }
  },
  kalendarz: [
    { dzien: "Śr 9 gru", wydarzenia: ["USA: decyzja Fed (20:00)"] },
    { dzien: "Czw 10 gru", wydarzenia: ["USA: inflacja CPI (14:30)"] }
  ],
  zrodla: [
    { nazwa: "Trading Economics: złoto (8 gru 2026)", nazwa_en: "Trading Economics: gold (8 Dec 2026)", url: "https://tradingeconomics.com/commodity/gold" },
    { nazwa: "Trading Economics: giełda w USA (8 gru 2026)", nazwa_en: "Trading Economics: US stock market (8 Dec 2026)", url: "https://tradingeconomics.com/united-states/stock-market" },
    { nazwa: "Trading Economics: dolar amerykański (8 gru 2026)", nazwa_en: "Trading Economics: US dollar (8 Dec 2026)", url: "https://tradingeconomics.com/united-states/currency" },
    { nazwa: "Trading Economics: ropa naftowa (8 gru 2026)", nazwa_en: "Trading Economics: crude oil (8 Dec 2026)", url: "https://tradingeconomics.com/commodity/crude-oil" },
    { nazwa: "Trading Economics: DAX (8 gru 2026)", nazwa_en: "Trading Economics: DAX (8 Dec 2026)", url: "https://tradingeconomics.com/germany/stock-market" },
    { nazwa: "CNBC: zamknięcia USD/PLN i DAX", nazwa_en: "CNBC: USD/PLN and DAX closes", url: "https://www.cnbc.com/quotes/PLN=" },
    { nazwa: "Gemini: notowanie BTC/USD (8 gru 2026)", nazwa_en: "Gemini: BTC/USD quote (8 Dec 2026)", url: "https://www.gemini.com/prices/bitcoin" },
    { nazwa: "Trading Economics: koniunktura NAB w Australii (listopad 2026)", nazwa_en: "Trading Economics: Australia NAB business confidence (November 2026)", url: "https://tradingeconomics.com/australia/business-confidence" },
    { nazwa: "Trading Economics: Week Ahead - Dec 7th (4 gru 2026)", nazwa_en: "Trading Economics: Week Ahead - Dec 7th (4 Dec 2026)", url: "https://tradingeconomics.com/articles/12042026175734.htm" },
    { nazwa: "Trading Economics: bilans handlowy Chin (listopad 2026)", nazwa_en: "Trading Economics: China trade balance (November 2026)", url: "https://tradingeconomics.com/china/balance-of-trade" }
  ]
};
