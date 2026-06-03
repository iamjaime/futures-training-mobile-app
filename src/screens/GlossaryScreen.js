import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import AdBanner from '../components/AdBanner';

const glossaryTerms = [
  { term: { en: 'Futures Contract', es: 'Contrato de Futuros' }, category: 'Foundations', definition: { en: 'An agreement to buy or sell an asset at a future date for a set price. You trade price movement, not ownership of the asset.', es: 'Un acuerdo para comprar o vender un activo en una fecha futura por un precio establecido. Se opera el movimiento del precio, no la propiedad del activo.' } },
  { term: { en: 'Tick', es: 'Tick' }, category: 'Foundations', definition: { en: 'The smallest possible price movement in a futures contract. Each tick has a fixed dollar value that determines your profit/loss per tick moved.', es: 'El movimiento de precio más pequeño posible en un contrato de futuros. Cada tick tiene un valor fijo en dólares que determina su ganancia/pérdida por tick movido.' } },
  { term: { en: 'Point', es: 'Punto' }, category: 'Foundations', definition: { en: 'A full unit of price movement. One point is made up of multiple ticks (e.g., ES = 4 ticks per point).', es: 'Una unidad completa de movimiento de precio. Un punto está compuesto por múltiples ticks (ej., ES = 4 ticks por punto).' } },
  { term: { en: 'Margin', es: 'Margen' }, category: 'Foundations', definition: { en: 'A performance bond (not a fee) required to enter and hold a futures trade. It allows you to control a large position with less capital.', es: 'Un bono de rendimiento (no una tarifa) requerido para entrar y mantener una operación de futuros. Le permite controlar una posición grande con menos capital.' } },
  { term: { en: 'Long', es: 'Largo' }, category: 'Foundations', definition: { en: 'A position taken when you expect price to go UP. You profit as price rises above your entry.', es: 'Una posición que se toma cuando se espera que el precio SUBA. Usted gana a medida que el precio sube por encima de su entrada.' } },
  { term: { en: 'Short', es: 'Corto' }, category: 'Foundations', definition: { en: 'A position taken when you expect price to go DOWN. You profit as price falls below your entry.', es: 'Una posición que se toma cuando se espera que el precio BAJE. Usted gana a medida que el precio cae por debajo de su entrada.' } },
  { term: { en: 'ES / MES', es: 'ES / MES' }, category: 'Foundations', definition: { en: 'E-mini S&P 500 (ES) and Micro E-mini S&P 500 (MES). The most widely traded equity futures markets.', es: 'E-mini S&P 500 (ES) y Micro E-mini S&P 500 (MES). Los mercados de futuros de acciones más operados.' } },
  { term: { en: 'NQ / MNQ', es: 'NQ / MNQ' }, category: 'Foundations', definition: { en: 'E-mini Nasdaq (NQ) and Micro E-mini Nasdaq (MNQ). Highly liquid tech-heavy futures market.', es: 'E-mini Nasdaq (NQ) y Micro E-mini Nasdaq (MNQ). Mercado de futuros con gran peso tecnológico y alta liquidez.' } },
  { term: { en: 'New York Session', es: 'Sesión de Nueva York' }, category: 'Sessions', definition: { en: 'The most active and volatile trading session. Major moves, breakouts, and reversals most commonly occur here. Primary trading window.', es: 'La sesión de trading más activa y volátil. Aquí ocurren con mayor frecuencia los movimientos importantes, rupturas y reversiones. Ventana principal de trading.' } },
  { term: { en: 'London Session', es: 'Sesión de Londres' }, category: 'Sessions', definition: { en: 'High-volume session that creates key highs and lows. Often sets up liquidity that gets taken in the NY session.', es: 'Sesión de alto volumen que crea máximos y mínimos clave. A menudo prepara la liquidez que se toma en la sesión de NY.' } },
  { term: { en: 'Asian Session', es: 'Sesión Asiática' }, category: 'Sessions', definition: { en: 'Lower-volume, slower session. Useful for identifying ranges and liquidity levels, not typically a primary trading session.', es: 'Sesión más lenta y de menor volumen. Útil para identificar rangos y niveles de liquidez, generalmente no es una sesión primaria de trading.' } },
  { term: { en: 'Reversal Candle', es: 'Vela de Reversión' }, category: 'Price Action', definition: { en: 'A candle that signals a potential change in direction. Shows strong rejection through long wicks or a shift in buyer/seller control.', es: 'Una vela que señala un posible cambio de dirección. Muestra un fuerte rechazo a través de mechas largas o un cambio en el control de compradores/vendedores.' } },
  { term: { en: 'Expansion Candle', es: 'Vela de Expansión' }, category: 'Price Action', definition: { en: 'A large-bodied candle with little to no wick, showing strong momentum and commitment in one direction.', es: 'Una vela de cuerpo grande con poca o ninguna mecha, que muestra un fuerte impulso y compromiso en una dirección.' } },
  { term: { en: 'Consolidation Candle', es: 'Vela de Consolidación' }, category: 'Price Action', definition: { en: 'A small-bodied candle with overlapping price action. Represents indecision or accumulation, often preceding a large move.', es: 'Una vela de cuerpo pequeño con acción de precio superpuesta. Representa indecisión o acumulación, a menudo precediendo a un gran movimiento.' } },
  { term: { en: 'Wick', es: 'Mecha' }, category: 'Price Action', definition: { en: 'The thin line above or below a candle body showing price rejection. Upper wicks = rejected higher. Lower wicks = rejected lower.', es: 'La línea delgada por encima o por debajo del cuerpo de una vela que muestra el rechazo del precio. Mechas superiores = rechazo al alza. Mechas inferiores = rechazo a la baja.' } },
  { term: { en: 'Body', es: 'Cuerpo' }, category: 'Price Action', definition: { en: 'The thick part of a candlestick showing the range between open and close. Larger bodies = stronger momentum.', es: 'La parte gruesa de una vela que muestra el rango entre la apertura y el cierre. Cuerpos más grandes = impulso más fuerte.' } },
  { term: { en: 'Liquidity', es: 'Liquidez' }, category: 'Smart Money', definition: { en: 'Areas on a chart where orders are resting (stop losses, breakout entries, institutional positions). Price is drawn to these areas to execute transactions.', es: 'Áreas en un gráfico donde hay órdenes pendientes (stop loss, entradas de ruptura, posiciones institucionales). El precio es atraído a estas áreas para ejecutar transacciones.' } },
  { term: { en: 'Low Resistance Liquidity', es: 'Liquidez de Baja Resistencia' }, category: 'Smart Money', definition: { en: 'Liquidity that forms when price creates a failure swing, leaving previous highs/lows unswept. Price can move quickly toward these levels.', es: 'Liquidez que se forma cuando el precio crea un swing fallido, dejando los máximos/mínimos anteriores sin barrer. El precio puede moverse rápidamente hacia estos niveles.' } },
  { term: { en: 'High Resistance Liquidity', es: 'Liquidez de Alta Resistencia' }, category: 'Smart Money', definition: { en: 'Liquidity where price has already swept a prior high/low and failed to continue. Strong opposing interest — likely reversal zone.', es: 'Liquidez donde el precio ya ha barrido un máximo/mínimo anterior y ha fallado en continuar. Fuerte interés opuesto — zona probable de reversión.' } },
  { term: { en: 'External Liquidity', es: 'Liquidez Externa' }, category: 'Smart Money', definition: { en: 'Liquidity found OUTSIDE the current range. Forms at major swing highs/lows and session highs/lows. The TARGET of price movement.', es: 'Liquidez que se encuentra FUERA del rango actual. Se forma en los principales máximos/mínimos de oscilación y máximos/mínimos de sesión. Es el OBJETIVO del movimiento del precio.' } },
  { term: { en: 'Internal Liquidity', es: 'Liquidez Interna' }, category: 'Smart Money', definition: { en: 'Liquidity found WITHIN the current price range. Commonly found in FVGs. The ENGINE that moves price toward external targets.', es: 'Liquidez que se encuentra DENTRO del rango de precios actual. Comúnmente encontrada en FVGs. El MOTOR que mueve el precio hacia objetivos externos.' } },
  { term: { en: 'FVG (Fair Value Gap)', es: 'FVG (Brecha de Valor Justo)' }, category: 'Smart Money', definition: { en: 'A price imbalance created when three consecutive candles form with no overlap between the first and third candle wicks. Price is drawn to fill these gaps.', es: 'Un desequilibrio de precios creado cuando se forman tres velas consecutivas sin superposición entre las mechas de la primera y tercera vela. El precio es atraído a llenar estas brechas.' } },
  { term: { en: 'CE (Consequent Encroachment)', es: 'CE (Invasión Consecuente)' }, category: 'Smart Money', definition: { en: 'The 50% midpoint of a Fair Value Gap. The highest-probability entry zone within an FVG.', es: 'El punto medio del 50% de un Fair Value Gap. La zona de entrada de mayor probabilidad dentro de un FVG.' } },
  { term: { en: 'iFVG (Inverse Fair Value Gap)', es: 'iFVG (Fair Value Gap Inverso)' }, category: 'Smart Money', definition: { en: 'A previously respected FVG that fails when price trades through it. The zone flips from support to resistance (or vice versa) and becomes a reversal zone.', es: 'Un FVG previamente respetado que falla cuando el precio lo atraviesa. La zona cambia de soporte a resistencia (o viceversa) y se convierte en una zona de reversión.' } },
  { term: { en: 'Order Block', es: 'Bloque de Órdenes' }, category: 'Smart Money', definition: { en: 'The final area of opposing candles before a strong expansion move. Where institutions placed large orders. Bullish OB = last down candle before a bull move. Bearish OB = last up candle before a bear move.', es: 'El área final de velas opuestas antes de un fuerte movimiento de expansión. Donde las instituciones colocaron grandes órdenes. OB alcista = última vela bajista antes de un movimiento alcista. OB bajista = última vela alcista antes de un movimiento bajista.' } },
  { term: { en: 'Breaker Block', es: 'Bloque de Ruptura' }, category: 'Smart Money', definition: { en: 'A previously valid order block that fails when price breaks through it with displacement. The OB flips from support to resistance, signaling a shift in market control.', es: 'Un bloque de órdenes previamente válido que falla cuando el precio lo atraviesa con desplazamiento. El OB cambia de soporte a resistencia, señalando un cambio en el control del mercado.' } },
  { term: { en: 'Rejection Block', es: 'Bloque de Rechazo' }, category: 'Smart Money', definition: { en: 'A precise execution zone created by a wick rejection at a key level. Formed when price attempts to break through a level and is immediately rejected.', es: 'Una zona de ejecución precisa creada por un rechazo de mecha en un nivel clave. Se forma cuando el precio intenta romper un nivel y es rechazado inmediatamente.' } },
  { term: { en: 'Premium', es: 'Premium' }, category: 'Smart Money', definition: { en: 'The area above the 50% midpoint of a price range. Price is considered "expensive." Institutions look to SELL in premium.', es: 'El área por encima del punto medio del 50% de un rango de precios. El precio se considera "caro". Las instituciones buscan VENDER en premium.' } },
  { term: { en: 'Discount', es: 'Descuento' }, category: 'Smart Money', definition: { en: 'The area below the 50% midpoint of a price range. Price is considered "cheap." Institutions look to BUY in discount.', es: 'El área por debajo del punto medio del 50% de un rango de precios. El precio se considera "barato". Las instituciones buscan COMPRAR en descuento.' } },
  { term: { en: 'OTE (Optimal Trade Entry)', es: 'OTE (Entrada Óptima de Trade)' }, category: 'Smart Money', definition: { en: 'A high-probability entry zone at 61.8%–79% Fibonacci retracement within premium/discount. Used for precision entries.', es: 'Una zona de entrada de alta probabilidad entre el retroceso de Fibonacci del 61.8% al 79% dentro de premium/descuento. Usado para entradas precisas.' } },
  { term: { en: 'Daily Bias', es: 'Sesgo Diario' }, category: 'Planning', definition: { en: 'The directional expectation for the current trading day. Built from context (higher TF liquidity, previous day high/low, range location) — not indicators.', es: 'La expectativa direccional para el día de trading actual. Construida desde el contexto (liquidez de marco de tiempo mayor, máximo/mínimo del día anterior, ubicación del rango) — no de indicadores.' } },
  { term: { en: '4-Hour Profile', es: 'Perfil de 4 Horas' }, category: 'Planning', definition: { en: 'A recurring institutional pattern on the 4-hour timeframe used to confirm daily bias. Three main profiles: 2AM, 6AM, and 10AM reversals.', es: 'Un patrón institucional recurrente en el marco de tiempo de 4 horas utilizado para confirmar el sesgo diario. Tres perfiles principales: reversiones a las 2AM, 6AM y 10AM.' } },
  { term: { en: 'SMT Divergence', es: 'Divergencia SMT' }, category: 'Planning', definition: { en: 'Smart Money Technique — when two correlated markets (ES/NQ/YM) fail to confirm each other\'s price movement. Signals weakness and potential reversal.', es: 'Smart Money Technique — cuando dos mercados correlacionados (ES/NQ/YM) no confirman el movimiento de precio del otro. Señala debilidad y una posible reversión.' } },
  { term: { en: 'Bullish SMT', es: 'SMT Alcista' }, category: 'Planning', definition: { en: 'One market makes a lower low while the correlated market fails to. Signals weakening selling pressure and potential bullish reversal.', es: 'Un mercado hace un mínimo más bajo mientras que el mercado correlacionado no lo hace. Señala el debilitamiento de la presión de venta y una posible reversión alcista.' } },
  { term: { en: 'Bearish SMT', es: 'SMT Bajista' }, category: 'Planning', definition: { en: 'One market makes a higher high while the correlated market fails to. Signals weakening buying pressure and potential bearish reversal.', es: 'Un mercado hace un máximo más alto mientras que el mercado correlacionado no lo hace. Señala el debilitamiento de la presión de compra y una posible reversión bajista.' } },
  { term: { en: 'CISD', es: 'CISD' }, category: 'Planning', definition: { en: 'Change In State of Delivery — confirms whether the market is truly transitioning from one condition to another. A candle must close above/below the CISD opening price.', es: 'Cambio de Estado de Entrega — confirma si el mercado realmente está haciendo una transición de una condición a otra. Una vela debe cerrar por encima/por debajo del precio de apertura del CISD.' } },
  { term: { en: 'Protected Swing', es: 'Swing Protegido' }, category: 'Planning', definition: { en: 'A high or low you expect to hold if the current trend continues. Bullish = recent low stays intact. Bearish = recent high stays intact.', es: 'Un máximo o mínimo que esperas que se mantenga si la tendencia actual continúa. Alcista = el mínimo reciente permanece intacto. Bajista = el máximo reciente permanece intacto.' } },
  { term: { en: 'Midnight Open', es: 'Apertura de Medianoche' }, category: 'Key Levels', definition: { en: 'The price at the start of the new trading day (12:00 AM). Often acts as an intraday magnet or pivot for price.', es: 'El precio al inicio del nuevo día de trading (12:00 AM). A menudo actúa como un imán intradía o pivote para el precio.' } },
  { term: { en: 'Weekly Open', es: 'Apertura Semanal' }, category: 'Key Levels', definition: { en: 'The opening price of the current week. Establishes weekly bias and frequently acts as key support or resistance.', es: 'El precio de apertura de la semana actual. Establece el sesgo semanal y con frecuencia actúa como un soporte o resistencia clave.' } },
  { term: { en: 'Monthly Open', es: 'Apertura Mensual' }, category: 'Key Levels', definition: { en: 'The opening price of the current month. Represents higher-timeframe equilibrium used for larger directional moves.', es: 'El precio de apertura del mes actual. Representa el equilibrio de marco de tiempo mayor utilizado para grandes movimientos direccionales.' } },
  { term: { en: '10AM Open', es: 'Apertura de 10AM' }, category: 'Key Levels', definition: { en: 'First full hour of NY session. A critical pivot that defines intraday continuation or reversal. No trades before this time.', es: 'Primera hora completa de la sesión de NY. Un pivote crítico que define la continuación o reversión intradía. No hay operaciones antes de este tiempo.' } },
  { term: { en: 'STDv (Standard Deviation)', es: 'STDv (Desviación Estándar)' }, category: 'Execution', definition: { en: 'Measures how far price has extended from its average. Extreme deviations signal potential mean reversion or reactions. Not used to pick tops/bottoms.', es: 'Mide qué tan lejos se ha extendido el precio de su promedio. Las desviaciones extremas señalan una posible reversión a la media o reacciones. No se utiliza para elegir techos/suelos.' } },
  { term: { en: 'Timeframe Alignment', es: 'Alineación de Marcos Temporales' }, category: 'Execution', definition: { en: 'Direction from the higher timeframe, entry from the aligned lower timeframe. E.g., Daily → 1H, 4H → 15min, 1H → 5min.', es: 'Dirección desde el marco de tiempo mayor, entrada desde el marco de tiempo menor alineado. Ej., Diario → 1H, 4H → 15min, 1H → 5min.' } },
  { term: { en: 'Model 1', es: 'Modelo 1' }, category: 'Execution', definition: { en: '5-minute continuation entry after 10AM. Requires: Daily + 4H aligned, protected swing with CISD, SMT confirmation.', es: 'Entrada de continuación de 5 minutos después de las 10AM. Requiere: Diario + 4H alineados, swing protegido con CISD, confirmación SMT.' } },
  { term: { en: 'Model 2 (Forever Model)', es: 'Modelo 2 (Modelo Forever)' }, category: 'Execution', definition: { en: 'Multi-step reversal model: Wait for HT FVG tap → drop to lower TF → liquidity sweep → SMT divergence → iFVG/CISD → enter with tight stop.', es: 'Modelo de reversión de múltiples pasos: Esperar toque de FVG de HT → bajar al TF menor → barrido de liquidez → divergencia SMT → iFVG/CISD → entrar con stop ajustado.' } },
];

