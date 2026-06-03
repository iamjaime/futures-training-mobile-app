export const modules = [
  {
    id: 1,
    title: { en: "What Are Futures?", es: "¿Qué son los futuros?" },
    icon: "📊",
    category: "Foundations",
    color: "accent",
    estimatedTime: "5 min",
    simulatorIds: ['m1-q1', 'm1-q2', 'm1-q3', 'm1-q4', 'm1-q5'],
    content: {
      headline: { en: "Trading Price Movement, Not Assets", es: "Operar movimientos de precios, no activos" },
      summary: { en: "Futures are contracts that let you trade price direction — not ownership. Whether the market goes up or down, there's always an opportunity.", es: "Los futuros son contratos que te permiten operar la dirección del precio, no la propiedad. Ya sea que el mercado suba o baje, siempre hay una oportunidad." },
      keyPoints: [
        {
          title: { en: "Contracts, Not Ownership", es: "Contratos, no propiedad" },
          body: { en: "Futures contracts allow traders to buy or sell an asset at a future date for a set price. You are NOT buying stocks — you are trading price movement.", es: "Los contratos de futuros permiten a los operadores comprar o vender un activo en una fecha futura a un precio establecido. NO estás comprando acciones, estás operando el movimiento del precio." },
        },
        {
          title: { en: "Profit in Any Direction", es: "Ganancias en cualquier dirección" },
          body: { en: "You are trading the agreement on where price will move, not the asset itself. This allows traders to profit whether the market goes up or down.", es: "Estás operando el acuerdo sobre hacia dónde se moverá el precio, no el activo en sí. Esto permite a los operadores beneficiarse ya sea que el mercado suba o baje." },
        },
        {
          title: { en: "Points & Ticks", es: "Puntos y Ticks" },
          body: { en: "Futures move in standardized increments. A point is a full unit of price movement. A tick is the smallest possible movement within a point. Each contract has a set dollar value per tick.", es: "Los futuros se mueven en incrementos estandarizados. Un punto es una unidad completa de movimiento de precios. Un tick es el movimiento más pequeño posible dentro de un punto. Cada contrato tiene un valor en dólares establecido por tick." },
        },
        {
          title: { en: "Popular Markets", es: "Mercados Populares" },
          body: { en: "S&P 500 (ES / MES) and Nasdaq (NQ / MNQ) are the most widely traded futures markets, known for high liquidity, leverage, and transparency.", es: "El S&P 500 (ES / MES) y el Nasdaq (NQ / MNQ) son los mercados de futuros más operados, conocidos por su alta liquidez, apalancamiento y transparencia." },
        },
      ],
      callout: {
        type: "info",
        label: { en: "Key Concept", es: "Concepto Clave" },
        text: { en: "If price moves from 15,000 to 15,001 — that is 1 point, made up of multiple ticks. Your P&L is determined by how many ticks price moves while you're in the trade.", es: "Si el precio se mueve de 15,000 a 15,001, eso es 1 punto, compuesto por múltiples ticks. Tus ganancias y pérdidas (P&L) están determinadas por cuántos ticks se mueve el precio mientras estás en la operación." },
      },
    },
  },
  {
    id: 2,
    title: { en: "How Futures Work", es: "Cómo funcionan los futuros" },
    icon: "⚙️",
    category: "Foundations",
    color: "accent",
    estimatedTime: "5 min",
    simulatorIds: ['m2-q1', 'm2-q2', 'm2-q3', 'm2-q4', 'm2-q5'],
    content: {
      headline: { en: "Long, Short, and Margin", es: "Largo, Corto y Margen" },
      summary: { en: "Futures let you profit in either direction. Going long profits from rising prices; going short profits from falling prices. Margin lets you control large positions with less capital.", es: "Los futuros te permiten obtener ganancias en cualquier dirección. Ir en largo obtiene ganancias de los precios al alza; ir en corto obtiene ganancias de los precios a la baja. El margen te permite controlar posiciones grandes con menos capital." },
      keyPoints: [
        {
          title: { en: "Going Long", es: "Ir en Largo (Compra)" },
          body: { en: "Going long means you expect price to go UP. You profit as price rises above your entry.", es: "Ir en largo significa que esperas que el precio SUBA. Ganas dinero a medida que el precio sube por encima de tu entrada." },
        },
        {
          title: { en: "Going Short", es: "Ir en Corto (Venta)" },
          body: { en: "Going short means you expect price to go DOWN. You profit as price falls below your entry.", es: "Ir en corto significa que esperas que el precio BAJE. Ganas dinero a medida que el precio cae por debajo de tu entrada." },
        },
        {
          title: { en: "Margin (Not a Fee)", es: "Margen (No es una tarifa)" },
          body: { en: "Margin is a small amount of capital required to control a larger position. It is NOT a fee — it is a performance bond that allows you to enter and hold a trade.", es: "El margen es una pequeña cantidad de capital requerida para controlar una posición mayor. NO es una tarifa, es un depósito de garantía que te permite entrar y mantener una operación." },
        },
        {
          title: { en: "Execution & Focus", es: "Ejecución y Enfoque" },
          body: { en: "Futures trades execute instantly, can be entered/exited anytime during market hours, and don't require owning the asset. Focus on price action, risk management, and execution.", es: "Las operaciones de futuros se ejecutan instantáneamente, se puede entrar/salir en cualquier momento durante las horas de mercado y no requieren poseer el activo. Concéntrate en la acción del precio, la gestión de riesgos y la ejecución." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Pro Tip", es: "Consejo Pro" },
        text: { en: "Your profit or loss is calculated by how many ticks price moves while you are in the trade — not by ownership of the underlying asset.", es: "Tu ganancia o pérdida se calcula por cuántos ticks se mueve el precio mientras estás en la operación, no por la propiedad del activo subyacente." },
      },
    },
  },
  {
    id: 3,
    title: { en: "Trading Sessions", es: "Sesiones de Trading" },
    icon: "🕐",
    category: "Foundations",
    color: "gold",
    estimatedTime: "5 min",
    simulatorIds: ['m3-q1', 'm3-q2', 'm3-q3', 'm3-q4', 'm3-q5'],
    content: {
      headline: { en: "The Right Time Matters More Than the Right Trade", es: "El momento adecuado importa más que la operación adecuada" },
      summary: { en: "Futures trade nearly 24 hours a day, but not all hours are equal. Understanding sessions helps you trade when institutions are active and avoid low-probability times.", es: "Los futuros se operan casi las 24 horas del día, pero no todas las horas son iguales. Entender las sesiones te ayuda a operar cuando las instituciones están activas y a evitar momentos de baja probabilidad." },
      keyPoints: [
        {
          title: { en: "Asian Session", es: "Sesión Asiática" },
          body: { en: "Typically slower with smaller price movements. Useful for setting up ranges and liquidity levels. This is a data-gathering session, not a trading session.", es: "Típicamente más lenta con movimientos de precios más pequeños. Útil para establecer rangos y niveles de liquidez. Esta es una sesión de recopilación de datos, no una sesión para operar." },
        },
        {
          title: { en: "London Session", es: "Sesión de Londres" },
          body: { en: "Increased volume and volatility. Often creates key highs and lows that price reacts to later. Watch for liquidity sweeps during this window.", es: "Aumento de volumen y volatilidad. A menudo crea máximos y mínimos clave a los que el precio reacciona más tarde. Busca barridos de liquidez durante esta ventana." },
        },
        {
          title: { en: "New York Session", es: "Sesión de Nueva York" },
          body: { en: "The most active session. This is when major moves, breakouts, and reversals often occur. This is the primary trading window.", es: "La sesión más activa. Aquí es cuando suelen ocurrir los movimientos importantes, rompimientos y reversiones. Esta es la ventana principal de trading." },
        },
        {
          title: { en: "Why Sessions Matter", es: "Por qué importan las sesiones" },
          body: { en: "Avoid low-probability times. Trade when volume is highest. Identify when smart money is active. Improve timing and consistency.", es: "Evita los momentos de baja probabilidad. Opera cuando el volumen es más alto. Identifica cuándo está activo el dinero inteligente. Mejora el momento de entrada y la consistencia." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Key Rule", es: "Regla Clave" },
        text: { en: "Trading is not about being in the market all day — it's about being in the market at the RIGHT time.", es: "Hacer trading no se trata de estar en el mercado todo el día, se trata de estar en el mercado en el momento ADECUADO." },
      },
    },
  },
  {
    id: 4,
    title: { en: "Candlesticks", es: "Velas Japonesas" },
    icon: "🕯️",
    category: "Price Action",
    color: "emerald",
    estimatedTime: "8 min",
    simulatorIds: ['m4-q1', 'm4-q2', 'm4-q3', 'm4-q4', 'm4-q5'],
    content: {
      headline: { en: "Wicks vs Bodies — Reading the Market's Language", es: "Mechas vs Cuerpos — Leyendo el lenguaje del mercado" },
      summary: { en: "Every candlestick tells a story about buyer and seller strength. Mastering candle anatomy is the foundation of reading any chart.", es: "Cada vela cuenta una historia sobre la fuerza del comprador y el vendedor. Dominar la anatomía de la vela es la base para leer cualquier gráfico." },
      keyPoints: [
        {
          title: { en: "The Body", es: "El Cuerpo" },
          body: { en: "The body shows the range between the open and close price. A larger body = strong momentum. A smaller body = indecision or balance.", es: "El cuerpo muestra el rango entre el precio de apertura y el de cierre. Un cuerpo más grande = impulso fuerte. Un cuerpo más pequeño = indecisión o equilibrio." },
        },
        {
          title: { en: "The Wicks (Shadows)", es: "Las Mechas (Sombras)" },
          body: { en: "Wicks show how far price traveled above or below the open/close. Upper wicks = price rejected higher. Lower wicks = price rejected lower.", es: "Las mechas muestran qué tan lejos llegó el precio por encima o por debajo de la apertura/cierre. Mechas superiores = el precio fue rechazado al alza. Mechas inferiores = el precio fue rechazado a la baja." },
        },
        {
          title: { en: "What They Tell You", es: "Lo que te dicen" },
          body: { en: "Wicks represent rejections. Bodies represent control and direction. Together, they reveal who is winning — buyers or sellers.", es: "Las mechas representan rechazos. Los cuerpos representan control y dirección. Juntos, revelan quién está ganando: compradores o vendedores." },
        },
        {
          title: { en: "Practical Application", es: "Aplicación Práctica" },
          body: { en: "Use candles to: read buyer vs seller strength, identify rejection and momentum, avoid false breakouts, and make better entry and stop decisions.", es: "Usa las velas para: leer la fuerza entre compradores y vendedores, identificar el rechazo y el impulso, evitar falsos rompimientos, y tomar mejores decisiones de entrada y stop." },
        },
      ],
      callout: {
        type: "info",
        label: { en: "Insight", es: "Perspectiva" },
        text: { en: "Candlesticks are the foundation of price action — once you understand them, the chart starts to make sense.", es: "Las velas japonesas son la base de la acción del precio: una vez que las entiendes, el gráfico comienza a tener sentido." },
      },
    },
  },
  {
    id: 5,
    title: { en: "The 3 Candle Types", es: "Los 3 Tipos de Velas" },
    icon: "🕯️",
    category: "Price Action",
    color: "emerald",
    estimatedTime: "8 min",
    simulatorIds: ['m5-q1', 'm5-chart-expansion', 'm5-q2', 'm5-chart-consolidation', 'm5-chart-reversal'],
    content: {
      headline: { en: "Every Market Move Is Built From 3 Candle Types", es: "Cada movimiento del mercado está construido por 3 tipos de velas" },
      summary: { en: "Instead of memorizing 100 candle patterns, master these 3. Every move in the market is built from these candle types.", es: "En lugar de memorizar 100 patrones de velas, domina estos 3. Cada movimiento en el mercado está construido a partir de estos tipos de velas." },
      keyPoints: [
        {
          title: { en: "Reversal Candles", es: "Velas de Reversión" },
          body: { en: "Signal a potential change in direction. Show strong rejection through long wicks or a shift in control between buyers and sellers. Often appear at key levels like highs, lows, or liquidity zones.", es: "Señalan un cambio potencial de dirección. Muestran un fuerte rechazo a través de mechas largas o un cambio de control entre compradores y vendedores. A menudo aparecen en niveles clave como máximos, mínimos o zonas de liquidez." },
        },
        {
          title: { en: "Expansion Candles", es: "Velas de Expansión" },
          body: { en: "Show strong momentum and commitment in one direction. Large bodies with little to no wick, indicating aggressive buying or selling. Often occur after consolidation or liquidity is taken.", es: "Muestran un fuerte impulso y compromiso en una dirección. Cuerpos grandes con poca o ninguna mecha, indicando compras o ventas agresivas. A menudo ocurren después de una consolidación o de tomar liquidez." },
        },
        {
          title: { en: "Consolidation Candles", es: "Velas de Consolidación" },
          body: { en: "Represent balance and indecision in the market. Small bodies and overlapping price action. Often appear BEFORE a large move — they signal the market is building liquidity.", es: "Representan equilibrio e indecisión en el mercado. Cuerpos pequeños y acción del precio superpuesta. A menudo aparecen ANTES de un movimiento grande: señalan que el mercado está construyendo liquidez." },
        },
        {
          title: { en: "Why Only 3?", es: "¿Por qué solo 3?" },
          body: { en: "Every price move in history is made from these three types. Learn to identify them and price action becomes simple.", es: "Cada movimiento de precio en la historia está hecho de estos tres tipos. Aprende a identificarlos y la acción del precio se volverá simple." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Simplification", es: "Simplificación" },
        text: { en: "You don't need to memorize dozens of patterns. Just learn to identify: Is this candle showing reversal, expansion, or consolidation? That's it.", es: "No necesitas memorizar docenas de patrones. Solo aprende a identificar: ¿Esta vela muestra reversión, expansión o consolidación? Eso es todo." },
      },
    },
  },
  {
    id: 6,
    title: { en: "Market Structure", es: "Estructura del Mercado" },
    icon: "📈",
    category: "Price Action",
    color: "accent",
    estimatedTime: "8 min",
    simulatorIds: ['m6-q1', 'm6-chart-range', 'm6-q2', 'm6-chart-trend'],
    content: {
      headline: { en: "Forget \"Higher Highs\" and \"Higher Lows\" — Focus on Trend, Range & Liquidity", es: "Olvida los \"Altos Más Altos\" y \"Bajos Más Altos\" — Enfócate en Tendencia, Rango y Liquidez" },
      summary: { en: "Traditional structure (higher highs/lows) is subjective and unreliable. Instead, focus on three objective concepts that explain WHY price moves.", es: "La estructura tradicional (altos/bajos más altos) es subjetiva y poco confiable. En su lugar, enfócate en tres conceptos objetivos que explican POR QUÉ se mueve el precio." },
      keyPoints: [
        {
          title: { en: "The Problem With Higher Highs & Higher Lows (HH/HL)", es: "El problema con los Altos y Bajos Más Altos (HH/HL)" },
          body: { en: "Two traders can look at the same chart and disagree on where a high or low starts, which swing matters, or whether structure is broken. This subjectivity causes missed trades and confusion.", es: "Dos traders pueden mirar el mismo gráfico y no estar de acuerdo sobre dónde comienza un alto o bajo, qué swing importa o si la estructura se ha roto. Esta subjetividad causa operaciones perdidas y confusión." },
        },
        {
          title: { en: "Trend", es: "Tendencia" },
          body: { en: "Identifying whether price is generally moving up, down, or sideways over time. Simple, directional context.", es: "Identificar si el precio generalmente se mueve hacia arriba, hacia abajo o lateralmente con el tiempo. Contexto direccional simple." },
        },
        {
          title: { en: "Range", es: "Rango" },
          body: { en: "Recognizing when price is consolidating between clear highs and lows where liquidity builds. Ranges contain the setups.", es: "Reconocer cuándo el precio se está consolidando entre altos y bajos claros donde se acumula la liquidez. Los rangos contienen las configuraciones." },
        },
        {
          title: { en: "Liquidity", es: "Liquidez" },
          body: { en: "Understanding where stop losses are likely resting and where price is incentivized to move. Markets move to SEEK liquidity — this explains WHY price moves when it does.", es: "Entender dónde es probable que descansen los stop losses y hacia dónde tiene incentivos para moverse el precio. Los mercados se mueven para BUSCAR liquidez, esto explica POR QUÉ el precio se mueve cuando lo hace." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Core Truth", es: "Verdad Fundamental" },
        text: { en: "Markets do not move simply because structure breaks — they move to seek liquidity. Trend and range give context, but liquidity explains WHY price moves.", es: "Los mercados no se mueven simplemente porque la estructura se rompe; se mueven para buscar liquidez. La tendencia y el rango dan contexto, pero la liquidez explica POR QUÉ se mueve el precio." },
      },
    },
  },
  {
    id: 7,
    title: { en: "Liquidity", es: "Liquidez" },
    icon: "💧",
    category: "Smart Money Concepts",
    color: "gold",
    estimatedTime: "10 min",
    simulatorIds: ['m7-q1', 'm7-chart-lrl', 'm7-q2', 'm7-chart-hrl'],
    content: {
      headline: { en: "Low Resistance vs High Resistance Liquidity", es: "Liquidez de Baja Resistencia vs Alta Resistencia" },
      summary: { en: "Liquidity is where orders are resting — stop losses, breakout entries, institutional positions. Price is drawn to liquidity because that's where transactions execute.", es: "La liquidez es donde descansan las órdenes: stop losses, entradas de rompimiento, posiciones institucionales. El precio se siente atraído por la liquidez porque ahí es donde se ejecutan las transacciones." },
      keyPoints: [
        {
          title: { en: "Low Resistance Liquidity", es: "Liquidez de Baja Resistencia" },
          body: { en: "Forms when price creates a failure swing — previous swing highs or lows are left unswept. Stops are clearly visible, little opposing interest exists, price has unfinished business. Associated with fast, clean moves and expansion candles.", es: "Se forma cuando el precio crea un swing fallido: los altos o bajos anteriores quedan sin barrer. Los stops son claramente visibles, existe poco interés opuesto, el precio tiene asuntos pendientes. Asociada con movimientos rápidos y limpios y velas de expansión." },
        },
        {
          title: { en: "High Resistance Liquidity", es: "Liquidez de Alta Resistencia" },
          body: { en: "Forms when price sweeps a prior high or low and then fails to continue, resulting in a reversal. Stop losses and breakout orders were taken. Smart money used that liquidity to enter. Price now faces strong opposing interest.", es: "Se forma cuando el precio barre un alto o bajo previo y luego no logra continuar, lo que resulta en una reversión. Se tomaron los stop losses y las órdenes de rompimiento. El dinero inteligente usó esa liquidez para entrar. El precio ahora enfrenta un fuerte interés opuesto." },
        },
        {
          title: { en: "Why It Matters", es: "Por Qué Importa" },
          body: { en: "Low resistance = price moves quickly toward the level. High resistance = price likely to reverse after the level is taken. Identifying which type you're trading determines your strategy.", es: "Baja resistencia = el precio se mueve rápidamente hacia el nivel. Alta resistencia = es probable que el precio se revierta después de tomar el nivel. Identificar qué tipo estás operando determina tu estrategia." },
        },
        {
          title: { en: "High Resistance Signs", es: "Señales de Alta Resistencia" },
          body: { en: "Sharp rejections, long wicks, reversal candles, distribution or accumulation zones — all signal that liquidity has been consumed.", es: "Rechazos agudos, mechas largas, velas de reversión, zonas de distribución o acumulación: todo indica que la liquidez ha sido consumida." },
        },
      ],
      callout: {
        type: "info",
        label: { en: "Key Difference", es: "Diferencia Clave" },
        text: { en: "Not all liquidity behaves the same. The key difference is whether that liquidity is low resistance (fast move toward it) or high resistance (reversal after it's taken).", es: "No toda la liquidez se comporta igual. La diferencia clave es si esa liquidez es de baja resistencia (movimiento rápido hacia ella) o de alta resistencia (reversión después de tomarla)." },
      },
    },
  },
  {
    id: 8,
    title: { en: "Fair Value Gaps (FVG)", es: "Brechas de Valor Razonable (FVG)" },
    icon: "⚖️",
    category: "Smart Money Concepts",
    color: "accent",
    estimatedTime: "8 min",
    simulatorIds: ['fvg-basics-01', 'fvg-bullish-01', 'fvg-ifvg-01'],
    content: {
      headline: { en: "Imbalances That Price Wants to Fill", es: "Desequilibrios que el precio quiere llenar" },
      summary: { en: "A Fair Value Gap is a price imbalance created when the market moves aggressively, leaving a gap between buyers and sellers. Price is drawn back to these zones.", es: "Un Fair Value Gap es un desequilibrio de precios creado cuando el mercado se mueve agresivamente, dejando una brecha entre compradores y vendedores. El precio se siente atraído de nuevo a estas zonas." },
      keyPoints: [
        {
          title: { en: "How to Identify an FVG", es: "Cómo identificar un FVG" },
          body: { en: "Look for three consecutive candles where: the middle candle shows strong expansion, and the wicks of the first and third candle DO NOT overlap. The space between them is the FVG.", es: "Busca tres velas consecutivas donde: la vela central muestre una fuerte expansión y las mechas de la primera y tercera vela NO se superpongan. El espacio entre ellas es el FVG." },
        },
        {
          title: { en: "Consequent Encroachment (CE)", es: "Invasión Consecuente (CE)" },
          body: { en: "The CE is the 50% midpoint of the FVG. This is the highest-probability execution zone within the gap. Entering at CE reduces stop size and improves risk-to-reward.", es: "El CE es el punto medio del 50% del FVG. Esta es la zona de ejecución de mayor probabilidad dentro de la brecha. Entrar en el CE reduce el tamaño del stop y mejora la relación riesgo-beneficio." },
        },
        {
          title: { en: "Why Trade From CE", es: "Por qué operar desde el CE" },
          body: { en: "Entering at CE: reduces stop size, improves risk-to-reward, avoids early entries at the edge of the FVG, and filters weak reactions. Most failed FVG trades occur from entries too early or too shallow.", es: "Entrar en el CE: reduce el tamaño del stop, mejora el riesgo-beneficio, evita entradas tempranas en el borde del FVG y filtra reacciones débiles. La mayoría de las operaciones fallidas de FVG ocurren por entradas demasiado tempranas o demasiado superficiales." },
        },
        {
          title: { en: "Inverse FVG (iFVG)", es: "FVG Inverso (iFVG)" },
          body: { en: "When a previously respected FVG fails and price trades THROUGH it, the FVG becomes an iFVG — a liquidity-based reversal zone. The zone flips from support to resistance (or vice versa), signaling a shift in order flow.", es: "Cuando un FVG previamente respetado falla y el precio opera A TRAVÉS de él, el FVG se convierte en un iFVG, una zona de reversión basada en liquidez. La zona cambia de soporte a resistencia (o viceversa), señalando un cambio en el flujo de órdenes." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Pro Tip", es: "Consejo Pro" },
        text: { en: "Don't enter at the edge of an FVG — wait for price to reach the CE (50% midpoint). This one adjustment dramatically improves your win rate and risk management.", es: "No entres en el borde de un FVG: espera a que el precio alcance el CE (punto medio del 50%). Este único ajuste mejora drásticamente tu tasa de ganancias y la gestión de riesgos." },
      },
    },
  },
  {
    id: 9,
    title: { en: "Internal vs External Liquidity", es: "Liquidez Interna vs Externa" },
    icon: "🎯",
    category: "Smart Money Concepts",
    color: "gold",
    estimatedTime: "10 min",
    simulatorIds: ['m8-q1', 'm8-chart-internal', 'm8-q2', 'm8-chart-external'],
    content: {
      headline: { en: "The Engine and the Target", es: "El Motor y el Objetivo" },
      summary: { en: "Understanding where liquidity lives within and outside a price structure is how you predict the direction and magnitude of moves.", es: "Entender dónde vive la liquidez dentro y fuera de una estructura de precios es cómo predices la dirección y la magnitud de los movimientos." },
      keyPoints: [
        {
          title: { en: "External Liquidity (The Target)", es: "Liquidez Externa (El Objetivo)" },
          body: { en: "Found OUTSIDE the current range. Forms at major swing highs/lows, range highs/lows, and previous session highs/lows. This is where stop losses concentrate, breakout traders enter, and institutions take profit or reverse.", es: "Se encuentra FUERA del rango actual. Se forma en los principales altos/bajos de swing, altos/bajos de rango y altos/bajos de sesiones anteriores. Aquí es donde se concentran los stop losses, entran los operadores de rompimiento y las instituciones toman ganancias o revierten." },
        },
        {
          title: { en: "Internal Liquidity (The Engine)", es: "Liquidez Interna (El Motor)" },
          body: { en: "Exists WITHIN the current price range. Most commonly found in Fair Value Gaps (FVGs). Used to facilitate price movement, create pullbacks within a trend, and offer re-entry zones for institutions.", es: "Existe DENTRO del rango de precios actual. Se encuentra más comúnmente en las Brechas de Valor Razonable (FVGs). Se utiliza para facilitar el movimiento de precios, crear retrocesos dentro de una tendencia y ofrecer zonas de reentrada para las instituciones." },
        },
        {
          title: { en: "The Sequence", es: "La Secuencia" },
          body: { en: "Price retraces into internal liquidity (FVG) → uses that reaction to gain balance → expands toward external liquidity → reacts after external liquidity is taken.", es: "El precio retrocede a la liquidez interna (FVG) → usa esa reacción para ganar equilibrio → se expande hacia la liquidez externa → reacciona después de que se toma la liquidez externa." },
        },
        {
          title: { en: "Simple Summary", es: "Resumen Simple" },
          body: { en: "External liquidity is the TARGET. Internal liquidity is the ENGINE that gets price there. Price often retraces into internal liquidity BEFORE continuing toward an external target.", es: "La liquidez externa es el OBJETIVO. La liquidez interna es el MOTOR que lleva al precio allí. El precio a menudo retrocede a la liquidez interna ANTES de continuar hacia un objetivo externo." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Insight", es: "Perspectiva" },
        text: { en: "When you can identify where internal and external liquidity lives, you can anticipate WHERE price is going and HOW it plans to get there.", es: "Cuando puedes identificar dónde vive la liquidez interna y externa, puedes anticipar HACIA DÓNDE va el precio y CÓMO planea llegar allí." },
      },
    },
  },
  {
    id: 10,
    title: { en: "Order Blocks", es: "Bloques de Órdenes" },
    icon: "🧱",
    category: "Smart Money Concepts",
    color: "rose",
    estimatedTime: "8 min",
    simulatorIds: ['m10-q1', 'm10-chart-bullish', 'm10-q2', 'm10-chart-bearish'],
    content: {
      headline: { en: "Footprints of Smart Money", es: "Huellas del Dinero Inteligente" },
      summary: { en: "An Order Block is the final area of consolidation before a strong expansion move. It's where institutions placed large orders before price moved aggressively.", es: "Un Order Block es el área final de consolidación antes de un fuerte movimiento de expansión. Es donde las instituciones colocaron grandes órdenes antes de que el precio se moviera agresivamente." },
      keyPoints: [
        {
          title: { en: "What Makes an Order Block", es: "Qué hace un Order Block" },
          body: { en: "Order blocks form when: price pauses or consolidates, institutions accumulate or distribute positions, and a strong displacement move follows. These are not random — they're institutional footprints.", es: "Los Order Blocks se forman cuando: el precio hace una pausa o se consolida, las instituciones acumulan o distribuyen posiciones y sigue un fuerte movimiento de desplazamiento. Estos no son aleatorios, son huellas institucionales." },
        },
        {
          title: { en: "Bullish Order Block", es: "Order Block Alcista" },
          body: { en: "The last DOWN candle before a strong BULLISH move. This is where buyers accumulated. Price tends to return to this zone and continue higher.", es: "La última vela BAJISTA antes de un fuerte movimiento ALCISTA. Aquí es donde los compradores acumularon. El precio tiende a volver a esta zona y seguir subiendo." },
        },
        {
          title: { en: "Bearish Order Block", es: "Order Block Bajista" },
          body: { en: "The last UP candle before a strong BEARISH move. This is where sellers distributed. Price tends to return to this zone and continue lower.", es: "La última vela ALCISTA antes de un fuerte movimiento BAJISTA. Aquí es donde los vendedores distribuyeron. El precio tiende a volver a esta zona y seguir bajando." },
        },
        {
          title: { en: "Valid Entry Locations", es: "Ubicaciones de Entrada Válidas" },
          body: { en: "1) The Open of the Order Block Candle — most aggressive entry.\n2) 50% of the Order Block (Consequent Encroachment) — most consistent, commonly used entry.\n\nNever take random entries inside the block.", es: "1) La apertura de la vela del Order Block: entrada más agresiva.\n2) El 50% del Order Block (Invasión Consecuente): entrada más consistente y de uso común.\n\nNunca tomes entradas aleatorias dentro del bloque." },
        },
      ],
      callout: {
        type: "info",
        label: { en: "Remember", es: "Recuerda" },
        text: { en: "Order blocks are not random zones — they are footprints of smart money. When price returns to them, institutions defend their positions.", es: "Los Order Blocks no son zonas aleatorias, son huellas de dinero inteligente. Cuando el precio regresa a ellos, las instituciones defienden sus posiciones." },
      },
    },
  },
  {
    id: 11,
    title: { en: "Premium & Discount", es: "Prima y Descuento (Premium/Discount)" },
    icon: "💰",
    category: "Smart Money Concepts",
    color: "gold",
    estimatedTime: "6 min",
    simulatorIds: ['m11-q1', 'm11-chart-premium', 'm11-q2', 'm11-chart-discount'],
    content: {
      headline: { en: "Where Is Price Favorably Positioned?", es: "¿Dónde está favorablemente posicionado el precio?" },
      summary: { en: "Premium and discount define where price is cheap or expensive within a range. Smart money buys at discount and sells at premium — and so should you.", es: "Premium y discount (prima y descuento) definen dónde el precio es barato o caro dentro de un rango. El dinero inteligente compra en descuento y vende con prima, y tú también deberías hacerlo." },
      keyPoints: [
        {
          title: { en: "Defining the Range", es: "Definiendo el Rango" },
          body: { en: "Any range can be used: swing high to swing low, session high to session low, or clear external liquidity high and low. The midpoint (equilibrium) separates premium from discount.", es: "Se puede usar cualquier rango: alto de oscilación (swing high) a bajo de oscilación (swing low), alto de sesión a bajo de sesión, o altos y bajos claros de liquidez externa. El punto medio (equilibrio) separa la prima del descuento." },
        },
        {
          title: { en: "Premium Zone", es: "Zona Premium (Prima)" },
          body: { en: "Above the 50% midpoint of the range. Price is 'expensive.' In bearish scenarios, look for sells in the premium zone. Institutions distribute (sell) at premium.", es: "Por encima del punto medio del 50% del rango. El precio es 'caro'. En escenarios bajistas, busca ventas en la zona premium. Las instituciones distribuyen (venden) en zona premium." },
        },
        {
          title: { en: "Discount Zone", es: "Zona Discount (Descuento)" },
          body: { en: "Below the 50% midpoint of the range. Price is 'cheap.' In bullish scenarios, look for buys in the discount zone. Institutions accumulate (buy) at discount.", es: "Por debajo del punto medio del 50% del rango. El precio es 'barato'. En escenarios alcistas, busca compras en la zona de descuento. Las instituciones acumulan (compran) en zona de descuento." },
        },
        {
          title: { en: "OTE (Optimal Trade Entry)", es: "OTE (Entrada Óptima de Trading)" },
          body: { en: "The OTE zone is 61.8%–79% retracement. This is the highest-probability entry area within premium/discount. It's based on Fibonacci — but only used with location and confluence, not randomly.", es: "La zona OTE es el retroceso del 61.8% al 79%. Esta es el área de entrada de mayor probabilidad dentro del premium/descuento. Se basa en Fibonacci, pero solo se usa con ubicación y confluencia, no al azar." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Golden Rule", es: "Regla de Oro" },
        text: { en: "Never buy in premium and never sell in discount — unless you have very strong confluence. Location is everything in smart money trading.", es: "Nunca compres en premium y nunca vendas en descuento, a menos que tengas una confluencia muy fuerte. La ubicación lo es todo en el comercio con dinero inteligente." },
      },
    },
  },
  {
    id: 12,
    title: { en: "Breaker & Rejection Blocks", es: "Bloques de Rompimiento (Breaker) y de Rechazo" },
    icon: "🔄",
    category: "Smart Money Concepts",
    color: "rose",
    estimatedTime: "8 min",
    simulatorIds: ['m12-q1', 'm12-chart-breaker', 'm12-q2', 'm12-chart-rejection'],
    content: {
      headline: { en: "When Order Blocks Fail — They Flip", es: "Cuando los Order Blocks fallan, se invierten" },
      summary: { en: "When an order block is broken with displacement, it doesn't disappear — it flips. The same zone that was support becomes resistance, and vice versa.", es: "Cuando un bloque de órdenes se rompe con desplazamiento, no desaparece: se invierte. La misma zona que era soporte se convierte en resistencia, y viceversa." },
      keyPoints: [
        {
          title: { en: "Breaker Block Formation", es: "Formación de Breaker Block" },
          body: { en: "A valid order block is created → price returns → instead of respecting it, price breaks through with strength → the failed order block becomes a breaker block. This signals institutions have repositioned.", es: "Se crea un Order Block válido → el precio regresa → en lugar de respetarlo, el precio se abre paso con fuerza → el Order Block fallido se convierte en un Breaker Block. Esto indica que las instituciones se han reposicionado." },
        },
        {
          title: { en: "Breaker Block Meaning", es: "Significado del Breaker Block" },
          body: { en: "A breaker block signals a shift in market control. The zone flips from support to resistance (or resistance to support). It's now a high-probability reversal zone.", es: "Un breaker block señala un cambio en el control del mercado. La zona cambia de soporte a resistencia (o de resistencia a soporte). Ahora es una zona de reversión de alta probabilidad." },
        },
        {
          title: { en: "Rejection Blocks", es: "Bloques de Rechazo (Rejection Blocks)" },
          body: { en: "A rejection block is a precise execution zone created by a WICK rejection at a key level. It marks where the market attempted to break through a level but was immediately rejected. Rejection blocks are WICKS, not bodies.", es: "Un rejection block es una zona de ejecución precisa creada por el rechazo de una MECHA en un nivel clave. Marca dónde el mercado intentó atravesar un nivel pero fue rechazado inmediatamente. Los bloques de rechazo son MECHAS, no cuerpos." },
        },
        {
          title: { en: "Rejection Block Entries", es: "Entradas en Rejection Block" },
          body: { en: "1) Midpoint of the wick — 50% level, high probability. 2) OTE of the wick — 61.8%–79% of the wick — most precise entries with the smallest stop.", es: "1) Punto medio de la mecha: nivel del 50%, alta probabilidad. 2) OTE de la mecha: 61.8% al 79% de la mecha: las entradas más precisas con el stop más pequeño." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Advantage", es: "Ventaja" },
        text: { en: "Breakers and rejection blocks are some of the highest-probability setups because they occur at areas where price has already shown clear intent.", es: "Los breakers y los bloques de rechazo son algunas de las configuraciones de mayor probabilidad porque ocurren en áreas donde el precio ya ha mostrado una clara intención." },
      },
    },
  },
  {
    id: 13,
    title: { en: "Daily Bias", es: "Sesgo Diario" },
    icon: "🧭",
    category: "Planning & Execution",
    color: "emerald",
    estimatedTime: "10 min",
    simulatorIds: ['m13-q1', 'm13-chart-expansion', 'm13-q2', 'm13-chart-reversal'],
    content: {
      headline: { en: "What Is Price Most Likely Trying to Do Today?", es: "¿Qué es lo más probable que el precio intente hacer hoy?" },
      summary: { en: "Daily bias is your directional expectation for the trading day. It keeps you aligned with higher-timeframe intent instead of reacting to every short-term move.", es: "El sesgo diario es tu expectativa direccional para el día de negociación. Te mantiene alineado con la intención del marco de tiempo superior en lugar de reaccionar a cada movimiento a corto plazo." },
      keyPoints: [
        {
          title: { en: "How Daily Bias Is Formed", es: "Cómo se forma el sesgo diario" },
          body: { en: "Built using CONTEXT, not indicators. Analyze: higher-timeframe liquidity (daily & 4H), previous day high and low, current range location (premium or discount), unfinished liquidity, and overall market condition.", es: "Construido usando CONTEXTO, no indicadores. Analiza: la liquidez en el marco temporal superior (diario y 4H), el máximo y mínimo del día anterior, la ubicación del rango actual (premium o descuento), la liquidez no consumida y la condición general del mercado." },
        },
        {
          title: { en: "Reversal Candles → Possible Bias Shift", es: "Velas de reversión → Posible cambio de sesgo" },
          body: { en: "Reversal candles suggest a potential change in direction. Often appear after liquidity is taken. Show strong rejection through wicks. When they form at premium or discount, daily bias may be shifting.", es: "Las velas de reversión sugieren un posible cambio de dirección. A menudo aparecen después de tomar liquidez. Muestran un fuerte rechazo a través de las mechas. Cuando se forman en premium o descuento, el sesgo diario podría estar cambiando." },
        },
        {
          title: { en: "Expansion Candles → Bias Confirmation", es: "Velas de expansión → Confirmación de sesgo" },
          body: { en: "Expansion candles confirm directional intent. Large bodies, little wick, strong momentum. Multiple expansion candles in one direction usually confirm the daily bias.", es: "Las velas de expansión confirman la intención direccional. Cuerpos grandes, poca mecha, impulso fuerte. Múltiples velas de expansión en una dirección generalmente confirman el sesgo diario." },
        },
        {
          title: { en: "Consolidation Candles → Wait", es: "Velas de consolidación → Esperar" },
          body: { en: "Small bodies, overlapping price — bias is NOT yet clear. When the market is consolidating, wait for expansion before committing to a direction.", es: "Cuerpos pequeños, precios superpuestos: el sesgo AÚN NO está claro. Cuando el mercado se está consolidando, espera la expansión antes de comprometerte con una dirección." },
        },
      ],
      callout: {
        type: "info",
        label: { en: "Crucial Question", es: "Pregunta Crucial" },
        text: { en: "Daily bias answers one question: What is price most likely trying to do today? Without this, you're just guessing.", es: "El sesgo diario responde a una pregunta: ¿qué es lo más probable que el precio intente hacer hoy? Sin esto, solo estás adivinando." },
      },
    },
  },
  {
    id: 14,
    title: { en: "4-Hour Profiles", es: "Perfiles de 4 Horas" },
    icon: "📋",
    category: "Planning & Execution",
    color: "emerald",
    estimatedTime: "10 min",
    simulatorIds: ['m14-q1', 'm14-chart-6am', 'm14-q2', 'm14-chart-10am'],
    content: {
      headline: { en: "Confirming Bias Through 4-Hour Structure", es: "Confirmando el sesgo a través de la estructura de 4 horas" },
      summary: { en: "The 4-hour timeframe confirms daily bias by showing how price behaves within a larger institutional profile. Three recurring profiles set up the day's major moves.", es: "El marco temporal de 4 horas confirma el sesgo diario al mostrar cómo se comporta el precio dentro de un perfil institucional más amplio. Tres perfiles recurrentes configuran los movimientos principales del día." },
      keyPoints: [
        {
          title: { en: "Profile 1: 10PM & 2AM Reversals", es: "Perfil 1: Reversiones de 10 PM y 2 AM" },
          body: { en: "A reversal forms on the 10PM (Asia) or 2AM (London) 4-hour candle. The subsequent profiles continue in the same direction. This profile often sets up strong NY session continuation.", es: "Se forma una reversión en la vela de 4 horas de las 10 PM (Asia) o 2 AM (Londres). Los perfiles posteriores continúan en la misma dirección. Este perfil a menudo configura una fuerte continuación en la sesión de NY." },
        },
        {
          title: { en: "Profile 2: 6AM Reversal", es: "Perfil 2: Reversión de 6 AM" },
          body: { en: "Price remains balanced early. A reversal forms on the 6AM 4-hour candle. The 10AM and 2PM profiles continue the move. This frequently produces mid-day trend days.", es: "El precio se mantiene equilibrado al principio. Se forma una reversión en la vela de 4 horas de las 6 AM. Los perfiles de las 10 AM y 2 PM continúan el movimiento. Esto produce frecuentemente días de tendencia al mediodía." },
        },
        {
          title: { en: "Profile 3: 10AM Reversal", es: "Perfil 3: Reversión de 10 AM" },
          body: { en: "Early sessions are choppy or consolidating. A reversal forms on the 10AM 4-hour candle. The 2PM profile delivers the continuation. Often results in late-day directional moves.", es: "Las primeras sesiones son erráticas o se consolidan. Se forma una reversión en la vela de 4 horas de las 10 AM. El perfil de las 2 PM ofrece la continuación. A menudo resulta en movimientos direccionales al final del día." },
        },
        {
          title: { en: "Daily + 4H Must Align", es: "Diario + 4H Deben Alinear" },
          body: { en: "If daily bias and 4-hour profile do not align → NO TRADE. Both must confirm the same direction before any execution is considered.", es: "Si el sesgo diario y el perfil de 4 horas no se alinean → NO SE OPERA. Ambos deben confirmar la misma dirección antes de considerar cualquier ejecución." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Pro Tip", es: "Consejo Pro" },
        text: { en: "Instead of focusing on individual candles, analyze 4-hour profiles to see whether the market is accumulating, expanding, or reversing.", es: "En lugar de enfocarte en velas individuales, analiza los perfiles de 4 horas para ver si el mercado está acumulando, expandiéndose o revirtiéndose." },
      },
    },
  },
  {
    id: 15,
    title: { en: "SMT Divergence", es: "Divergencia SMT" },
    icon: "🔀",
    category: "Planning & Execution",
    color: "accent",
    estimatedTime: "10 min",
    simulatorIds: ['m15-q1', 'm15-chart-bullish', 'm15-q2', 'm15-chart-bearish', 'm15-chart-bullish-2', 'm15-chart-bearish-2'],
    content: {
      headline: { en: "When Correlated Markets Disagree", es: "Cuando los mercados correlacionados no están de acuerdo" },
      summary: { en: "SMT Divergence (Smart Money Technique) occurs when two correlated markets fail to confirm each other's price movement. This signals weakness and potential reversals.", es: "La Divergencia SMT (Técnica del Dinero Inteligente) ocurre cuando dos mercados correlacionados no logran confirmar el movimiento del precio del otro. Esto señala debilidad y posibles reversiones." },
      keyPoints: [
        {
          title: { en: "Correlated Markets", es: "Mercados Correlacionados" },
          body: { en: "Compare: ES vs NQ, ES vs YM, NQ vs YM. If you trade Gold, compare Gold vs Silver. These markets should move together — when they don't, it's a signal.", es: "Compara: ES vs NQ, ES vs YM, NQ vs YM. Si operas con oro, compara Oro vs Plata. Estos mercados deberían moverse juntos: cuando no lo hacen, es una señal." },
        },
        {
          title: { en: "Bullish SMT", es: "SMT Alcista" },
          body: { en: "One market makes a LOWER LOW while the correlated market fails to make a lower low. Suggests selling pressure is weakening. Often appears near discount, sell-side liquidity, FVGs or order blocks.", es: "Un mercado hace un BAJO MÁS BAJO mientras el mercado correlacionado no logra hacer un bajo más bajo. Sugiere que la presión de venta se está debilitando. A menudo aparece cerca de un descuento, liquidez del lado de las ventas, FVGs o bloques de órdenes." },
        },
        {
          title: { en: "Bearish SMT", es: "SMT Bajista" },
          body: { en: "One market makes a HIGHER HIGH while the correlated market fails to make a higher high. Suggests buying pressure is weakening. Often appears near premium, buy-side liquidity, or prior highs.", es: "Un mercado hace un ALTO MÁS ALTO mientras que el mercado correlacionado no logra hacer un alto más alto. Sugiere que la presión de compra se está debilitando. A menudo aparece cerca de la prima, la liquidez del lado de compra o máximos anteriores." },
        },
        {
          title: { en: "SMT FVG Fills", es: "Rellenos FVG SMT" },
          body: { en: "When one index fills a Fair Value Gap while the correlated index does NOT fill the same FVG — this lack of symmetry signals inefficient participation and a potential shift in order flow.", es: "Cuando un índice llena un Fair Value Gap mientras el índice correlacionado NO llena el mismo FVG: esta falta de simetría señala una participación ineficiente y un cambio potencial en el flujo de órdenes." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Crucial Rule", es: "Regla Crucial" },
        text: { en: "SMT divergence is required for BOTH execution models. No SMT = No trade. It's the confirmation that institutions are repositioning.", es: "La divergencia SMT es requerida para AMBOS modelos de ejecución. Sin SMT = No hay operación. Es la confirmación de que las instituciones se están reposicionando." },
      },
    },
  },
  {
    id: 16,
    title: { en: "CISD & Protected Swings", es: "CISD y Swings Protegidos" },
    icon: "🔐",
    category: "Planning & Execution",
    color: "gold",
    estimatedTime: "8 min",
    simulatorIds: ['m16-q1', 'm16-chart-bullish', 'm16-q2', 'm16-chart-bearish'],
    content: {
      headline: { en: "Confirming Market Shifts", es: "Confirmando Cambios de Mercado" },
      summary: { en: "CISD (Change In State of Delivery) confirms whether the market is truly transitioning from one condition to another. Protected swings tell you what level must hold for the trend to continue.", es: "El CISD (Cambio en el Estado de Entrega) confirma si el mercado realmente está pasando de una condición a otra. Los swings protegidos te indican qué nivel debe mantenerse para que la tendencia continúe." },
      keyPoints: [
        {
          title: { en: "What Is CISD?", es: "¿Qué es CISD?" },
          body: { en: "CISD answers: Did price truly shift behavior, or was it just a reaction? It confirms whether SMT divergence or expansion is actually being accepted by price.", es: "El CISD responde: ¿El precio realmente cambió su comportamiento o fue solo una reacción? Confirma si la divergencia o expansión del SMT realmente está siendo aceptada por el precio." },
        },
        {
          title: { en: "Using CISD", es: "Usando CISD" },
          body: { en: "A protected swing or daily wick is confirmed when price attempts to trade through a level and FAILS, followed by a CISD. Allow a candle to close below or above the opening price of the CISD before acting.", es: "Un swing protegido o mecha diaria se confirma cuando el precio intenta negociar a través de un nivel y FALLA, seguido de un CISD. Permite que una vela cierre por debajo o por encima del precio de apertura del CISD antes de actuar." },
        },
        {
          title: { en: "Protected Swings", es: "Swings Protegidos" },
          body: { en: "A protected swing is a high or low you expect to hold if the current trend continues. Bullish: expect a recent low to remain intact while price trends higher. Bearish: expect a recent high to remain intact while price trends lower.", es: "Un swing protegido es un máximo o mínimo que esperas que se mantenga si la tendencia actual continúa. Alcista: se espera que un mínimo reciente permanezca intacto mientras el precio sube. Bajista: se espera que un máximo reciente permanezca intacto mientras el precio baja." },
        },
        {
          title: { en: "Two Types of Protected Swings", es: "Dos Tipos de Swings Protegidos" },
          body: { en: "1.) Created from Fair Value Gaps — price taps into an FVG and is defended.\n2.) Created from sweeping highs and lows — price sweeps liquidity and reverses, protecting the new level.", es: "1) Creado a partir de Brechas de Valor Razonable: el precio toca un FVG y es defendido.\n2) Creado al barrer máximos y mínimos: el precio barre la liquidez y se revierte, protegiendo el nuevo nivel." },
        },
      ],
      callout: {
        type: "info",
        label: { en: "Essential", es: "Esencial" },
        text: { en: "CISD is the difference between a reaction and a reversal. Without it, you can't confirm that a shift has truly occurred.", es: "CISD es la diferencia entre una reacción y una reversión. Sin él, no puedes confirmar que realmente ha ocurrido un cambio." },
      },
    },
  },
  {
    id: 17,
    title: { en: "Key Levels", es: "Niveles Clave" },
    icon: "🏁",
    category: "Planning & Execution",
    color: "accent",
    estimatedTime: "12 min",
    simulatorIds: ['m17-q1', 'm17-q2'],
    content: {
      headline: { en: "Time-Based Levels Institutions Use", es: "Niveles basados en el tiempo que usan las instituciones" },
      summary: { en: "Key levels are areas where price is most likely to react. They're based on time, liquidity, and institutional behavior — not random support/resistance lines.", es: "Los niveles clave son áreas donde es más probable que reaccione el precio. Se basan en el tiempo, la liquidez y el comportamiento institucional, no en líneas aleatorias de soporte/resistencia." },
      keyPoints: [
        {
          title: { en: "Midnight Open", es: "Apertura de Medianoche" },
          body: { en: "Defines the start of the new trading day. Often acts as an intraday magnet or pivot. Many intraday moves are relative to this level.", es: "Define el inicio del nuevo día de negociación. A menudo actúa como un imán o pivote intradía. Muchos movimientos intradía son relativos a este nivel." },
        },
        {
          title: { en: "Weekly Opening Price", es: "Precio de Apertura Semanal" },
          body: { en: "Establishes the weekly bias. Frequently acts as support or resistance throughout the week. A key level for higher-timeframe direction.", es: "Establece el sesgo semanal. Frecuentemente actúa como soporte o resistencia a lo largo de la semana. Un nivel clave para la dirección de marco de tiempo superior." },
        },
        {
          title: { en: "Monthly Opening Price", es: "Precio de Apertura Mensual" },
          body: { en: "Represents higher-timeframe equilibrium. Often influences larger directional moves. Institutions reference this for longer-term positioning.", es: "Representa el equilibrio del marco temporal superior. A menudo influye en movimientos direccionales más grandes. Las instituciones lo consultan para un posicionamiento a más largo plazo." },
        },
        {
          title: { en: "Previous Day High (PDH)", es: "Máximo del Día Anterior (PDH)" },
          body: { en: "The absolute highest price of the previous trading day. Acts as a major draw on liquidity (buy stops) and a critical level for breakout or reversal.", es: "El precio máximo absoluto del día de negociación anterior. Actúa como un gran atractivo de liquidez (buy stops) y un nivel crítico para el rompimiento o la reversión." },
        },
        {
          title: { en: "Previous Day Low (PDL)", es: "Mínimo del Día Anterior (PDL)" },
          body: { en: "The absolute lowest price of the previous trading day. Acts as a major draw on liquidity (sell stops) where price often sweeps before rallying.", es: "El precio mínimo absoluto del día de negociación anterior. Actúa como un gran atractivo de liquidez (sell stops) donde el precio a menudo barre antes de repuntar." },
        },
        {
          title: { en: "Previous Week High (PWH)", es: "Máximo de la Semana Anterior (PWH)" },
          body: { en: "The highest price reached in the prior week. Represents significant external liquidity and is often targeted during trending conditions.", es: "El precio más alto alcanzado en la semana anterior. Representa una liquidez externa significativa y a menudo se busca durante condiciones de tendencia." },
        },
        {
          title: { en: "Previous Week Low (PWL)", es: "Mínimo de la Semana Anterior (PWL)" },
          body: { en: "The lowest price reached in the prior week. Once swept, it can provide a massive structural shift and start a new weekly trend.", es: "El precio más bajo alcanzado en la semana anterior. Una vez barrido, puede provocar un cambio estructural masivo e iniciar una nueva tendencia semanal." },
        },
        {
          title: { en: "Asia High", es: "Máximo de Asia" },
          body: { en: "The high established during the Asian trading session. Frequently swept during London or New York sessions to accumulate liquidity.", es: "El máximo establecido durante la sesión asiática. Frecuentemente barrido durante las sesiones de Londres o Nueva York para acumular liquidez." },
        },
        {
          title: { en: "Asia Low", es: "Mínimo de Asia" },
          body: { en: "The low established during the Asian trading session. Often acts as the low of the day if swept during the London open.", es: "El mínimo establecido durante la sesión asiática. A menudo actúa como el mínimo del día si es barrido en la apertura de Londres." },
        },
        {
          title: { en: "London High", es: "Máximo de Londres" },
          body: { en: "The highest price achieved during the London session. Often serves as a major reversal point or target for the New York session.", es: "El precio más alto alcanzado durante la sesión de Londres. A menudo sirve como un punto importante de reversión o como objetivo para la sesión de Nueva York." },
        },
        {
          title: { en: "London Low", es: "Mínimo de Londres" },
          body: { en: "The lowest price achieved during the London session. Very commonly marks the absolute low of the day in a bullish profile.", es: "El precio más bajo alcanzado durante la sesión de Londres. Es muy común que marque el mínimo absoluto del día en un perfil alcista." },
        },
        {
          title: { en: "NYAM High", es: "Máximo NYAM" },
          body: { en: "The high formed during the New York morning session (typically before noon). A key reference point for the afternoon (PM) session.", es: "El máximo formado durante la sesión de la mañana en Nueva York (típicamente antes del mediodía). Un punto de referencia clave para la sesión de la tarde (PM)." },
        },
        {
          title: { en: "NYAM Low", es: "Mínimo NYAM" },
          body: { en: "The low formed during the New York morning session. Often used as a target or support level during afternoon trading.", es: "El mínimo formado durante la sesión de la mañana de Nueva York. A menudo se utiliza como nivel objetivo o de soporte durante las operaciones de la tarde." },
        },
        {
          title: { en: "Initial Balance (IB) High", es: "Máximo del Balance Inicial (IB High)" },
          body: { en: "The highest price established within the first hour of regular trading hours (RTH). Breaking this level often dictates trend days.", es: "El precio más alto establecido en la primera hora del horario regular de operaciones (RTH). Romper este nivel a menudo dicta los días de tendencia." },
        },
        {
          title: { en: "Initial Balance (IB) Low", es: "Mínimo del Balance Inicial (IB Low)" },
          body: { en: "The lowest price established within the first hour of regular trading hours (RTH). Acts as strong support or a breakdown trigger.", es: "El precio más bajo establecido dentro de la primera hora de operaciones regulares (RTH). Actúa como un soporte fuerte o un desencadenante de caída." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Context", es: "Contexto" },
        text: { en: "Key levels provide CONTEXT, not entries. They tell you WHERE price may react — your execution models tell you HOW to enter.", es: "Los niveles clave brindan CONTEXTO, no entradas. Te dicen DÓNDE el precio puede reaccionar: tus modelos de ejecución te dicen CÓMO entrar." },
      },
    },
  },
  {
    id: 18,
    title: { en: "Timeframe Alignment", es: "Alineación de Marcos Temporales" },
    icon: "🗺️",
    category: "Execution",
    color: "emerald",
    estimatedTime: "6 min",
    simulatorIds: ['m18-q1', 'm18-q2', 'm18-q3', 'm18-chart-alignment'],
    content: {
      headline: { en: "Higher Timeframe Direction, Lower Timeframe Entry", es: "Dirección de marco de tiempo superior, entrada de marco de tiempo inferior" },
      summary: { en: "Timeframe alignment means executing entries only when two specific timeframes agree. Direction from the higher timeframe, entry from the aligned lower timeframe.", es: "La alineación de marcos de tiempo significa ejecutar entradas solo cuando dos marcos de tiempo específicos coinciden. Dirección del marco de tiempo superior, entrada del marco de tiempo inferior alineado." },
      keyPoints: [
        {
          title: { en: "The Core Rule", es: "La Regla Principal" },
          body: { en: "You always: identify key areas on the higher timeframe → drop to the aligned lower timeframe → look for confirmation and entry.", es: "Tú siempre: identificas áreas clave en el marco temporal superior → pasas al marco temporal inferior alineado → buscas confirmación y entrada." },
        },
        {
          title: { en: "Alignment Pairs", es: "Pares de Alineación" },
          body: { en: "A successful trading setup requires alignment between your higher timeframe (HTF) context and lower timeframe (LTF) execution.", es: "Una configuración comercial exitosa requiere alineación entre tu contexto de marco de tiempo superior (HTF) y la ejecución de marco de tiempo inferior (LTF)." },
        },
        {
          title: { en: "Why This Matters", es: "Por Qué Esto Importa" },
          body: { en: "Trading from lower timeframes without higher timeframe alignment results in low-probability trades. The higher timeframe provides context; the lower provides precision.", es: "Operar desde marcos temporales más bajos sin alineación con el marco temporal superior da como resultado operaciones de baja probabilidad. El marco temporal superior proporciona contexto; el inferior proporciona precisión." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Important", es: "Importante" },
        text: { en: "Never trade a lower timeframe without higher timeframe alignment. This single rule eliminates the majority of low-probability trades.", es: "Nunca operes en un marco de tiempo inferior sin la alineación del marco de tiempo superior. Esta simple regla elimina la mayoría de las operaciones de baja probabilidad." },
      },
    },
  },
  {
    id: 19,
    title: { en: "The Full Trading Plan", es: "El Plan de Trading Completo" },
    icon: "📝",
    category: "Execution",
    color: "gold",
    estimatedTime: "15 min",
    simulatorIds: ['m19-step1', 'm19-step2', 'm19-step3', 'm19-step4'],
    preserveSimulatorOrder: true,
    content: {
      headline: { en: "Step-by-Step Execution Framework", es: "Marco de Ejecución Paso a Paso" },
      summary: { en: "This is the complete top-down trading plan — from daily bias to execution. Every step must be satisfied before a trade is taken.", es: "Este es el plan de operaciones completo de arriba a abajo: desde el sesgo diario hasta la ejecución. Se deben cumplir todos los pasos antes de realizar una operación." },
      keyPoints: [
        {
          title: { en: "Step 1 — Daily Timeframe: Establish Bias", es: "Paso 1 — Marco Temporal Diario: Establecer Sesgo" },
          body: { en: "Start with the daily candle and identify which of the three candle types printed most recently. Reversal = possible bias shift. Expansion = bias continuation. Consolidation = no clear bias yet. The daily candle tells you INTENT, not entries.", es: "Comienza con la vela diaria e identifica cuál de los tres tipos de velas se imprimió más recientemente. Reversión = posible cambio de sesgo. Expansión = continuación del sesgo. Consolidación = aún no hay un sesgo claro. La vela diaria te indica INTENCIÓN, no entradas." },
        },
        {
          title: { en: "Step 2 — 4-Hour Timeframe: Confirm Bias", es: "Paso 2 — Marco Temporal de 4 Horas: Confirmar Sesgo" },
          body: { en: "Move to 4H to confirm whether the daily bias is being accepted. Identify which 4H profile is playing out: 2AM reversal, 6AM reversal, or 10AM reversal. If daily bias and 4H profile don't align → NO TRADE.", es: "Pasa a 4H para confirmar si se está aceptando el sesgo diario. Identifica qué perfil de 4H se está desarrollando: reversión a las 2 AM, reversión a las 6 AM o reversión a las 10 AM. Si el sesgo diario y el perfil de 4H no se alinean → NO SE OPERA." },
        },
        {
          title: { en: "Step 3 — Time Filter: Wait for 10AM Open", es: "Paso 3 — Filtro de Tiempo: Esperar a la apertura de las 10 AM" },
          body: { en: "No trades before 10AM NY time. The 10AM open confirms whether bias is continuing or the market is transitioning. This avoids fake moves and early liquidity noise.", es: "No se opera antes de las 10 a.m. hora de NY. La apertura de las 10 AM confirma si el sesgo continúa o si el mercado está en transición. Esto evita movimientos falsos y ruido de liquidez temprana." },
        },
        {
          title: { en: "Step 4 — Execution", es: "Paso 4 — Ejecución" },
          body: { en: "Both models require SMT confirmation. No SMT = no trade. SMT can form between NQ/ES/YM (or Gold/Silver). Only enter from valid locations: FVGs, iFVGs, Order Blocks, Breaker Blocks, Rejection Blocks, or OTE zone.", es: "Ambos modelos requieren confirmación SMT. Sin SMT = no se opera. SMT puede formarse entre NQ/ES/YM (u Oro/Plata). Ingresa solo desde ubicaciones válidas: FVG, iFVG, Order Blocks, Breaker Blocks, Rejection Blocks o zona OTE." },
        },
      ],
      callout: {
        type: "key",
        label: { en: "Checklist", es: "Lista de Verificación" },
        text: { en: "A trade is only considered when all elements are present: Daily bias defined + 4H profile aligns + Liquidity identified/taken + Entry at a key level + CISD present. Missing any one of these = NO TRADE.", es: "Solo se considera una operación cuando están presentes todos los elementos: Sesgo diario definido + Perfil 4H alineado + Liquidez identificada/tomada + Entrada en un nivel clave + CISD presente. Si falta alguno de estos = NO SE OPERA." },
      },
    },
  },
  {
    id: 20,
    title: { en: "Execution Models", es: "Modelos de Ejecución" },
    icon: "🚀",
    category: "Execution",
    color: "accent",
    estimatedTime: "12 min",
    simulatorIds: ['m20-q1', 'm20-q2'],
    content: {
      headline: { en: "Model 1 & Model 2 — The Two Ways to Trade", es: "Modelo 1 y Modelo 2 — Las dos formas de operar" },
      summary: { en: "Two execution models, both requiring SMT confirmation. Model 1 is a continuation entry. Model 2 is the 'Forever Model' — a multi-step reversal entry from higher timeframe liquidity.", es: "Dos modelos de ejecución, ambos requieren confirmación SMT. El Modelo 1 es una entrada de continuación. El Modelo 2 es el 'Forever Model': una entrada de reversión de varios pasos desde la liquidez del marco temporal superior." },
      keyPoints: [
        {
          title: { en: "Model 1 — 5-Minute Continuation Entry", es: "Modelo 1 — Entrada de Continuación de 5 Minutos" },
          body: { en: "After 10AM: Drop to the 5-minute timeframe. Watch for a protected swing forming by either tapping into a FVG or sweeping out 5min highs/lows and closing over the CISD. Confirm protection with CISD. Enter continuation in the direction of bias.", es: "Después de las 10 a.m.: baja al marco de tiempo de 5 minutos. Observa si se forma un swing protegido al tocar un FVG o al barrer máximos/mínimos de 5 minutos y cerrar sobre el CISD. Confirma la protección con CISD. Entra en continuación en la dirección del sesgo." },
        },
        {
          title: { en: "Model 1 Requirements", es: "Requisitos del Modelo 1" },
          body: { en: "Daily + 4H aligned. Wick or protected swing present. CISD confirmed. SMT confirmation present. This model trades acceptance and continuation.", es: "Diario + 4H alineado. Mecha o swing protegido presente. CISD confirmado. Confirmación SMT presente. Este modelo opera con aceptación y continuación." },
        },
        {
          title: { en: "Model 2 — The Forever Model", es: "Modelo 2 — The Forever Model" },
          body: { en: "1) Wait for higher TF FVG to get tapped. 2) Drop to aligned lower TF. 3) Look for a liquidity sweep inside/after FVG entry. 4) Wait for SMT divergence. 5) Watch for price to run through an opposing FVG (if present). 6) Identify CISD — allow candle to close below/above CISD opening price.", es: "1) Espera a que el FVG de un marco de tiempo superior sea tocado. 2) Baja al marco de tiempo inferior alineado. 3) Busca un barrido de liquidez dentro/después de entrar al FVG. 4) Espera divergencia SMT. 5) Observa cómo el precio atraviesa un FVG opuesto (si lo hay). 6) Identifica CISD: permite que la vela cierre por debajo/por encima del precio de apertura del CISD." },
        },
        {
          title: { en: "Model 2 Execution", es: "Ejecución del Modelo 2" },
          body: { en: "7) Look for retest of: the new inverse FVG (if present), OR the CISD zone if no FVG forms. 8) Enter trade with stop-loss above/below the last high or low created. This model is extremely precise and high-probability.", es: "7) Busca una nueva prueba de: el nuevo FVG inverso (si está presente), O la zona CISD si no se forma un FVG. 8) Entra a la operación con un stop loss por encima/por debajo del último máximo o mínimo creado. Este modelo es extremadamente preciso y de alta probabilidad." },
        },
      ],
      callout: {
        type: "tip",
        label: { en: "Advice", es: "Consejo" },
        text: { en: "Master Model 1 first — it's simpler and builds the foundational skills needed for Model 2. Both require the same top-down analysis process.", es: "Domina el Modelo 1 primero: es más simple y desarrolla las habilidades fundamentales necesarias para el Modelo 2. Ambos requieren el mismo proceso de análisis de arriba hacia abajo." },
      },
    },
  },
  {
    id: 21,
    title: { en: "Standard Deviation (STDv)", es: "Desviación Estándar (STDv)" },
    icon: "📊",
    category: "Smart Money Concepts",
    color: "emerald",
    estimatedTime: "5 min",
    simulatorIds: ['m21-q1', 'm21-q2'],
    content: {
      headline: { en: "Measuring Market Overextension", es: "Midiendo la Sobre-extensión del Mercado" },
      summary: { en: "Standard Deviation is a mathematical tool used to measure how far price has stretched from its average, helping you identify potential mean reversion zones or profit targets.", es: "La desviación estándar es una herramienta matemática que se utiliza para medir cuánto se ha estirado el precio desde su promedio, ayudándote a identificar posibles zonas de reversión a la media o asegurar objetivos de ganancia." },
      keyPoints: [
        {
          title: { en: "What is STDv?", es: "¿Qué es STDv?" },
          body: { en: "STDv measures how far price has moved from its average. When price is overextended, it attracts profit-taking and rebalancing.", es: "La STDv mide cuánto se ha movido el precio desde su promedio. Cuando el precio está demasiado extendido, atrae la toma de ganancias y el reequilibrio." },
        },
        {
          title: { en: "How to Use It", es: "Cómo usarlo" },
          body: { en: "Use STDv to anticipate mean reversion and set logical profit targets — not to blindly pick tops and bottoms against a strong trend.", es: "Usa la STDv para anticipar la reversión a la media y establecer objetivos de ganancias lógicos, no para elegir ciegamente techos y fondos en contra de una fuerte tendencia." },
        }
      ],
      callout: {
        type: "warning",
        label: { en: "Warning", es: "Advertencia" },
        text: { en: "Standard Deviation is a measuring tool, not a standalone trading signal. Always combine it with market structure, liquidity, and SMT divergence.", es: "La desviación estándar es una herramienta de medición, no una señal comercial independiente. Siempre combínala con la estructura del mercado, la liquidez y la divergencia SMT." },
      },
    },
  },
];

export const categories = [
  { name: { en: "Foundations", es: "Fundamentos" }, icon: "🏗️", color: "accent" },
  { name: { en: "Price Action", es: "Acción del Precio" }, icon: "📉", color: "emerald" },
  { name: { en: "Smart Money Concepts", es: "Conceptos de Dinero Inteligente" }, icon: "🧠", color: "gold" },
  { name: { en: "Planning & Execution", es: "Planificación y Ejecución" }, icon: "⚡", color: "rose" },
  { name: { en: "Execution", es: "Ejecución" }, icon: "🎯", color: "accent" },
];
