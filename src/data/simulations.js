// Simulated historical datasets for Interactive Charting

export const simulations = [
  {
    id: "fvg-basics-01",
    type: "chart",
    staticChart: true,
    title: {
      en: "Identify the Bearish Fair Value Gap",
      es: "Identifica el Fair Value Gap Bajista",
    },
    prompt: {
      en: "Price has expanded downward. Interact with the chart to highlight the 3-candle sequence that leaves behind a Fair Value Gap (FVG).",
      es: "El precio se ha expandido hacia abajo. Interactúa con el gráfico para resaltar la secuencia de 3 velas que deja un Fair Value Gap (FVG).",
    },
    data: [
      { time: '2023-01-01', open: 120, high: 125, low: 115, close: 118 },
      { time: '2023-01-02', open: 118, high: 120, low: 110, close: 112 },
      { time: '2023-01-03', open: 112, high: 115, low: 95,  close: 95 }, // Massive expansion candle
      { time: '2023-01-04', open: 95,  high: 100, low: 85,  close: 90 }, // FVG 1 forms between candle 2 low (110) and candle 4 high (100)
      { time: '2023-01-05', open: 90,  high: 90,  low: 75,  close: 80 }, // FVG 2 forms between candle 3 low (95) and candle 5 high (90)
      { time: '2023-01-06', open: 80,  high: 105, low: 75,  close: 100 }, // Price rallies back to test FVGs
      { time: '2023-01-07', open: 100, high: 110, low: 95,  close: 105 }, // Taps into the FVGs
      { time: '2023-01-08', open: 105, high: 108, low: 85,  close: 88 },  // Rejects the FVG
      { time: '2023-01-09', open: 88,  high: 90,  low: 70,  close: 75 }   // Continues lower
    ],
    // Array of FVG zones for visual highlighting and click detection
    targetZones: [
      { 
        startTime: '2023-01-02', 
        endTime: '2023-01-04', 
        topPrice: 110, 
        bottomPrice: 100,
        type: 'bearish',
        label: { en: 'BEARISH FVG', es: 'FVG BAJISTA' },
        extendRight: true
      },
      { 
        startTime: '2023-01-07', 
        endTime: '2023-01-09', 
        topPrice: 95, 
        bottomPrice: 90,
        type: 'bearish',
        label: { en: 'BEARISH FVG', es: 'FVG BAJISTA' },
        extendRight: true
      }
    ],
  },
  {
    id: "fvg-bullish-01",
    type: "chart",
    staticChart: true,
    title: {
      en: "Identify the Bullish Fair Value Gap",
      es: "Identifica el Fair Value Gap Alcista",
    },
    prompt: {
      en: "Price has expanded upward. Interact with the chart to highlight the bullish Fair Value Gap.",
      es: "El precio se ha expandido hacia arriba. Interactúa con el gráfico para resaltar el Fair Value Gap alcista.",
    },
    data: [
      { time: '2023-01-01', open: 100, high: 105, low: 95,  close: 98 },
      { time: '2023-01-02', open: 98,  high: 100, low: 90,  close: 95 },
      { time: '2023-01-03', open: 95,  high: 125, low: 95,  close: 120 }, // Massive bullish expansion
      { time: '2023-01-04', open: 120, high: 125, low: 110, close: 115 }, // Gap formed between C2 High (100) and C4 Low (110)
      { time: '2023-01-05', open: 115, high: 118, low: 108, close: 112 },
      { time: '2023-01-06', open: 112, high: 120, low: 105, close: 115 }, // Taps into the FVG (100-110)
      { time: '2023-01-07', open: 115, high: 130, low: 110, close: 125 }, // Rejects and rallies
      { time: '2023-01-08', open: 125, high: 135, low: 120, close: 132 },
    ],
    targetZones: [
      { 
        startTime: '2023-01-02', 
        endTime: '2023-01-04', 
        topPrice: 110, 
        bottomPrice: 100,
        type: 'bullish',
        label: { en: 'BULLISH FVG', es: 'FVG ALCISTA' },
        extendRight: true
      }
    ],
  },
  {
    id: "fvg-ifvg-01",
    type: "chart",
    staticChart: true,
    title: {
      en: "Identify the Inversion Fair Value Gap (iFVG)",
      es: "Identifica el Inversion Fair Value Gap (iFVG)",
    },
    prompt: {
      en: "A previous bearish FVG was aggressively broken to the upside, turning it into an iFVG. Interact with the chart to highlight the iFVG.",
      es: "Un FVG bajista anterior se rompió agresivamente hacia arriba, convirtiéndolo en un iFVG. Interactúa con el gráfico para resaltar el iFVG.",
    },
    data: [
      { time: '2023-01-01', open: 130, high: 135, low: 125, close: 128 },
      { time: '2023-01-02', open: 128, high: 130, low: 115, close: 120 }, // C1
      { time: '2023-01-03', open: 120, high: 122, low: 100, close: 105 }, // C2 (Massive drop)
      { time: '2023-01-04', open: 105, high: 110, low: 95,  close: 100 }, // C3. Bearish FVG forms (110 - 115). C1 low is 115, C3 high is 110.
      { time: '2023-01-05', open: 100, high: 108, low: 90,  close: 95 },
      { time: '2023-01-06', open: 95,  high: 130, low: 95,  close: 125 }, // Massive bullish candle aggressively breaks above the 110-115 FVG. It is now an iFVG.
      { time: '2023-01-07', open: 125, high: 128, low: 112, close: 115 }, // Price pulls back to test the iFVG (110-115)
      { time: '2023-01-08', open: 115, high: 135, low: 112, close: 130 }, // Price rejects off the iFVG and rallies
    ],
    targetZones: [
      { 
        startTime: '2023-01-02', 
        endTime: '2023-01-04', 
        topPrice: 115, 
        bottomPrice: 110,
        type: 'ifvg',
        label: { en: 'iFVG (SUPPORT)', es: 'iFVG (SOPORTE)' },
        extendRight: true
      }
    ],
  },
  {
    id: "m1-q1",
    type: "multiple-choice",
    title: { en: "Futures vs Stocks", es: "Futuros vs Acciones" },
    prompt: { en: "What exactly are you buying when you trade a futures contract?", es: "¿Qué estás comprando exactamente cuando operas un contrato de futuros?" },
    options: [
      { id: "a", text: { en: "The underlying asset itself (e.g., physical barrels of oil)", es: "El activo subyacente en sí (ej., barriles físicos de petróleo)" }, isCorrect: false },
      { id: "b", text: { en: "Shares of a company", es: "Acciones de una empresa" }, isCorrect: false },
      { id: "c", text: { en: "The agreement on where the price of an asset will move in the future", es: "El acuerdo sobre hacia dónde se moverá el precio de un activo en el futuro" }, isCorrect: true },
      { id: "d", text: { en: "Options to buy stock at a lower price", es: "Opciones para comprar acciones a un precio más bajo" }, isCorrect: false }
    ]
  },
  {
    id: "m1-q2",
    type: "multiple-choice",
    title: { en: "Market Direction", es: "Dirección del Mercado" },
    prompt: { en: "Can you profit if the market is going down?", es: "¿Puedes obtener ganancias si el mercado está bajando?" },
    options: [
      { id: "a", text: { en: "No, you can only profit when the market goes up", es: "No, solo puedes obtener ganancias cuando el mercado sube" }, isCorrect: false },
      { id: "b", text: { en: "Yes, because you are trading price direction, so you can profit whether it goes up or down", es: "Sí, porque estás operando la dirección del precio, por lo que puedes obtener ganancias ya sea que suba o baje" }, isCorrect: true },
      { id: "c", text: { en: "Only if you buy the asset first", es: "Solo si compras el activo primero" }, isCorrect: false },
      { id: "d", text: { en: "Yes, but only with special permissions", es: "Sí, pero solo con permisos especiales" }, isCorrect: false }
    ]
  },
  {
    id: "m1-q3",
    type: "multiple-choice",
    title: { en: "Points & Ticks", es: "Puntos y Ticks" },
    prompt: { en: "What is the relationship between a 'Point' and a 'Tick' in futures trading?", es: "¿Cuál es la relación entre un 'Punto' y un 'Tick' en el trading de futuros?" },
    options: [
      { id: "a", text: { en: "A tick is a full unit of price movement, made up of multiple points", es: "Un tick es una unidad completa de movimiento de precio, compuesta por múltiples puntos" }, isCorrect: false },
      { id: "b", text: { en: "They are exactly the same thing", es: "Son exactamente la misma cosa" }, isCorrect: false },
      { id: "c", text: { en: "A point is a full unit of price movement, and a tick is the smallest possible movement within a point", es: "Un punto es una unidad completa de movimiento de precio, y un tick es el movimiento más pequeño posible dentro de un punto" }, isCorrect: true },
      { id: "d", text: { en: "Points measure volume, while ticks measure price", es: "Los puntos miden el volumen, mientras que los ticks miden el precio" }, isCorrect: false }
    ]
  },
  {
    id: "m1-q4",
    type: "multiple-choice",
    title: { en: "Measuring Movement", es: "Midiendo el Movimiento" },
    prompt: { en: "If the price of an asset moves from 15,000 to 15,001, how many points has it moved?", es: "Si el precio de un activo se mueve de 15,000 a 15,001, ¿cuántos puntos se ha movido?" },
    options: [
      { id: "a", text: { en: "10 points", es: "10 puntos" }, isCorrect: false },
      { id: "b", text: { en: "100 points", es: "100 puntos" }, isCorrect: false },
      { id: "c", text: { en: "0.1 points", es: "0.1 puntos" }, isCorrect: false },
      { id: "d", text: { en: "1 point", es: "1 punto" }, isCorrect: true }
    ]
  },
  {
    id: "m1-q5",
    type: "multiple-choice",
    title: { en: "Popular Markets", es: "Mercados Populares" },
    prompt: { en: "Which of the following are the most widely traded equity futures markets mentioned in this module?", es: "¿Cuáles de los siguientes son los mercados de futuros de acciones más negociados mencionados en este módulo?" },
    options: [
      { id: "a", text: { en: "Gold (GC) and Crude Oil (CL)", es: "Oro (GC) y Petróleo Crudo (CL)" }, isCorrect: false },
      { id: "b", text: { en: "S&P 500 (ES / MES) and Nasdaq (NQ / MNQ)", es: "S&P 500 (ES / MES) y Nasdaq (NQ / MNQ)" }, isCorrect: true },
      { id: "c", text: { en: "Bitcoin (BTC) and Ethereum (ETH)", es: "Bitcoin (BTC) y Ethereum (ETH)" }, isCorrect: false },
      { id: "d", text: { en: "Dow Jones (YM) and Russell 2000 (RTY)", es: "Dow Jones (YM) y Russell 2000 (RTY)" }, isCorrect: false }
    ]
  },
  {
    id: "m2-q1",
    type: "multiple-choice",
    title: { en: "Going Long", es: "Ir en Largo" },
    prompt: { en: "What does it mean to 'go long' in futures trading?", es: "¿Qué significa 'ir en largo' en el trading de futuros?" },
    options: [
      { id: "a", text: { en: "Holding a trade for a long time (months or years)", es: "Mantener una operación por mucho tiempo (meses o años)" }, isCorrect: false },
      { id: "b", text: { en: "Borrowing money from a broker", es: "Pedir dinero prestado a un bróker" }, isCorrect: false },
      { id: "c", text: { en: "You expect price to go UP and profit as it rises above your entry", es: "Esperas que el precio SUBA y obtienes ganancias a medida que sube por encima de tu entrada" }, isCorrect: true },
      { id: "d", text: { en: "Waiting for the market to close", es: "Esperar a que cierre el mercado" }, isCorrect: false }
    ]
  },
  {
    id: "m2-q2",
    type: "multiple-choice",
    title: { en: "Going Short", es: "Ir en Corto" },
    prompt: { en: "How do you profit when 'going short'?", es: "¿Cómo obtienes ganancias al 'ir en corto'?" },
    options: [
      { id: "a", text: { en: "By closing your trade quickly", es: "Cerrando tu operación rápidamente" }, isCorrect: false },
      { id: "b", text: { en: "You profit as price falls below your entry", es: "Obtienes ganancias a medida que el precio cae por debajo de tu entrada" }, isCorrect: true },
      { id: "c", text: { en: "By buying options", es: "Comprando opciones" }, isCorrect: false },
      { id: "d", text: { en: "You cannot profit going short, it is only for hedging", es: "No puedes obtener ganancias yendo en corto, es solo para cobertura" }, isCorrect: false }
    ]
  },
  {
    id: "m2-q3",
    type: "multiple-choice",
    title: { en: "Understanding Margin", es: "Entendiendo el Margen" },
    prompt: { en: "Which of the following best describes 'margin' in futures trading?", es: "¿Cuál de las siguientes opciones describe mejor el 'margen' en el trading de futuros?" },
    options: [
      { id: "a", text: { en: "A fee charged by the exchange for each trade", es: "Una tarifa cobrada por el exchange por cada operación" }, isCorrect: false },
      { id: "b", text: { en: "A performance bond that allows you to control a larger position with less capital", es: "Una garantía de cumplimiento que te permite controlar una posición más grande con menos capital" }, isCorrect: true },
      { id: "c", text: { en: "A monthly subscription cost", es: "Un costo de suscripción mensual" }, isCorrect: false },
      { id: "d", text: { en: "A tax placed on profitable trades", es: "Un impuesto sobre las operaciones rentables" }, isCorrect: false }
    ]
  },
  {
    id: "m2-q4",
    type: "multiple-choice",
    title: { en: "Execution", es: "Ejecución" },
    prompt: { en: "What are you primarily focused on when executing a futures trade?", es: "¿En qué te enfocas principalmente al ejecutar una operación de futuros?" },
    options: [
      { id: "a", text: { en: "The company's earnings reports and balance sheets", es: "Los informes de ganancias y balances de la empresa" }, isCorrect: false },
      { id: "b", text: { en: "Securing ownership of the physical asset", es: "Asegurar la propiedad del activo físico" }, isCorrect: false },
      { id: "c", text: { en: "Price action, risk management, and execution", es: "Acción del precio, gestión de riesgos y ejecución" }, isCorrect: true },
      { id: "d", text: { en: "Paying dividends to shareholders", es: "Pagar dividendos a los accionistas" }, isCorrect: false }
    ]
  },
  {
    id: "m2-q5",
    type: "multiple-choice",
    title: { en: "P&L Calculation", es: "Cálculo de Pérdidas y Ganancias (P&L)" },
    prompt: { en: "How is your profit or loss ultimately determined in a futures trade?", es: "¿Cómo se determina en última instancia tu ganancia o pérdida en una operación de futuros?" },
    options: [
      { id: "a", text: { en: "By the dividends paid while holding the contract", es: "Por los dividendos pagados mientras se mantiene el contrato" }, isCorrect: false },
      { id: "b", text: { en: "By how many ticks price moves while you are in the trade", es: "Por cuántos ticks se mueve el precio mientras estás en la operación" }, isCorrect: true },
      { id: "c", text: { en: "By the margin requirement of your broker", es: "Por el requerimiento de margen de tu bróker" }, isCorrect: false },
      { id: "d", text: { en: "By the overall direction of the stock market", es: "Por la dirección general del mercado de valores" }, isCorrect: false }
    ]
  },
  {
    id: "m3-q1",
    type: "multiple-choice",
    title: { en: "Asian Session", es: "Sesión Asiática" },
    prompt: { en: "Which of the following best describes the Asian Session?", es: "¿Cuál de las siguientes opciones describe mejor la Sesión Asiática?" },
    options: [
      { id: "a", text: { en: "The most active session with major breakouts", es: "La sesión más activa con rupturas importantes" }, isCorrect: false },
      { id: "b", text: { en: "Typically slower with smaller price movements, useful for setting up ranges", es: "Por lo general, más lenta con movimientos de precios más pequeños, útil para establecer rangos" }, isCorrect: true },
      { id: "c", text: { en: "The session where all major reversals occur", es: "La sesión donde ocurren todas las reversiones principales" }, isCorrect: false },
      { id: "d", text: { en: "A session with extremely high volume and volatility", es: "Una sesión con un volumen y volatilidad extremadamente altos" }, isCorrect: false }
    ]
  },
  {
    id: "m3-q2",
    type: "multiple-choice",
    title: { en: "London Session", es: "Sesión de Londres" },
    prompt: { en: "What is a key characteristic of the London Session?", es: "¿Cuál es una característica clave de la Sesión de Londres?" },
    options: [
      { id: "a", text: { en: "It is a data-gathering session with very low volume", es: "Es una sesión de recopilación de datos con muy poco volumen" }, isCorrect: false },
      { id: "b", text: { en: "It often creates key highs and lows that price reacts to later", es: "A menudo crea altos y bajos clave a los que el precio reacciona más tarde" }, isCorrect: true },
      { id: "c", text: { en: "It is the only time you can trade agricultural futures", es: "Es la única vez que puedes negociar futuros agrícolas" }, isCorrect: false },
      { id: "d", text: { en: "It is closed on most trading days", es: "Está cerrado en la mayoría de los días de negociación" }, isCorrect: false }
    ]
  },
  {
    id: "m3-q3",
    type: "multiple-choice",
    title: { en: "New York Session", es: "Sesión de Nueva York" },
    prompt: { en: "Why is the New York Session considered the primary trading window?", es: "¿Por qué se considera a la sesión de Nueva York como la principal ventana de operaciones?" },
    options: [
      { id: "a", text: { en: "Because it has the lowest margin requirements", es: "Porque tiene los requisitos de margen más bajos" }, isCorrect: false },
      { id: "b", text: { en: "It is the most active session where major moves and reversals often occur", es: "Es la sesión más activa en la que a menudo se producen movimientos importantes y reversiones" }, isCorrect: true },
      { id: "c", text: { en: "It is the only session available to retail traders", es: "Es la única sesión disponible para operadores minoristas" }, isCorrect: false },
      { id: "d", text: { en: "Because it is completely independent of the other sessions", es: "Porque es completamente independiente de las otras sesiones" }, isCorrect: false }
    ]
  },
  {
    id: "m3-q4",
    type: "multiple-choice",
    title: { en: "Why Sessions Matter", es: "Por Qué Importan las Sesiones" },
    prompt: { en: "Why is it important to understand trading sessions?", es: "¿Por qué es importante entender las sesiones de trading?" },
    options: [
      { id: "a", text: { en: "To ensure you are in the market all day long", es: "Para asegurarte de que estás en el mercado todo el día" }, isCorrect: false },
      { id: "b", text: { en: "To trade when volume is highest and avoid low-probability times", es: "Para operar cuando el volumen es más alto y evitar tiempos de baja probabilidad" }, isCorrect: true },
      { id: "c", text: { en: "Because your broker requires you to trade in every session", es: "Porque tu bróker te exige que operes en cada sesión" }, isCorrect: false },
      { id: "d", text: { en: "To predict long-term yearly trends", es: "Para predecir las tendencias anuales a largo plazo" }, isCorrect: false }
    ]
  },
  {
    id: "m3-q5",
    type: "multiple-choice",
    title: { en: "The Right Time", es: "El Momento Adecuado" },
    prompt: { en: "When it comes to trading sessions, which of the following is the most important concept to remember?", es: "Cuando se trata de sesiones de negociación, ¿cuál de los siguientes es el concepto más importante a recordar?" },
    options: [
      { id: "a", text: { en: "Trading is about being in the market at the RIGHT time, not all day", es: "El trading se trata de estar en el mercado en el momento ADECUADO, no todo el día" }, isCorrect: true },
      { id: "b", text: { en: "The right trade setup works perfectly regardless of the time of day", es: "La configuración comercial correcta funciona perfectamente independientemente de la hora del día" }, isCorrect: false },
      { id: "c", text: { en: "More time spent trading always equals more profit", es: "Más tiempo dedicado al trading siempre equivale a más ganancias" }, isCorrect: false },
      { id: "d", text: { en: "Institutions are equally active 24 hours a day", es: "Las instituciones están igualmente activas las 24 horas del día" }, isCorrect: false }
    ]
  },
  {
    id: "m4-q1",
    type: "multiple-choice",
    title: { en: "Candle Body", es: "Cuerpo de la Vela" },
    prompt: { en: "What does the body of a candlestick represent?", es: "¿Qué representa el cuerpo de una vela?" },
    options: [
      { id: "a", text: { en: "The total volume traded during that period", es: "El volumen total negociado durante ese período" }, isCorrect: false },
      { id: "b", text: { en: "The highest and lowest prices reached", es: "Los precios más altos y más bajos alcanzados" }, isCorrect: false },
      { id: "c", text: { en: "The range between the open and close price", es: "El rango entre el precio de apertura y el de cierre" }, isCorrect: true },
      { id: "d", text: { en: "The amount of time the candle took to form", es: "La cantidad de tiempo que tardó en formarse la vela" }, isCorrect: false }
    ]
  },
  {
    id: "m4-q2",
    type: "multiple-choice",
    title: { en: "Candle Wicks", es: "Mechas de la Vela" },
    prompt: { en: "What do the wicks (or shadows) of a candlestick show?", es: "¿Qué muestran las mechas (o sombras) de una vela?" },
    options: [
      { id: "a", text: { en: "How far price traveled above or below the open/close", es: "Qué tan lejos viajó el precio por encima o por debajo de la apertura/cierre" }, isCorrect: true },
      { id: "b", text: { en: "The direction the next candle will go", es: "La dirección en la que irá la próxima vela" }, isCorrect: false },
      { id: "c", text: { en: "The exact time the candle closed", es: "La hora exacta en que cerró la vela" }, isCorrect: false },
      { id: "d", text: { en: "Where smart money placed their stop losses", es: "Dónde colocó el dinero inteligente sus stop losses" }, isCorrect: false }
    ]
  },
  {
    id: "m4-q3",
    type: "multiple-choice",
    title: { en: "Upper Wicks", es: "Mechas Superiores" },
    prompt: { en: "If a candlestick has a very long upper wick, what does that usually indicate?", es: "Si un candelabro tiene una mecha superior muy larga, ¿qué suele indicar eso?" },
    options: [
      { id: "a", text: { en: "Price was rejected lower", es: "El precio fue rechazado a la baja" }, isCorrect: false },
      { id: "b", text: { en: "Price was rejected higher (sellers stepped in)", es: "El precio fue rechazado al alza (entraron los vendedores)" }, isCorrect: true },
      { id: "c", text: { en: "The market is closed", es: "El mercado está cerrado" }, isCorrect: false },
      { id: "d", text: { en: "The body is about to expand", es: "El cuerpo está a punto de expandirse" }, isCorrect: false }
    ]
  },
  {
    id: "m4-q4",
    type: "multiple-choice",
    title: { en: "Momentum vs Indecision", es: "Impulso vs Indecisión" },
    prompt: { en: "When comparing candle bodies, what does a large body versus a small body generally mean?", es: "Al comparar los cuerpos de las velas, ¿qué significa generalmente un cuerpo grande frente a un cuerpo pequeño?" },
    options: [
      { id: "a", text: { en: "Large body = strong momentum; Small body = indecision or balance", es: "Cuerpo grande = fuerte impulso; Cuerpo pequeño = indecisión o equilibrio" }, isCorrect: true },
      { id: "b", text: { en: "Large body = indecision; Small body = strong momentum", es: "Cuerpo grande = indecisión; Cuerpo pequeño = fuerte impulso" }, isCorrect: false },
      { id: "c", text: { en: "Both mean the exact same thing", es: "Ambos significan exactamente la misma cosa" }, isCorrect: false },
      { id: "d", text: { en: "A small body means you should always buy", es: "Un cuerpo pequeño significa que siempre debes comprar" }, isCorrect: false }
    ]
  },
  {
    id: "m4-q5",
    type: "multiple-choice",
    title: { en: "Wicks vs Bodies", es: "Mechas vs Cuerpos" },
    prompt: { en: "Which statement correctly summarizes what wicks and bodies tell you?", es: "¿Qué afirmación resume correctamente lo que te dicen las mechas y los cuerpos?" },
    options: [
      { id: "a", text: { en: "Wicks represent control and direction. Bodies represent rejections.", es: "Las mechas representan control y dirección. Los cuerpos representan rechazos." }, isCorrect: false },
      { id: "b", text: { en: "Wicks represent rejections. Bodies represent control and direction.", es: "Las mechas representan rechazos. Los cuerpos representan el control y la dirección." }, isCorrect: true },
      { id: "c", text: { en: "Only wicks matter; bodies can be ignored entirely.", es: "Solo importan las mechas; los cuerpos se pueden ignorar por completo." }, isCorrect: false },
      { id: "d", text: { en: "They both represent only the opening price.", es: "Ambos representan solo el precio de apertura." }, isCorrect: false }
    ]
  },
  {
    id: "m5-q1",
    type: "multiple-choice",
    title: { en: "Reversal Candles", es: "Velas de Reversión" },
    prompt: { en: "Which of the following is a primary characteristic of a Reversal Candle?", es: "¿Cuál de las siguientes es una característica principal de una vela de reversión?" },
    options: [
      { id: "a", text: { en: "A massive body with absolutely no wicks", es: "Un cuerpo enorme sin mechas en absoluto" }, isCorrect: false },
      { id: "b", text: { en: "A strong rejection shown through long wicks, indicating a shift in control", es: "Un fuerte rechazo mostrado a través de mechas largas, indicando un cambio de control" }, isCorrect: true },
      { id: "c", text: { en: "Small overlapping bodies showing balance", es: "Pequeños cuerpos superpuestos que muestran equilibrio" }, isCorrect: false },
      { id: "d", text: { en: "A candle that gaps up perfectly from the previous close", es: "Una vela que salta perfectamente desde el cierre anterior" }, isCorrect: false }
    ]
  },
  {
    id: "m5-chart-expansion",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Expansion Candle", es: "Encuentra la Vela de Expansión" },
    prompt: { en: "Interact with the chart and click on the Expansion Candle (a candle with a very large body and small wicks, showing strong momentum).", es: "Interactúa con el gráfico y haz clic en la vela de expansión (una vela con un cuerpo muy grande y mechas pequeñas, que muestra un fuerte impulso)." },
    successMessage: { en: "✅ Correct! That large body shows strong, aggressive momentum.", es: "✅ ¡Correcto! Ese gran cuerpo muestra un impulso fuerte y agresivo." },
    failureMessage: { en: "❌ Not quite. Look for a candle with a massive body relative to the others.", es: "❌ No del todo. Busca una vela con un cuerpo enorme en relación con las demás." },
    data: [
      { time: '2023-02-01', open: 100, high: 105, low: 95, close: 98 },
      { time: '2023-02-02', open: 98, high: 100, low: 90, close: 92 },
      { time: '2023-02-03', open: 92, high: 110, low: 90, close: 108 }, // Expansion
      { time: '2023-02-04', open: 108, high: 112, low: 105, close: 110 }
    ],
    targetZones: [
      {
        startTime: '2023-02-03',
        endTime: '2023-02-03',
        topPrice: 110,
        bottomPrice: 90,
        type: 'bullish',
        label: { en: 'EXPANSION', es: 'EXPANSIÓN' },
        extendRight: false
      }
    ]
  },
  {
    id: "m5-q2",
    type: "multiple-choice",
    title: { en: "Consolidation Candles", es: "Velas de Consolidación" },
    prompt: { en: "What do Consolidation Candles usually signal to a trader?", es: "¿Qué suelen indicar las velas de consolidación a un operador?" },
    options: [
      { id: "a", text: { en: "The market is in a free-fall panic", es: "El mercado está en pánico de caída libre" }, isCorrect: false },
      { id: "b", text: { en: "An immediate reversal is guaranteed", es: "Una reversión inmediata está garantizada" }, isCorrect: false },
      { id: "c", text: { en: "Balance and indecision, often building liquidity before a large move", es: "Equilibrio e indecisión, a menudo acumulando liquidez antes de un gran movimiento" }, isCorrect: true },
      { id: "d", text: { en: "The exact top or bottom of a trend", es: "La parte superior o inferior exacta de una tendencia" }, isCorrect: false }
    ]
  },
  {
    id: "m5-chart-consolidation",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Consolidation", es: "Encuentra la Consolidación" },
    prompt: { en: "Identify and click on the zone where the market is consolidating (small overlapping candles indicating balance and indecision).", es: "Identifica y haz clic en la zona donde el mercado se está consolidando (pequeñas velas superpuestas que indican equilibrio e indecisión)." },
    successMessage: { en: "✅ Correct! Those overlapping candles show the market pausing to build liquidity.", es: "✅ ¡Correcto! Esas velas superpuestas muestran al mercado haciendo una pausa para generar liquidez." },
    failureMessage: { en: "❌ Not quite. Look for a tight group of small, overlapping candles.", es: "❌ No del todo. Busca un grupo reducido de velas pequeñas superpuestas." },
    data: [
      { time: '2023-02-01', open: 100, high: 110, low: 90, close: 105 },
      { time: '2023-02-02', open: 105, high: 108, low: 102, close: 104 }, // Cons
      { time: '2023-02-03', open: 104, high: 107, low: 101, close: 106 }, // Cons
      { time: '2023-02-04', open: 106, high: 109, low: 103, close: 105 }, // Cons
      { time: '2023-02-05', open: 105, high: 120, low: 100, close: 118 }  // Expansion
    ],
    targetZones: [
      {
        startTime: '2023-02-02',
        endTime: '2023-02-04',
        topPrice: 109,
        bottomPrice: 101,
        type: 'neutral',
        label: { en: 'CONSOLIDATION', es: 'CONSOLIDACIÓN' },
        extendRight: false
      }
    ]
  },
  {
    id: "m5-chart-reversal",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Reversal Candle", es: "Encuentra la Vela de Reversión" },
    prompt: { en: "Find and click on the Reversal Candle (a candle with a very long lower wick showing aggressive rejection).", es: "Encuentra y haz clic en la Vela de Reversión (una vela con una mecha inferior muy larga que muestra un rechazo agresivo)." },
    successMessage: { en: "✅ Correct! That long wick shows sellers tried to push lower but buyers violently rejected it.", es: "✅ ¡Correcto! Esa mecha larga muestra que los vendedores intentaron empujar hacia abajo, pero los compradores lo rechazaron violentamente." },
    failureMessage: { en: "❌ Not quite. Look for the candle with the longest wick rejecting the lows.", es: "❌ No del todo. Busca la vela con la mecha más larga que rechaza los mínimos." },
    data: [
      { time: '2023-02-01', open: 100, high: 105, low: 90, close: 95 },
      { time: '2023-02-02', open: 95, high: 98, low: 85, close: 88 },
      { time: '2023-02-03', open: 88, high: 90, low: 60, close: 85 }, // Reversal (hammer)
      { time: '2023-02-04', open: 85, high: 100, low: 80, close: 98 }
    ],
    targetZones: [
      {
        startTime: '2023-02-03',
        endTime: '2023-02-03',
        topPrice: 90,
        bottomPrice: 60,
        type: 'bullish',
        label: { en: 'REVERSAL', es: 'REVERSIÓN' },
        extendRight: false
      }
    ]
  },
  {
    id: "m6-q1",
    type: "multiple-choice",
    title: { en: "Traditional Structure", es: "Estructura Tradicional" },
    prompt: { en: "Why can relying solely on 'Higher Highs' and 'Higher Lows' be problematic for traders?", es: "¿Por qué depender únicamente de 'Altos Más Altos' y 'Bajos Más Altos' puede ser problemático para los operadores?" },
    options: [
      { id: "a", text: { en: "Because markets never move in waves", es: "Porque los mercados nunca se mueven en olas" }, isCorrect: false },
      { id: "b", text: { en: "It is subjective, leading to confusion over which swings matter", es: "Es subjetivo, lo que genera confusión sobre qué oscilaciones (swings) importan" }, isCorrect: true },
      { id: "c", text: { en: "It guarantees a 100% win rate", es: "Garantiza una tasa de ganancias del 100%" }, isCorrect: false },
      { id: "d", text: { en: "Because higher timeframes don't exist", es: "Porque los marcos de tiempo superiores no existen" }, isCorrect: false }
    ]
  },
  {
    id: "m6-chart-range",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Range", es: "Encuentra el Rango" },
    prompt: { en: "Price is moving sideways. Click on the zone representing the Range, where liquidity is building up between the highs and lows.", es: "El precio se mueve lateralmente. Haz clic en la zona que representa el rango, donde se acumula liquidez entre los máximos y los mínimos." },
    successMessage: { en: "✅ Correct! This consolidation range is containing the price action and building liquidity for the next move.", es: "✅ ¡Correcto! Este rango de consolidación contiene la acción del precio y acumula liquidez para el próximo movimiento." },
    failureMessage: { en: "❌ Not quite. Look for the group of candles moving sideways within a clear top and bottom boundary.", es: "❌ No del todo. Busca el grupo de velas que se mueven lateralmente dentro de un límite superior e inferior claro." },
    data: [
      { time: '2023-03-01', open: 150, high: 155, low: 130, close: 135 },
      { time: '2023-03-02', open: 135, high: 145, low: 132, close: 142 }, // Range start
      { time: '2023-03-03', open: 142, high: 148, low: 138, close: 140 }, // Range
      { time: '2023-03-04', open: 140, high: 146, low: 135, close: 138 }, // Range
      { time: '2023-03-05', open: 138, high: 144, low: 136, close: 143 }, // Range
      { time: '2023-03-06', open: 143, high: 160, low: 140, close: 158 }  // Breakout
    ],
    targetZones: [
      {
        startTime: '2023-03-02',
        endTime: '2023-03-05',
        topPrice: 148,
        bottomPrice: 132,
        type: 'neutral',
        label: { en: 'RANGE', es: 'RANGO' },
        extendRight: false
      }
    ]
  },
  {
    id: "m6-q2",
    type: "multiple-choice",
    title: { en: "Market Drivers", es: "Impulsores del Mercado" },
    prompt: { en: "What is the primary reason that the market actually moves from one level to another?", es: "¿Cuál es la razón principal por la que el mercado realmente se mueve de un nivel a otro?" },
    options: [
      { id: "a", text: { en: "Because a trendline was broken", es: "Porque se rompió una línea de tendencia" }, isCorrect: false },
      { id: "b", text: { en: "Because moving averages crossed over", es: "Porque las medias móviles se cruzaron" }, isCorrect: false },
      { id: "c", text: { en: "It moves to seek out and execute resting Liquidity", es: "Se mueve para buscar y ejecutar liquidez en reposo" }, isCorrect: true },
      { id: "d", text: { en: "Because retail traders bought heavily", es: "Porque los comerciantes minoristas compraron mucho" }, isCorrect: false }
    ]
  },
  {
    id: "m6-chart-trend",
    type: "chart",
    staticChart: true,
    title: { en: "Identify the Trend", es: "Identifica la Tendencia" },
    prompt: { en: "Based on this price action, click on the massive candle that aggressively confirms the downward Trend.", es: "Basado en esta acción del precio, haz clic en la vela enorme que confirma agresivamente la tendencia bajista." },
    successMessage: { en: "✅ Correct! That massive bearish expansion confirms the overall downward trend direction.", es: "✅ ¡Correcto! Esa enorme expansión bajista confirma la dirección de la tendencia a la baja en general." },
    failureMessage: { en: "❌ Not quite. Look for the candle that shows aggressive, directional momentum to the downside.", es: "❌ No del todo. Busca la vela que muestre un impulso agresivo y direccional a la baja." },
    data: [
      { time: '2023-03-01', open: 200, high: 205, low: 180, close: 185 },
      { time: '2023-03-02', open: 185, high: 190, low: 175, close: 180 },
      { time: '2023-03-03', open: 180, high: 185, low: 178, close: 182 }, // small pullback
      { time: '2023-03-04', open: 182, high: 185, low: 150, close: 155 }, // aggressive trend confirmation
      { time: '2023-03-05', open: 155, high: 160, low: 145, close: 148 }
    ],
    targetZones: [
      {
        startTime: '2023-03-04',
        endTime: '2023-03-04',
        topPrice: 185,
        bottomPrice: 150,
        type: 'bearish',
        label: { en: 'DOWNWARD EXPANSION', es: 'EXPANSIÓN BAJISTA' },
        extendRight: false
      }
    ]
  },
  {
    id: "m7-q1",
    type: "multiple-choice",
    title: { en: "Low Resistance Liquidity", es: "Liquidez de Baja Resistencia" },
    prompt: { en: "Which of the following describes Low Resistance Liquidity?", es: "¿Cuál de las siguientes describe la liquidez de baja resistencia?" },
    options: [
      { id: "a", text: { en: "When price creates a failure swing, leaving previous highs or lows unswept with stops clearly visible.", es: "Cuando el precio crea un swing fallido, dejando máximos o mínimos anteriores sin barrer con stops claramente visibles." }, isCorrect: true },
      { id: "b", text: { en: "When price chops sideways inside a very tight range for days.", es: "Cuando el precio se mueve lateralmente dentro de un rango muy ajustado durante días." }, isCorrect: false },
      { id: "c", text: { en: "When price sweeps a major high and then reverses immediately.", es: "Cuando el precio barre un máximo importante y luego se invierte inmediatamente." }, isCorrect: false },
      { id: "d", text: { en: "When there are no stop losses present in the market.", es: "Cuando no hay stop losses presentes en el mercado." }, isCorrect: false }
    ]
  },
  {
    id: "m7-chart-lrl",
    type: "chart",
    staticChart: true,
    title: { en: "Find Low Resistance Liquidity", es: "Encuentra Liquidez de Baja Resistencia" },
    prompt: { en: "Click on the clean, fast expansion move where price easily drove through Low Resistance Liquidity.", es: "Haz clic en el movimiento de expansión rápido y limpio donde el precio superó fácilmente la liquidez de baja resistencia." },
    successMessage: { en: "✅ Correct! This clean expansion occurred because there was little opposing interest in the way.", es: "✅ ¡Correcto! Esta expansión limpia se produjo porque había poco interés opuesto en el camino." },
    failureMessage: { en: "❌ Not quite. Look for a strong, clean candle (or group of candles) moving rapidly in one direction.", es: "❌ No del todo. Busca una vela (o grupo de velas) fuerte y limpia que se mueva rápidamente en una dirección." },
    data: [
      { time: '2023-04-01', open: 120, high: 125, low: 110, close: 115 },
      { time: '2023-04-02', open: 115, high: 120, low: 112, close: 118 }, // Failure to sweep low
      { time: '2023-04-03', open: 118, high: 122, low: 115, close: 120 }, // Failure to sweep low
      { time: '2023-04-04', open: 120, high: 150, low: 118, close: 145 }, // Fast expansion UP (LRL run)
      { time: '2023-04-05', open: 145, high: 148, low: 140, close: 142 }
    ],
    targetZones: [
      {
        startTime: '2023-04-04',
        endTime: '2023-04-04',
        topPrice: 150,
        bottomPrice: 118,
        type: 'bullish',
        label: { en: 'LOW RESISTANCE RUN', es: 'CORRIDA DE BAJA RESISTENCIA' },
        extendRight: false
      }
    ]
  },
  {
    id: "m7-q2",
    type: "multiple-choice",
    title: { en: "High Resistance Liquidity", es: "Liquidez de Alta Resistencia" },
    prompt: { en: "What typically happens when price encounters High Resistance Liquidity?", es: "¿Qué suele suceder cuando el precio encuentra liquidez de alta resistencia?" },
    options: [
      { id: "a", text: { en: "It accelerates and breaks out aggressively into a new trend.", es: "Se acelera y estalla agresivamente en una nueva tendencia." }, isCorrect: false },
      { id: "b", text: { en: "It ignores the level entirely and continues sideways.", es: "Ignora el nivel por completo y continúa lateralmente." }, isCorrect: false },
      { id: "c", text: { en: "It sweeps the liquidity, faces strong opposing interest, and reverses.", es: "Barre la liquidez, enfrenta fuertes intereses opuestos y se invierte." }, isCorrect: true },
      { id: "d", text: { en: "It creates a permanent gap in the chart.", es: "Crea una brecha permanente en el gráfico." }, isCorrect: false }
    ]
  },
  {
    id: "m7-chart-hrl",
    type: "chart",
    staticChart: true,
    title: { en: "Find High Resistance Liquidity", es: "Encuentra Liquidez de Alta Resistencia" },
    prompt: { en: "Click on the candle where price swept liquidity but faced High Resistance, resulting in a sharp rejection (long wick).", es: "Haz clic en la vela donde el precio barrió la liquidez pero se enfrentó a una alta resistencia, lo que resultó en un fuerte rechazo (mecha larga)." },
    successMessage: { en: "✅ Correct! This long wick indicates price swept liquidity but immediately hit strong opposing orders and reversed.", es: "✅ ¡Correcto! Esta mecha larga indica que el precio barrió la liquidez, pero inmediatamente chocó con fuertes órdenes opuestas y se invirtió." },
    failureMessage: { en: "❌ Not quite. Look for the candle with a pronounced wick that swept a recent extreme and reversed.", es: "❌ No del todo. Busca la vela con una mecha pronunciada que barrió un extremo reciente y se invirtió." },
    data: [
      { time: '2023-04-01', open: 200, high: 210, low: 195, close: 205 },
      { time: '2023-04-02', open: 205, high: 215, low: 200, close: 212 },
      { time: '2023-04-03', open: 212, high: 235, low: 210, close: 215 }, // Sweeps 215, huge upper wick rejection (HRL)
      { time: '2023-04-04', open: 215, high: 220, low: 190, close: 195 },
      { time: '2023-04-05', open: 195, high: 200, low: 180, close: 185 }
    ],
    targetZones: [
      {
        startTime: '2023-04-03',
        endTime: '2023-04-03',
        topPrice: 235,
        bottomPrice: 210,
        type: 'bearish',
        label: { en: 'HIGH RESISTANCE SWEEP', es: 'BARRIDO DE ALTA RESISTENCIA' },
        extendRight: false
      }
    ]
  },
  {
    id: "m8-q1",
    type: "multiple-choice",
    title: { en: "The Target", es: "El Objetivo" },
    prompt: { en: "What role does External Liquidity typically play in the market?", es: "¿Qué papel juega normalmente la liquidez externa en el mercado?" },
    options: [
      { id: "a", text: { en: "It acts as a minor pullback level during a strong trend.", es: "Actúa como un nivel de retroceso menor durante una fuerte tendencia." }, isCorrect: false },
      { id: "b", text: { en: "It acts as the primary TARGET for price, found outside the current range.", es: "Actúa como OBJETIVO principal para el precio, que se encuentra fuera del rango actual." }, isCorrect: true },
      { id: "c", text: { en: "It is only found inside Fair Value Gaps.", es: "Solo se encuentra dentro de los Fair Value Gaps." }, isCorrect: false },
      { id: "d", text: { en: "It causes the market to immediately stop trading.", es: "Hace que el mercado detenga inmediatamente sus operaciones." }, isCorrect: false }
    ]
  },
  {
    id: "m8-chart-internal",
    type: "chart",
    staticChart: true,
    title: { en: "Find Internal Liquidity", es: "Encuentra Liquidez Interna" },
    prompt: { en: "Internal liquidity acts as the 'Engine' to rebalance price before the next expansion. Click on the zone that represents Internal Liquidity (an imbalance or FVG) within the current leg.", es: "La liquidez interna actúa como el 'Motor' para reequilibrar el precio antes de la siguiente expansión. Haz clic en la zona que representa la liquidez interna (un desequilibrio o FVG) dentro de la etapa actual." },
    successMessage: { en: "✅ Correct! This gap acts as Internal Liquidity, pulling price in to rebalance before continuing its trend.", es: "✅ ¡Correcto! Esta brecha actúa como liquidez interna, atrayendo el precio para reequilibrarlo antes de continuar su tendencia." },
    failureMessage: { en: "❌ Not quite. Look for an imbalance (gap between wicks) inside the recent downward price leg.", es: "❌ No del todo. Busca un desequilibrio (brecha entre mechas) dentro del reciente tramo a la baja del precio." },
    data: [
      { time: '2023-05-01', open: 150, high: 155, low: 145, close: 148 },
      { time: '2023-05-02', open: 148, high: 150, low: 130, close: 132 }, // big drop
      { time: '2023-05-03', open: 132, high: 135, low: 120, close: 125 }, // further drop, leaves FVG
      { time: '2023-05-04', open: 125, high: 128, low: 115, close: 118 }, // Price is currently here
      { time: '2023-05-05', open: 118, high: 140, low: 115, close: 135 }  // Retraces up into the internal liquidity FVG
    ],
    targetZones: [
      {
        startTime: '2023-05-02',
        endTime: '2023-05-02',
        topPrice: 145,  // low of candle 1
        bottomPrice: 135, // high of candle 3
        type: 'neutral',
        label: { en: 'INTERNAL LIQUIDITY (FVG)', es: 'LIQUIDEZ INTERNA (FVG)' },
        extendRight: true
      }
    ]
  },
  {
    id: "m8-q2",
    type: "multiple-choice",
    title: { en: "The Sequence", es: "La Secuencia" },
    prompt: { en: "What is the typical sequence of price movement regarding liquidity?", es: "¿Cuál es la secuencia típica del movimiento del precio con respecto a la liquidez?" },
    options: [
      { id: "a", text: { en: "It bounces randomly between internal liquidity zones.", es: "Rebota aleatoriamente entre zonas de liquidez interna." }, isCorrect: false },
      { id: "b", text: { en: "It hits external liquidity first, then creates a new external liquidity level immediately.", es: "Golpea primero la liquidez externa y luego crea un nuevo nivel de liquidez externa de inmediato." }, isCorrect: false },
      { id: "c", text: { en: "It ignores internal liquidity and only targets external liquidity.", es: "Ignora la liquidez interna y solo se enfoca en la liquidez externa." }, isCorrect: false },
      { id: "d", text: { en: "It retraces into internal liquidity to gain balance, then expands toward external liquidity.", es: "Retrocede a la liquidez interna para ganar equilibrio, luego se expande hacia la liquidez externa." }, isCorrect: true }
    ]
  },
  {
    id: "m8-chart-external",
    type: "chart",
    staticChart: true,
    title: { en: "Find External Liquidity", es: "Encuentra Liquidez Externa" },
    prompt: { en: "Price has just rebalanced internally. Now, click on the obvious zone representing External Liquidity that price will likely target next.", es: "El precio se acaba de reequilibrar internamente. Ahora, haz clic en la zona obvia que representa la liquidez externa a la que el precio probablemente apuntará a continuación." },
    successMessage: { en: "✅ Correct! That major swing low is resting External Liquidity (sell stops), making it the primary target for price.", es: "✅ ¡Correcto! Ese gran mínimo de swing tiene liquidez externa (sell stops), lo que lo convierte en el objetivo principal para el precio." },
    failureMessage: { en: "❌ Not quite. Look for the major swing extreme OUTSIDE the current retracement structure.", es: "❌ No del todo. Busca el extremo importante (swing) FUERA de la estructura de retroceso actual." },
    data: [
      { time: '2023-05-01', open: 180, high: 185, low: 140, close: 145 }, // massive swing low at 140
      { time: '2023-05-02', open: 145, high: 160, low: 142, close: 155 }, // pullback starts
      { time: '2023-05-03', open: 155, high: 170, low: 152, close: 168 }, // taps into internal liquidity
      { time: '2023-05-04', open: 168, high: 172, low: 160, close: 162 }, // rejection from internal
      { time: '2023-05-05', open: 162, high: 165, low: 145, close: 148 }  // expansion down toward external
    ],
    targetZones: [
      {
        startTime: '2023-05-01',
        endTime: '2023-05-01',
        topPrice: 145,
        bottomPrice: 135,
        type: 'bearish',
        label: { en: 'EXTERNAL LIQUIDITY', es: 'LIQUIDEZ EXTERNA' },
        extendRight: true
      }
    ]
  },
  {
    id: "m10-q1",
    type: "multiple-choice",
    title: { en: "The Bullish Order Block", es: "El Order Block Alcista" },
    prompt: { en: "What defines a Bullish Order Block?", es: "¿Qué define a un Order Block Alcista?" },
    options: [
      { id: "a", text: { en: "Any green candle in an uptrend.", es: "Cualquier vela verde en una tendencia alcista." }, isCorrect: false },
      { id: "b", text: { en: "A doji candle at the top of a range.", es: "Una vela doji en la parte superior de un rango." }, isCorrect: false },
      { id: "c", text: { en: "The last down (bearish) candle before a strong bullish expansion.", es: "La última vela bajista antes de una fuerte expansión alcista." }, isCorrect: true },
      { id: "d", text: { en: "A red candle that creates a fair value gap.", es: "Una vela roja que crea un fair value gap." }, isCorrect: false }
    ]
  },
  {
    id: "m10-chart-bullish",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bullish Order Block", es: "Encuentra el Order Block Alcista" },
    prompt: { en: "Price consolidated, then made a strong bullish expansion. Click on the Bullish Order Block (the last down candle before the expansion).", es: "El precio se consolidó, luego hizo una fuerte expansión alcista. Haz clic en el Order Block Alcista (la última vela bajista antes de la expansión)." },
    successMessage: { en: "✅ Correct! This down candle represents institutional accumulation just before they pushed price higher.", es: "✅ ¡Correcto! Esta vela bajista representa la acumulación institucional justo antes de que empujaran el precio hacia arriba." },
    failureMessage: { en: "❌ Not quite. Look for the final down (bearish) candle right before the massive upward expansion.", es: "❌ No del todo. Busca la última vela bajista justo antes de la expansión masiva hacia arriba." },
    data: [
      { time: '2023-06-01', open: 100, high: 102, low: 98, close: 101 }, // consolidation
      { time: '2023-06-02', open: 101, high: 101, low: 97, close: 98 },  // consolidation
      { time: '2023-06-03', open: 98, high: 99, low: 92, close: 93 },    // The Bullish OB (down candle)
      { time: '2023-06-04', open: 93, high: 110, low: 93, close: 108 },  // massive expansion up
      { time: '2023-06-05', open: 108, high: 115, low: 105, close: 112 } // continuation
    ],
    targetZones: [
      {
        startTime: '2023-06-03',
        endTime: '2023-06-03',
        topPrice: 99,
        bottomPrice: 92,
        type: 'bullish',
        label: { en: 'BULLISH OB', es: 'OB ALCISTA' },
        extendRight: true
      }
    ]
  },
  {
    id: "m10-q2",
    type: "multiple-choice",
    title: { en: "Order Block Entries", es: "Entradas de Order Block" },
    prompt: { en: "What are the two most valid entry locations on an Order Block?", es: "¿Cuáles son las dos ubicaciones de entrada más válidas en un Order Block?" },
    options: [
      { id: "a", text: { en: "The high of the wick and the low of the wick.", es: "El máximo de la mecha y el mínimo de la mecha." }, isCorrect: false },
      { id: "b", text: { en: "The Open and the 50% midpoint (Consequent Encroachment).", es: "La Apertura y el punto medio del 50% (Consequent Encroachment)." }, isCorrect: true },
      { id: "c", text: { en: "Inside the Fair Value Gap.", es: "Dentro del Fair Value Gap." }, isCorrect: false },
      { id: "d", text: { en: "Wait for price to pass completely through it.", es: "Esperar a que el precio lo atraviese por completo." }, isCorrect: false }
    ]
  },
  {
    id: "m10-chart-bearish",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bearish Order Block", es: "Encuentra el Order Block Bajista" },
    prompt: { en: "Price pushed up before slamming down. Click on the Bearish Order Block (the last up candle before the bearish expansion).", es: "El precio subió antes de caer en picado. Haz clic en el Order Block Bajista (la última vela alcista antes de la expansión bajista)." },
    successMessage: { en: "✅ Correct! That up candle is where institutions distributed (sold) their positions before driving price lower.", es: "✅ ¡Correcto! Esa vela alcista es donde las instituciones distribuyeron (vendieron) sus posiciones antes de hacer bajar el precio." },
    failureMessage: { en: "❌ Not quite. Look for the final up (bullish) candle right before the strong downward move.", es: "❌ No del todo. Busca la última vela alcista justo antes del fuerte movimiento hacia abajo." },
    data: [
      { time: '2023-07-01', open: 150, high: 152, low: 148, close: 151 }, 
      { time: '2023-07-02', open: 151, high: 158, low: 150, close: 157 }, // The Bearish OB (up candle)
      { time: '2023-07-03', open: 157, high: 158, low: 135, close: 138 }, // massive expansion down
      { time: '2023-07-04', open: 138, high: 140, low: 125, close: 128 }, // continuation
      { time: '2023-07-05', open: 128, high: 145, low: 128, close: 142 }  // retracement (heading back to OB)
    ],
    targetZones: [
      {
        startTime: '2023-07-02',
        endTime: '2023-07-02',
        topPrice: 158,
        bottomPrice: 150,
        type: 'bearish',
        label: { en: 'BEARISH OB', es: 'OB BAJISTA' },
        extendRight: true
      }
    ]
  },
  {
    id: "m11-q1",
    type: "multiple-choice",
    title: { en: "The Premium Zone", es: "La Zona Premium" },
    prompt: { en: "What defines the Premium Zone within a given price range?", es: "¿Qué define la Zona Premium dentro de un rango de precios dado?" },
    options: [
      { id: "a", text: { en: "Any price below the 50% midpoint.", es: "Cualquier precio por debajo del punto medio del 50%." }, isCorrect: false },
      { id: "b", text: { en: "Any price above the 50% midpoint. It is considered 'expensive' and ideal for selling.", es: "Cualquier precio por encima del punto medio del 50%. Se considera 'caro' e ideal para vender." }, isCorrect: true },
      { id: "c", text: { en: "Exactly at the 50% midpoint.", es: "Exactamente en el punto medio del 50%." }, isCorrect: false },
      { id: "d", text: { en: "A gap in price.", es: "Una brecha en el precio." }, isCorrect: false }
    ]
  },
  {
    id: "m11-chart-premium",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Premium Zone", es: "Encuentra la Zona Premium" },
    prompt: { en: "Price dropped from 200 down to 100, creating a bearish range. Now it's retracing. Click on the Premium Zone (above the 50% midpoint) where you would look for a sell.", es: "El precio cayó de 200 a 100, creando un rango bajista. Ahora está retrocediendo. Haz clic en la Zona Premium (por encima del punto medio del 50%) donde buscarías una venta." },
    successMessage: { en: "✅ Correct! Any price above 150 (the 50% midpoint) is considered Premium and is optimal for institutional selling.", es: "✅ ¡Correcto! Cualquier precio por encima de 150 (el punto medio del 50%) se considera Premium y es óptimo para la venta institucional." },
    failureMessage: { en: "❌ Not quite. The range is 200 to 100. The Premium zone is the top half (above 150).", es: "❌ No del todo. El rango es de 200 a 100. La zona Premium es la mitad superior (por encima de 150)." },
    data: [
      { time: '2023-08-01', open: 195, high: 200, low: 180, close: 185 }, 
      { time: '2023-08-02', open: 185, high: 185, low: 140, close: 145 }, // massive drop
      { time: '2023-08-03', open: 145, high: 148, low: 100, close: 110 }, // bottom of range
      { time: '2023-08-04', open: 110, high: 135, low: 110, close: 130 }, // start of retracement
      { time: '2023-08-05', open: 130, high: 175, low: 125, close: 170 }  // pushes into Premium
    ],
    targetZones: [
      {
        startTime: '2023-08-01',
        endTime: '2023-08-05',
        topPrice: 200,
        bottomPrice: 150,
        type: 'bearish',
        label: { en: 'PREMIUM ZONE (>50%)', es: 'ZONA PREMIUM (>50%)' },
        extendRight: true
      }
    ]
  },
  {
    id: "m11-q2",
    type: "multiple-choice",
    title: { en: "Optimal Trade Entry (OTE)", es: "Entrada Óptima de Comercio (OTE)" },
    prompt: { en: "Which Fibonacci levels define the Optimal Trade Entry (OTE) zone?", es: "¿Qué niveles de Fibonacci definen la zona de Entrada Óptima de Comercio (OTE)?" },
    options: [
      { id: "a", text: { en: "38.2% to 50%", es: "38.2% a 50%" }, isCorrect: false },
      { id: "b", text: { en: "0% to 23.6%", es: "0% a 23.6%" }, isCorrect: false },
      { id: "c", text: { en: "61.8% to 79%", es: "61.8% a 79%" }, isCorrect: true },
      { id: "d", text: { en: "100% to 127%", es: "100% a 127%" }, isCorrect: false }
    ]
  },
  {
    id: "m11-chart-discount",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Discount Zone", es: "Encuentra la Zona de Descuento" },
    prompt: { en: "Price rallied from 50 up to 150, creating a bullish range. Now it's retracing. Click on the Discount Zone (below the 50% midpoint) where you would look for a buy.", es: "El precio subió de 50 a 150, creando un rango alcista. Ahora está retrocediendo. Haz clic en la Zona de Descuento (por debajo del punto medio del 50%) donde buscarías una compra." },
    successMessage: { en: "✅ Correct! Any price below 100 (the 50% midpoint) is considered Discount and is optimal for institutional accumulation (buying).", es: "✅ ¡Correcto! Cualquier precio por debajo de 100 (el punto medio del 50%) se considera Descuento y es óptimo para la acumulación institucional (compra)." },
    failureMessage: { en: "❌ Not quite. The range is 50 to 150. The Discount zone is the bottom half (below 100).", es: "❌ No del todo. El rango es de 50 a 150. La zona de Descuento es la mitad inferior (por debajo de 100)." },
    data: [
      { time: '2023-09-01', open: 55, high: 65, low: 50, close: 60 }, 
      { time: '2023-09-02', open: 60, high: 120, low: 60, close: 115 }, // massive rally
      { time: '2023-09-03', open: 115, high: 150, low: 115, close: 145 }, // top of range
      { time: '2023-09-04', open: 145, high: 145, low: 110, close: 115 }, // start of retracement
      { time: '2023-09-05', open: 115, high: 120, low: 65, close: 75 }  // pushes into Discount
    ],
    targetZones: [
      {
        startTime: '2023-09-01',
        endTime: '2023-09-05',
        topPrice: 100,
        bottomPrice: 50,
        type: 'bullish',
        label: { en: 'DISCOUNT ZONE (<50%)', es: 'ZONA DISCOUNT (<50%)' },
        extendRight: true
      }
    ]
  },
  {
    id: "m12-q1",
    type: "multiple-choice",
    title: { en: "Breaker Blocks", es: "Breaker Blocks" },
    prompt: { en: "What happens when an Order Block is broken with strong displacement?", es: "¿Qué sucede cuando un Order Block se rompe con un fuerte desplazamiento?" },
    options: [
      { id: "a", text: { en: "It disappears and becomes irrelevant.", es: "Desaparece y se vuelve irrelevante." }, isCorrect: false },
      { id: "b", text: { en: "It flips from support to resistance (or vice versa) and becomes a Breaker Block.", es: "Cambia de soporte a resistencia (o viceversa) y se convierte en un Breaker Block." }, isCorrect: true },
      { id: "c", text: { en: "It becomes an Inversion Fair Value Gap.", es: "Se convierte en un Inversion Fair Value Gap." }, isCorrect: false },
      { id: "d", text: { en: "It means the trend is continuing without retracements.", es: "Significa que la tendencia continúa sin retrocesos." }, isCorrect: false }
    ]
  },
  {
    id: "m12-chart-breaker",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bearish Breaker Block", es: "Encuentra el Breaker Block Bajista" },
    prompt: { en: "A Bullish Order Block (down candle before a rally) was smashed through by a massive bearish drop. Click on the broken Order Block that is now acting as a Bearish Breaker (resistance).", es: "Un Order Block Alcista (vela bajista antes de un rally) fue destrozado por una caída bajista masiva. Haz clic en el Order Block roto que ahora actúa como un Breaker Bajista (resistencia)." },
    successMessage: { en: "✅ Correct! That old Bullish Order Block was broken with displacement, turning it into a Bearish Breaker Block. It's now a high-probability sell zone.", es: "✅ ¡Correcto! Ese antiguo Order Block Alcista se rompió con desplazamiento, convirtiéndolo en un Breaker Block Bajista. Ahora es una zona de venta de alta probabilidad." },
    failureMessage: { en: "❌ Not quite. Look for the original down candle (the old bullish order block) that was aggressively broken to the downside.", es: "❌ No del todo. Busca la vela bajista original (el antiguo Order Block Alcista) que se rompió agresivamente a la baja." },
    data: [
      { time: '2023-10-01', open: 100, high: 102, low: 90, close: 92 },  // The Bullish OB
      { time: '2023-10-02', open: 92, high: 120, low: 92, close: 118 },  // Rally up
      { time: '2023-10-03', open: 118, high: 120, low: 110, close: 112 }, // Consolidation
      { time: '2023-10-04', open: 112, high: 112, low: 75, close: 80 },  // Massive bearish displacement smashing the OB
      { time: '2023-10-05', open: 80, high: 95, low: 78, close: 90 }     // Retracement back up into the Breaker
    ],
    targetZones: [
      {
        startTime: '2023-10-01',
        endTime: '2023-10-01',
        topPrice: 102,
        bottomPrice: 90,
        type: 'bearish',
        label: { en: 'BEARISH BREAKER', es: 'BREAKER BAJISTA' },
        extendRight: true
      }
    ]
  },
  {
    id: "m12-q2",
    type: "multiple-choice",
    title: { en: "Rejection Blocks", es: "Rejection Blocks" },
    prompt: { en: "What part of a candle forms a Rejection Block?", es: "¿Qué parte de una vela forma un Rejection Block?" },
    options: [
      { id: "a", text: { en: "The entire body of the candle.", es: "Todo el cuerpo de la vela." }, isCorrect: false },
      { id: "b", text: { en: "A Fair Value Gap.", es: "Un Fair Value Gap." }, isCorrect: false },
      { id: "c", text: { en: "The long wick that rejects a key level.", es: "La mecha larga que rechaza un nivel clave." }, isCorrect: true },
      { id: "d", text: { en: "A consolidation of 3 or more candles.", es: "Una consolidación de 3 o más velas." }, isCorrect: false }
    ]
  },
  {
    id: "m12-chart-rejection",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Rejection Block", es: "Encuentra el Rejection Block" },
    prompt: { en: "Price aggressively swept a low and immediately rejected, leaving a massive wick. Click on the Rejection Block (the wick) where you would look for a precise entry.", es: "El precio barrió agresivamente un mínimo y lo rechazó inmediatamente, dejando una enorme mecha. Haz clic en el Rejection Block (la mecha) donde buscarías una entrada precisa." },
    successMessage: { en: "✅ Correct! The long wick itself acts as a Rejection Block. Institutions stepped in hard here, making the midpoint or OTE of the wick a great entry.", es: "✅ ¡Correcto! La propia mecha larga actúa como un Rejection Block. Las instituciones intervinieron con fuerza aquí, haciendo del punto medio u OTE de la mecha una gran entrada." },
    failureMessage: { en: "❌ Not quite. A rejection block is found specifically in the long WICK of a candle that rejected a key level.", es: "❌ No del todo. Un Rejection Block se encuentra específicamente en la mecha larga de una vela que rechazó un nivel clave." },
    data: [
      { time: '2023-11-01', open: 150, high: 155, low: 130, close: 135 }, 
      { time: '2023-11-02', open: 135, high: 138, low: 80, close: 130 }, // Massive wick down to 80, close at 130
      { time: '2023-11-03', open: 130, high: 135, low: 105, close: 120 }, // Retracement into the wick
      { time: '2023-11-04', open: 120, high: 150, low: 118, close: 145 }, // Expansion up
      { time: '2023-11-05', open: 145, high: 160, low: 140, close: 158 }  // Continuation
    ],
    targetZones: [
      {
        startTime: '2023-11-02',
        endTime: '2023-11-02',
        topPrice: 130, // Top of the wick (which is the body low)
        bottomPrice: 80, // Bottom of the wick
        type: 'bullish',
        label: { en: 'REJECTION WICK', es: 'MECHA DE RECHAZO' },
        extendRight: true
      }
    ]
  },
  {
    id: "m13-q1",
    type: "multiple-choice",
    title: { en: "Determining Daily Bias", es: "Determinando el Sesgo Diario" },
    prompt: { en: "How should you primarily determine your Daily Bias?", es: "¿Cómo deberías determinar principalmente tu Sesgo Diario?" },
    options: [
      { id: "a", text: { en: "By using moving average crossovers on the 5-minute chart.", es: "Usando cruces de medias móviles en el gráfico de 5 minutos." }, isCorrect: false },
      { id: "b", text: { en: "By analyzing context: higher-timeframe liquidity, range location (premium/discount), and market structure.", es: "Analizando el contexto: liquidez en temporalidades mayores, ubicación en el rango (premium/descuento) y estructura de mercado." }, isCorrect: true },
      { id: "c", text: { en: "By flipping a coin or guessing.", es: "Lanzando una moneda al aire o adivinando." }, isCorrect: false },
      { id: "d", text: { en: "By doing exactly the opposite of the previous day.", es: "Haciendo exactamente lo opuesto al día anterior." }, isCorrect: false }
    ]
  },
  {
    id: "m13-chart-expansion",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Expansion Candle", es: "Encuentra la Vela de Expansión" },
    prompt: { en: "The market was consolidating, then printed a strong candle confirming directional intent. Click on the Expansion Candle.", es: "El mercado se estaba consolidando, luego imprimió una vela fuerte confirmando la intención direccional. Haz clic en la Vela de Expansión." },
    successMessage: { en: "✅ Correct! That massive candle with a large body and tiny wicks confirms that institutions are stepping in and expanding price.", es: "✅ ¡Correcto! Esa vela masiva con un cuerpo grande y mechas diminutas confirma que las instituciones están interviniendo y expandiendo el precio." },
    failureMessage: { en: "❌ Not quite. Look for the candle that has a very large body and almost no wicks, showing clear directional momentum.", es: "❌ No del todo. Busca la vela que tiene un cuerpo muy grande y casi sin mechas, mostrando un claro impulso direccional." },
    data: [
      { time: '2023-12-01', open: 100, high: 105, low: 95, close: 98 },  // Consolidation
      { time: '2023-12-02', open: 98, high: 102, low: 96, close: 100 },  // Consolidation
      { time: '2023-12-03', open: 100, high: 160, low: 98, close: 158 }, // Expansion Candle
      { time: '2023-12-04', open: 158, high: 165, low: 155, close: 162 },// Continuation
      { time: '2023-12-05', open: 162, high: 175, low: 160, close: 170 } // Continuation
    ],
    targetZones: [
      {
        startTime: '2023-12-03',
        endTime: '2023-12-03',
        topPrice: 160,
        bottomPrice: 98,
        type: 'bullish',
        label: { en: 'EXPANSION', es: 'EXPANSIÓN' },
        extendRight: false
      }
    ]
  },
  {
    id: "m13-q2",
    type: "multiple-choice",
    title: { en: "Handling Consolidation", es: "Manejando la Consolidación" },
    prompt: { en: "What should you do when the market is printing a series of overlapping consolidation candles?", es: "¿Qué deberías hacer cuando el mercado está imprimiendo una serie de velas de consolidación superpuestas?" },
    options: [
      { id: "a", text: { en: "Trade aggressively inside the chop.", es: "Operar agresivamente dentro del mercado picado (chop)." }, isCorrect: false },
      { id: "b", text: { en: "Assume the trend is immediately reversing.", es: "Asumir que la tendencia se está invirtiendo inmediatamente." }, isCorrect: false },
      { id: "c", text: { en: "Wait for an expansion candle to confirm directional intent before committing.", es: "Esperar a que una vela de expansión confirme la intención direccional antes de comprometerse." }, isCorrect: true },
      { id: "d", text: { en: "Buy immediately.", es: "Comprar inmediatamente." }, isCorrect: false }
    ]
  },
  {
    id: "m13-chart-reversal",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Reversal Candle", es: "Encuentra la Vela de Reversión" },
    prompt: { en: "Price was dropping into a discount zone, then formed a candle that suggests a shift in daily bias. Click on the Reversal Candle.", es: "El precio estaba cayendo en una zona de descuento, luego formó una vela que sugiere un cambio en el sesgo diario. Haz clic en la Vela de Reversión." },
    successMessage: { en: "✅ Correct! That candle swept liquidity with a massive lower wick and closed near its high. This is a classic signature of a potential bias shift.", es: "✅ ¡Correcto! Esa vela barrió la liquidez con una enorme mecha inferior y cerró cerca de su máximo. Esta es una firma clásica de un posible cambio de sesgo." },
    failureMessage: { en: "❌ Not quite. Look for the candle with a very long wick that rejected lower prices.", es: "❌ No del todo. Busca la vela con una mecha muy larga que rechazó los precios más bajos." },
    data: [
      { time: '2024-01-01', open: 150, high: 152, low: 140, close: 142 }, 
      { time: '2024-01-02', open: 142, high: 145, low: 130, close: 135 }, 
      { time: '2024-01-03', open: 135, high: 140, low: 90, close: 138 }, // Reversal Candle (sweep)
      { time: '2024-01-04', open: 138, high: 160, low: 138, close: 155 },// Rally
      { time: '2024-01-05', open: 155, high: 170, low: 150, close: 168 } // Continuation
    ],
    targetZones: [
      {
        startTime: '2024-01-03',
        endTime: '2024-01-03',
        topPrice: 140,
        bottomPrice: 90,
        type: 'bullish',
        label: { en: 'REVERSAL', es: 'REVERSIÓN' },
        extendRight: false
      }
    ]
  },
  {
    id: "m14-q1",
    type: "multiple-choice",
    title: { en: "Alignment Rules", es: "Reglas de Alineación" },
    prompt: { en: "What should you do if your Daily Bias and the current 4-Hour Profile do NOT align?", es: "¿Qué debes hacer si tu Sesgo Diario y el Perfil actual de 4 Horas NO se alinean?" },
    options: [
      { id: "a", text: { en: "Take the trade anyway with a smaller position size.", es: "Tomar la operación de todos modos con un tamaño de posición más pequeño." }, isCorrect: false },
      { id: "b", text: { en: "Follow the Daily Bias and ignore the 4-Hour chart.", es: "Seguir el Sesgo Diario e ignorar el gráfico de 4 horas." }, isCorrect: false },
      { id: "c", text: { en: "Follow the 4-Hour chart and ignore the Daily Bias.", es: "Seguir el gráfico de 4 horas e ignorar el Sesgo Diario." }, isCorrect: false },
      { id: "d", text: { en: "NO TRADE. Both timeframes must confirm the same direction before executing.", es: "SIN OPERAR. Ambos marcos de tiempo deben confirmar la misma dirección antes de ejecutar." }, isCorrect: true }
    ]
  },
  {
    id: "m14-chart-6am",
    type: "chart",
    staticChart: true,
    title: { en: "Find the 6AM Reversal Profile", es: "Encuentra el Perfil de Reversión de las 6 AM" },
    prompt: { en: "The market was balanced during Asia and London, then formed a major reversal to set up the New York session. Click on the 6AM Reversal Candle.", es: "El mercado estuvo equilibrado durante Asia y Londres, luego formó una gran reversión para preparar la sesión de Nueva York. Haz clic en la Vela de Reversión de las 6 AM." },
    successMessage: { en: "✅ Correct! This is the classic 6AM profile: consolidation early, followed by a sweep and rejection at 6AM, leading into a strong New York continuation.", es: "✅ ¡Correcto! Este es el perfil clásico de las 6 AM: consolidación temprana, seguida de un barrido y rechazo a las 6 AM, que conduce a una fuerte continuación en Nueva York." },
    failureMessage: { en: "❌ Not quite. Look for the candle that swept the lows with a long wick after early consolidation.", es: "❌ No del todo. Busca la vela que barrió los mínimos con una mecha larga después de la consolidación temprana." },
    data: [
      { time: '2024-02-01', open: 150, high: 155, low: 145, close: 148 },  // 10PM (Asia)
      { time: '2024-02-02', open: 148, high: 152, low: 142, close: 150 },  // 2AM (London)
      { time: '2024-02-03', open: 150, high: 155, low: 110, close: 145 },  // 6AM Reversal
      { time: '2024-02-04', open: 145, high: 180, low: 140, close: 175 },  // 10AM (NY Expansion)
      { time: '2024-02-05', open: 175, high: 190, low: 170, close: 185 }   // 2PM (NY Continuation)
    ],
    targetZones: [
      {
        startTime: '2024-02-03',
        endTime: '2024-02-03',
        topPrice: 155,
        bottomPrice: 110,
        type: 'bullish',
        label: { en: '6AM REVERSAL', es: 'REVERSIÓN DE LAS 6AM' },
        extendRight: false
      }
    ]
  },
  {
    id: "m14-q2",
    type: "multiple-choice",
    title: { en: "Profile 1 Dynamics", es: "Dinámicas del Perfil 1" },
    prompt: { en: "What does a 10PM (Asia) or 2AM (London) reversal profile typically set up?", es: "¿Qué suele preparar un perfil de reversión de las 10 PM (Asia) o 2 AM (Londres)?" },
    options: [
      { id: "a", text: { en: "A choppy and unpredictable New York session.", es: "Una sesión de Nueva York picada e impredecible." }, isCorrect: false },
      { id: "b", text: { en: "A strong New York session continuation in the same direction.", es: "Una fuerte continuación de la sesión de Nueva York en la misma dirección." }, isCorrect: true },
      { id: "c", text: { en: "A complete trend reversal at 10AM.", es: "Una reversión completa de la tendencia a las 10 AM." }, isCorrect: false },
      { id: "d", text: { en: "A sudden drop in volume and volatility.", es: "Una caída repentina en el volumen y la volatilidad." }, isCorrect: false }
    ]
  },
  {
    id: "m14-chart-10am",
    type: "chart",
    staticChart: true,
    title: { en: "Find the 10AM Reversal Profile", es: "Encuentra el Perfil de Reversión de las 10 AM" },
    prompt: { en: "The early sessions were choppy. Then, the market swept the highs and reversed late. Click on the 10AM Reversal Candle.", es: "Las sesiones iniciales fueron picadas. Luego, el mercado barrió los máximos y se invirtió tarde. Haz clic en la Vela de Reversión de las 10 AM." },
    successMessage: { en: "✅ Correct! This is the 10AM profile. After early chop, a reversal forms late in the morning, leading to an afternoon (2PM) continuation move.", es: "✅ ¡Correcto! Este es el perfil de las 10 AM. Después de un mercado picado temprano, se forma una reversión al final de la mañana, lo que lleva a un movimiento de continuación en la tarde (2 PM)." },
    failureMessage: { en: "❌ Not quite. Look for the candle near the end of the sequence that swept the highs and rejected.", es: "❌ No del todo. Busca la vela cerca del final de la secuencia que barrió los máximos y fue rechazada." },
    data: [
      { time: '2024-03-01', open: 200, high: 205, low: 195, close: 198 },  // 10PM (Asia Chop)
      { time: '2024-03-02', open: 198, high: 202, low: 190, close: 195 },  // 2AM (London Chop)
      { time: '2024-03-03', open: 195, high: 200, low: 185, close: 192 },  // 6AM (Pre-NY Chop)
      { time: '2024-03-04', open: 192, high: 230, low: 190, close: 195 },  // 10AM Reversal (sweeps high)
      { time: '2024-03-05', open: 195, high: 195, low: 140, close: 145 }   // 2PM (Afternoon Drop)
    ],
    targetZones: [
      {
        startTime: '2024-03-04',
        endTime: '2024-03-04',
        topPrice: 230,
        bottomPrice: 190,
        type: 'bearish',
        label: { en: '10AM REVERSAL', es: 'REVERSIÓN DE LAS 10AM' },
        extendRight: false
      }
    ]
  },
  {
    id: "m15-q1",
    type: "multiple-choice",
    title: { en: "SMT Divergence Meaning", es: "Significado de la Divergencia SMT" },
    prompt: { en: "What is SMT Divergence?", es: "¿Qué es la Divergencia SMT?" },
    options: [
      { id: "a", text: { en: "A moving average crossover strategy.", es: "Una estrategia de cruce de medias móviles." }, isCorrect: false },
      { id: "b", text: { en: "When correlated markets (like ES and NQ) fail to confirm each other's price movement.", es: "Cuando mercados correlacionados (como ES y NQ) fallan en confirmar el movimiento de precio del otro." }, isCorrect: true },
      { id: "c", text: { en: "When volume diverges from price.", es: "Cuando el volumen diverge del precio." }, isCorrect: false },
      { id: "d", text: { en: "A specific time of day when volatility increases.", es: "Una hora específica del día en que aumenta la volatilidad." }, isCorrect: false }
    ]
  },
  {
    id: "m15-chart-bullish",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bullish SMT", es: "Encuentra la SMT Alcista" },
    prompt: { en: "This is the ES chart. NQ just swept its old lows and made a LOWER LOW. However, ES did something different. Click on the candle where ES formed a Bullish SMT by failing to make a lower low.", es: "Este es el gráfico de ES. NQ acaba de barrer sus antiguos mínimos y ha hecho un MÍNIMO MÁS BAJO. Sin embargo, ES hizo algo diferente. Haz clic en la vela donde ES formó una SMT Alcista al fallar en hacer un mínimo más bajo." },
    successMessage: { en: "✅ Correct! While NQ was dropping to a lower low, ES refused to go lower, creating a higher low. This Bullish SMT divergence signals hidden strength and institutional buying.", es: "✅ ¡Correcto! Mientras NQ caía a un mínimo más bajo, ES se negó a bajar más, creando un mínimo más alto. Esta divergencia SMT alcista señala fuerza oculta y compras institucionales." },
    failureMessage: { en: "❌ Not quite. Look for the candle that created a HIGHER LOW when it was supposed to drop to a new low.", es: "❌ No del todo. Busca la vela que creó un MÍNIMO MÁS ALTO cuando se suponía que debía caer a un nuevo mínimo." },
    primaryChartTitle: { en: "ES (S&P 500)", es: "ES (S&P 500)" },
    secondaryChartTitle: { en: "NQ (Nasdaq)", es: "NQ (Nasdaq)" },
    data: [
      { time: '2024-04-01', open: 160, high: 168, low: 155, close: 165 },
      { time: '2024-04-02', open: 165, high: 168, low: 145, close: 150 },
      { time: '2024-04-03', open: 150, high: 155, low: 135, close: 140 },
      { time: '2024-04-04', open: 140, high: 145, low: 105, close: 110 },
      { time: '2024-04-05', open: 110, high: 115, low: 100, close: 105 },
      { time: '2024-04-06', open: 105, high: 145, low: 102, close: 140 },
      { time: '2024-04-07', open: 140, high: 145, low: 130, close: 135 },
      { time: '2024-04-08', open: 135, high: 140, low: 120, close: 125 },
      { time: '2024-04-09', open: 125, high: 130, low: 112, close: 115 },
      { time: '2024-04-10', open: 115, high: 155, low: 110, close: 150 },
      { time: '2024-04-11', open: 150, high: 160, low: 145, close: 155 },
      { time: '2024-04-12', open: 155, high: 225, low: 150, close: 220 }
    ],
    secondaryData: [
      { time: '2024-04-01', open: 16000, high: 16800, low: 15500, close: 16500 },
      { time: '2024-04-02', open: 16500, high: 16800, low: 14500, close: 15000 },
      { time: '2024-04-03', open: 15000, high: 15500, low: 13500, close: 14000 },
      { time: '2024-04-04', open: 14000, high: 14500, low: 10500, close: 11000 },
      { time: '2024-04-05', open: 11000, high: 11500, low: 10000, close: 10500 },
      { time: '2024-04-06', open: 10500, high: 14500, low: 10200, close: 14000 },
      { time: '2024-04-07', open: 14000, high: 14500, low: 13000, close: 13500 },
      { time: '2024-04-08', open: 13500, high: 14000, low: 12000, close: 12500 },
      { time: '2024-04-09', open: 12500, high: 13000, low: 9500, close: 9800 },
      { time: '2024-04-10', open: 9800, high: 15500, low: 9600, close: 15000 },
      { time: '2024-04-11', open: 15000, high: 16000, low: 14500, close: 15500 },
      { time: '2024-04-12', open: 15500, high: 22500, low: 15000, close: 22000 }
    ],
    targetZones: [
      {
        startTime: '2024-04-09',
        endTime: '2024-04-09',
        topPrice: 130,
        bottomPrice: 112,
        type: 'bullish',
        label: { en: 'BULLISH SMT', es: 'SMT ALCISTA' },
        extendRight: false,
        smtLine: {
          start: { time: '2024-04-05', price: 100 },
          end: { time: '2024-04-09', price: 112 },
          secondaryStart: { time: '2024-04-05', price: 10000 },
          secondaryEnd: { time: '2024-04-09', price: 9500 }
        }
      }
    ]
  },
  {
    id: "m15-q2",
    type: "multiple-choice",
    title: { en: "Bearish SMT", es: "SMT Bajista" },
    prompt: { en: "What does a Bearish SMT Divergence suggest?", es: "¿Qué sugiere una Divergencia SMT Bajista?" },
    options: [
      { id: "a", text: { en: "That buying pressure is weakening because one market failed to make a higher high.", es: "Que la presión de compra se está debilitando porque un mercado falló en hacer un máximo más alto." }, isCorrect: true },
      { id: "b", text: { en: "That selling pressure is weakening.", es: "Que la presión de venta se está debilitando." }, isCorrect: false },
      { id: "c", text: { en: "That both markets are perfectly correlated and will continue up.", es: "Que ambos mercados están perfectamente correlacionados y continuarán subiendo." }, isCorrect: false },
      { id: "d", text: { en: "That the market is consolidating indefinitely.", es: "Que el mercado se está consolidando indefinidamente." }, isCorrect: false }
    ]
  },
  {
    id: "m15-chart-bearish",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bearish SMT", es: "Encuentra la SMT Bajista" },
    prompt: { en: "This is the NQ chart. ES just pushed up and made a HIGHER HIGH. However, NQ did something different. Click on the candle where NQ formed a Bearish SMT by failing to make a higher high.", es: "Este es el gráfico de NQ. ES acaba de subir y ha hecho un MÁXIMO MÁS ALTO. Sin embargo, NQ hizo algo diferente. Haz clic en la vela donde NQ formó una SMT Bajista al fallar en hacer un máximo más alto." },
    successMessage: { en: "✅ Correct! While ES was pushing to new highs, NQ stalled out and created a lower high. This Bearish SMT divergence signals hidden weakness and institutional distribution.", es: "✅ ¡Correcto! Mientras ES subía a nuevos máximos, NQ se estancó y creó un máximo más bajo. Esta divergencia SMT bajista señala debilidad oculta y distribución institucional." },
    failureMessage: { en: "❌ Not quite. Look for the candle that created a LOWER HIGH when it was supposed to push to a new high.", es: "❌ No del todo. Busca la vela que creó un MÁXIMO MÁS BAJO cuando se suponía que debía subir a un nuevo máximo." },
    primaryChartTitle: { en: "NQ (Nasdaq)", es: "NQ (Nasdaq)" },
    secondaryChartTitle: { en: "ES (S&P 500)", es: "ES (S&P 500)" },
    data: [
      { time: '2024-05-01', open: 13500, high: 14000, low: 13200, close: 13800 },
      { time: '2024-05-02', open: 13800, high: 14500, low: 13500, close: 14200 },
      { time: '2024-05-03', open: 14200, high: 15500, low: 14000, close: 15200 },
      { time: '2024-05-04', open: 15200, high: 16500, low: 15000, close: 16200 },
      { time: '2024-05-05', open: 16200, high: 17000, low: 16000, close: 16500 },
      { time: '2024-05-06', open: 16500, high: 16800, low: 15500, close: 15800 },
      { time: '2024-05-07', open: 15800, high: 16000, low: 14500, close: 14800 },
      { time: '2024-05-08', open: 14800, high: 15500, low: 14500, close: 15200 },
      { time: '2024-05-09', open: 15200, high: 16500, low: 15000, close: 16200 },
      { time: '2024-05-10', open: 16200, high: 16400, low: 14500, close: 14800 },
      { time: '2024-05-11', open: 14800, high: 15000, low: 14000, close: 14200 },
      { time: '2024-05-12', open: 14200, high: 14500, low: 12000, close: 12500 }
    ],
    secondaryData: [
      { time: '2024-05-01', open: 135, high: 140, low: 132, close: 138 },
      { time: '2024-05-02', open: 138, high: 145, low: 135, close: 142 },
      { time: '2024-05-03', open: 142, high: 155, low: 140, close: 152 },
      { time: '2024-05-04', open: 152, high: 165, low: 150, close: 162 },
      { time: '2024-05-05', open: 162, high: 170, low: 160, close: 165 },
      { time: '2024-05-06', open: 165, high: 168, low: 155, close: 158 },
      { time: '2024-05-07', open: 158, high: 160, low: 145, close: 148 },
      { time: '2024-05-08', open: 148, high: 155, low: 145, close: 152 },
      { time: '2024-05-09', open: 152, high: 180, low: 150, close: 175 },
      { time: '2024-05-10', open: 175, high: 178, low: 145, close: 148 },
      { time: '2024-05-11', open: 148, high: 150, low: 140, close: 142 },
      { time: '2024-05-12', open: 142, high: 145, low: 120, close: 125 }
    ],
    targetZones: [
      {
        startTime: '2024-05-09',
        endTime: '2024-05-09',
        topPrice: 16500,
        bottomPrice: 15000,
        type: 'bearish',
        label: { en: 'BEARISH SMT', es: 'SMT BAJISTA' },
        extendRight: false,
        smtLine: {
          start: { time: '2024-05-05', price: 17000 },
          end: { time: '2024-05-09', price: 16500 },
          secondaryStart: { time: '2024-05-05', price: 170 },
          secondaryEnd: { time: '2024-05-09', price: 180 }
        }
      }
    ]
  },
  {
    id: "m16-q1",
    type: "multiple-choice",
    title: { en: "CISD Definition", es: "Definición de CISD" },
    prompt: { en: "What does CISD (Change In State of Delivery) confirm?", es: "¿Qué confirma el CISD (Cambio en el Estado de Entrega)?" },
    options: [
      { id: "a", text: { en: "It confirms whether price truly shifted behavior from one condition to another, rather than just reacting.", es: "Confirma si el precio realmente cambió su comportamiento de una condición a otra, en lugar de solo reaccionar." }, isCorrect: true },
      { id: "b", text: { en: "It confirms the exact time the market will close.", es: "Confirma la hora exacta en que cerrará el mercado." }, isCorrect: false },
      { id: "c", text: { en: "It confirms that a gap will be filled immediately.", es: "Confirma que un gap se llenará inmediatamente." }, isCorrect: false },
      { id: "d", text: { en: "It confirms the exact target price for the week.", es: "Confirma el precio objetivo exacto para la semana." }, isCorrect: false }
    ]
  },
  {
    id: "m16-q2",
    type: "multiple-choice",
    title: { en: "Protected Swings", es: "Swings Protegidos" },
    prompt: { en: "What is the purpose of identifying a Protected Swing?", es: "¿Cuál es el propósito de identificar un Swing Protegido?" },
    options: [
      { id: "a", text: { en: "It tells you where to place your take profit.", es: "Te dice dónde colocar tu toma de ganancias (take profit)." }, isCorrect: false },
      { id: "b", text: { en: "It identifies a high or low that must hold for the current trend to continue.", es: "Identifica un máximo o mínimo que debe mantenerse para que continúe la tendencia actual." }, isCorrect: true },
      { id: "c", text: { en: "It protects your account from margin calls.", es: "Protege tu cuenta de llamadas de margen." }, isCorrect: false },
      { id: "d", text: { en: "It guarantees the next trade will be a winner.", es: "Garantiza que la próxima operación será ganadora." }, isCorrect: false }
    ]
  },
  {
    id: "m16-chart-bullish",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bullish CISD", es: "Encuentra el CISD Alcista" },
    prompt: { en: "The market just swept a major low and is reversing. Click on the candle that officially confirms the Bullish Change In State of Delivery (CISD) by closing above the open of the down-close candle that initiated the final leg down (after the last pullback).", es: "El mercado acaba de barrer un mínimo importante y se está invirtiendo. Haz clic en la vela que confirma oficialmente el Cambio en el Estado de Entrega (CISD) Alcista cerrando por encima de la apertura de la vela bajista que inició el último tramo a la baja (después del último retroceso)." },
    successMessage: { en: "✅ Correct! This strong expansion candle closed above the opening price of the swing point that led to the low. This confirms the shift in delivery from sell-side to buy-side.", es: "✅ ¡Correcto! Esta fuerte vela de expansión cerró por encima del precio de apertura del punto de swing que llevó al mínimo. Esto confirma el cambio en la entrega del lado de la venta al lado de la compra." },
    failureMessage: { en: "❌ Not quite. Look for the first strong bullish candle that CLOSES above the open of the red candle that followed the last green pullback before the low.", es: "❌ No del todo. Busca la primera vela alcista fuerte que CIERRE por encima de la apertura de la vela roja que siguió al último retroceso verde antes del mínimo." },
    primaryChartTitle: { en: "NQ (Nasdaq)", es: "NQ (Nasdaq)" },
    data: [
      { time: '2024-08-01', open: 15500, high: 15600, low: 15300, close: 15400 },
      { time: '2024-08-02', open: 15400, high: 15500, low: 15100, close: 15200 },
      { time: '2024-08-03', open: 15200, high: 15400, low: 15100, close: 15300 }, // Pullback Green
      { time: '2024-08-04', open: 15300, high: 15350, low: 14800, close: 14900 }, // CISD Level (Open: 15300)
      { time: '2024-08-05', open: 14900, high: 15000, low: 14600, close: 14700 },
      { time: '2024-08-06', open: 14700, high: 14800, low: 14400, close: 14500 },
      { time: '2024-08-07', open: 14500, high: 14600, low: 14100, close: 14400 }, // Lowest close
      { time: '2024-08-08', open: 14400, high: 14550, low: 14200, close: 14500 },
      { time: '2024-08-09', open: 14500, high: 14600, low: 14300, close: 14450 },
      { time: '2024-08-10', open: 14450, high: 14900, low: 14400, close: 14850 },
      { time: '2024-08-11', open: 14850, high: 15100, low: 14700, close: 15000 },
      { time: '2024-08-12', open: 15000, high: 15300, low: 14900, close: 15200 },
      { time: '2024-08-13', open: 15200, high: 15500, low: 15100, close: 15400 }, // Breakout Candle! Closes 15400 > 15300
      { time: '2024-08-14', open: 15400, high: 15450, low: 15200, close: 15300 },
      { time: '2024-08-15', open: 15300, high: 15700, low: 15300, close: 15600 }
    ],
    targetZones: [
      {
        startTime: '2024-08-13',
        endTime: '2024-08-13',
        topPrice: 15500,
        bottomPrice: 15100,
        type: 'bullish',
        label: { en: 'CISD CONFIRMED', es: 'CISD CONFIRMADO' },
        labelPosition: 'top-left',
        extendRight: false,
        cisdLine: {
          time: '2024-08-04',
          price: 15300
        }
      }
    ]
  },
  {
    id: "m16-chart-bearish",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bearish CISD", es: "Encuentra el CISD Bajista" },
    prompt: { en: "The market just swept a major high and is reversing downwards. Click on the candle that officially confirms the Bearish Change In State of Delivery (CISD) by closing below the open of the up-close candle that initiated the final leg up (after the last pullback).", es: "El mercado acaba de barrer un máximo importante y se está invirtiendo a la baja. Haz clic en la vela que confirma oficialmente el Cambio en el Estado de Entrega (CISD) Bajista cerrando por debajo de la apertura de la vela alcista que inició el último tramo al alza (después del último retroceso)." },
    successMessage: { en: "✅ Correct! This strong expansion candle closed below the opening price of the swing point that led to the high. This confirms the shift in delivery from buy-side to sell-side.", es: "✅ ¡Correcto! Esta fuerte vela de expansión cerró por debajo del precio de apertura del punto de swing que llevó al máximo. Esto confirma el cambio en la entrega del lado de la compra al lado de la venta." },
    failureMessage: { en: "❌ Not quite. Look for the first strong bearish candle that CLOSES below the open of the green candle that followed the last red pullback before the high.", es: "❌ No del todo. Busca la primera vela bajista fuerte que CIERRE por debajo de la apertura de la vela verde que siguió al último retroceso rojo antes del máximo." },
    primaryChartTitle: { en: "ES (S&P 500)", es: "ES (S&P 500)" },
    data: [
      { time: '2024-09-01', open: 4000, high: 4050, low: 3950, close: 4040 },
      { time: '2024-09-02', open: 4040, high: 4100, low: 4000, close: 4080 },
      { time: '2024-09-03', open: 4080, high: 4090, low: 4020, close: 4030 }, // Pullback Red
      { time: '2024-09-04', open: 4030, high: 4150, low: 4000, close: 4120 }, // CISD Level (Open: 4030)
      { time: '2024-09-05', open: 4120, high: 4200, low: 4100, close: 4180 },
      { time: '2024-09-06', open: 4180, high: 4250, low: 4150, close: 4220 }, // Peak
      { time: '2024-09-07', open: 4220, high: 4230, low: 4160, close: 4170 },
      { time: '2024-09-08', open: 4170, high: 4190, low: 4140, close: 4180 },
      { time: '2024-09-09', open: 4180, high: 4180, low: 4050, close: 4080 },
      { time: '2024-09-10', open: 4080, high: 4100, low: 3950, close: 3980 }, // Breakout Candle! Closes 3980 < 4030
      { time: '2024-09-11', open: 3980, high: 4000, low: 3850, close: 3900 },
      { time: '2024-09-12', open: 3900, high: 3950, low: 3880, close: 3940 },
      { time: '2024-09-13', open: 3940, high: 3950, low: 3800, close: 3820 },
      { time: '2024-09-14', open: 3820, high: 3840, low: 3750, close: 3780 },
      { time: '2024-09-15', open: 3780, high: 3800, low: 3650, close: 3700 }
    ],
    targetZones: [
      {
        startTime: '2024-09-10',
        endTime: '2024-09-10',
        topPrice: 4100,
        bottomPrice: 3950,
        type: 'bearish',
        label: { en: 'CISD CONFIRMED', es: 'CISD CONFIRMADO' },
        extendRight: false,
        cisdLine: {
          time: '2024-09-04',
          price: 4030
        }
      }
    ]
  },
  {
    id: "m17-q1",
    type: "multiple-choice",
    title: { en: "Using Key Levels", es: "Usando Niveles Clave" },
    prompt: { en: "What is the primary function of Key Levels (like PDH, PDL, Midnight Open)?", es: "¿Cuál es la función principal de los Niveles Clave (como PDH, PDL, Apertura de Medianoche)?" },
    options: [
      { id: "a", text: { en: "They provide exact entry triggers so you can blind-buy or blind-sell them.", es: "Proporcionan desencadenantes de entrada exactos para que puedas comprar o vender a ciegas en ellos." }, isCorrect: false },
      { id: "b", text: { en: "They act as trailing stop-loss points.", es: "Actúan como puntos de trailing stop-loss." }, isCorrect: false },
      { id: "c", text: { en: "They provide CONTEXT (where price may react or draw to), not entries.", es: "Proporcionan CONTEXTO (dónde el precio puede reaccionar o ser atraído), no entradas." }, isCorrect: true },
      { id: "d", text: { en: "They tell you the volume profile of the day.", es: "Te dicen el perfil de volumen del día." }, isCorrect: false }
    ]
  },
  {
    id: "m17-q2",
    type: "multiple-choice",
    title: { en: "Previous Day High/Low", es: "Máximo/Mínimo del Día Anterior" },
    prompt: { en: "Why are the Previous Day High (PDH) and Previous Day Low (PDL) so important?", es: "¿Por qué son tan importantes el Máximo del Día Anterior (PDH) y el Mínimo del Día Anterior (PDL)?" },
    options: [
      { id: "a", text: { en: "They represent the highest concentration of retail volume.", es: "Representan la mayor concentración de volumen minorista." }, isCorrect: false },
      { id: "b", text: { en: "They act as major draws on liquidity where stop losses are concentrated.", es: "Actúan como principales atractores de liquidez donde se concentran los stop losses." }, isCorrect: true },
      { id: "c", text: { en: "They always mark the exact top and bottom of the current day.", es: "Siempre marcan el tope y el fondo exactos del día actual." }, isCorrect: false },
      { id: "d", text: { en: "They are the only places where Fair Value Gaps can form.", es: "Son los únicos lugares donde se pueden formar Fair Value Gaps." }, isCorrect: false }
    ]
  },
  {
    id: "m18-q1",
    type: "multiple-choice",
    title: { en: "Timeframe Alignment Rule", es: "Regla de Alineación de Marcos de Tiempo" },
    prompt: { en: "What is the core rule of Timeframe Alignment?", es: "¿Cuál es la regla fundamental de la Alineación de Marcos de Tiempo?" },
    options: [
      { id: "a", text: { en: "Look for direction on the higher timeframe, and precision/entry on the aligned lower timeframe.", es: "Buscar dirección en el marco de tiempo mayor, y precisión/entrada en el marco de tiempo menor alineado." }, isCorrect: true },
      { id: "b", text: { en: "Use only the 1-minute chart so you don't miss anything.", es: "Usar solo el gráfico de 1 minuto para no perderse nada." }, isCorrect: false },
      { id: "c", text: { en: "Trade the 4-hour chart but set stops using the weekly chart.", es: "Operar el gráfico de 4 horas pero colocar stops usando el gráfico semanal." }, isCorrect: false },
      { id: "d", text: { en: "Ignore the higher timeframe if the lower timeframe looks very bullish.", es: "Ignorar el marco de tiempo mayor si el marco de tiempo menor se ve muy alcista." }, isCorrect: false }
    ]
  },
  {
    id: "m18-q2",
    type: "multiple-choice",
    title: { en: "Trading Without Alignment", es: "Operando Sin Alineación" },
    prompt: { en: "What happens when you trade lower timeframes without higher timeframe alignment?", es: "¿Qué sucede cuando operas en marcos de tiempo menores sin alineación con los marcos de tiempo mayores?" },
    options: [
      { id: "a", text: { en: "You get more trades, so you make more money.", es: "Obtienes más operaciones, así que ganas más dinero." }, isCorrect: false },
      { id: "b", text: { en: "You get in earlier than everyone else.", es: "Entras antes que todos los demás." }, isCorrect: false },
      { id: "c", text: { en: "You take low-probability trades that get chopped up by higher timeframe structure.", es: "Tomas operaciones de baja probabilidad que son destrozadas por la estructura del marco de tiempo mayor." }, isCorrect: true },
      { id: "d", text: { en: "You increase the win rate.", es: "Aumentas la tasa de éxito." }, isCorrect: false }
    ]
  },
  {
    id: "m18-q3",
    type: "multiple-choice",
    title: { en: "Timeframe Alignment Pairs", es: "Pares de Alineación de Marcos de Tiempo" },
    prompt: { en: "Which of the following represents a correct ICT timeframe alignment for finding higher timeframe context and lower timeframe entries?", es: "¿Cuál de los siguientes representa una alineación correcta de marcos de tiempo de ICT para encontrar contexto en el marco mayor y entradas en el marco menor?" },
    options: [
      { id: "a", text: { en: "Monthly Context -> 1 Hour Structure -> 1 Min Entry", es: "Contexto Mensual -> Estructura 1 Hora -> Entrada 1 Min" }, isCorrect: false },
      { id: "b", text: { en: "Daily Context -> 4 Hour Structure -> 15 Min Entry", es: "Contexto Diario -> Estructura 4 Horas -> Entrada 15 Min" }, isCorrect: false },
      { id: "c", text: { en: "Weekly Context -> 4 Hour Structure -> 15 Min Entry", es: "Contexto Semanal -> Estructura 4 Horas -> Entrada 15 Min" }, isCorrect: true },
      { id: "d", text: { en: "4 Hour Context -> 15 Min Structure -> 1 Sec Entry", es: "Contexto 4 Horas -> Estructura 15 Min -> Entrada 1 Seg" }, isCorrect: false }
    ]
  },
  {
    id: "m18-chart-alignment",
    type: "chart",
    staticChart: true,
    title: { en: "Timeframe Alignment: Execution", es: "Alineación de Marcos de Tiempo: Ejecución" },
    prompt: { en: "The 4-Hour Context Chart (right) has tapped into a major Bullish FVG and formed a swing low. On the 15-Minute Execution Chart (left), click the specific candle that gives you the valid Entry Confirmation (the Bullish CISD that shifts delivery to the upside).", es: "El gráfico de Contexto de 4 Horas (derecha) ha tocado un FVG Alcista importante y formado un mínimo de swing. En el gráfico de Ejecución de 15 Minutos (izquierda), haz clic en la vela específica que te da la Confirmación de Entrada válida (el CISD Alcista que cambia la entrega al alza)." },
    successMessage: { en: "✅ Correct! This strong expansion candle on the 15M chart confirmed the shift in state of delivery, perfectly aligning with the higher timeframe 4H FVG tap.", es: "✅ ¡Correcto! Esta fuerte vela de expansión en el gráfico de 15M confirmó el cambio en el estado de entrega, alineándose perfectamente con el toque del FVG en el marco de 4H." },
    failureMessage: { en: "❌ Not quite. Remember to wait for a confirmed shift in market structure (CISD) on the lower timeframe after the higher timeframe level is tapped.", es: "❌ No del todo. Recuerda esperar un cambio confirmado en la estructura del mercado (CISD) en el marco de tiempo menor después de tocar el nivel del marco de tiempo mayor." },
    primaryChartTitle: { en: "15-Minute (Execution)", es: "15-Minutos (Ejecución)" },
    secondaryChartTitle: { en: "4-Hour (Context)", es: "4-Horas (Contexto)" },
    data: [
      { time: '2024-11-01', open: 3980, high: 3990, low: 3950, close: 3960 },
      { time: '2024-11-02', open: 3960, high: 3980, low: 3930, close: 3940 }, // Pullback Green
      { time: '2024-11-03', open: 3940, high: 3950, low: 3880, close: 3900 }, // Taps HTF level (3880)
      { time: '2024-11-04', open: 3900, high: 3920, low: 3880, close: 3910 },
      { time: '2024-11-05', open: 3910, high: 3940, low: 3890, close: 3930 }, 
      { time: '2024-11-06', open: 3930, high: 3970, low: 3920, close: 3960 }, // Breakout! Closes > 3940
      { time: '2024-11-07', open: 3960, high: 4000, low: 3950, close: 3990 },
      { time: '2024-11-08', open: 3990, high: 4050, low: 3980, close: 4040 }
    ],
    secondaryData: [
      { time: '2024-10-01', open: 4100, high: 4150, low: 4050, close: 4060 },
      { time: '2024-10-02', open: 4060, high: 4080, low: 3980, close: 4000 },
      { time: '2024-10-03', open: 4000, high: 4050, low: 3950, close: 3960 }, 
      { time: '2024-10-04', open: 3960, high: 3980, low: 3880, close: 3920 }, // Taps HTF level
      { time: '2024-10-05', open: 3920, high: 4000, low: 3900, close: 3980 }, // Rejects
      { time: '2024-10-06', open: 3980, high: 4080, low: 3960, close: 4060 }  // Expands
    ],
    targetZones: [
      {
        startTime: '2024-11-06',
        endTime: '2024-11-06',
        topPrice: 3970,
        bottomPrice: 3920,
        type: 'bullish',
        label: { en: 'LTF ENTRY', es: 'ENTRADA TEMP. MENOR' },
        labelPosition: 'top-left',
        extendRight: false,
        cisdLine: {
          time: '2024-11-03',
          price: 3940
        }
      }
    ]
  },
  {
    id: "m19-step1",
    type: "chart",
    staticChart: true,
    title: { en: "Step 1: Daily Bias", es: "Paso 1: Sesgo Diario" },
    prompt: { en: "Welcome to the Full Trading Plan Simulator. We start top-down. Look at the Daily chart below. The market has been consolidating. Click the massive expansion candle that clearly establishes our new BULLISH directional bias.", es: "Bienvenido al Simulador del Plan de Trading Completo. Empezamos de arriba hacia abajo. Mira el gráfico Diario a continuación. El mercado ha estado consolidando. Haz clic en la enorme vela de expansión que establece claramente nuestro nuevo sesgo direccional ALCISTA." },
    successMessage: { en: "✅ Correct! This strong green expansion candle sets the tone. Our intent is now clearly bullish. Proceed to Step 2.", es: "✅ ¡Correcto! Esta fuerte vela verde de expansión marca la pauta. Nuestra intención ahora es claramente alcista. Procede al Paso 2." },
    failureMessage: { en: "❌ That's not the candle that established the new bullish bias. Look for the massive green expansion candle that breaks out of the consolidation.", es: "❌ Esa no es la vela que estableció el nuevo sesgo alcista. Busca la enorme vela verde de expansión que rompe la consolidación." },
    primaryChartTitle: { en: "Daily (Context)", es: "Diario (Contexto)" },
    data: [
      { time: '2024-10-01', open: 15200, high: 15300, low: 15100, close: 15250 },
      { time: '2024-10-02', open: 15250, high: 15350, low: 15150, close: 15200 },
      { time: '2024-10-03', open: 15200, high: 15250, low: 15000, close: 15100 },
      { time: '2024-10-04', open: 15100, high: 15200, low: 15050, close: 15150 },
      { time: '2024-10-05', open: 15150, high: 15800, low: 15100, close: 15750 }, // BIAS CANDLE!
      { time: '2024-10-06', open: 15750, high: 15850, low: 15650, close: 15700 }, // Current day forming
    ],
    targetZones: [
      {
        startTime: '2024-10-05',
        endTime: '2024-10-05',
        topPrice: 15800,
        bottomPrice: 15100,
        type: 'bullish',
        label: { en: 'BIAS ESTABLISHED', es: 'SESGO ESTABLECIDO' },
        labelPosition: 'top-left',
        extendRight: false
      }
    ]
  },
  {
    id: "m19-step2",
    type: "chart",
    staticChart: true,
    title: { en: "Step 2: 4-Hour Confirmation", es: "Paso 2: Confirmación en 4-Horas" },
    prompt: { en: "With a daily bullish bias, we drop to the 4-Hour chart. We want to see a sweep of liquidity and a reversal to confirm the bias is being accepted. Click the candle that forms the reversal swing low.", es: "Con un sesgo alcista diario, bajamos al gráfico de 4 horas. Queremos ver un barrido de liquidez y una reversión para confirmar que se está aceptando el sesgo. Haz clic en la vela que forma el mínimo de swing de reversión." },
    successMessage: { en: "✅ Correct! This 4H candle sweeps a low and rejects powerfully, confirming the bullish bias is in play. Proceed to Step 3.", es: "✅ ¡Correcto! Esta vela de 4H barre un mínimo y rechaza con fuerza, confirmando que el sesgo alcista está en juego. Procede al Paso 3." },
    failureMessage: { en: "❌ Not quite. Look for the candle that forms the lowest point (the swing low) where the market sweeps liquidity and rejects.", es: "❌ No del todo. Busca la vela que forma el punto más bajo (el mínimo de swing) donde el mercado barre la liquidez y rechaza." },
    primaryChartTitle: { en: "4-Hour (Structure)", es: "4-Horas (Estructura)" },
    data: [
      { time: '2024-10-03 00:00', open: 15750, high: 15850, low: 15650, close: 15700 },
      { time: '2024-10-03 04:00', open: 15700, high: 15750, low: 15550, close: 15600 },
      { time: '2024-10-03 08:00', open: 15600, high: 15850, low: 15450, close: 15800 }, // REVERSAL LOW
      { time: '2024-10-03 12:00', open: 15800, high: 16000, low: 15750, close: 15950 },
    ],
    targetZones: [
      {
        startTime: '2024-10-03 08:00',
        endTime: '2024-10-03 08:00',
        topPrice: 15850,
        bottomPrice: 15450,
        type: 'bullish',
        label: { en: '4H REVERSAL LOW', es: 'MÍNIMO DE REVERSIÓN DE 4H' },
        labelPosition: 'bottom-right',
        extendRight: false
      }
    ]
  },
  {
    id: "m19-step3",
    type: "chart",
    staticChart: true,
    title: { en: "Step 3: Time Filter", es: "Paso 3: Filtro de Tiempo" },
    prompt: { en: "Now we drop to the 15-Minute chart. The golden rule is: No trades before the 10AM NY open! Click the exact 10:00 AM candle (the sweeping down-close candle that creates the low) to prove you know when to start looking for execution.", es: "Ahora bajamos al gráfico de 15 minutos. La regla de oro es: ¡No hay operaciones antes de la apertura de Nueva York a las 10 AM! Haz clic en la vela exacta de las 10:00 AM (la vela bajista de barrido que crea el mínimo) para demostrar que sabes cuándo empezar a buscar ejecución." },
    successMessage: { en: "✅ Correct! The 10:00 AM candle opens, sweeps the 9:30 AM liquidity noise, and sets the stage for the true move. Proceed to Step 4.", es: "✅ ¡Correcto! La vela de las 10:00 AM se abre, barre el ruido de liquidez de las 9:30 AM y prepara el escenario para el verdadero movimiento. Procede al Paso 4." },
    failureMessage: { en: "❌ You're clicking too early or too late! Look for the specific down-close candle that sweeps the low and traps early sellers.", es: "❌ ¡Estás haciendo clic demasiado pronto o demasiado tarde! Busca la vela bajista específica que barre el mínimo y atrapa a los vendedores tempranos." },
    primaryChartTitle: { en: "15-Minute (Time Filter)", es: "15-Minutos (Filtro de Tiempo)" },
    data: [
      { time: '2024-10-01 09:00', open: 15650, high: 15700, low: 15600, close: 15620 },
      { time: '2024-10-02 09:15', open: 15620, high: 15650, low: 15600, close: 15610 },
      { time: '2024-10-03 09:30', open: 15610, high: 15750, low: 15550, close: 15580 },
      { time: '2024-10-04 09:45', open: 15580, high: 15600, low: 15520, close: 15530 }, 
      { time: '2024-10-05 10:00', open: 15530, high: 15580, low: 15450, close: 15560 }, // 10:00 AM CANDLE (The sweep)
      { time: '2024-10-06 10:15', open: 15560, high: 15650, low: 15550, close: 15630 },
      { time: '2024-10-07 10:30', open: 15630, high: 15750, low: 15620, close: 15700 },
      { time: '2024-10-08 10:45', open: 15700, high: 15850, low: 15680, close: 15800 },
    ],
    targetZones: [
      {
        startTime: '2024-10-05 10:00',
        endTime: '2024-10-05 10:00',
        topPrice: 15580,
        bottomPrice: 15450,
        type: 'bullish',
        label: { en: '10:00 AM OPEN', es: 'APERTURA DE LAS 10:00 AM' },
        labelPosition: 'bottom-right',
        extendRight: false
      }
    ]
  },
  {
    id: "m19-step4",
    type: "chart",
    staticChart: true,
    title: { en: "Step 4: Execution", es: "Paso 4: Ejecución" },
    prompt: { en: "Final step! We are on the 5-Minute chart after 10AM. The market swept the low and broke structure (CISD confirmed). It has just formed a pristine Bullish Fair Value Gap (FVG). Click EXACTLY at the Consequent Encroachment (CE - 50% mark) of the FVG on the tapping candle to prove you know the optimal entry execution!", es: "¡Paso final! Estamos en el gráfico de 5 minutos después de las 10 AM. El mercado barrió el mínimo y rompió la estructura (CISD confirmado). Acaba de formar un Fair Value Gap (FVG) Alcista impecable. ¡Haz clic EXACTAMENTE en el Consequent Encroachment (CE - marca del 50%) del FVG en la vela que lo toca para demostrar que conoces la ejecución de entrada óptima!" },
    successMessage: { en: "✅ Correct! This is the perfect entry. You checked the daily bias, confirmed it on the 4H, waited for 10AM, and executed precisely at the 50% CE level of the 5M FVG. You have mastered the Full Trading Plan!", es: "✅ ¡Correcto! Esta es la entrada perfecta. Revisaste el sesgo diario, lo confirmaste en 4H, esperaste a las 10 AM y ejecutaste precisamente en el nivel CE del 50% del FVG de 5M. ¡Has dominado el Plan de Trading Completo!" },
    failureMessage: { en: "❌ You missed the optimal entry! You must click precisely at the 50% mark (Consequent Encroachment) of the Bullish FVG within the red tapping candle.", es: "❌ ¡Te perdiste la entrada óptima! Debes hacer clic precisamente en la marca del 50% (Consequent Encroachment) del FVG Alcista dentro de la vela roja que lo toca." },
    primaryChartTitle: { en: "5-Minute (Execution)", es: "5-Minutos (Ejecución)" },
    data: [
      { time: '2024-10-05 10:00', open: 15530, high: 15540, low: 15450, close: 15480 }, // Sweep
      { time: '2024-10-05 10:05', open: 15480, high: 15560, low: 15480, close: 15550 },
      { time: '2024-10-05 10:10', open: 15550, high: 15580, low: 15520, close: 15530 }, // Pullback
      { time: '2024-10-05 10:15', open: 15530, high: 15540, low: 15500, close: 15510 }, // Pullback (CANDLE 1 of FVG)
      { time: '2024-10-05 10:20', open: 15510, high: 15650, low: 15500, close: 15640 }, // EXPANSION (Creates FVG)
      { time: '2024-10-05 10:25', open: 15640, high: 15680, low: 15620, close: 15670 }, // CANDLE 3 of FVG
      { time: '2024-10-05 10:30', open: 15670, high: 15680, low: 15600, close: 15610 }, // TAPS FVG!
      { time: '2024-10-05 10:35', open: 15580, high: 15720, low: 15570, close: 15700 }, // Rips
      { time: '2024-10-05 10:40', open: 15700, high: 15800, low: 15680, close: 15780 }
    ],
    targetZones: [
      {
        startTime: '2024-10-05 10:30',
        endTime: '2024-10-05 10:30',
        topPrice: 15600,
        bottomPrice: 15560,
        type: 'bullish',
        label: { en: 'PERFECT ENTRY (CE)', es: 'ENTRADA PERFECTA (CE)' },
        labelPosition: 'bottom-right-far',
        extendRight: true
      },
      {
        startTime: '2024-10-05 10:15',
        endTime: '2024-10-05 10:25',
        topPrice: 15620,
        bottomPrice: 15540,
        type: 'ifvg',
        label: { en: 'Bullish FVG', es: 'FVG Alcista' },
        labelPosition: 'top-left',
        extendRight: true
      }
    ]
  },
  {
    id: "m20-q1",
    type: "multiple-choice",
    title: { en: "Model Requirements", es: "Requisitos del Modelo" },
    prompt: { en: "What is strictly required for BOTH execution models before entering a trade?", es: "¿Qué se requiere estrictamente para AMBOS modelos de ejecución antes de entrar en una operación?" },
    options: [
      { id: "a", text: { en: "A massive gap up at the open.", es: "Un gran gap al alza en la apertura." }, isCorrect: false },
      { id: "b", text: { en: "SMT Divergence confirmation (No SMT = No trade).", es: "Confirmación de Divergencia SMT (Sin SMT = No hay operación)." }, isCorrect: true },
      { id: "c", text: { en: "A moving average cross on the 15-minute chart.", es: "Un cruce de media móvil en el gráfico de 15 minutos." }, isCorrect: false },
      { id: "d", text: { en: "Price must be exactly at the Midnight Open.", es: "El precio debe estar exactamente en la Apertura de Medianoche." }, isCorrect: false }
    ]
  },
  {
    id: "m20-q2",
    type: "multiple-choice",
    title: { en: "Model 2 Strategy", es: "Estrategia del Modelo 2" },
    prompt: { en: "What makes Model 2 (The Forever Model) distinct?", es: "¿Qué hace distinto al Modelo 2 (El Modelo para Siempre)?" },
    options: [
      { id: "a", text: { en: "It is a breakout strategy that buys new highs.", es: "Es una estrategia de ruptura que compra nuevos máximos." }, isCorrect: false },
      { id: "b", text: { en: "It is a multi-step reversal entry from higher timeframe liquidity involving sweeps, SMT, and CISD.", es: "Es una entrada de reversión de múltiples pasos desde la liquidez de un marco de tiempo mayor que involucra barridos, SMT y CISD." }, isCorrect: true },
      { id: "c", text: { en: "It only works on Fridays.", es: "Solo funciona los viernes." }, isCorrect: false },
      { id: "d", text: { en: "It requires holding trades forever.", es: "Requiere mantener las operaciones para siempre." }, isCorrect: false }
    ]
  },
  {
    id: "m21-q1",
    type: "multiple-choice",
    title: { en: "Standard Deviation (STDv)", es: "Desviación Estándar (STDv)" },
    prompt: { en: "What does Standard Deviation (STDv) primarily measure in this strategy?", es: "¿Qué mide principalmente la Desviación Estándar (STDv) en esta estrategia?" },
    options: [
      { id: "a", text: { en: "The direction of the trend.", es: "La dirección de la tendencia." }, isCorrect: false },
      { id: "b", text: { en: "How far price has stretched from its average, indicating overextension.", es: "Cuánto se ha estirado el precio desde su promedio, indicando sobreextensión." }, isCorrect: true },
      { id: "c", text: { en: "The exact entry point for a trade.", es: "El punto exacto de entrada para una operación." }, isCorrect: false },
      { id: "d", text: { en: "How many trades you should take.", es: "Cuántas operaciones deberías tomar." }, isCorrect: false }
    ]
  },
  {
    id: "m21-q2",
    type: "multiple-choice",
    title: { en: "Using STDv", es: "Usando STDv" },
    prompt: { en: "How should you use STDv?", es: "¿Cómo deberías usar STDv?" },
    options: [
      { id: "a", text: { en: "To blindly pick tops and bottoms and trade against strong trends.", es: "Para elegir a ciegas topes y fondos y operar en contra de tendencias fuertes." }, isCorrect: false },
      { id: "b", text: { en: "As the only indicator you need for trading.", es: "Como el único indicador que necesitas para operar." }, isCorrect: false },
      { id: "c", text: { en: "To anticipate mean reversion and set logical profit targets, combined with structure and liquidity.", es: "Para anticipar la reversión a la media y establecer objetivos lógicos de ganancias, combinados con estructura y liquidez." }, isCorrect: true },
      { id: "d", text: { en: "To measure how long a trade will take.", es: "Para medir cuánto tiempo tomará una operación." }, isCorrect: false }
    ]
  },
  {
    id: "m15-chart-bullish-2",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bullish SMT (Complex)", es: "Encuentra la SMT Alcista (Compleja)" },
    prompt: { en: "This is a more complex chart. NQ just swept its old lows and made a LOWER LOW. However, ES did something different. Click on the candle where ES formed a Bullish SMT by failing to make a lower low.", es: "Este es un gráfico más complejo. NQ acaba de barrer sus antiguos mínimos y ha hecho un MÍNIMO MÁS BAJO. Sin embargo, ES hizo algo diferente. Haz clic en la vela donde ES formó una SMT Alcista al fallar en hacer un mínimo más bajo." },
    successMessage: { en: "✅ Correct! While NQ was dropping to a lower low, ES refused to go lower, creating a higher low. This Bullish SMT divergence signals hidden strength.", es: "✅ ¡Correcto! Mientras NQ caía a un mínimo más bajo, ES se negó a bajar más, creando un mínimo más alto. Esta divergencia SMT alcista señala fuerza oculta." },
    failureMessage: { en: "❌ Not quite. Look for the candle that created a HIGHER LOW when it was supposed to drop to a new low.", es: "❌ No del todo. Busca la vela que creó un MÍNIMO MÁS ALTO cuando se suponía que debía caer a un nuevo mínimo." },
    primaryChartTitle: { en: "ES (S&P 500)", es: "ES (S&P 500)" },
    secondaryChartTitle: { en: "NQ (Nasdaq)", es: "NQ (Nasdaq)" },
    data: [
      { time: '2024-06-01', open: 135, high: 140, low: 125, close: 130 },
      { time: '2024-06-02', open: 130, high: 132, low: 120, close: 122 },
      { time: '2024-06-03', open: 122, high: 125, low: 100, close: 105 },
      { time: '2024-06-04', open: 105, high: 115, low: 102, close: 112 },
      { time: '2024-06-05', open: 112, high: 125, low: 110, close: 122 },
      { time: '2024-06-06', open: 122, high: 135, low: 120, close: 130 },
      { time: '2024-06-07', open: 130, high: 132, low: 122, close: 125 },
      { time: '2024-06-08', open: 125, high: 128, low: 115, close: 118 },
      { time: '2024-06-09', open: 118, high: 120, low: 105, close: 110 },
      { time: '2024-06-10', open: 110, high: 130, low: 108, close: 128 },
      { time: '2024-06-11', open: 128, high: 145, low: 125, close: 140 },
      { time: '2024-06-12', open: 140, high: 155, low: 138, close: 152 },
      { time: '2024-06-13', open: 152, high: 165, low: 150, close: 160 },
      { time: '2024-06-14', open: 160, high: 175, low: 158, close: 172 },
      { time: '2024-06-15', open: 172, high: 185, low: 170, close: 180 }
    ],
    secondaryData: [
      { time: '2024-06-01', open: 13500, high: 14000, low: 12500, close: 13000 },
      { time: '2024-06-02', open: 13000, high: 13200, low: 12000, close: 12200 },
      { time: '2024-06-03', open: 12200, high: 12500, low: 10000, close: 10500 },
      { time: '2024-06-04', open: 10500, high: 11500, low: 10200, close: 11200 },
      { time: '2024-06-05', open: 11200, high: 12500, low: 11000, close: 12200 },
      { time: '2024-06-06', open: 12200, high: 13500, low: 12000, close: 13000 },
      { time: '2024-06-07', open: 13000, high: 13200, low: 12200, close: 12500 },
      { time: '2024-06-08', open: 12500, high: 12800, low: 11500, close: 11800 },
      { time: '2024-06-09', open: 11800, high: 12000, low: 9500, close: 10500 },
      { time: '2024-06-10', open: 10500, high: 13000, low: 10200, close: 12800 },
      { time: '2024-06-11', open: 12800, high: 14500, low: 12500, close: 14000 },
      { time: '2024-06-12', open: 14000, high: 15500, low: 13800, close: 15200 },
      { time: '2024-06-13', open: 15200, high: 16500, low: 15000, close: 16000 },
      { time: '2024-06-14', open: 16000, high: 17500, low: 15800, close: 17200 },
      { time: '2024-06-15', open: 17200, high: 18500, low: 17000, close: 18000 }
    ],
    targetZones: [
      {
        startTime: '2024-06-09',
        endTime: '2024-06-09',
        topPrice: 120,
        bottomPrice: 105,
        type: 'bullish',
        label: { en: 'BULLISH SMT', es: 'SMT ALCISTA' },
        extendRight: false,
        smtLine: {
          labelPosition: 'left',
          start: { time: '2024-06-03', price: 100 },
          end: { time: '2024-06-09', price: 105 },
          secondaryStart: { time: '2024-06-03', price: 10000 },
          secondaryEnd: { time: '2024-06-09', price: 9500 }
        }
      }
    ]
  },
  {
    id: "m15-chart-bearish-2",
    type: "chart",
    staticChart: true,
    title: { en: "Find the Bearish SMT (Complex)", es: "Encuentra la SMT Bajista (Compleja)" },
    prompt: { en: "This is the NQ chart. ES just pushed up and made a HIGHER HIGH. However, NQ did something different. Click on the candle where NQ formed a Bearish SMT by failing to make a higher high.", es: "Este es el gráfico de NQ. ES acaba de subir y ha hecho un MÁXIMO MÁS ALTO. Sin embargo, NQ hizo algo diferente. Haz clic en la vela donde NQ formó una SMT Bajista al fallar en hacer un máximo más alto." },
    successMessage: { en: "✅ Correct! While ES was pushing to new highs, NQ stalled out and created a lower high. This Bearish SMT divergence signals hidden weakness.", es: "✅ ¡Correcto! Mientras ES subía a nuevos máximos, NQ se estancó y creó un máximo más bajo. Esta divergencia SMT bajista señala debilidad oculta." },
    failureMessage: { en: "❌ Not quite. Look for the candle that created a LOWER HIGH when it was supposed to push to a new high.", es: "❌ No del todo. Busca la vela que creó un MÁXIMO MÁS BAJO cuando se suponía que debía subir a un nuevo máximo." },
    primaryChartTitle: { en: "NQ (Nasdaq)", es: "NQ (Nasdaq)" },
    secondaryChartTitle: { en: "ES (S&P 500)", es: "ES (S&P 500)" },
    data: [
      { time: '2024-07-01', open: 15400, high: 15550, low: 15300, close: 15500 },
      { time: '2024-07-02', open: 15500, high: 15700, low: 15450, close: 15650 },
      { time: '2024-07-03', open: 15650, high: 16000, low: 15600, close: 15900 },
      { time: '2024-07-04', open: 15900, high: 15950, low: 15600, close: 15650 },
      { time: '2024-07-05', open: 15650, high: 15700, low: 15400, close: 15450 },
      { time: '2024-07-06', open: 15450, high: 15500, low: 15200, close: 15250 },
      { time: '2024-07-07', open: 15250, high: 15400, low: 15200, close: 15350 },
      { time: '2024-07-08', open: 15350, high: 15600, low: 15300, close: 15550 },
      { time: '2024-07-09', open: 15550, high: 15850, low: 15500, close: 15750 },
      { time: '2024-07-10', open: 15750, high: 15800, low: 15400, close: 15450 },
      { time: '2024-07-11', open: 15450, high: 15500, low: 14800, close: 14900 },
      { time: '2024-07-12', open: 14900, high: 15000, low: 14500, close: 14600 },
      { time: '2024-07-13', open: 14600, high: 14750, low: 14500, close: 14650 },
      { time: '2024-07-14', open: 14650, high: 14700, low: 14400, close: 14450 },
      { time: '2024-07-15', open: 14450, high: 14500, low: 14100, close: 14200 }
    ],
    secondaryData: [
      { time: '2024-07-01', open: 154, high: 155.5, low: 153, close: 155 },
      { time: '2024-07-02', open: 155, high: 157, low: 154.5, close: 156.5 },
      { time: '2024-07-03', open: 156.5, high: 160, low: 156, close: 159 },
      { time: '2024-07-04', open: 159, high: 159.5, low: 156, close: 156.5 },
      { time: '2024-07-05', open: 156.5, high: 157, low: 154, close: 154.5 },
      { time: '2024-07-06', open: 154.5, high: 155, low: 152, close: 152.5 },
      { time: '2024-07-07', open: 152.5, high: 154, low: 152, close: 153.5 },
      { time: '2024-07-08', open: 153.5, high: 156, low: 153, close: 155.5 },
      { time: '2024-07-09', open: 155.5, high: 162, low: 155, close: 161 },
      { time: '2024-07-10', open: 161, high: 161.5, low: 154, close: 154.5 },
      { time: '2024-07-11', open: 154.5, high: 155, low: 148, close: 149 },
      { time: '2024-07-12', open: 149, high: 150, low: 145, close: 146 },
      { time: '2024-07-13', open: 146, high: 147.5, low: 145, close: 146.5 },
      { time: '2024-07-14', open: 146.5, high: 147, low: 144, close: 144.5 },
      { time: '2024-07-15', open: 144.5, high: 145, low: 141, close: 142 }
    ],
    targetZones: [
      {
        startTime: '2024-07-09',
        endTime: '2024-07-09',
        topPrice: 15850,
        bottomPrice: 15500,
        type: 'bearish',
        label: { en: 'BEARISH SMT', es: 'SMT BAJISTA' },
        extendRight: false,
        smtLine: {
          labelPosition: 'left',
          start: { time: '2024-07-03', price: 16000 },
          end: { time: '2024-07-09', price: 15850 },
          secondaryStart: { time: '2024-07-03', price: 160 },
          secondaryEnd: { time: '2024-07-09', price: 162 }
        }
      }
    ]
  }
];