const allCategories = ['All', ...new Set(glossaryTerms.map((t) => t.category))];

const categoryColors = {
  Foundations: { text: '#818cf8', bg: 'rgba(99, 102, 241, 0.1)', border: 'rgba(99, 102, 241, 0.2)' },
  Sessions: { text: '#38bdf8', bg: 'rgba(14, 165, 233, 0.1)', border: 'rgba(14, 165, 233, 0.2)' },
  'Price Action': { text: '#34d399', bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.2)' },
  'Smart Money': { text: '#fbbf24', bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.2)' },
  Planning: { text: '#c084fc', bg: 'rgba(168, 85, 247, 0.1)', border: 'rgba(168, 85, 247, 0.2)' },
  'Key Levels': { text: '#fb7185', bg: 'rgba(244, 63, 94, 0.1)', border: 'rgba(244, 63, 94, 0.2)' },
  Execution: { text: '#22d3ee', bg: 'rgba(6, 182, 212, 0.1)', border: 'rgba(6, 182, 212, 0.2)' },
};

const categoryTranslations = {
  'All': { en: 'All', es: 'Todos' },
  'Foundations': { en: 'Foundations', es: 'Fundamentos' },
  'Sessions': { en: 'Sessions', es: 'Sesiones' },
  'Price Action': { en: 'Price Action', es: 'Acción del Precio' },
  'Smart Money': { en: 'Smart Money', es: 'Dinero Inteligente' },
  'Planning': { en: 'Planning', es: 'Planificación' },
  'Key Levels': { en: 'Key Levels', es: 'Niveles Clave' },
  'Execution': { en: 'Execution', es: 'Ejecución' },
};

export default function GlossaryScreen() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const { t, language } = useLanguage();

  const filtered = glossaryTerms.filter((termData) => {
    const term = termData.term[language] || termData.term['en'];
    const definition = termData.definition[language] || termData.definition['en'];
    const matchSearch = search === '' ||
      term.toLowerCase().includes(search.toLowerCase()) ||
      definition.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'All' || termData.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{t('glossary.title', { default: 'Glossary' })}</Text>
          <Text style={styles.subtitle}>{t('glossary.subtitle', { default: 'Master the terminology' })}</Text>
          
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder={t('glossary.searchPlaceholder', { default: 'Search terms...' })}
              placeholderTextColor="#64748b"
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')} style={styles.clearBtn}>
                <Text style={styles.clearBtnText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {allCategories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryBtn, activeCategory === cat && styles.categoryBtnActive]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>
                {categoryTranslations[cat]?.[language] || cat}
              </Text>
            </TouchableOpacity>
          ))}
          <View style={{ width: 20 }} />
        </ScrollView>

        <Text style={styles.resultsCount}>
          {language === 'en' 
            ? `${filtered.length} term${filtered.length !== 1 ? 's' : ''} found` 
            : `${filtered.length} término${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`}
        </Text>

        {/* Terms List */}
        <View style={styles.termsGrid}>
          {filtered.map((term, idx) => {
            const colors = categoryColors[term.category] || { text: '#94a3b8', bg: 'rgba(255, 255, 255, 0.05)', border: 'rgba(255, 255, 255, 0.1)' };
            
            return (
              <View key={idx} style={styles.termCard}>
                <View style={styles.termHeader}>
                  <Text style={styles.termTitle}>{term.term[language] || term.term['en']}</Text>
                  <View style={[styles.badge, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                    <Text style={[styles.badgeText, { color: colors.text }]}>
                      {categoryTranslations[term.category]?.[language] || term.category}
                    </Text>
                  </View>
                </View>
                <Text style={styles.termDefinition}>
                  {term.definition[language] || term.definition['en']}
                </Text>
              </View>
            );
          })}
          
          {filtered.length === 0 && (
            <View style={styles.noResults}>
              <Text style={styles.noResultsEmoji}>🔍</Text>
              <Text style={styles.noResultsText}>No terms found for "{search}"</Text>
              <TouchableOpacity onPress={() => { setSearch(''); setActiveCategory('All'); }}>
                <Text style={styles.clearFiltersText}>Clear filters</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

      </ScrollView>
      <AdBanner />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: '#fff',
    fontSize: 15,
  },
  clearBtn: {
    padding: 8,
  },
  clearBtnText: {
    color: '#64748b',
    fontSize: 14,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  categoryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  categoryBtnActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5',
  },
  categoryText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  resultsCount: {
    paddingHorizontal: 20,
    color: '#64748b',
    fontSize: 12,
    marginBottom: 12,
  },
  termsGrid: {
    paddingHorizontal: 20,
  },
  termCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  termHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  termTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
    marginRight: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  termDefinition: {
    color: '#94a3b8',
    fontSize: 14,
    lineHeight: 20,
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  noResultsText: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 12,
  },
  clearFiltersText: {
    color: '#818cf8',
    fontSize: 14,
    fontWeight: '500',
  },
});
