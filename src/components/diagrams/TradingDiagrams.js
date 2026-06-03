import React from 'react';
import { View, Text as RNText } from 'react-native';
import Svg, { Rect, Path, Circle, Text as RNSvgText, Line, G, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useLanguage } from '../../contexts/LanguageContext';

const SvgText = (props) => <RNSvgText fontFamily={props.fontFamily || 'sans-serif'} {...props} />;

// Reusable SVG candlestick anatomy diagram (bullish & bearish)
export function CandlestickAnatomyDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 360 300">
        <Rect width={360} height={300} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 352 0 Q 360 0 360 8 L 360 36 L 0 36 Z" fill="#111827"/>
        <Circle cx={15} cy={18} r={3.5} fill="#eab308"/>
        <SvgText x={25} y={21} fill="#eab308" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BULLISH & BEARISH CANDLE ANATOMY' : 'ANATOMÍA DE VELA ALCISTA Y BAJISTA'}</SvgText>
        <Line x1={0} y1={36} x2={360} y2={36} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        <G transform="translate(0, 30)">
          {/* Grid dots background */}
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 12 }).map((_, col) => (
              <Circle
                key={`${row}-${col}`}
                cx={15 + col * 30}
                cy={15 + row * 28}
                r={1}
                fill="rgba(148,163,184,0.08)"
              />
            ))
          )}

          {/* ===== BEARISH CANDLE (left) ===== */}
          {/* Upper wick */}
          <Line x1={90} y1={20} x2={90} y2={50} stroke="#f43f5e" strokeWidth={2} strokeLinecap="round" />
          {/* Body */}
          <Rect x={66} y={50} width={48} height={110} rx={3} fill="#f43f5e" opacity={0.9} />
          {/* Lower wick */}
          <Line x1={90} y1={160} x2={90} y2={195} stroke="#f43f5e" strokeWidth={2} strokeLinecap="round" />

          {/* Labels — Bearish */}
          {/* HIGH */}
          <Line x1={80} y1={20} x2={52} y2={20} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={48} y={24} fill="#94a3b8" fontSize={10} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'HIGH' : 'ALTO'}</SvgText>
          {/* OPEN */}
          <Line x1={80} y1={50} x2={52} y2={50} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={48} y={54} fill="#94a3b8" fontSize={10} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'OPEN' : 'APERTURA'}</SvgText>
          {/* CLOSE */}
          <Line x1={80} y1={160} x2={52} y2={160} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={48} y={164} fill="#94a3b8" fontSize={10} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'CLOSE' : 'CIERRE'}</SvgText>
          {/* LOW */}
          <Line x1={80} y1={195} x2={52} y2={195} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={48} y={199} fill="#94a3b8" fontSize={10} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'LOW' : 'BAJO'}</SvgText>

          {/* BEARISH label */}
          <SvgText x={90} y={212} textAnchor="middle" fill="#f43f5e" fontSize={9} fontFamily="sans-serif" fontWeight="600">{language === 'en' ? 'BEARISH' : 'BAJISTA'}</SvgText>

          {/* ===== BULLISH CANDLE (right) ===== */}
          {/* Upper wick */}
          <Line x1={270} y1={20} x2={270} y2={50} stroke="#10b981" strokeWidth={2} strokeLinecap="round" />
          {/* Body */}
          <Rect x={246} y={50} width={48} height={110} rx={3} fill="#10b981" opacity={0.9} />
          {/* Lower wick */}
          <Line x1={270} y1={160} x2={270} y2={195} stroke="#10b981" strokeWidth={2} strokeLinecap="round" />

          {/* Labels — Bullish */}
          {/* HIGH */}
          <Line x1={280} y1={20} x2={308} y2={20} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={312} y={24} fill="#94a3b8" fontSize={10} fontFamily="monospace">{language === 'en' ? 'HIGH' : 'ALTO'}</SvgText>
          {/* CLOSE */}
          <Line x1={280} y1={50} x2={308} y2={50} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={312} y={54} fill="#94a3b8" fontSize={10} fontFamily="monospace">{language === 'en' ? 'CLOSE' : 'CIERRE'}</SvgText>
          {/* OPEN */}
          <Line x1={280} y1={160} x2={308} y2={160} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={312} y={164} fill="#94a3b8" fontSize={10} fontFamily="monospace">{language === 'en' ? 'OPEN' : 'APERTURA'}</SvgText>
          {/* LOW */}
          <Line x1={280} y1={195} x2={308} y2={195} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="3,2" />
          <SvgText x={312} y={199} fill="#94a3b8" fontSize={10} fontFamily="monospace">{language === 'en' ? 'LOW' : 'BAJO'}</SvgText>

          {/* BULLISH label */}
          <SvgText x={270} y={212} textAnchor="middle" fill="#10b981" fontSize={9} fontFamily="sans-serif" fontWeight="600">{language === 'en' ? 'BULLISH' : 'ALCISTA'}</SvgText>

          {/* Divider */}
          <Line x1={180} y1={10} x2={180} y2={230} stroke="rgba(148,163,184,0.06)" strokeWidth={1} />

          {/* Legends */}
          <G transform="translate(43, 235)">
            <Rect x={0} y={0} width={8} height={8} rx={1} fill="#f43f5e" opacity={0.9} />
            <SvgText x={15} y={7} fill="#94a3b8" fontSize={8} fontFamily="sans-serif">{language === 'en' ? 'Body = Open → Close' : 'Cuerpo = Apertura → Cierre'}</SvgText>

            <Rect x={3.5} y={15} width={1.5} height={10} fill="#f43f5e" />
            <SvgText x={15} y={23} fill="#94a3b8" fontSize={8} fontFamily="sans-serif">{language === 'en' ? 'Wick = Price rejection' : 'Mecha = Rechazo del precio'}</SvgText>
          </G>

          <G transform="translate(223, 235)">
            <Rect x={0} y={0} width={8} height={8} rx={1} fill="#10b981" opacity={0.9} />
            <SvgText x={15} y={7} fill="#94a3b8" fontSize={8} fontFamily="sans-serif">{language === 'en' ? 'Body = Open → Close' : 'Cuerpo = Apertura → Cierre'}</SvgText>

            <Rect x={3.5} y={15} width={1.5} height={10} fill="#10b981" />
            <SvgText x={15} y={23} fill="#94a3b8" fontSize={8} fontFamily="sans-serif">{language === 'en' ? 'Wick = Price rejection' : 'Mecha = Rechazo del precio'}</SvgText>
          </G>
        </G>
      </Svg>
    </View>
  );
}

// The 3 candle types — dual-panel layout: lower-TF candle series (left) + HTF candle (right)
export function CandleReversalDiagram() {
  const { language } = useLanguage();
  return (
      <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
        <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ccc" }} />
          <RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>{language === 'en' ? 'Reversal Candle' : 'Vela de Reversión'}</RNText>
          <RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>{language === 'en' ? '— Direction change at key levels' : '— Cambio de dirección en niveles clave'}</RNText>
        </View>
        <Svg viewBox="0 0 420 205" width="100%" style={{ display: 'block' }}>
          {/* Panel label bar */}
          <Rect x={0} y={0} width={216} height={18} rx={0} fill="rgba(245,158,11,0.07)"/>
          <SvgText x={108} y={12} textAnchor="middle" fill="#f59e0b" fontSize={8} fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">{language === 'en' ? 'LOWER TIMEFRAME  (5m / 15m)' : 'TEMPORALIDAD MENOR  (5m / 15m)'}</SvgText>
          <Rect x={217} y={0} width={203} height={18} rx={0} fill="rgba(99,102,241,0.07)"/>
          <SvgText x={318} y={12} textAnchor="middle" fill="#818cf8" fontSize={8} fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">{language === 'en' ? 'HIGHER TIMEFRAME  (1H / 4H)' : 'TEMPORALIDAD MAYOR  (1H / 4H)'}</SvgText>
          <Line x1={216} y1={0} x2={216} y2={205} stroke="rgba(148,163,184,0.12)" strokeWidth={1} strokeDasharray="5,4"/>
          {/* Grid dots (offset by 20 for label bar) */}
          {[0,1,2,3,4,5].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
            <Circle key={`rg-${r}-${c}`} cx={6+c*29} cy={22+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
          )))}
          {/* — LEFT PANEL: 15 candles exactly matching Image 1 sequence — */}
          {/* 3 black down */}
          <G><Line x1={12} y1={78} x2={12} y2={82} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={7} y={82} width={10} height={18} rx={1} fill="#64748b"/><Line x1={12} y1={100} x2={12} y2={105} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={24} y1={95} x2={24} y2={100} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={19} y={100} width={10} height={30} rx={1} fill="#64748b"/><Line x1={24} y1={130} x2={24} y2={135} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={36} y1={125} x2={36} y2={130} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={31} y={130} width={10} height={15} rx={1} fill="#64748b"/><Line x1={36} y1={145} x2={36} y2={150} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* 2 green up (pullback) */}
          <G><Line x1={48} y1={132} x2={48} y2={135} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={43} y={135} width={10} height={10} rx={1} fill="#4ade80"/><Line x1={48} y1={145} x2={48} y2={148} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={60} y1={125} x2={60} y2={128} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={55} y={128} width={10} height={7} rx={1} fill="#4ade80"/><Line x1={60} y1={135} x2={60} y2={140} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* 3 black down to the low */}
          <G><Line x1={72} y1={122} x2={72} y2={128} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={67} y={128} width={10} height={20} rx={1} fill="#64748b"/><Line x1={72} y1={148} x2={72} y2={152} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={84} y1={145} x2={84} y2={148} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={79} y={148} width={10} height={17} rx={1} fill="#64748b"/><Line x1={84} y1={165} x2={84} y2={170} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={96} y1={160} x2={96} y2={165} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={91} y={165} width={10} height={10} rx={1} fill="#64748b"/><Line x1={96} y1={175} x2={96} y2={180} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* 4 green up */}
          <G><Line x1={108} y1={145} x2={108} y2={150} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={103} y={150} width={10} height={25} rx={1} fill="#4ade80"/><Line x1={108} y1={175} x2={108} y2={178} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={120} y1={115} x2={120} y2={120} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={115} y={120} width={10} height={30} rx={1} fill="#4ade80"/><Line x1={120} y1={150} x2={120} y2={155} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={132} y1={85} x2={132} y2={90} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={127} y={90} width={10} height={30} rx={1} fill="#4ade80"/><Line x1={132} y1={120} x2={132} y2={125} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={144} y1={55} x2={144} y2={60} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={139} y={60} width={10} height={30} rx={1} fill="#4ade80"/><Line x1={144} y1={90} x2={144} y2={95} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* 1 black down */}
          <G><Line x1={156} y1={50} x2={156} y2={60} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={151} y={60} width={10} height={15} rx={1} fill="#64748b"/><Line x1={156} y1={75} x2={156} y2={80} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* 2 green up */}
          <G><Line x1={168} y1={45} x2={168} y2={50} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={163} y={50} width={10} height={25} rx={1} fill="#4ade80"/><Line x1={168} y1={75} x2={168} y2={80} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={180} y1={33} x2={180} y2={38} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={175} y={38} width={10} height={12} rx={1} fill="#4ade80"/><Line x1={180} y1={50} x2={180} y2={55} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          
          {/* Structural lines from Image 1 */}
          {/* Floor level line to the left */}
          <Line x1={0} y1={180} x2={96} y2={180} stroke="rgba(148,163,184,0.4)" strokeWidth={1}/>
          {/* Floor dotted line to the right */}
          <Line x1={96} y1={180} x2={140} y2={180} stroke="rgba(148,163,184,0.4)" strokeWidth={1} strokeDasharray="2,2"/>
          {/* Blue breakout line (Market Structure Shift) */}
          <Line x1={67} y1={128} x2={125} y2={128} stroke="#3b82f6" strokeWidth={1.5} />

          {/* "Expansion ↓" badge */}
          <Rect x={10} y={60} width={62} height={14} rx={3} fill="#f59e0b"/><SvgText x={41} y={70} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'Expansion ↓' : 'Expansión ↓'}</SvgText>
          {/* "Expansion ↑" badge */}
          <Rect x={100} y={185} width={62} height={14} rx={3} fill="#f59e0b"/><SvgText x={131} y={195} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'Expansion ↑' : 'Expansión ↑'}</SvgText>
          
          {/* Curved arrows */}
          <Path d="M 41 74 Q 50 140 85 170" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>
          <Path d="M 162 192 Q 195 180 195 45" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>
          {/* — RIGHT PANEL: HTF Candle — bullish with long lower wick — */}
          <Line x1={308} y1={33} x2={308} y2={38} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/>
          <Rect x={292} y={38} width={32} height={44} rx={2} fill="#4ade80" opacity={0.9}/>
          <Line x1={308} y1={82} x2={308} y2={180} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/>
          {/* Labels */}
          <Line x1={306} y1={33} x2={284} y2={33} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={281} y={37} fill="#94a3b8" fontSize={8} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'High' : 'Alto'}</SvgText>
          <Line x1={324} y1={38} x2={346} y2={38} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={349} y={42} fill="#4ade80" fontSize={8} fontFamily="monospace">{language === 'en' ? 'Close' : 'Cierre'}</SvgText>
          <Line x1={324} y1={82} x2={346} y2={82} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={349} y={86} fill="#94a3b8" fontSize={8} fontFamily="monospace">{language === 'en' ? 'Open' : 'Apertura'}</SvgText>
          <Line x1={306} y1={180} x2={284} y2={180} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={281} y={184} fill="#94a3b8" fontSize={8} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'Low' : 'Bajo'}</SvgText>
        </Svg>
      </View>
  );
}

export function CandleExpansionDiagram() {
  const { language } = useLanguage();
  return (
      <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
        <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ccc" }} />
          <RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>{language === 'en' ? 'Expansion Candle' : 'Vela de Expansión'}</RNText>
          <RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>{language === 'en' ? '— Strong momentum, large body' : '— Fuerte impulso, cuerpo grande'}</RNText>
        </View>
        <Svg viewBox="0 0 420 205" width="100%" style={{ display: 'block' }}>
          {/* Panel label bar */}
          <Rect x={0} y={0} width={216} height={18} rx={0} fill="rgba(245,158,11,0.07)"/>
          <SvgText x={108} y={12} textAnchor="middle" fill="#f59e0b" fontSize={8} fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">{language === 'en' ? 'LOWER TIMEFRAME  (5m / 15m)' : 'TEMPORALIDAD MENOR  (5m / 15m)'}</SvgText>
          <Rect x={217} y={0} width={203} height={18} rx={0} fill="rgba(99,102,241,0.07)"/>
          <SvgText x={318} y={12} textAnchor="middle" fill="#818cf8" fontSize={8} fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">{language === 'en' ? 'HIGHER TIMEFRAME  (1H / 4H)' : 'TEMPORALIDAD MAYOR  (1H / 4H)'}</SvgText>
          <Line x1={216} y1={0} x2={216} y2={205} stroke="rgba(148,163,184,0.12)" strokeWidth={1} strokeDasharray="5,4"/>
          {[0,1,2,3,4,5].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
            <Circle key={`eg-${r}-${c}`} cx={6+c*29} cy={22+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
          )))}
          {/* — LEFT PANEL: Steady uptrend — mostly bullish, small pullbacks — */}
          <G><Line x1={12} y1={172} x2={12} y2={177} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={7} y={177} width={10} height={16} rx={1} fill="#4ade80"/><Line x1={12} y1={193} x2={12} y2={197} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={26} y1={168} x2={26} y2={172} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={21} y={172} width={9} height={7} rx={1} fill="#64748b"/><Line x1={26} y1={179} x2={26} y2={182} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={39} y1={154} x2={39} y2={159} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={34} y={159} width={10} height={15} rx={1} fill="#4ade80"/><Line x1={39} y1={174} x2={39} y2={178} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={53} y1={132} x2={53} y2={137} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={48} y={137} width={10} height={22} rx={1} fill="#4ade80"/><Line x1={53} y1={159} x2={53} y2={164} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={67} y1={129} x2={67} y2={133} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={62} y={133} width={9} height={8} rx={1} fill="#64748b"/><Line x1={67} y1={141} x2={67} y2={144} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={80} y1={113} x2={80} y2={118} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={75} y={118} width={10} height={18} rx={1} fill="#4ade80"/><Line x1={80} y1={136} x2={80} y2={140} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={94} y1={92} x2={94} y2={98} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={89} y={98} width={10} height={22} rx={1} fill="#4ade80"/><Line x1={94} y1={120} x2={94} y2={124} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={108} y1={88} x2={108} y2={92} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={103} y={92} width={9} height={8} rx={1} fill="#64748b"/><Line x1={108} y1={100} x2={108} y2={104} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={121} y1={70} x2={121} y2={76} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={116} y={76} width={10} height={20} rx={1} fill="#4ade80"/><Line x1={121} y1={96} x2={121} y2={100} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={135} y1={50} x2={135} y2={56} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={130} y={56} width={10} height={24} rx={1} fill="#4ade80"/><Line x1={135} y1={80} x2={135} y2={85} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={149} y1={47} x2={149} y2={51} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={144} y={51} width={9} height={7} rx={1} fill="#64748b"/><Line x1={149} y1={58} x2={149} y2={61} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={162} y1={32} x2={162} y2={38} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={157} y={38} width={10} height={18} rx={1} fill="#4ade80"/><Line x1={162} y1={56} x2={162} y2={60} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={176} y1={22} x2={176} y2={26} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={171} y={26} width={10} height={22} rx={1} fill="#4ade80"/><Line x1={176} y1={48} x2={176} y2={52} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* "Expansion ↑" badge */}
          <Rect x={50} y={185} width={62} height={14} rx={3} fill="#f59e0b"/><SvgText x={81} y={195} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'Expansion ↑' : 'Expansión ↑'}</SvgText>
          <Path d="M 81 180 Q 145 140 192 30" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>
          {/* — RIGHT PANEL: HTF Candle — huge body, tiny wicks — */}
          <Line x1={308} y1={25} x2={308} y2={29} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/>
          <Rect x={292} y={29} width={32} height={155} rx={2} fill="#4ade80" opacity={0.9}/>
          <Line x1={308} y1={184} x2={308} y2={189} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/>
          {/* Labels */}
          <Line x1={306} y1={25} x2={284} y2={25} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={281} y={29} fill="#94a3b8" fontSize={8} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'High' : 'Alto'}</SvgText>
          <Line x1={324} y1={29} x2={346} y2={29} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={349} y={33} fill="#4ade80" fontSize={8} fontFamily="monospace">{language === 'en' ? 'Close' : 'Cierre'}</SvgText>
          <Line x1={324} y1={184} x2={346} y2={184} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={349} y={188} fill="#94a3b8" fontSize={8} fontFamily="monospace">{language === 'en' ? 'Open' : 'Apertura'}</SvgText>
          <Line x1={306} y1={189} x2={284} y2={189} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={281} y={193} fill="#94a3b8" fontSize={8} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'Low' : 'Bajo'}</SvgText>
        </Svg>
      </View>
  );
}

export function CandleConsolidationDiagram() {
  const { language } = useLanguage();
  return (
      <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
        <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ccc" }} />
          <RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>{language === 'en' ? 'Indecision Candle' : 'Vela de Indecisión'}</RNText>
          <RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>{language === 'en' ? '— Small body, long wicks both ways' : '— Cuerpo pequeño, mechas largas en ambos sentidos'}</RNText>
        </View>
        <Svg viewBox="0 0 420 215" width="100%" style={{ display: 'block' }}>
          {/* Panel label bar */}
          <Rect x={0} y={0} width={216} height={18} rx={0} fill="rgba(245,158,11,0.07)"/>
          <SvgText x={108} y={12} textAnchor="middle" fill="#f59e0b" fontSize={8} fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">{language === 'en' ? 'LOWER TIMEFRAME  (5m / 15m)' : 'TEMPORALIDAD MENOR  (5m / 15m)'}</SvgText>
          <Rect x={217} y={0} width={203} height={18} rx={0} fill="rgba(99,102,241,0.07)"/>
          <SvgText x={318} y={12} textAnchor="middle" fill="#818cf8" fontSize={8} fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">{language === 'en' ? 'HIGHER TIMEFRAME  (1H / 4H)' : 'TEMPORALIDAD MAYOR  (1H / 4H)'}</SvgText>
          <Line x1={216} y1={0} x2={216} y2={215} stroke="rgba(148,163,184,0.12)" strokeWidth={1} strokeDasharray="5,4"/>
          {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
            <Circle key={`ig-${r}-${c}`} cx={6+c*29} cy={22+r*28} r={0.8} fill="rgba(148,163,184,0.06)" />
          )))}
          {/* — LEFT PANEL: Choppy — goes up to high, down to low, returns near open — */}
          {/* Opening level dotted line y=122 (offset +17) */}
          <Line x1={0} y1={122} x2={215} y2={122} stroke="rgba(99,102,241,0.2)" strokeWidth={1} strokeDasharray="5,4"/>
          {/* Going UP from open */}
          <G><Line x1={12} y1={117} x2={12} y2={122} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={7} y={122} width={9} height={9} rx={1} fill="#64748b"/><Line x1={12} y1={131} x2={12} y2={135} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={25} y1={103} x2={25} y2={109} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={20} y={109} width={10} height={14} rx={1} fill="#4ade80"/><Line x1={25} y1={123} x2={25} y2={127} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={38} y1={97} x2={38} y2={102} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={33} y={102} width={9} height={8} rx={1} fill="#64748b"/><Line x1={38} y1={110} x2={38} y2={114} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={51} y1={73} x2={51} y2={79} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={46} y={79} width={10} height={20} rx={1} fill="#4ade80"/><Line x1={51} y1={99} x2={51} y2={104} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={64} y1={45} x2={64} y2={51} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={59} y={51} width={10} height={26} rx={1} fill="#4ade80"/><Line x1={64} y1={77} x2={64} y2={82} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* Near HIGH */}
          <G><Line x1={77} y1={33} x2={77} y2={39} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={72} y={39} width={10} height={16} rx={1} fill="#4ade80"/><Line x1={77} y1={55} x2={77} y2={60} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* Turning down */}
          <G><Line x1={90} y1={39} x2={90} y2={45} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={85} y={45} width={9} height={20} rx={1} fill="#64748b"/><Line x1={90} y1={65} x2={90} y2={70} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={103} y1={61} x2={103} y2={67} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={98} y={67} width={9} height={28} rx={1} fill="#64748b"/><Line x1={103} y1={95} x2={103} y2={100} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={116} y1={83} x2={116} y2={89} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={111} y={89} width={9} height={10} rx={1} fill="#4ade80"/><Line x1={116} y1={99} x2={116} y2={104} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={129} y1={99} x2={129} y2={105} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={124} y={105} width={9} height={30} rx={1} fill="#64748b"/><Line x1={129} y1={135} x2={129} y2={141} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={142} y1={133} x2={142} y2={139} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={137} y={139} width={9} height={32} rx={1} fill="#64748b"/><Line x1={142} y1={171} x2={142} y2={176} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* Near LOW */}
          <G><Line x1={155} y1={167} x2={155} y2={173} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={150} y={173} width={9} height={18} rx={1} fill="#64748b"/><Line x1={155} y1={191} x2={155} y2={196} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* Recovery near open/close */}
          <G><Line x1={168} y1={165} x2={168} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={163} y={170} width={9} height={18} rx={1} fill="#4ade80"/><Line x1={168} y1={188} x2={168} y2={193} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={181} y1={127} x2={181} y2={132} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={176} y={132} width={9} height={28} rx={1} fill="#4ade80"/><Line x1={181} y1={160} x2={181} y2={165} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
          <G><Line x1={194} y1={113} x2={194} y2={118} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={189} y={118} width={9} height={10} rx={1} fill="#64748b"/><Line x1={194} y1={128} x2={194} y2={132} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
          {/* Labels with amber badges */}
          <Rect x={48} y={22} width={34} height={13} rx={3} fill="#f59e0b"/><SvgText x={65} y={31} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'High' : 'Alto'}</SvgText>
          <Path d="M 70 35 Q 72 40 74 43" fill="none" stroke="#f59e0b" strokeWidth={1} strokeLinecap="round"/>
          <Rect x={140} y={197} width={30} height={13} rx={3} fill="#f59e0b"/><SvgText x={155} y={206} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'Low' : 'Bajo'}</SvgText>
          <Path d="M 155 197 Q 155 192 155 189" fill="none" stroke="#f59e0b" strokeWidth={1} strokeLinecap="round"/>
          <Rect x={0} y={116} width={34} height={13} rx={3} fill="#f59e0b"/><SvgText x={17} y={125} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'Open' : 'Apertura'}</SvgText>
          <Rect x={168} y={107} width={34} height={13} rx={3} fill="#f59e0b"/><SvgText x={185} y={116} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'Close' : 'Cierre'}</SvgText>

          {/* — RIGHT PANEL: HTF Candle — small body, long wicks both ways (doji/indecision) — */}
          <Line x1={308} y1={30} x2={308} y2={98} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/>
          <Rect x={291} y={98} width={34} height={22} rx={2} fill="#4ade80" opacity={0.85}/>
          <Line x1={308} y1={120} x2={308} y2={192} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/>
          {/* Labels */}
          <Line x1={306} y1={30} x2={283} y2={30} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={280} y={34} fill="#94a3b8" fontSize={8} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'High' : 'Alto'}</SvgText>
          <Line x1={325} y1={98} x2={346} y2={98} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={349} y={102} fill="#4ade80" fontSize={8} fontFamily="monospace">{language === 'en' ? 'Close' : 'Cierre'}</SvgText>
          <Line x1={325} y1={120} x2={346} y2={120} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={349} y={124} fill="#94a3b8" fontSize={8} fontFamily="monospace">{language === 'en' ? 'Open' : 'Apertura'}</SvgText>
          <Line x1={306} y1={192} x2={283} y2={192} stroke="rgba(148,163,184,0.25)" strokeWidth={1} strokeDasharray="3,2"/><SvgText x={280} y={196} fill="#94a3b8" fontSize={8} fontFamily="monospace" textAnchor="end">{language === 'en' ? 'Low' : 'Bajo'}</SvgText>
        </Svg>
      </View>
  );
}

// Liquidity: Low Resistance Liquidity — Bearish & Bullish examples with $ markers
export function LiquidityDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 660 312">
        <Rect width={660} height={312} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 10 Q 0 0 10 0 L 650 0 Q 660 0 660 10 L 660 40 L 0 40 Z" fill="#111827"/>
        <Circle cx={24} cy={20} r={3.5} fill="#f59e0b"/>
        <SvgText x={36} y={24} fill="#f59e0b" fontSize={12} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'LOW RESISTANCE LIQUIDITY' : 'LIQUIDEZ DE BAJA RESISTENCIA'}</SvgText>
        <Line x1={0} y1={40} x2={660} y2={40} stroke="rgba(255,255,255,0.05)" strokeWidth={1.5}/>

        <G transform="translate(0, 40)">

        {/* Subtle grid dots */}
        {[0,1,2,3,4,5,6,7,8,9].map(r => [0,1,2,3,4,5,6,7,8,9,10,11].map(c => (
          <Circle key={`lg-${r}-${c}`} cx={10+c*58} cy={8+r*26} r={0.8} fill="rgba(148,163,184,0.05)"/>
        )))}

        {/* ============================================================ */}
        {/* LEFT PANEL: BEARISH EXAMPLE                                  */}
        {/* ============================================================ */}

        <G transform="translate(0, -26)">
        {/* $ Level 1 — at TOP WICK of C3 (y=72). Line goes from far left. */}
        <Line x1={22} y1={72} x2={308} y2={72} stroke="rgba(148,163,184,0.28)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={8} y={70} fill="#f59e0b" fontSize={15} fontWeight="900" fontFamily="sans-serif">$</SvgText>

        {/* $ Level 2 — at TOP WICK of C6 (y=96). Shorter line starts at C5 area. */}
        <Line x1={90} y1={96} x2={308} y2={96} stroke="rgba(148,163,184,0.28)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={250} y={93} fill="#f59e0b" fontSize={15} fontWeight="900" fontFamily="sans-serif">$</SvgText>

        {/* === Bearish candles: STARTS HIGH, two $ highs form, then BIG DROP === */}
        {/* C1 bull — upper area */}
        <G><Line x1={28} y1={82} x2={28} y2={88} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={22} y={88} width={12} height={24} rx={1} fill="#4ade80"/><Line x1={28} y1={112} x2={28} y2={118} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C2 bear */}
        <G><Line x1={46} y1={80} x2={46} y2={87} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={40} y={87} width={12} height={20} rx={1} fill="#64748b"/><Line x1={46} y1={107} x2={46} y2={114} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C3 bull — TOP WICK reaches $ Level 1 (wt=72) */}
        <G><Line x1={64} y1={72} x2={64} y2={78} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={58} y={78} width={12} height={26} rx={1} fill="#4ade80"/><Line x1={64} y1={104} x2={64} y2={111} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C4 bear — slight dip */}
        <G><Line x1={82} y1={82} x2={82} y2={89} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={76} y={89} width={12} height={18} rx={1} fill="#64748b"/><Line x1={82} y1={107} x2={82} y2={113} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C5 bull — partial bounce */}
        <G><Line x1={100} y1={100} x2={100} y2={106} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={94} y={106} width={12} height={20} rx={1} fill="#4ade80"/><Line x1={100} y1={126} x2={100} y2={132} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C6 bear — TOP WICK reaches $ Level 2 (wt=96) */}
        <G><Line x1={118} y1={96} x2={118} y2={103} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={112} y={103} width={12} height={22} rx={1} fill="#64748b"/><Line x1={118} y1={125} x2={118} y2={131} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C7 bull — also near $ Level 2 */}
        <G><Line x1={136} y1={98} x2={136} y2={104} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={130} y={104} width={12} height={18} rx={1} fill="#4ade80"/><Line x1={136} y1={122} x2={136} y2={128} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C8 bear — drop begins */}
        <G><Line x1={154} y1={108} x2={154} y2={115} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={148} y={115} width={12} height={28} rx={1} fill="#64748b"/><Line x1={154} y1={143} x2={154} y2={150} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C9 bear — accelerating down */}
        <G><Line x1={172} y1={138} x2={172} y2={146} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={166} y={146} width={12} height={38} rx={1} fill="#64748b"/><Line x1={172} y1={184} x2={172} y2={192} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C10 small bull bounce */}
        <G><Line x1={190} y1={182} x2={190} y2={188} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={184} y={188} width={12} height={14} rx={1} fill="#4ade80"/><Line x1={190} y1={202} x2={190} y2={208} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C11 big bear expansion */}
        <G><Line x1={208} y1={196} x2={208} y2={204} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={202} y={204} width={12} height={48} rx={1} fill="#64748b"/><Line x1={208} y1={252} x2={208} y2={260} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C12 bear continuation */}
        <G><Line x1={226} y1={232} x2={226} y2={238} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={220} y={238} width={12} height={16} rx={1} fill="#64748b"/><Line x1={226} y1={254} x2={226} y2={260} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        </G>

        {/* Bearish label */}
        <SvgText x={145} y={262} textAnchor="middle" fill="#f43f5e" fontSize={11} fontWeight="700" letterSpacing="0.5" fontFamily="sans-serif">{language === 'en' ? 'BEARISH EXAMPLE' : 'EJEMPLO BAJISTA'}</SvgText>

        {/* Panel separator */}
        <Line x1={328} y1={10} x2={328} y2={258} stroke="rgba(148,163,184,0.06)" strokeWidth={1}/>

        {/* ============================================================ */}
        {/* RIGHT PANEL: BULLISH EXAMPLE                                 */}
        {/* ============================================================ */}

        {/* $ Level 2 — FIRST/DEEPER low (y=226): long line from left edge, $ symbol at far left */}
        <Line x1={350} y1={226} x2={562} y2={226} stroke="rgba(148,163,184,0.28)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={350} y={241} fill="#f59e0b" fontSize={15} fontWeight="900" fontFamily="sans-serif">$</SvgText>

        {/* $ Level 1 — SECOND/HIGHER low (y=195): shorter line starting near C7, $ at far right */}
        <Line x1={467} y1={195} x2={582} y2={195} stroke="rgba(148,163,184,0.28)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={584} y={193} fill="#f59e0b" fontSize={15} fontWeight="900" fontFamily="sans-serif">$</SvgText>

        {/* === Bullish: drops to Level 2 FIRST (deeper low), bounces, HIGHER LOW at Level 1, BIG BULL === */}
        {/* C1 bear — starts high, trending down */}
        <G><Line x1={372} y1={64} x2={372} y2={70} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={366} y={70} width={12} height={30} rx={1} fill="#64748b"/><Line x1={372} y1={100} x2={372} y2={108} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C2 bull — small bounce */}
        <G><Line x1={390} y1={88} x2={390} y2={94} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={384} y={94} width={12} height={22} rx={1} fill="#4ade80"/><Line x1={390} y1={116} x2={390} y2={122} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C3 bear — continuing down */}
        <G><Line x1={408} y1={102} x2={408} y2={108} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={402} y={108} width={12} height={32} rx={1} fill="#64748b"/><Line x1={408} y1={140} x2={408} y2={148} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C4 bear — accelerating (still above Level 2) */}
        <G><Line x1={426} y1={136} x2={426} y2={142} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={420} y={142} width={12} height={34} rx={1} fill="#64748b"/><Line x1={426} y1={176} x2={426} y2={184} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C5 KEY — PIN BAR: small body, long bottom wick exactly at $ Level 2 (y=226) */}
        <G><Line x1={444} y1={187} x2={444} y2={193} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={438} y={193} width={12} height={8} rx={1} fill="#64748b"/><Line x1={444} y1={201} x2={444} y2={226} stroke="#94a3b8" strokeWidth={2} strokeLinecap="round"/></G>
        {/* C6 bull — bounce up from Level 2 */}
        <G><Line x1={462} y1={186} x2={462} y2={192} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={456} y={192} width={12} height={24} rx={1} fill="#4ade80"/><Line x1={462} y1={216} x2={462} y2={222} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C7 bear — drifts lower toward higher low zone */}
        <G><Line x1={480} y1={180} x2={480} y2={186} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={474} y={186} width={12} height={18} rx={1} fill="#64748b"/><Line x1={480} y1={204} x2={480} y2={212} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C8 KEY — PIN BAR: small body, long bottom wick exactly at $ Level 1 (y=195) */}
        <G><Line x1={498} y1={157} x2={498} y2={163} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={492} y={163} width={12} height={8} rx={1} fill="#64748b"/><Line x1={498} y1={171} x2={498} y2={195} stroke="#94a3b8" strokeWidth={2} strokeLinecap="round"/></G>
        {/* C9 BIG BULL — opens near Level 1, bottom wick at Level 1, closes at top */}
        <G><Line x1={516} y1={32} x2={516} y2={40} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/><Rect x={510} y={40} width={12} height={148} rx={1} fill="#4ade80" opacity={0.95}/><Line x1={516} y1={188} x2={516} y2={195} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/></G>
        {/* C10 bull */}
        <G><Line x1={534} y1={24} x2={534} y2={30} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={528} y={30} width={12} height={22} rx={1} fill="#4ade80"/><Line x1={534} y1={52} x2={534} y2={58} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C11 small bear */}
        <G><Line x1={552} y1={20} x2={552} y2={26} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={546} y={26} width={12} height={18} rx={1} fill="#64748b"/><Line x1={552} y1={44} x2={552} y2={50} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C12 big bull — final push up */}
        <G><Line x1={570} y1={10} x2={570} y2={16} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={564} y={16} width={12} height={38} rx={1} fill="#4ade80"/><Line x1={570} y1={54} x2={570} y2={60} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>

        {/* Bullish label */}
        <SvgText x={490} y={262} textAnchor="middle" fill="#22c55e" fontSize={11} fontWeight="700" letterSpacing="0.5" fontFamily="sans-serif">{language === 'en' ? 'BULLISH EXAMPLE' : 'EJEMPLO ALCISTA'}</SvgText>

        </G>
      </Svg>
    </View>
  );
}

// High Resistance Liquidity — Bearish & Bullish: price pokes through $ level then gets REJECTED
export function HighResistanceLiquidityDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 660 320">
        <Rect width={660} height={320} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 10 Q 0 0 10 0 L 650 0 Q 660 0 660 10 L 660 40 L 0 40 Z" fill="#111827"/>
        <Circle cx={24} cy={20} r={3.5} fill="#f59e0b"/>
        <SvgText x={36} y={24} fill="#f59e0b" fontSize={12} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'HIGH RESISTANCE LIQUIDITY' : 'LIQUIDEZ DE ALTA RESISTENCIA'}</SvgText>
        <Line x1={0} y1={40} x2={660} y2={40} stroke="rgba(255,255,255,0.05)" strokeWidth={1.5}/>

        <G transform="translate(0, 40)">

        {/* Subtle grid dots */}
        {[0,1,2,3,4,5,6,7,8,9].map(r => [0,1,2,3,4,5,6,7,8,9,10,11].map(c => (
          <Circle key={`hr-${r}-${c}`} cx={10+c*58} cy={8+r*28} r={0.8} fill="rgba(148,163,184,0.05)"/>
        )))}

        {/* ============================================================ */}
        {/* LEFT PANEL: BEARISH EXAMPLE                                  */}
        {/* Price rallies to $ level, ONE candle pokes above (pink box), */}
        {/* then gets rejected hard downward                             */}
        {/* ============================================================ */}

        <G transform="translate(0, -26)">
        {/* $ Level dotted line at y=88 — sits at the TOP WICK of the prior swing high (C5) */}
        <Line x1={20} y1={88} x2={308} y2={88} stroke="rgba(148,163,184,0.28)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={8} y={86} fill="#f59e0b" fontSize={15} fontWeight="900" fontFamily="sans-serif">$</SvgText>

        {/* Pink highlight box — from $ line (y=88) UP to wick tops of C7 & C8 (y=63) */}
        <Rect x={136} y={63} width={44} height={25} rx={3} fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.35)" strokeWidth={1}/>

        {/* === Bearish candles — gapless flow, each opens at previous close === */}
        {/* C1 bear */}
        <G><Line x1={35} y1={186} x2={35} y2={192} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={29} y={192} width={12} height={20} rx={1} fill="#64748b"/><Line x1={35} y1={212} x2={35} y2={218} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C2 bull — opens near C1 close (y=212 → y=208) */}
        <G><Line x1={53} y1={178} x2={53} y2={184} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={47} y={184} width={12} height={24} rx={1} fill="#4ade80"/><Line x1={53} y1={208} x2={53} y2={214} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C3 bear — opens near C2 close (y=184 → y=168) */}
        <G><Line x1={71} y1={162} x2={71} y2={168} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={65} y={168} width={12} height={20} rx={1} fill="#64748b"/><Line x1={71} y1={188} x2={71} y2={194} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C4 bull — opens near C3 close (y=188 → y=170) */}
        <G><Line x1={89} y1={140} x2={89} y2={146} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={83} y={146} width={12} height={24} rx={1} fill="#4ade80"/><Line x1={89} y1={170} x2={89} y2={176} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C5 PRIOR HIGH — bull, top wick EXACTLY at $ level (y=88), opens near C4 close (y=148) */}
        <G><Line x1={107} y1={88} x2={107} y2={96} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={101} y={96} width={12} height={52} rx={1} fill="#4ade80"/><Line x1={107} y1={148} x2={107} y2={155} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C6 bear pullback — opens near C5 close (y=96 → y=104), closes at y=116 */}
        <G><Line x1={125} y1={96} x2={125} y2={104} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={119} y={104} width={12} height={12} rx={1} fill="#64748b"/><Line x1={125} y1={116} x2={125} y2={122} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C7 SWEEP #1 — bull, opens at y=116 (= C6 close, ZERO GAP), top wick at y=63 above $ */}
        <G><Line x1={143} y1={63} x2={143} y2={72} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/><Rect x={137} y={72} width={12} height={44} rx={1} fill="#4ade80"/><Line x1={143} y1={116} x2={143} y2={123} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C8 SWEEP #2 — bear, opens at y=72 (= C7 close, ZERO GAP), top wick also at y=63 */}
        <G><Line x1={161} y1={63} x2={161} y2={72} stroke="#94a3b8" strokeWidth={2} strokeLinecap="round"/><Rect x={155} y={72} width={12} height={24} rx={1} fill="#64748b"/><Line x1={161} y1={96} x2={161} y2={103} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C9 BIG BEAR REJECTION — opens near C8 close (y=96 → y=106), collapses hard */}
        <G><Line x1={179} y1={100} x2={179} y2={106} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={173} y={106} width={12} height={92} rx={1} fill="#64748b"/><Line x1={179} y1={198} x2={179} y2={206} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C10 bear — opens near C9 close (y=198 → y=200) */}
        <G><Line x1={197} y1={194} x2={197} y2={200} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={191} y={200} width={12} height={28} rx={1} fill="#64748b"/><Line x1={197} y1={228} x2={197} y2={234} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C11 small bear — opens near C10 close (y=228 → y=222) */}
        <G><Line x1={215} y1={218} x2={215} y2={222} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={209} y={222} width={12} height={18} rx={1} fill="#64748b"/><Line x1={215} y1={240} x2={215} y2={246} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        </G>

        {/* Bearish label */}
        <SvgText x={125} y={262} textAnchor="middle" fill="#f43f5e" fontSize={11} fontWeight="700" letterSpacing="0.5" fontFamily="sans-serif">{language === 'en' ? 'BEARISH EXAMPLE' : 'EJEMPLO BAJISTA'}</SvgText>



        {/* Panel separator */}
        <Line x1={328} y1={10} x2={328} y2={265} stroke="rgba(148,163,184,0.06)" strokeWidth={1}/>

        {/* ============================================================ */}
        {/* RIGHT PANEL: BULLISH EXAMPLE                                 */}
        {/* Price drops to $ level, ONE candle pokes below (pink box),  */}
        {/* then gets rejected hard upward                               */}
        {/* ============================================================ */}

        {/* $ Level dotted line at y=198 — sits at BOTTOM WICK of prior swing low (C7) */}
        <Line x1={350} y1={198} x2={638} y2={198} stroke="rgba(148,163,184,0.28)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={352} y={213} fill="#f59e0b" fontSize={15} fontWeight="900" fontFamily="sans-serif">$</SvgText>

        {/* Pink highlight box — from $ line (y=198) DOWN to C9's deeper wick bottom (y=232) */}
        <Rect x={501} y={198} width={40} height={34} rx={3} fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.35)" strokeWidth={1}/>

        {/* === Bullish candles — gapless flow, each opens at previous close === */}
        {/* C1 bear — starts high, trending down */}
        <G><Line x1={365} y1={60} x2={365} y2={68} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={359} y={68} width={12} height={28} rx={1} fill="#64748b"/><Line x1={365} y1={96} x2={365} y2={104} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C2 bull — small bounce, opens near C1 close (y=96 → y=100) */}
        <G><Line x1={383} y1={76} x2={383} y2={82} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={377} y={82} width={12} height={18} rx={1} fill="#4ade80"/><Line x1={383} y1={100} x2={383} y2={106} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C3 bear — opens near C2 close (y=82 → y=84) */}
        <G><Line x1={401} y1={76} x2={401} y2={84} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={395} y={84} width={12} height={24} rx={1} fill="#64748b"/><Line x1={401} y1={108} x2={401} y2={116} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C4 bull — opens near C3 close (y=108 → y=106) */}
        <G><Line x1={419} y1={98} x2={419} y2={106} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={413} y={106} width={12} height={18} rx={1} fill="#4ade80"/><Line x1={419} y1={124} x2={419} y2={130} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C5 bear — opens near C4 close (y=106 → y=108) */}
        <G><Line x1={437} y1={100} x2={437} y2={108} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={431} y={108} width={12} height={26} rx={1} fill="#64748b"/><Line x1={437} y1={134} x2={437} y2={142} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C6 bear — opens near C5 close (y=134 → y=136) */}
        <G><Line x1={455} y1={128} x2={455} y2={136} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={449} y={136} width={12} height={26} rx={1} fill="#64748b"/><Line x1={455} y1={162} x2={455} y2={170} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C7 PRIOR LOW — bear, bottom wick EXACTLY at $ level (y=198), establishes the level */}
        <G><Line x1={473} y1={160} x2={473} y2={168} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={467} y={168} width={12} height={20} rx={1} fill="#64748b"/><Line x1={473} y1={188} x2={473} y2={198} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C8 bull bounce — opens at y=188 (= C7 close, ZERO GAP), small body */}
        <G><Line x1={491} y1={168} x2={491} y2={178} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={485} y={178} width={12} height={10} rx={1} fill="#4ade80"/><Line x1={491} y1={188} x2={491} y2={196} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C9 SWEEP #1 — bear, upper wick tip at y=178 (C8 close, gapless via wick), BODY ENTIRELY BELOW $ (y=202-212), LONGER bottom wick to y=232 */}
        <G><Line x1={509} y1={178} x2={509} y2={202} stroke="#94a3b8" strokeWidth={2} strokeLinecap="round"/><Rect x={503} y={202} width={12} height={10} rx={1} fill="#64748b"/><Line x1={509} y1={212} x2={509} y2={232} stroke="#94a3b8" strokeWidth={2} strokeLinecap="round"/></G>
        {/* C10 SWEEP #2 — bull, opens at y=212 (= C9 close, ZERO GAP), BODY ENTIRELY BELOW $ (y=202-212), SHORTER bottom wick to y=220 */}
        <G><Line x1={527} y1={182} x2={527} y2={202} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/><Rect x={521} y={202} width={12} height={10} rx={1} fill="#4ade80"/><Line x1={527} y1={212} x2={527} y2={220} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/></G>
        {/* C11 BIG BULL REVERSAL — opens at y=202 (= C10 close, ZERO GAP), rockets up */}
        <G><Line x1={545} y1={48} x2={545} y2={56} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/><Rect x={539} y={56} width={12} height={146} rx={1} fill="#4ade80" opacity={0.95}/><Line x1={545} y1={202} x2={545} y2={210} stroke="#22c55e" strokeWidth={2} strokeLinecap="round"/></G>
        {/* C12 bull */}
        <G><Line x1={563} y1={36} x2={563} y2={44} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={557} y={44} width={12} height={24} rx={1} fill="#4ade80"/><Line x1={563} y1={68} x2={563} y2={74} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C13 small bear */}
        <G><Line x1={581} y1={32} x2={581} y2={40} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={575} y={40} width={12} height={18} rx={1} fill="#64748b"/><Line x1={581} y1={58} x2={581} y2={64} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/></G>
        {/* C14 bull — final push up */}
        <G><Line x1={599} y1={16} x2={599} y2={22} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={593} y={22} width={12} height={34} rx={1} fill="#4ade80"/><Line x1={599} y1={56} x2={599} y2={62} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/></G>

        {/* Bullish label */}
        <SvgText x={492} y={262} textAnchor="middle" fill="#22c55e" fontSize={11} fontWeight="700" letterSpacing="0.5" fontFamily="sans-serif">{language === 'en' ? 'BULLISH EXAMPLE' : 'EJEMPLO ALCISTA'}</SvgText>

        </G>
      </Svg>
    </View>
  );
}

// FVG Diagram
export function FVGDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 240">
        <Rect width={400} height={240} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'FAIR VALUE GAP (FVG)' : 'FAIR VALUE GAP (FVG)'}</SvgText>
        <SvgText x={160} y={19} fill="#64748b" fontSize={9}>{language === 'en' ? '— A 3-candle imbalance' : '— Un desequilibrio de 3 velas'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* FVG zone shaded — between wick 1 high (140) and wick 3 low (90) */}
        <Rect x={115} y={90} width={180} height={50} fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth={1} strokeDasharray="4,2"/>
        
        {/* CE line at midpoint */}
        <Line x1={115} y1={115} x2={295} y2={115} stroke="#818cf8" strokeWidth={1.5} strokeDasharray="4,4"/>
        <Rect x={215} y={110} width={34} height={10} rx={2} fill="#6366f1"/>
        <SvgText x={232} y={118} textAnchor="middle" fill="#ffffff" fontSize={7} fontWeight="700">{language === 'en' ? 'CE 50%' : 'CE 50%'}</SvgText>

        {/* Candles */}
        {/* C1 (Bear) */}
        <G><Line x1={40} y1={180} x2={40} y2={210} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={35} y={190} width={10} height={15} rx={1} fill="#64748b"/></G>
        
        {/* C2 (Bull) */}
        <G><Line x1={80} y1={180} x2={80} y2={210} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={75} y={190} width={10} height={15} rx={1} fill="#4ade80"/></G>

        {/* FVG Candle 1 */}
        <G><Line x1={120} y1={140} x2={120} y2={200} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={115} y={160} width={10} height={30} rx={1} fill="#4ade80"/></G>
        <SvgText x={120} y={225} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="700">1</SvgText>
        
        {/* FVG Candle 2 (Expansion) */}
        <G><Line x1={160} y1={70} x2={160} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={155} y={80} width={10} height={80} rx={1} fill="#4ade80"/></G>
        <SvgText x={160} y={225} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="700">2</SvgText>
        
        {/* FVG Candle 3 */}
        <G><Line x1={200} y1={50} x2={200} y2={90} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={195} y={60} width={10} height={20} rx={1} fill="#4ade80"/></G>
        <SvgText x={200} y={225} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="700">3</SvgText>

        {/* FVG Return Candles */}
        {/* Return 1 (Bear) */}
        <G><Line x1={240} y1={50} x2={240} y2={90} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={235} y={60} width={10} height={20} rx={1} fill="#64748b"/></G>
        {/* Return 2 (Bear) - hits CE */}
        <G><Line x1={280} y1={70} x2={280} y2={115} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={275} y={80} width={10} height={25} rx={1} fill="#64748b"/></G>
        {/* Continuation (Bull) */}
        <G><Line x1={320} y1={50} x2={320} y2={120} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={315} y={70} width={10} height={35} rx={1} fill="#4ade80"/></G>

        {/* Annotations */}
        {/* Gap indicator arrows */}
        <Line x1={105} y1={90} x2={105} y2={140} stroke="rgba(148,163,184,0.4)" strokeWidth={1}/>
        <Line x1={102} y1={90} x2={108} y2={90} stroke="rgba(148,163,184,0.4)" strokeWidth={1}/>
        <Line x1={102} y1={140} x2={108} y2={140} stroke="rgba(148,163,184,0.4)" strokeWidth={1}/>
        <SvgText x={98} y={114} textAnchor="end" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Wicks do not' : 'Las mechas no'}</SvgText>
        <SvgText x={98} y={124} textAnchor="end" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'overlap' : 'se superponen'}</SvgText>

        {/* FVG label */}
        <Rect x={132} y={108} width={28} height={14} rx={3} fill="#4f46e5"/>
        <SvgText x={146} y={118} textAnchor="middle" fill="#ffffff" fontSize={8} fontWeight="700">{language === 'en' ? 'FVG' : 'FVG'}</SvgText>

        {/* Price returns path */}
        <Path d="M 215 60 Q 250 45 275 70" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>
        <Rect x={language === 'en' ? 225 : 195} y={36} width={language === 'en' ? 90 : 150} height={14} rx={3} fill="#f59e0b"/>
        <SvgText x={270} y={46} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Price returns to fill FVG' : 'El precio regresa para llenar el FVG'}</SvgText>

      </Svg>
    </View>
  );
}

// Inverse FVG Diagram
export function InverseFVGDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 240">
        <Rect width={400} height={240} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f43f5e"/>
        <SvgText x={30} y={19} fill="#f43f5e" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'INVERSE FVG (iFVG)' : 'FVG INVERSO (iFVG)'}</SvgText>
        <SvgText x={160} y={19} fill="#64748b" fontSize={9}>{language === 'en' ? '— FVG flips from Support to Resistance' : '— El FVG cambia de Soporte a Resistencia'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Original FVG Zone (Support) */}
        <Rect x={75} y={90} width={85} height={50} fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.3)" strokeWidth={1} strokeDasharray="4,2"/>
        <SvgText x={117} y={118} textAnchor="middle" fill="#10b981" fontSize={8} fontWeight="700">{language === 'en' ? 'FVG' : 'FVG'}</SvgText>

        {/* Inverse FVG Zone (Resistance) */}
        <Rect x={160} y={90} width={200} height={50} fill="rgba(244,63,94,0.15)" stroke="rgba(244,63,94,0.4)" strokeWidth={1} strokeDasharray="4,2"/>
        
        {/* CE line for iFVG */}
        <Line x1={160} y1={115} x2={335} y2={115} stroke="#fb7185" strokeWidth={1.5} strokeDasharray="4,4"/>
        <Rect x={340} y={110} width={34} height={10} rx={2} fill="#e11d48"/>
        <SvgText x={357} y={118} textAnchor="middle" fill="#ffffff" fontSize={7} fontWeight="700">{language === 'en' ? 'CE 50%' : 'CE 50%'}</SvgText>

        {/* Candles */}
        {/* FVG Candle 1 */}
        <G><Line x1={40} y1={140} x2={40} y2={200} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={35} y={160} width={10} height={30} rx={1} fill="#4ade80"/></G>
        
        {/* FVG Candle 2 (Expansion) */}
        <G><Line x1={80} y1={70} x2={80} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={75} y={80} width={10} height={80} rx={1} fill="#4ade80"/></G>
        
        {/* FVG Candle 3 */}
        <G><Line x1={120} y1={50} x2={120} y2={90} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={115} y={60} width={10} height={20} rx={1} fill="#4ade80"/></G>

        {/* Price drops into FVG */}
        <G><Line x1={160} y1={60} x2={160} y2={110} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={155} y={70} width={10} height={35} rx={1} fill="#64748b"/></G>

        {/* Price crashes THROUGH FVG (Inversion) */}
        <G><Line x1={200} y1={90} x2={200} y2={180} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={195} y={100} width={10} height={70} rx={1} fill="#64748b"/></G>
        
        {/* Price starts returning */}
        <G><Line x1={240} y1={150} x2={240} y2={190} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={235} y={160} width={10} height={25} rx={1} fill="#4ade80"/></G>

        {/* Price RETESTS iFVG CE (Resistance) */}
        <G><Line x1={280} y1={115} x2={280} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={275} y={130} width={10} height={35} rx={1} fill="#4ade80"/></G>

        {/* Continuation (Bearish Drop) */}
        <G><Line x1={320} y1={115} x2={320} y2={210} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={315} y={130} width={10} height={70} rx={1} fill="#64748b"/></G>

        {/* Annotations */}
        {/* iFVG label */}
        <Rect x={170} y={108} width={32} height={14} rx={3} fill="#e11d48"/>
        <SvgText x={186} y={118} textAnchor="middle" fill="#ffffff" fontSize={8} fontWeight="700">{language === 'en' ? 'iFVG' : 'iFVG'}</SvgText>

        {/* Breakdown annotation */}
        <Path d="M 275 110 Q 285 90 295 110" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>
        <Rect x={language === 'en' ? 245 : 215} y={75} width={language === 'en' ? 90 : 150} height={14} rx={3} fill="#f59e0b"/>
        <SvgText x={290} y={85} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Price retests iFVG' : 'El precio vuelve a probar el iFVG'}</SvgText>
      </Svg>
    </View>
  );
}

// Order Block Diagram
export function OrderBlockDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 240">
        <Rect width={400} height={240} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f59e0b"/>
        <SvgText x={30} y={19} fill="#f59e0b" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BULLISH ORDER BLOCK (OB)' : 'ORDER BLOCK ALCISTA (OB)'}</SvgText>
        <SvgText x={190} y={19} fill="#64748b" fontSize={9}>{language === 'en' ? '— The last down candle before expansion' : '— La última vela bajista antes de la expansión'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* OB Zone Shaded (High 180, Low 230) */}
        <Rect x={130} y={180} width={250} height={50} fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" strokeWidth={1} strokeDasharray="4,2"/>
        
        {/* CE line at midpoint (205) */}
        <Line x1={130} y1={205} x2={385} y2={205} stroke="#fcd34d" strokeWidth={1.5} strokeDasharray="4,4"/>
        
        {/* CE 50% Badge */}
        <Rect x={345} y={200} width={36} height={10} rx={2} fill="#f59e0b"/>
        <SvgText x={363} y={208} textAnchor="middle" fill="#0f172a" fontSize={7} fontWeight="700">{language === 'en' ? 'CE 50%' : 'CE 50%'}</SvgText>

        {/* Candles */}
        {/* C0 (Bear) */}
        <G><Line x1={15} y1={110} x2={15} y2={150} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={10} y={120} width={10} height={25} rx={1} fill="#64748b"/></G>

        {/* C1 (Bear) */}
        <G><Line x1={50} y1={140} x2={50} y2={180} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={45} y={145} width={10} height={30} rx={1} fill="#64748b"/></G>
        
        {/* C2 (Bear) */}
        <G><Line x1={85} y1={165} x2={85} y2={200} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={80} y={175} width={10} height={15} rx={1} fill="#64748b"/></G>

        {/* C3 (OB - Bearish) - Now gray like the others */}
        <G><Line x1={125} y1={180} x2={125} y2={230} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={120} y={190} width={10} height={30} rx={1} fill="#64748b"/></G>
        
        {/* Highlight Box around OB */}
        <Rect x={116} y={176} width={18} height={58} rx={3} fill="none" stroke="#f59e0b" strokeWidth={1.5} />
        
        {/* C4 (Bull Expansion) */}
        <G><Line x1={165} y1={100} x2={165} y2={225} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={160} y={110} width={10} height={110} rx={1} fill="#4ade80"/></G>
        
        {/* C5 (Bull) */}
        <G><Line x1={205} y1={60} x2={205} y2={115} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={200} y={70} width={10} height={40} rx={1} fill="#4ade80"/></G>

        {/* Price Returns */}
        {/* C6 (Bear) */}
        <G><Line x1={245} y1={60} x2={245} y2={135} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={240} y={70} width={10} height={60} rx={1} fill="#64748b"/></G>

        {/* C7 (Bear) - Retest OB */}
        <G><Line x1={285} y1={120} x2={285} y2={205} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={280} y={130} width={10} height={50} rx={1} fill="#64748b"/></G>

        {/* C8 (Bull) - Rejection from OB */}
        <G><Line x1={325} y1={110} x2={325} y2={185} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={320} y={120} width={10} height={60} rx={1} fill="#4ade80"/></G>

        {/* C9 (Bull) - Continuation */}
        <G><Line x1={365} y1={50} x2={365} y2={130} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={360} y={70} width={10} height={50} rx={1} fill="#4ade80"/></G>

        {/* Annotations */}
        {/* OB label */}
        <Rect x={81} y={198} width={28} height={14} rx={3} fill="#f59e0b"/>
        <SvgText x={95} y={208} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'OB' : 'OB'}</SvgText>

        {/* Expansion label */}
        <Rect x={20} y={60} width={130} height={14} rx={3} fill="#10b981"/>
        <SvgText x={85} y={70} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Strong bullish displacement' : 'Fuerte desplazamiento alcista'}</SvgText>
        <Path d="M 165 105 Q 165 67 150 67" fill="none" stroke="#10b981" strokeWidth={1.5} strokeDasharray="4,3"/>

        {/* Retest label */}
        <Rect x={language === 'en' ? 225 : 202} y={35} width={language === 'en' ? 110 : 156} height={14} rx={3} fill="#f59e0b"/>
        <SvgText x={280} y={45} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Price returns to OB zone' : 'El precio regresa a la zona del OB'}</SvgText>
        <Path d="M 285 110 Q 285 65 280 49" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>

      </Svg>
    </View>
  );
}

// Bearish Order Block Diagram
export function BearishOrderBlockDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 240">
        <Rect width={400} height={240} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f43f5e"/>
        <SvgText x={30} y={19} fill="#f43f5e" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BEARISH ORDER BLOCK (OB)' : 'ORDER BLOCK BAJISTA (OB)'}</SvgText>
        <SvgText x={195} y={19} fill="#64748b" fontSize={9}>{language === 'en' ? '— The last up candle before expansion' : '— La última vela alcista antes de la expansión'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* OB Zone Shaded (High 60, Low 110) */}
        <Rect x={130} y={60} width={250} height={50} fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.3)" strokeWidth={1} strokeDasharray="4,2"/>
        
        {/* CE line at midpoint (85) */}
        <Line x1={130} y1={85} x2={385} y2={85} stroke="#fda4af" strokeWidth={1.5} strokeDasharray="4,4"/>
        
        {/* CE 50% Badge */}
        <Rect x={345} y={80} width={36} height={10} rx={2} fill="#f43f5e"/>
        <SvgText x={363} y={88} textAnchor="middle" fill="#0f172a" fontSize={7} fontWeight="700">{language === 'en' ? 'CE 50%' : 'CE 50%'}</SvgText>

        {/* Candles */}
        {/* C0 (Bull) */}
        <G><Line x1={15} y1={140} x2={15} y2={180} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={10} y={145} width={10} height={25} rx={1} fill="#4ade80"/></G>

        {/* C1 (Bull) */}
        <G><Line x1={50} y1={110} x2={50} y2={150} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={45} y={115} width={10} height={30} rx={1} fill="#4ade80"/></G>
        
        {/* C2 (Bull) */}
        <G><Line x1={85} y1={90} x2={85} y2={125} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={80} y={100} width={10} height={15} rx={1} fill="#4ade80"/></G>

        {/* C3 (OB - Bullish) - Green */}
        <G><Line x1={125} y1={60} x2={125} y2={110} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={120} y={70} width={10} height={30} rx={1} fill="#4ade80"/></G>
        
        {/* Highlight Box around OB */}
        <Rect x={116} y={56} width={18} height={58} rx={3} fill="none" stroke="#f43f5e" strokeWidth={1.5} />
        
        {/* C4 (Bear Expansion) - Gray */}
        <G><Line x1={165} y1={65} x2={165} y2={190} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={160} y={70} width={10} height={110} rx={1} fill="#64748b"/></G>
        
        {/* C5 (Bear) - Gray */}
        <G><Line x1={205} y1={175} x2={205} y2={230} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={200} y={180} width={10} height={40} rx={1} fill="#64748b"/></G>

        {/* Price Returns */}
        {/* C6 (Bull) */}
        <G><Line x1={245} y1={155} x2={245} y2={230} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={240} y={160} width={10} height={60} rx={1} fill="#4ade80"/></G>

        {/* C7 (Bull) - Retest OB */}
        <G><Line x1={285} y1={85} x2={285} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={280} y={110} width={10} height={50} rx={1} fill="#4ade80"/></G>

        {/* C8 (Bear) - Rejection from OB - Gray */}
        <G><Line x1={325} y1={105} x2={325} y2={180} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={320} y={110} width={10} height={60} rx={1} fill="#64748b"/></G>

        {/* C9 (Bear) - Continuation - Gray */}
        <G><Line x1={365} y1={160} x2={365} y2={235} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={360} y={170} width={10} height={50} rx={1} fill="#64748b"/></G>

        {/* Annotations */}
        {/* OB label - Moved up to avoid C2 */}
        <Rect x={81} y={64} width={28} height={14} rx={3} fill="#f43f5e"/>
        <SvgText x={95} y={74} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'OB' : 'OB'}</SvgText>

        {/* Expansion label */}
        <Rect x={20} y={210} width={130} height={14} rx={3} fill="#f43f5e"/>
        <SvgText x={85} y={220} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Strong bearish displacement' : 'Fuerte desplazamiento bajista'}</SvgText>
        <Path d="M 165 185 Q 165 217 150 217" fill="none" stroke="#f43f5e" strokeWidth={1.5} strokeDasharray="4,3"/>

        {/* Retest label */}
        <Rect x={language === 'en' ? 225 : 202} y={40} width={language === 'en' ? 110 : 156} height={14} rx={3} fill="#f43f5e"/>
        <SvgText x={280} y={50} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Price returns to OB zone' : 'El precio regresa a la zona del OB'}</SvgText>
        <Path d="M 285 80 Q 285 47 280 47" fill="none" stroke="#f43f5e" strokeWidth={1.5} strokeDasharray="4,3"/>

      </Svg>
    </View>
  );
}

// Bullish Premium & Discount Diagram
export function BullishPremiumDiscountDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 280">
        <Rect width={400} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">BULLISH PREMIUM & DISCOUNT</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Zones */}
        {/* Premium: Top half. Y: 60 to 150 (Height 90) */}
        <Rect x={60} y={60} width={260} height={90} fill="rgba(244,63,94,0.03)" />
        <SvgText x={190} y={110} textAnchor="middle" fill="#f43f5e" fontSize={16} fontWeight="800" opacity={0.2} letterSpacing="4">{language === 'en' ? 'PREMIUM' : 'PREMIUM'}</SvgText>

        {/* Discount: Bottom half. Y: 150 to 240 (Height 90) */}
        <Rect x={60} y={150} width={260} height={90} fill="rgba(16,185,129,0.03)" />
        <SvgText x={190} y={200} textAnchor="middle" fill="#10b981" fontSize={16} fontWeight="800" opacity={0.2} letterSpacing="4">{language === 'en' ? 'DISCOUNT' : 'DISCOUNT'}</SvgText>

        {/* EQ Line */}
        <Line x1={60} y1={150} x2={320} y2={150} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4,2" />
        <SvgText x={330} y={153} fill="#94a3b8" fontSize={9} fontWeight="700">{language === 'en' ? 'EQ (50%)' : 'EQ (50%)'}</SvgText>

        {/* Bullish OTE Zone (61.8 - 79%) */}
        {/* Range: 180 points. 61.8% = 111.24 from top. 60+111.24 = 171. 79% = 142.2 from top. 60+142.2 = 202. */}
        <Rect x={60} y={171} width={260} height={31} fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.3)" strokeWidth={1} strokeDasharray="2,2"/>
        <SvgText x={68} y={185} fill="#34d399" fontSize={9} fontWeight="600">{language === 'en' ? 'OTE (61.8-79%)' : 'OTE (61.8-79%)'}</SvgText>
        <SvgText x={68} y={198} fill="#34d399" fontSize={8}>{language === 'en' ? 'Optimal Buy Zone' : 'Zona de Compra Óptima'}</SvgText>

        {/* High / Low labels */}
        <Line x1={60} y1={60} x2={320} y2={60} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
        <SvgText x={330} y={63} fill="#94a3b8" fontSize={9}>{language === 'en' ? 'High (1.0)' : 'Alto (1.0)'}</SvgText>

        <Line x1={60} y1={240} x2={320} y2={240} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
        <SvgText x={330} y={243} fill="#94a3b8" fontSize={9}>{language === 'en' ? 'Low (0.0)' : 'Bajo (0.0)'}</SvgText>

        {/* Market Structure Path */}
        <Path d="M 80 240 L 160 60 L 250 186 L 310 40" fill="none" stroke="#34d399" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
        
        {/* Glow */}
        <Path d="M 80 240 L 160 60 L 250 186 L 310 40" fill="none" stroke="rgba(52,211,153,0.15)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/>

        {/* Dots & Labels */}
        <Circle cx={80} cy={240} r={3} fill="#34d399"/>
        <SvgText x={80} y={255} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Swing Low' : 'Mínimo (Swing Low)'}</SvgText>
        
        <Circle cx={160} cy={60} r={3} fill="#34d399"/>
        <SvgText x={160} y={50} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Swing High' : 'Máximo (Swing High)'}</SvgText>
        
        <Circle cx={250} cy={186} r={4} fill="#10b981" stroke="#0b1120" strokeWidth={2}/>
        
        {/* Entry indicator */}
        <Path d="M 250 210 L 250 195" stroke="#10b981" strokeWidth={1.5}/>
        <polygon points="250,192 247,197 253,197" fill="#10b981"/>
        <SvgText x={250} y={222} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight="700">{language === 'en' ? 'LONG' : 'LARGO'}</SvgText>

        {/* Full Range bracket */}
        <Line x1={45} y1={60} x2={45} y2={240} stroke="rgba(148,163,184,0.3)" strokeWidth={1} />
        <Line x1={42} y1={60} x2={48} y2={60} stroke="rgba(148,163,184,0.3)" strokeWidth={1} />
        <Line x1={42} y1={240} x2={48} y2={240} stroke="rgba(148,163,184,0.3)" strokeWidth={1} />
        <SvgText x={38} y={150} fill="#94a3b8" fontSize={9} textAnchor="middle" transform="rotate(-90, 38, 150)">{language === 'en' ? 'Price Range' : 'Rango de Precio'}</SvgText>
      </Svg>
    </View>
  );
}

// Bearish Premium & Discount Diagram
export function BearishPremiumDiscountDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 280">
        <Rect width={400} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f43f5e"/>
        <SvgText x={30} y={19} fill="#f43f5e" fontSize={10} fontWeight="700" letterSpacing="0.5">BEARISH PREMIUM & DISCOUNT</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Zones */}
        {/* Premium: Top half. Y: 60 to 150 (Height 90) */}
        <Rect x={60} y={60} width={260} height={90} fill="rgba(244,63,94,0.03)" />
        <SvgText x={190} y={110} textAnchor="middle" fill="#f43f5e" fontSize={16} fontWeight="800" opacity={0.2} letterSpacing="4">{language === 'en' ? 'PREMIUM' : 'PREMIUM'}</SvgText>

        {/* Discount: Bottom half. Y: 150 to 240 (Height 90) */}
        <Rect x={60} y={150} width={260} height={90} fill="rgba(16,185,129,0.03)" />
        <SvgText x={190} y={200} textAnchor="middle" fill="#10b981" fontSize={16} fontWeight="800" opacity={0.2} letterSpacing="4">{language === 'en' ? 'DISCOUNT' : 'DISCOUNT'}</SvgText>

        {/* EQ Line */}
        <Line x1={60} y1={150} x2={320} y2={150} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="4,2" />
        <SvgText x={330} y={153} fill="#94a3b8" fontSize={9} fontWeight="700">{language === 'en' ? 'EQ (50%)' : 'EQ (50%)'}</SvgText>

        {/* Bearish OTE Zone (61.8 - 79%) */}
        {/* Range: 180 points. 61.8% = 111.24 from bottom (240). 240-111.24 = 128.76. 79% = 142.2 from bottom. 240-142.2 = 97.8. */}
        {/* Y starts at 98, ends at 129. Height = 31 */}
        <Rect x={60} y={98} width={260} height={31} fill="rgba(244,63,94,0.12)" stroke="rgba(244,63,94,0.3)" strokeWidth={1} strokeDasharray="2,2"/>
        <SvgText x={68} y={110} fill="#fb7185" fontSize={9} fontWeight="600">{language === 'en' ? 'OTE (61.8-79%)' : 'OTE (61.8-79%)'}</SvgText>
        <SvgText x={68} y={123} fill="#fb7185" fontSize={8}>{language === 'en' ? 'Optimal Sell Zone' : 'Zona de Venta Óptima'}</SvgText>

        {/* High / Low labels */}
        <Line x1={60} y1={60} x2={320} y2={60} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
        <SvgText x={330} y={63} fill="#94a3b8" fontSize={9}>{language === 'en' ? 'High (1.0)' : 'Alto (1.0)'}</SvgText>

        <Line x1={60} y1={240} x2={320} y2={240} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
        <SvgText x={330} y={243} fill="#94a3b8" fontSize={9}>{language === 'en' ? 'Low (0.0)' : 'Bajo (0.0)'}</SvgText>

        {/* Market Structure Path */}
        <Path d="M 80 60 L 160 240 L 250 113.5 L 310 260" fill="none" stroke="#fb7185" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
        
        {/* Glow */}
        <Path d="M 80 60 L 160 240 L 250 113.5 L 310 260" fill="none" stroke="rgba(251,113,133,0.15)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/>

        {/* Dots & Labels */}
        <Circle cx={80} cy={60} r={3} fill="#fb7185"/>
        <SvgText x={80} y={50} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Swing High' : 'Máximo (Swing High)'}</SvgText>
        
        <Circle cx={160} cy={240} r={3} fill="#fb7185"/>
        <SvgText x={160} y={255} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Swing Low' : 'Mínimo (Swing Low)'}</SvgText>
        
        <Circle cx={250} cy={113.5} r={4} fill="#f43f5e" stroke="#0b1120" strokeWidth={2}/>
        
        {/* Entry indicator */}
        <Path d="M 250 89 L 250 104" stroke="#f43f5e" strokeWidth={1.5}/>
        <polygon points="250,107 247,102 253,102" fill="#f43f5e"/>
        <SvgText x={250} y={83} textAnchor="middle" fill="#f43f5e" fontSize={9} fontWeight="700">{language === 'en' ? 'SHORT' : 'CORTO'}</SvgText>

        {/* Full Range bracket */}
        <Line x1={45} y1={60} x2={45} y2={240} stroke="rgba(148,163,184,0.3)" strokeWidth={1} />
        <Line x1={42} y1={60} x2={48} y2={60} stroke="rgba(148,163,184,0.3)" strokeWidth={1} />
        <Line x1={42} y1={240} x2={48} y2={240} stroke="rgba(148,163,184,0.3)" strokeWidth={1} />
        <SvgText x={38} y={150} fill="#94a3b8" fontSize={9} textAnchor="middle" transform="rotate(-90, 38, 150)">{language === 'en' ? 'Price Range' : 'Rango de Precio'}</SvgText>
      </Svg>
    </View>
  );
}

// Trading Sessions Timeline
export function TradingSessionsDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 360 180">
        <Rect width={360} height={180} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 352 0 Q 360 0 360 8 L 360 36 L 0 36 Z" fill="#111827"/>
        <Circle cx={15} cy={18} r={3.5} fill="#f59e0b"/>
        <SvgText x={25} y={21} fill="#f59e0b" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? '24-HOUR TRADING SESSIONS' : 'SESIONES DE TRADING DE 24 HORAS'}</SvgText>
        <Line x1={0} y1={36} x2={360} y2={36} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        <G transform="translate(0, 20)">
          {/* Timeline bar */}
          <Rect x={20} y={40} width={320} height={40} rx={4} fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.1)" strokeWidth={1} />

          {/* Asian Session: ~6PM - 3AM */}
          <Rect x={20} y={40} width={95} height={40} rx={4} fill="rgba(99,102,241,0.25)" />
          <SvgText x={67} y={62} textAnchor="middle" fill="#818cf8" fontSize={9} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'ASIAN' : 'ASIÁTICA'}</SvgText>
          <SvgText x={67} y={74} textAnchor="middle" fill="#818cf8" fontSize={8} fontFamily="sans-serif">{language === 'en' ? '6PM–3AM' : '6PM–3AM'}</SvgText>

          {/* London Session: ~3AM - 8AM */}
          <Rect x={115} y={40} width={80} height={40} rx={0} fill="rgba(245,158,11,0.25)" />
          <SvgText x={155} y={62} textAnchor="middle" fill="#f59e0b" fontSize={9} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'LONDON' : 'LONDRES'}</SvgText>
          <SvgText x={155} y={74} textAnchor="middle" fill="#f59e0b" fontSize={8} fontFamily="sans-serif">{language === 'en' ? '3AM–8AM' : '3AM–8AM'}</SvgText>

          {/* NY Session: ~8AM - 6PM */}
          <Rect x={195} y={40} width={145} height={40} rx={0} fill="rgba(16,185,129,0.25)" />
          <Rect x={323} y={40} width={17} height={40} rx={4} fill="rgba(16,185,129,0.25)" />
          <SvgText x={265} y={62} textAnchor="middle" fill="#10b981" fontSize={9} fontWeight="700" fontFamily="sans-serif">{language === 'en' ? 'NEW YORK' : 'NUEVA YORK'}</SvgText>
          <SvgText x={265} y={74} textAnchor="middle" fill="#10b981" fontSize={8} fontFamily="sans-serif">{language === 'en' ? '8AM–6PM' : '8AM–6PM'}</SvgText>

          {/* 10AM marker */}
          <Line x1={230} y1={35} x2={230} y2={90} stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="3,2" />
          <SvgText x={230} y={27} textAnchor="middle" fill="#f59e0b" fontSize={8} fontFamily="sans-serif">{language === 'en' ? '10AM' : '10AM'}</SvgText>
          <SvgText x={230} y={103} textAnchor="middle" fill="#f59e0b" fontSize={8} fontFamily="sans-serif">{language === 'en' ? 'Trade starts' : 'Inicio del trade'}</SvgText>

          {/* Volume Section Footer */}
          <Line x1={20} y1={122} x2={125} y2={122} stroke="rgba(148,163,184,0.1)" strokeWidth={1} />
          <SvgText x={180} y={124} fill="#475569" fontSize={7} fontWeight="700" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">{language === 'en' ? 'AVERAGE SESSION VOLUME' : 'VOLUMEN PROMEDIO DE SESIÓN'}</SvgText>
          <Line x1={235} y1={122} x2={340} y2={122} stroke="rgba(148,163,184,0.1)" strokeWidth={1} />
          
          {/* Asian Volume (Center: 67.5) */}
          <Rect x={52.5} y={135} width={30} height={4} rx={2} fill="rgba(99,102,241,0.2)" />
          <Rect x={52.5} y={135} width={10} height={4} rx={2} fill="#818cf8" />
          <SvgText x={67.5} y={148} fill="#818cf8" fontSize={8} fontFamily="sans-serif" textAnchor="middle">{language === 'en' ? 'Low' : 'Bajo'}</SvgText>

          {/* London Volume (Center: 155) */}
          <Rect x={140} y={135} width={30} height={4} rx={2} fill="rgba(245,158,11,0.2)" />
          <Rect x={140} y={135} width={20} height={4} rx={2} fill="#f59e0b" />
          <SvgText x={155} y={148} fill="#f59e0b" fontSize={8} fontFamily="sans-serif" textAnchor="middle">{language === 'en' ? 'Med' : 'Medio'}</SvgText>

          {/* NY Volume (Center: 267.5) */}
          <Rect x={252.5} y={135} width={30} height={4} rx={2} fill="rgba(16,185,129,0.2)" />
          <Rect x={252.5} y={135} width={28} height={4} rx={2} fill="#10b981" />
          <SvgText x={267.5} y={148} fill="#10b981" fontSize={8} fontFamily="sans-serif" textAnchor="middle" fontWeight="700">{language === 'en' ? 'High ★' : 'Alto ★'}</SvgText>
        </G>
      </Svg>
    </View>
  );
}

// SMT Divergence Diagram (Candlestick Version)
export function SMTDivergenceDiagram() {
  const { language } = useLanguage();
  // NQ (Higher Low) on the Left
  const nqCandles = [
    {x: 100, o: 320, c: 300, h: 290, l: 330, isBull: true},
    {x: 120, o: 300, c: 340, h: 295, l: 350, isBull: false},
    {x: 140, o: 340, c: 390, h: 330, l: 400, isBull: false},
    {x: 160, o: 390, c: 410, h: 380, l: 420, isBull: false}, // Low 1
    {x: 180, o: 410, c: 340, h: 330, l: 420, isBull: true},
    {x: 200, o: 340, c: 350, h: 335, l: 360, isBull: false},
    {x: 220, o: 350, c: 370, h: 345, l: 380, isBull: false},
    {x: 240, o: 370, c: 390, h: 365, l: 400, isBull: false}, // Low 2 (Higher Low)
    {x: 260, o: 390, c: 310, h: 300, l: 400, isBull: true},
    {x: 280, o: 310, c: 300, h: 290, l: 320, isBull: true},
    {x: 300, o: 300, c: 310, h: 295, l: 320, isBull: false},
    {x: 320, o: 310, c: 200, h: 190, l: 320, isBull: true},
    {x: 340, o: 200, c: 120, h: 110, l: 210, isBull: true},
  ];

  // ES (Lower Low) on the Right
  const esCandles = [
    {x: 460, o: 320, c: 300, h: 290, l: 330, isBull: true},
    {x: 480, o: 300, c: 340, h: 295, l: 350, isBull: false},
    {x: 500, o: 340, c: 390, h: 330, l: 400, isBull: false},
    {x: 520, o: 390, c: 410, h: 380, l: 420, isBull: false}, // Low 1
    {x: 540, o: 410, c: 340, h: 330, l: 420, isBull: true},
    {x: 560, o: 340, c: 350, h: 335, l: 360, isBull: false},
    {x: 580, o: 350, c: 370, h: 345, l: 380, isBull: false},
    {x: 600, o: 370, c: 400, h: 365, l: 410, isBull: false},
    {x: 620, o: 400, c: 440, h: 395, l: 450, isBull: false}, // Low 2 (Lower Low)
    {x: 640, o: 440, c: 340, h: 330, l: 450, isBull: true},
    {x: 660, o: 340, c: 310, h: 300, l: 350, isBull: true},
    {x: 680, o: 310, c: 320, h: 305, l: 330, isBull: false},
    {x: 700, o: 320, c: 210, h: 200, l: 330, isBull: true},
    {x: 720, o: 210, c: 120, h: 110, l: 220, isBull: true},
  ];

  const renderCandle = (c, i) => {
    const topBody = Math.min(c.o, c.c);
    const bottomBody = Math.max(c.o, c.c);
    const height = Math.max(2, bottomBody - topBody);
    return (
      <G key={i}>
        <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
        <Rect x={c.x - 4} y={topBody} width={8} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
      </G>
    );
  };

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 800 540">
        <Rect width={800} height={540} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header (Scaled up for 800px viewBox to match uniformity) */}
        <Path d="M 0 8 Q 0 0 8 0 L 792 0 Q 800 0 800 8 L 800 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#10b981"/>
        <SvgText x={38} y={26} fill="#10b981" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'SMT DIVERGENCE: BULLISH REVERSAL' : 'DIVERGENCIA SMT: REVERSIÓN ALCISTA'}</SvgText>
        <Line x1={0} y1={44} x2={800} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={400} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'BULLISH SMT DIVERGENCE (NQ VS ES)' : 'DIVERGENCIA SMT ALCISTA (NQ VS ES)'}</SvgText>
        
        {/* NQ Panel Labels (Left) */}
        <SvgText x={230} y={200} textAnchor="middle" fill="#10b981" fontSize={14} fontWeight="bold">{language === 'en' ? 'NQ (Higher Low)' : 'NQ (Mínimo Más Alto)'}</SvgText>
        
        {/* NQ Annotation Lines (Diagonal step up) */}
        <Path d="M 160 420 L 240 400 L 260 400" fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* NQ Candles */}
        {nqCandles.map(renderCandle)}

        {/* ES Panel Labels (Right) */}
        <SvgText x={580} y={200} textAnchor="middle" fill="#f43f5e" fontSize={14} fontWeight="bold">{language === 'en' ? 'ES (Lower Low)' : 'ES (Mínimo Más Bajo)'}</SvgText>

        {/* ES Annotation Lines (Step down) */}
        <Path d="M 520 420 L 620 420 L 620 450 L 640 450" fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* ES Candles */}
        {esCandles.map(renderCandle)}

        {/* Separation Line */}
        <Line x1={400} y1={80} x2={400} y2={470} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="6,6"/>

        {/* Bottom Explanation Text (Larger) */}
        <Rect x={200} y={480} width={400} height={36} rx={6} fill="rgba(129,140,248,0.1)" stroke="rgba(129,140,248,0.2)" strokeWidth={1}/>
        <SvgText x={400} y={504} textAnchor="middle" fill="#818cf8" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'SMT Divergence signals a Bullish Reversal' : 'La Divergencia SMT señala una Reversión Alcista'}</SvgText>
      </Svg>
    </View>
  );
}

// Bearish SMT Divergence Diagram (Candlestick Version)
export function BearishSMTDivergenceDiagram() {
  const { language } = useLanguage();
  const originalNqCandles = [
    {x: 100, o: 320, c: 300, h: 290, l: 330, isBull: true},
    {x: 120, o: 300, c: 340, h: 295, l: 350, isBull: false},
    {x: 140, o: 340, c: 390, h: 330, l: 400, isBull: false},
    {x: 160, o: 390, c: 410, h: 380, l: 420, isBull: false}, // Low 1
    {x: 180, o: 410, c: 340, h: 330, l: 420, isBull: true},
    {x: 200, o: 340, c: 350, h: 335, l: 360, isBull: false},
    {x: 220, o: 350, c: 370, h: 345, l: 380, isBull: false},
    {x: 240, o: 370, c: 390, h: 365, l: 400, isBull: false}, // Low 2
    {x: 260, o: 390, c: 310, h: 300, l: 400, isBull: true},
    {x: 280, o: 310, c: 300, h: 290, l: 320, isBull: true},
    {x: 300, o: 300, c: 310, h: 295, l: 320, isBull: false},
    {x: 320, o: 310, c: 200, h: 190, l: 320, isBull: true},
    {x: 340, o: 200, c: 120, h: 110, l: 210, isBull: true},
  ];

  const originalEsCandles = [
    {x: 460, o: 320, c: 300, h: 290, l: 330, isBull: true},
    {x: 480, o: 300, c: 340, h: 295, l: 350, isBull: false},
    {x: 500, o: 340, c: 390, h: 330, l: 400, isBull: false},
    {x: 520, o: 390, c: 410, h: 380, l: 420, isBull: false}, // Low 1
    {x: 540, o: 410, c: 340, h: 330, l: 420, isBull: true},
    {x: 560, o: 340, c: 350, h: 335, l: 360, isBull: false},
    {x: 580, o: 350, c: 370, h: 345, l: 380, isBull: false},
    {x: 600, o: 370, c: 400, h: 365, l: 410, isBull: false},
    {x: 620, o: 400, c: 440, h: 395, l: 450, isBull: false}, // Low 2
    {x: 640, o: 440, c: 340, h: 330, l: 450, isBull: true},
    {x: 660, o: 340, c: 310, h: 300, l: 350, isBull: true},
    {x: 680, o: 310, c: 320, h: 305, l: 330, isBull: false},
    {x: 700, o: 320, c: 210, h: 200, l: 330, isBull: true},
    {x: 720, o: 210, c: 120, h: 110, l: 220, isBull: true},
  ];

  // Invert the coordinates horizontally (y-axis reflection)
  const invertCandles = (candles) => candles.map(c => ({
    x: c.x,
    o: 560 - c.o,
    c: 560 - c.c,
    h: 560 - c.l,
    l: 560 - c.h,
    isBull: !c.isBull
  }));

  const nqCandles = invertCandles(originalNqCandles);
  const esCandles = invertCandles(originalEsCandles);

  const renderCandle = (c, i) => {
    const topBody = Math.min(c.o, c.c);
    const bottomBody = Math.max(c.o, c.c);
    const height = Math.max(2, bottomBody - topBody);
    return (
      <G key={i}>
        <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
        <Rect x={c.x - 4} y={topBody} width={8} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
      </G>
    );
  };

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 800 540">
        <Rect width={800} height={540} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 792 0 Q 800 0 800 8 L 800 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#f43f5e"/>
        <SvgText x={38} y={26} fill="#f43f5e" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'SMT DIVERGENCE: BEARISH REVERSAL' : 'DIVERGENCIA SMT: REVERSIÓN BAJISTA'}</SvgText>
        <Line x1={0} y1={44} x2={800} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={400} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'BEARISH SMT DIVERGENCE (NQ VS ES)' : 'DIVERGENCIA SMT BAJISTA (NQ VS ES)'}</SvgText>
        
        {/* NQ Panel Labels (Left) */}
        <SvgText x={230} y={340} textAnchor="middle" fill="#f43f5e" fontSize={14} fontWeight="bold">{language === 'en' ? 'NQ (Lower High)' : 'NQ (Máximo Más Bajo)'}</SvgText>
        
        {/* NQ Annotation Lines (Diagonal step down) */}
        <Path d="M 160 140 L 240 160 L 260 160" fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* NQ Candles */}
        {nqCandles.map(renderCandle)}

        {/* ES Panel Labels (Right) */}
        <SvgText x={580} y={340} textAnchor="middle" fill="#10b981" fontSize={14} fontWeight="bold">{language === 'en' ? 'ES (Higher High)' : 'ES (Máximo Más Alto)'}</SvgText>

        {/* ES Annotation Lines (Step up) */}
        <Path d="M 520 140 L 620 140 L 620 110 L 640 110" fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* ES Candles */}
        {esCandles.map(renderCandle)}

        {/* Separation Line */}
        <Line x1={400} y1={80} x2={400} y2={470} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="6,6"/>

        {/* Bottom Explanation Text */}
        <Rect x={200} y={480} width={400} height={36} rx={6} fill="rgba(244,63,94,0.1)" stroke="rgba(244,63,94,0.2)" strokeWidth={1}/>
        <SvgText x={400} y={504} textAnchor="middle" fill="#f43f5e" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'SMT Divergence signals a Bearish Reversal' : 'La Divergencia SMT señala una Reversión Bajista'}</SvgText>
      </Svg>
    </View>
  );
}

// SMT FVG Fills Diagram
export function SMTFVGFillsDiagram() {
  const { language } = useLanguage();
  const nqCandles = [
    {x: 60, o: 440, c: 480, h: 430, l: 490, isBull: false},
    {x: 80, o: 480, c: 520, h: 470, l: 530, isBull: false},
    {x: 100, o: 520, c: 530, h: 510, l: 550, isBull: false},
    {x: 120, o: 530, c: 440, h: 430, l: 540, isBull: true},
    {x: 140, o: 440, c: 300, h: 290, l: 450, isBull: true},
    {x: 160, o: 300, c: 260, h: 240, l: 310, isBull: true},
    {x: 180, o: 260, c: 280, h: 250, l: 290, isBull: false},
    {x: 200, o: 280, c: 260, h: 240, l: 290, isBull: true},
    {x: 220, o: 260, c: 300, h: 250, l: 310, isBull: false},
    {x: 240, o: 300, c: 370, h: 290, l: 380, isBull: false}, // Fills FVG
    {x: 260, o: 370, c: 310, h: 300, l: 380, isBull: true},
    {x: 280, o: 310, c: 270, h: 260, l: 320, isBull: true},
    {x: 300, o: 270, c: 290, h: 260, l: 300, isBull: false},
    {x: 320, o: 290, c: 190, h: 180, l: 300, isBull: true},
    {x: 340, o: 190, c: 120, h: 110, l: 200, isBull: true},
  ];

  const esCandles = [
    {x: 420, o: 440, c: 480, h: 430, l: 490, isBull: false},
    {x: 440, o: 480, c: 520, h: 470, l: 530, isBull: false},
    {x: 460, o: 520, c: 530, h: 510, l: 550, isBull: false},
    {x: 480, o: 530, c: 440, h: 430, l: 540, isBull: true},
    {x: 500, o: 440, c: 300, h: 290, l: 450, isBull: true},
    {x: 520, o: 300, c: 260, h: 240, l: 310, isBull: true},
    {x: 540, o: 260, c: 270, h: 250, l: 280, isBull: false},
    {x: 560, o: 270, c: 260, h: 240, l: 280, isBull: true},
    {x: 580, o: 260, c: 280, h: 250, l: 290, isBull: false},
    {x: 600, o: 280, c: 290, h: 270, l: 295, isBull: false}, // Unfilled
    {x: 620, o: 290, c: 240, h: 230, l: 300, isBull: true},
    {x: 640, o: 240, c: 210, h: 200, l: 250, isBull: true},
    {x: 660, o: 210, c: 220, h: 200, l: 230, isBull: false},
    {x: 680, o: 220, c: 150, h: 140, l: 230, isBull: true},
    {x: 700, o: 150, c: 100, h: 90, l: 160, isBull: true},
  ];

  const renderCandle = (c, i) => {
    const topBody = Math.min(c.o, c.c);
    const bottomBody = Math.max(c.o, c.c);
    const height = Math.max(2, bottomBody - topBody);
    return (
      <G key={i}>
        <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
        <Rect x={c.x - 4} y={topBody} width={8} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
      </G>
    );
  };

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 800 640">
        <Rect width={800} height={640} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 792 0 Q 800 0 800 8 L 800 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#3b82f6"/>
        <SvgText x={38} y={26} fill="#3b82f6" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'SMT DIVERGENCE: FVG FILLS' : 'DIVERGENCIA SMT: RELLENOS DE FVG'}</SvgText>
        <Line x1={0} y1={44} x2={800} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={400} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'SMT FVG FILLS (NQ VS ES)' : 'RELLENOS DE FVG SMT (NQ VS ES)'}</SvgText>
        
        {/* NQ Panel Labels (Left) */}
        <SvgText x={200} y={120} textAnchor="middle" fill="#10b981" fontSize={14} fontWeight="bold">{language === 'en' ? 'NQ (FVG Filled)' : 'NQ (FVG Llenado)'}</SvgText>
        
        {/* NQ FVG Box */}
        <Rect x={120} y={310} width={160} height={120} fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.3)" strokeDasharray="4,4"/>
        <SvgText x={200} y={375} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="bold" opacity={0.6}>{language === 'en' ? 'FVG FILLED' : 'FVG LLENADO'}</SvgText>

        {/* NQ Candles */}
        {nqCandles.map(renderCandle)}

        {/* ES Panel Labels (Right) */}
        <SvgText x={560} y={120} textAnchor="middle" fill="#f43f5e" fontSize={14} fontWeight="bold">{language === 'en' ? 'ES (FVG Unfilled)' : 'ES (FVG Sin Llenar)'}</SvgText>

        {/* ES FVG Box */}
        <Rect x={480} y={310} width={160} height={120} fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.3)" strokeDasharray="4,4"/>
        <SvgText x={560} y={375} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="bold" opacity={0.6}>{language === 'en' ? 'FVG UNFILLED' : 'FVG SIN LLENAR'}</SvgText>

        {/* ES Candles */}
        {esCandles.map(renderCandle)}

        {/* Separation Line */}
        <Line x1={400} y1={80} x2={400} y2={560} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="6,6"/>

        {/* Bottom Explanation Text */}
        <Rect x={200} y={580} width={400} height={36} rx={6} fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.2)" strokeWidth={1}/>
        <SvgText x={400} y={604} textAnchor="middle" fill="#60a5fa" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'Unfilled FVG indicates stronger relative strength' : 'El FVG sin llenar indica mayor fuerza relativa'}</SvgText>
      </Svg>
    </View>
  );
}

// Bullish CISD Examples Diagram
export function CISDExamplesDiagram() {
  const { language } = useLanguage();
  const ex1Candles = [
    {x: 60, o: 240, c: 300, h: 230, l: 310, isBull: false}, // CISD candle
    {x: 80, o: 300, c: 350, h: 295, l: 360, isBull: false},
    {x: 100, o: 350, c: 400, h: 345, l: 410, isBull: false},
    {x: 120, o: 400, c: 430, h: 390, l: 440, isBull: false},
    {x: 140, o: 430, c: 320, h: 310, l: 440, isBull: true},
    {x: 160, o: 320, c: 250, h: 240, l: 330, isBull: true},
    {x: 180, o: 250, c: 260, h: 240, l: 270, isBull: false},
    {x: 200, o: 260, c: 200, h: 190, l: 270, isBull: true}, // Closes above 240
    {x: 220, o: 200, c: 110, h: 100, l: 210, isBull: true},
  ];

  const ex2Candles = [
    {x: 360, o: 260, c: 220, h: 200, l: 280, isBull: true}, // Green
    {x: 380, o: 220, c: 320, h: 210, l: 340, isBull: false}, // Black 1
    {x: 400, o: 320, c: 390, h: 310, l: 410, isBull: false}, // Black 2 (CISD candle)
    {x: 420, o: 390, c: 330, h: 325, l: 400, isBull: true}, // Green (bounces, fails to close above CISD)
    {x: 440, o: 330, c: 380, h: 320, l: 400, isBull: false}, // Black (higher low)
    {x: 460, o: 380, c: 220, h: 210, l: 390, isBull: true}, // Green (huge, breaks CISD)
    {x: 480, o: 220, c: 240, h: 210, l: 250, isBull: false}, // Black
    {x: 500, o: 240, c: 220, h: 210, l: 250, isBull: true}, // Green
    {x: 520, o: 220, c: 190, h: 180, l: 230, isBull: true}, // Green
    {x: 540, o: 190, c: 210, h: 180, l: 220, isBull: false}, // Black
    {x: 560, o: 210, c: 90, h: 80, l: 220, isBull: true}, // Green (huge)
  ];

  const ex3Candles = [
    {x: 700, o: 280, c: 300, h: 270, l: 310, isBull: false},
    {x: 720, o: 300, c: 270, h: 260, l: 320, isBull: true},
    {x: 740, o: 270, c: 340, h: 260, l: 350, isBull: false}, // CISD candle
    {x: 760, o: 340, c: 460, h: 330, l: 470, isBull: false},
    {x: 780, o: 460, c: 410, h: 400, l: 470, isBull: true},
    {x: 800, o: 410, c: 420, h: 400, l: 430, isBull: false},
    {x: 820, o: 420, c: 250, h: 240, l: 430, isBull: true}, // Closes above 270
    {x: 840, o: 250, c: 260, h: 240, l: 270, isBull: false},
    {x: 860, o: 260, c: 240, h: 230, l: 270, isBull: true},
    {x: 880, o: 240, c: 130, h: 120, l: 250, isBull: true},
  ];

  const renderCandle = (c, i) => {
    const topBody = Math.min(c.o, c.c);
    const bottomBody = Math.max(c.o, c.c);
    const height = Math.max(2, bottomBody - topBody);
    return (
      <G key={i}>
        <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
        <Rect x={c.x - 4} y={topBody} width={8} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
      </G>
    );
  };

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 960 480">
        <Rect width={960} height={480} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 952 0 Q 960 0 960 8 L 960 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#3b82f6"/>
        <SvgText x={38} y={26} fill="#3b82f6" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'CHANGE IN STATE OF DELIVERY (CISD)' : 'CAMBIO EN ESTADO DE ENTREGA (CISD)'}</SvgText>
        <Line x1={0} y1={44} x2={960} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={480} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'BULLISH CISD CONFIRMATION EXAMPLES' : 'EJEMPLOS DE CONFIRMACIÓN CISD ALCISTA'}</SvgText>

        {/* Separators */}
        <Line x1={320} y1={100} x2={320} y2={440} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="4,4"/>
        <Line x1={640} y1={100} x2={640} y2={440} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="4,4"/>

        {/* Example 1 */}
        {ex1Candles.map(renderCandle)}
        <Line x1={60} y1={240} x2={250} y2={240} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={255} y={244} fill="#60a5fa" fontSize={11} fontWeight="600">{language === 'en' ? 'CISD' : 'CISD'}</SvgText>
        <SvgText x={160} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'EXAMPLE 1' : 'EJEMPLO 1'}</SvgText>

        {/* Example 2 */}
        {ex2Candles.map(renderCandle)}
        <Line x1={400} y1={320} x2={590} y2={320} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={595} y={324} fill="#60a5fa" fontSize={11} fontWeight="600">{language === 'en' ? 'CISD' : 'CISD'}</SvgText>
        <SvgText x={480} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'EXAMPLE 2' : 'EJEMPLO 2'}</SvgText>

        {/* Example 3 */}
        {ex3Candles.map(renderCandle)}
        <Line x1={740} y1={270} x2={910} y2={270} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={915} y={274} fill="#60a5fa" fontSize={11} fontWeight="600">{language === 'en' ? 'CISD' : 'CISD'}</SvgText>
        <SvgText x={800} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'EXAMPLE 3' : 'EJEMPLO 3'}</SvgText>

      </Svg>
    </View>
  );
}

// Bearish CISD Examples Diagram
export function BearishCISDExamplesDiagram() {
  const { language } = useLanguage();
  const ex1Candles = [
    {x: 60, o: 310, c: 250, h: 320, l: 240, isBull: true},
    {x: 80, o: 250, c: 200, h: 255, l: 190, isBull: true},
    {x: 100, o: 200, c: 150, h: 205, l: 140, isBull: true},
    {x: 120, o: 150, c: 120, h: 160, l: 110, isBull: true},
    {x: 140, o: 120, c: 230, h: 240, l: 110, isBull: false},
    {x: 160, o: 230, c: 300, h: 310, l: 220, isBull: false},
    {x: 180, o: 300, c: 290, h: 310, l: 280, isBull: true},
    {x: 200, o: 290, c: 350, h: 360, l: 280, isBull: false},
    {x: 220, o: 350, c: 440, h: 450, l: 340, isBull: false},
  ];

  const ex2Candles = [
    {x: 360, o: 290, c: 330, h: 350, l: 270, isBull: false},
    {x: 380, o: 330, c: 230, h: 340, l: 210, isBull: true},
    {x: 400, o: 230, c: 160, h: 240, l: 140, isBull: true},
    {x: 420, o: 160, c: 220, h: 225, l: 150, isBull: false},
    {x: 440, o: 220, c: 170, h: 230, l: 150, isBull: true},
    {x: 460, o: 170, c: 330, h: 340, l: 160, isBull: false},
    {x: 480, o: 330, c: 310, h: 340, l: 300, isBull: true},
    {x: 500, o: 310, c: 330, h: 340, l: 300, isBull: false},
    {x: 520, o: 330, c: 360, h: 370, l: 320, isBull: false},
    {x: 540, o: 360, c: 340, h: 370, l: 330, isBull: true},
    {x: 560, o: 340, c: 460, h: 470, l: 330, isBull: false},
  ];

  const ex3Candles = [
    {x: 700, o: 270, c: 250, h: 280, l: 240, isBull: true},
    {x: 720, o: 250, c: 280, h: 290, l: 230, isBull: false},
    {x: 740, o: 280, c: 210, h: 290, l: 200, isBull: true},
    {x: 760, o: 210, c: 90, h: 220, l: 80, isBull: true},
    {x: 780, o: 90, c: 140, h: 150, l: 80, isBull: false},
    {x: 800, o: 140, c: 130, h: 150, l: 120, isBull: true},
    {x: 820, o: 130, c: 300, h: 310, l: 120, isBull: false},
    {x: 840, o: 300, c: 290, h: 310, l: 280, isBull: true},
    {x: 860, o: 290, c: 310, h: 320, l: 280, isBull: false},
    {x: 880, o: 310, c: 420, h: 430, l: 300, isBull: false},
  ];

  const renderCandle = (c, i) => {
    const topBody = Math.min(c.o, c.c);
    const bottomBody = Math.max(c.o, c.c);
    const height = Math.max(2, bottomBody - topBody);
    return (
      <G key={i}>
        <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
        <Rect x={c.x - 4} y={topBody} width={8} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
      </G>
    );
  };

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 960 480">
        <Rect width={960} height={480} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 952 0 Q 960 0 960 8 L 960 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#3b82f6"/>
        <SvgText x={38} y={26} fill="#3b82f6" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'CHANGE IN STATE OF DELIVERY (CISD)' : 'CAMBIO EN ESTADO DE ENTREGA (CISD)'}</SvgText>
        <Line x1={0} y1={44} x2={960} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={480} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'BEARISH CISD CONFIRMATION EXAMPLES' : 'EJEMPLOS DE CONFIRMACIÓN CISD BAJISTA'}</SvgText>

        {/* Separators */}
        <Line x1={320} y1={100} x2={320} y2={440} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="4,4"/>
        <Line x1={640} y1={100} x2={640} y2={440} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="4,4"/>

        {/* Example 1 */}
        {ex1Candles.map(renderCandle)}
        <Line x1={60} y1={310} x2={250} y2={310} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={255} y={314} fill="#60a5fa" fontSize={11} fontWeight="600">{language === 'en' ? 'CISD' : 'CISD'}</SvgText>
        <SvgText x={160} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'EXAMPLE 1' : 'EJEMPLO 1'}</SvgText>

        {/* Example 2 */}
        {ex2Candles.map(renderCandle)}
        <Line x1={400} y1={230} x2={590} y2={230} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={595} y={234} fill="#60a5fa" fontSize={11} fontWeight="600">{language === 'en' ? 'CISD' : 'CISD'}</SvgText>
        <SvgText x={480} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'EXAMPLE 2' : 'EJEMPLO 2'}</SvgText>

        {/* Example 3 */}
        {ex3Candles.map(renderCandle)}
        <Line x1={740} y1={280} x2={910} y2={280} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={915} y={284} fill="#60a5fa" fontSize={11} fontWeight="600">{language === 'en' ? 'CISD' : 'CISD'}</SvgText>
        <SvgText x={800} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'EXAMPLE 3' : 'EJEMPLO 3'}</SvgText>

      </Svg>
    </View>
  );
}

// Timeframe Alignment Diagram
export function TimeframeAlignmentDiagram() {
  const { language } = useLanguage();
  const pairs = [
    { htf: language === 'en' ? 'Monthly' : 'Mensual', ltf: language === 'en' ? 'Daily' : 'Diario', x: 35, y: 100 },
    { htf: language === 'en' ? 'Weekly' : 'Semanal', ltf: '4H', x: 225, y: 100 },
    { htf: language === 'en' ? 'Daily' : 'Diario', ltf: '1H', x: 35, y: 210 },
    { htf: '4H', ltf: '15min', x: 225, y: 210 },
    { htf: '1H', ltf: '5min', x: 35, y: 320 },
    { htf: '30min', ltf: '3min', x: 225, y: 320 },
    { htf: '15min', ltf: '1min', x: 35, y: 430 },
    { htf: '5min', ltf: language === 'en' ? '15sec' : '15seg', x: 225, y: 430 },
  ];

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 420 550">
        <Rect width={420} height={550} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 412 0 Q 420 0 420 8 L 420 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#3b82f6"/>
        <SvgText x={38} y={26} fill="#3b82f6" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'TIMEFRAME ALIGNMENT' : 'ALINEACIÓN DE TEMPORALIDADES'}</SvgText>
        <Line x1={0} y1={44} x2={420} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Legend */}
        <SvgText x={210} y={72} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="600" letterSpacing="0.5">
          <tspan fill="#3b82f6">{language === 'en' ? 'Higher Timeframe' : 'Temporalidad Mayor'}</tspan>
          <tspan fill="#64748b"> &nbsp;➔&nbsp; </tspan>
          <tspan fill="#22c55e">{language === 'en' ? 'Lower Timeframe' : 'Temporalidad Menor'}</tspan>
        </SvgText>

        {pairs.map((p, i) => (
          <G key={i}>
            <Rect x={p.x} y={p.y} width={160} height={90} rx={8} fill="#0f172a" stroke="rgba(59,130,246,0.2)" strokeWidth={1}/>
            <SvgText x={p.x + 80} y={p.y + 32} textAnchor="middle" fill="#60a5fa" fontSize={16} fontWeight="700">{p.htf}</SvgText>
            
            {/* Down Arrow */}
            <Path d={`M ${p.x + 80} ${p.y + 42} L ${p.x + 80} ${p.y + 54} M ${p.x + 76} ${p.y + 50} L ${p.x + 80} ${p.y + 54} L ${p.x + 84} ${p.y + 50}`} stroke="#64748b" strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            
            <SvgText x={p.x + 80} y={p.y + 74} textAnchor="middle" fill="#4ade80" fontSize={16} fontWeight="700">{p.ltf}</SvgText>
          </G>
        ))}
      </Svg>
    </View>
  );
}

// Standard Deviation Projections Diagram
export function STDvProjectionsDiagram() {
  const { language } = useLanguage();
  const bullishCandles = [
    {x: 100, o: 330, c: 310, h: 290, l: 340, isBull: true},
    {x: 120, o: 310, c: 360, h: 300, l: 370, isBull: false},
    {x: 140, o: 360, c: 370, h: 350, l: 380, isBull: false},
    {x: 160, o: 370, c: 350, h: 340, l: 380, isBull: true},
    {x: 180, o: 350, c: 370, h: 345, l: 380, isBull: false},
    {x: 200, o: 370, c: 390, h: 365, l: 400, isBull: false},
    {x: 220, o: 390, c: 410, h: 380, l: 420, isBull: false},
    {x: 240, o: 410, c: 270, h: 260, l: 420, isBull: true},
    {x: 260, o: 270, c: 300, h: 260, l: 310, isBull: false},
    {x: 280, o: 300, c: 220, h: 210, l: 310, isBull: true},
    {x: 300, o: 220, c: 130, h: 120, l: 230, isBull: true},
  ];

  const bearishCandles = [
    {x: 600, o: 240, c: 200, h: 190, l: 250, isBull: true},
    {x: 620, o: 200, c: 160, h: 150, l: 210, isBull: true},
    {x: 640, o: 160, c: 140, h: 130, l: 170, isBull: true},
    {x: 660, o: 140, c: 180, h: 130, l: 190, isBull: false},
    {x: 680, o: 180, c: 200, h: 170, l: 210, isBull: false},
    {x: 700, o: 200, c: 150, h: 140, l: 210, isBull: true},
    {x: 720, o: 150, c: 120, h: 110, l: 160, isBull: true},
    {x: 740, o: 120, c: 240, h: 110, l: 250, isBull: false},
    {x: 760, o: 240, c: 220, h: 210, l: 250, isBull: true},
    {x: 780, o: 220, c: 310, h: 210, l: 320, isBull: false},
    {x: 800, o: 310, c: 420, h: 300, l: 430, isBull: false},
  ];

  const renderCandle = (c, i) => {
    const topBody = Math.min(c.o, c.c);
    const bottomBody = Math.max(c.o, c.c);
    const height = Math.max(2, bottomBody - topBody);
    return (
      <G key={i}>
        <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
        <Rect x={c.x - 4} y={topBody} width={8} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
      </G>
    );
  };

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 960 480">
        <Rect width={960} height={480} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 952 0 Q 960 0 960 8 L 960 44 L 0 44 Z" fill="#111827"/>
        <Circle cx={25} cy={22} r={4.5} fill="#3b82f6"/>
        <SvgText x={38} y={26} fill="#3b82f6" fontSize={14} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'STANDARD DEVIATION' : 'DESVIACIÓN ESTÁNDAR'}</SvgText>
        <Line x1={0} y1={44} x2={960} y2={44} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={480} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'STDv PROJECTIONS (MEAN REVERSION TARGETS)' : 'PROYECCIONES STDv (OBJETIVOS DE REVERSIÓN A LA MEDIA)'}</SvgText>

        {/* Separator */}
        <Line x1={480} y1={100} x2={480} y2={440} stroke="rgba(255,255,255,0.05)" strokeWidth={2} strokeDasharray="4,4"/>

        {/* Bullish */}
        {bullishCandles.map(renderCandle)}
        <Line x1={130} y1={340} x2={270} y2={340} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={120} y={344} fill="#94a3b8" fontSize={11} textAnchor="end">0</SvgText>
        
        <Line x1={190} y1={420} x2={250} y2={420} stroke="#475569" strokeWidth={1} strokeDasharray="2,2"/>
        <SvgText x={220} y={435} fill="#94a3b8" fontSize={11} textAnchor="middle">1</SvgText>
        <Line x1={240} y1={420} x2={240} y2={340} stroke="#475569" strokeWidth={1} strokeDasharray="2,2"/>
        
        <Line x1={140} y1={260} x2={230} y2={260} stroke="#475569" strokeWidth={1}/>
        <SvgText x={130} y={264} fill="#94a3b8" fontSize={11} textAnchor="end">-1</SvgText>
        
        <Line x1={140} y1={180} x2={230} y2={180} stroke="#475569" strokeWidth={1}/>
        <SvgText x={130} y={184} fill="#94a3b8" fontSize={11} textAnchor="end">-2</SvgText>
        
        <Line x1={140} y1={140} x2={230} y2={140} stroke="#475569" strokeWidth={1}/>
        <SvgText x={130} y={144} fill="#94a3b8" fontSize={11} textAnchor="end">-2.5</SvgText>
        
        <SvgText x={240} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'BULLISH PROJECTION' : 'PROYECCIÓN ALCISTA'}</SvgText>


        {/* Bearish */}
        {bearishCandles.map(renderCandle)}
        <Line x1={650} y1={200} x2={770} y2={200} stroke="#3b82f6" strokeWidth={1.5}/>
        <SvgText x={640} y={204} fill="#94a3b8" fontSize={11} textAnchor="end">0</SvgText>

        <Line x1={690} y1={120} x2={740} y2={120} stroke="#475569" strokeWidth={1} strokeDasharray="2,2"/>
        <SvgText x={715} y={112} fill="#94a3b8" fontSize={11} textAnchor="middle">1</SvgText>
        <Line x1={730} y1={120} x2={730} y2={200} stroke="#475569" strokeWidth={1} strokeDasharray="2,2"/>

        <Line x1={660} y1={280} x2={750} y2={280} stroke="#475569" strokeWidth={1}/>
        <SvgText x={650} y={284} fill="#94a3b8" fontSize={11} textAnchor="end">-1</SvgText>

        <Line x1={660} y1={360} x2={750} y2={360} stroke="#475569" strokeWidth={1}/>
        <SvgText x={650} y={364} fill="#94a3b8" fontSize={11} textAnchor="end">-2</SvgText>

        <Line x1={660} y1={400} x2={750} y2={400} stroke="#475569" strokeWidth={1}/>
        <SvgText x={650} y={404} fill="#94a3b8" fontSize={11} textAnchor="end">-2.5</SvgText>

        <SvgText x={720} y={460} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight="700">{language === 'en' ? 'BEARISH PROJECTION' : 'PROYECCIÓN BAJISTA'}</SvgText>
      </Svg>
    </View>
  );
}

export function ExternalLiquidityDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 660 335">
        <Rect width={660} height={335} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 10 Q 0 0 10 0 L 650 0 Q 660 0 660 10 L 660 40 L 0 40 Z" fill="#111827"/>
        <Circle cx={24} cy={20} r={3.5} fill="#f59e0b"/>
        <SvgText x={36} y={24} fill="#f59e0b" fontSize={12} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'EXTERNAL LIQUIDITY' : 'LIQUIDEZ EXTERNA'}</SvgText>
        <Line x1={0} y1={40} x2={660} y2={40} stroke="rgba(255,255,255,0.05)" strokeWidth={1.5}/>

        <G transform="translate(0, 40)">

        {/* REFERENCE LINES */}
        {/* External Liq Top */}
        <Line x1={16} y1={54} x2={648} y2={54} stroke="rgba(251,191,36,0.3)" strokeWidth={1} strokeDasharray="4,3"/>
        {/* Bottom ref */}
        <Line x1={16} y1={248} x2={648} y2={248} stroke="rgba(251,191,36,0.3)" strokeWidth={1} strokeDasharray="4,4"/>

        {/* LABELS */}
        <SvgText x={330} y={47} fill="#f59e0b" fontSize={9} fontFamily="sans-serif" fontWeight="700">{language === 'en' ? 'Buy Stops (External Liq.)' : 'Buy Stops (Liq. Externa)'}</SvgText>
        <SvgText x={330} y={260} fill="#f59e0b" fontSize={9} fontFamily="sans-serif" fontWeight="700">{language === 'en' ? 'Sell Stops (External Liq.)' : 'Sell Stops (Liq. Externa)'}</SvgText>

        {/* C1 BEAR large 42px, bottom wick at y=248 */}
        <G><Line x1={20} y1={190} x2={20} y2={248} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={14} y={198} width={12} height={42} rx={1} fill="#64748b"/></G>
        {/* C2 BULL large 48px, opens y=240 */}
        <G><Line x1={47} y1={183} x2={47} y2={242} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={41} y={188} width={12} height={48} rx={1} fill="#4ade80"/></G>
        {/* C3 BULL small 14px consolidation */}
        <G><Line x1={74} y1={212} x2={74} y2={238} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={68} y={218} width={12} height={14} rx={1} fill="#4ade80"/></G>
        {/* C4 BEAR small 12px */}
        <G><Line x1={101} y1={210} x2={101} y2={234} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={95} y={216} width={12} height={12} rx={1} fill="#64748b"/></G>
        {/* C5 BULL medium 16px */}
        <G><Line x1={128} y1={200} x2={128} y2={228} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={122} y={206} width={12} height={16} rx={1} fill="#4ade80"/></G>
        {/* C6 BEAR doji 8px */}
        <G><Line x1={155} y1={208} x2={155} y2={226} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={149} y={212} width={12} height={8} rx={1} fill="#64748b"/></G>
        {/* C7 BULL 20px rally starts */}
        <G><Line x1={182} y1={185} x2={182} y2={218} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={176} y={192} width={12} height={20} rx={1} fill="#4ade80"/></G>
        {/* C8 BULL 27px */}
        <G><Line x1={209} y1={158} x2={209} y2={198} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={203} y={165} width={12} height={27} rx={1} fill="#4ade80"/></G>
        {/* C9 BULL 32px */}
        <G><Line x1={236} y1={126} x2={236} y2={171} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={230} y={133} width={12} height={32} rx={1} fill="#4ade80"/></G>
        {/* C10 BULL 36px */}
        <G><Line x1={263} y1={90} x2={263} y2={139} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={257} y={97} width={12} height={36} rx={1} fill="#4ade80"/></G>
        {/* C11 BULL 27px near peak */}
        <G><Line x1={290} y1={62} x2={290} y2={103} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={284} y={70} width={12} height={27} rx={1} fill="#4ade80"/></G>
        {/* C12 BEAR peak 62px */}
        <G><Line x1={317} y1={54} x2={317} y2={136} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={311} y={68} width={12} height={62} rx={1} fill="#64748b"/></G>
        {/* C13 BEAR big drop 44px */}
        <G><Line x1={344} y1={128} x2={344} y2={182} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={338} y={132} width={12} height={44} rx={1} fill="#64748b"/></G>
        {/* C14 BULL big bounce 42px */}
        <G><Line x1={371} y1={130} x2={371} y2={184} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={365} y={136} width={12} height={42} rx={1} fill="#4ade80"/></G>
        {/* C15 BEAR 36px drop */}
        <G><Line x1={398} y1={136} x2={398} y2={182} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={392} y={140} width={12} height={36} rx={1} fill="#64748b"/></G>
        {/* C16 BEAR 28px */}
        <G><Line x1={425} y1={168} x2={425} y2={206} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={419} y={172} width={12} height={28} rx={1} fill="#64748b"/></G>
        {/* C17 BEAR doji 6px */}
        <G><Line x1={452} y1={194} x2={452} y2={210} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={446} y={198} width={12} height={6} rx={1} fill="#64748b"/></G>
        {/* C18 BULL big bounce 36px */}
        <G><Line x1={479} y1={162} x2={479} y2={210} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={473} y={168} width={12} height={36} rx={1} fill="#4ade80"/></G>
        {/* C19 BEAR 26px */}
        <G><Line x1={506} y1={166} x2={506} y2={202} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={500} y={170} width={12} height={26} rx={1} fill="#64748b"/></G>
        {/* C20 BULL 16px */}
        <G><Line x1={533} y1={178} x2={533} y2={204} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={527} y={182} width={12} height={16} rx={1} fill="#4ade80"/></G>
        {/* C21 BEAR 34px */}
        <G><Line x1={560} y1={180} x2={560} y2={226} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={554} y={184} width={12} height={34} rx={1} fill="#64748b"/></G>
        {/* C22 BULL tiny 4px */}
        <G><Line x1={587} y1={212} x2={587} y2={226} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={581} y={216} width={12} height={4} rx={1} fill="#4ade80"/></G>
        {/* C23 BEAR FINAL DROP 40px body + long wick at y=278 */}
        <G><Line x1={614} y1={212} x2={614} y2={278} stroke="#94a3b8" strokeWidth={2} strokeLinecap="round"/><Rect x={608} y={218} width={12} height={40} rx={1} fill="#64748b"/></G>

        </G>
      </Svg>
    </View>
  );
}

export function InternalLiquidityDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 240">
        <Rect width={400} height={240} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'INTERNAL LIQUIDITY (FVG)' : 'LIQUIDEZ INTERNA (FVG)'}</SvgText>
        <SvgText x={180} y={19} fill="#64748b" fontSize={9}>{language === 'en' ? '— The Engine' : '— El Motor'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* FVG zone shaded — between wick 1 high (140) and wick 3 low (90) */}
        <Rect x={115} y={90} width={180} height={50} fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth={1} strokeDasharray="4,2"/>

        {/* Candles */}
        {/* C1 (Bear) */}
        <G><Line x1={40} y1={180} x2={40} y2={210} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={35} y={190} width={10} height={15} rx={1} fill="#64748b"/></G>
        
        {/* C2 (Bull) */}
        <G><Line x1={80} y1={180} x2={80} y2={210} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={75} y={190} width={10} height={15} rx={1} fill="#4ade80"/></G>

        {/* FVG Candle 1 */}
        <G><Line x1={120} y1={140} x2={120} y2={200} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={115} y={160} width={10} height={30} rx={1} fill="#4ade80"/></G>
        
        {/* FVG Candle 2 (Expansion) */}
        <G><Line x1={160} y1={70} x2={160} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={155} y={80} width={10} height={80} rx={1} fill="#4ade80"/></G>
        
        {/* FVG Candle 3 */}
        <G><Line x1={200} y1={50} x2={200} y2={90} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={195} y={60} width={10} height={20} rx={1} fill="#4ade80"/></G>

        {/* FVG Return Candles */}
        {/* Return 1 (Bear) */}
        <G><Line x1={240} y1={50} x2={240} y2={90} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={235} y={60} width={10} height={20} rx={1} fill="#64748b"/></G>
        {/* Return 2 (Bear) - hits FVG */}
        <G><Line x1={280} y1={70} x2={280} y2={115} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={275} y={80} width={10} height={25} rx={1} fill="#64748b"/></G>
        {/* Continuation (Bull) */}
        <G><Line x1={320} y1={50} x2={320} y2={120} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={315} y={70} width={10} height={35} rx={1} fill="#4ade80"/></G>

        {/* FVG label */}
        <Rect x={60} y={108} width={50} height={14} rx={3} fill="#4f46e5"/>
        <SvgText x={85} y={118} textAnchor="middle" fill="#ffffff" fontSize={7} fontWeight="700">{language === 'en' ? 'Internal Liq.' : 'Liq. Interna'}</SvgText>

        {/* Price returns path */}
        <Path d="M 215 60 Q 250 45 275 70" fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="4,3"/>
        <Rect x={210} y={36} width={130} height={14} rx={3} fill="#f59e0b"/>
        <SvgText x={275} y={46} textAnchor="middle" fill="#0f172a" fontSize={7} fontWeight="700">{language === 'en' ? 'Price rebalances internal engine' : 'El precio rebalancea el motor interno'}</SvgText>

      </Svg>
    </View>
  );
}

// Bearish Breaker Block Diagram
export function BearishBreakerBlockDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 280">
        <Rect width={400} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f43f5e"/>
        <SvgText x={30} y={19} fill="#f43f5e" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BEARISH BREAKER BLOCK' : 'BREAKER BLOCK BAJISTA'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* OB Zone Shaded (y=120, h=50) */}
        <Rect x={110} y={120} width={220} height={50} fill="rgba(203,213,225,0.1)"/>
        
        {/* Swept Liquidity Line */}
        <Line x1={80} y1={90} x2={205} y2={90} stroke="#f59e0b" strokeWidth={1} strokeDasharray="2,2"/>
        <Line x1={110} y1={170} x2={330} y2={170} stroke="#f59e0b" strokeWidth={1} strokeDasharray="2,2"/>

        {/* Triangles */}
        <polygon points="105,80 102,74 108,74" fill="#f59e0b"/> {/* Above C1/C2 area */}
        <polygon points="195,40 192,34 198,34" fill="#f59e0b"/> {/* Above C5 sweep */}
        <polygon points="255,230 252,236 258,236" fill="#f59e0b"/> {/* Below C7 */}
        <polygon points="315,200 312,206 318,206" fill="#f59e0b"/> {/* Below C9 retest */}

        {/* Candles */}
        <G><Line x1={45} y1={140} x2={45} y2={190} stroke="#22c55e" strokeWidth={1.5}/><Rect x={40} y={150} width={10} height={30} rx={1} fill="#4ade80"/></G>
        <G><Line x1={75} y1={100} x2={75} y2={160} stroke="#22c55e" strokeWidth={1.5}/><Rect x={70} y={110} width={10} height={40} rx={1} fill="#4ade80"/></G>
        <G><Line x1={105} y1={90} x2={105} y2={140} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={100} y={110} width={10} height={20} rx={1} fill="#64748b"/></G>
        <G><Line x1={135} y1={120} x2={135} y2={170} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={130} y={130} width={10} height={30} rx={1} fill="#64748b"/></G>
        <G><Line x1={165} y1={80} x2={165} y2={170} stroke="#22c55e" strokeWidth={1.5}/><Rect x={160} y={100} width={10} height={60} rx={1} fill="#4ade80"/></G>
        <G><Line x1={195} y1={50} x2={195} y2={110} stroke="#22c55e" strokeWidth={1.5}/><Rect x={190} y={60} width={10} height={40} rx={1} fill="#4ade80"/></G>
        <G><Line x1={225} y1={50} x2={225} y2={150} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={220} y={60} width={10} height={80} rx={1} fill="#64748b"/></G>
        <G><Line x1={255} y1={130} x2={255} y2={220} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={250} y={140} width={10} height={70} rx={1} fill="#64748b"/></G>
        <G><Line x1={285} y1={170} x2={285} y2={220} stroke="#22c55e" strokeWidth={1.5}/><Rect x={280} y={180} width={10} height={30} rx={1} fill="#4ade80"/></G>
        <G><Line x1={315} y1={140} x2={315} y2={190} stroke="#22c55e" strokeWidth={1.5}/><Rect x={310} y={150} width={10} height={30} rx={1} fill="#4ade80"/></G>
        <G><Line x1={345} y1={140} x2={345} y2={210} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={340} y={150} width={10} height={50} rx={1} fill="#64748b"/></G>
        <G><Line x1={375} y1={190} x2={375} y2={250} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={370} y={200} width={10} height={40} rx={1} fill="#64748b"/></G>
      </Svg>
    </View>
  );
}

// Bullish Breaker Block Diagram
export function BullishBreakerBlockDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 400 280">
        <Rect width={400} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 392 0 Q 400 0 400 8 L 400 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#22c55e"/>
        <SvgText x={30} y={19} fill="#22c55e" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BULLISH BREAKER BLOCK' : 'BREAKER BLOCK ALCISTA'}</SvgText>
        <Line x1={0} y1={32} x2={400} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* OB Zone Shaded (y=130, h=50) */}
        <Rect x={110} y={130} width={220} height={50} fill="rgba(203,213,225,0.1)"/>
        
        {/* Swept Liquidity Line */}
        <Line x1={80} y1={210} x2={205} y2={210} stroke="#f59e0b" strokeWidth={1} strokeDasharray="2,2"/>
        <Line x1={110} y1={130} x2={330} y2={130} stroke="#f59e0b" strokeWidth={1} strokeDasharray="2,2"/>

        {/* Triangles */}
        <polygon points="105,220 102,226 108,226" fill="#f59e0b"/> {/* Below C2 area */}
        <polygon points="195,260 192,266 198,266" fill="#f59e0b"/> {/* Below C5 sweep */}
        <polygon points="255,70 252,64 258,64" fill="#f59e0b"/> {/* Above C7 */}
        <polygon points="315,100 312,94 318,94" fill="#f59e0b"/> {/* Above C9 retest */}

        {/* Candles */}
        <G><Line x1={45} y1={110} x2={45} y2={160} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={40} y={120} width={10} height={30} rx={1} fill="#64748b"/></G>
        <G><Line x1={75} y1={140} x2={75} y2={200} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={70} y={150} width={10} height={40} rx={1} fill="#64748b"/></G>
        <G><Line x1={105} y1={160} x2={105} y2={210} stroke="#22c55e" strokeWidth={1.5}/><Rect x={100} y={170} width={10} height={20} rx={1} fill="#4ade80"/></G>
        <G><Line x1={135} y1={130} x2={135} y2={180} stroke="#22c55e" strokeWidth={1.5}/><Rect x={130} y={140} width={10} height={30} rx={1} fill="#4ade80"/></G>
        <G><Line x1={165} y1={130} x2={165} y2={220} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={160} y={140} width={10} height={60} rx={1} fill="#64748b"/></G>
        <G><Line x1={195} y1={190} x2={195} y2={250} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={190} y={200} width={10} height={40} rx={1} fill="#64748b"/></G>
        <G><Line x1={225} y1={150} x2={225} y2={250} stroke="#22c55e" strokeWidth={1.5}/><Rect x={220} y={160} width={10} height={80} rx={1} fill="#4ade80"/></G>
        <G><Line x1={255} y1={80} x2={255} y2={170} stroke="#22c55e" strokeWidth={1.5}/><Rect x={250} y={90} width={10} height={70} rx={1} fill="#4ade80"/></G>
        <G><Line x1={285} y1={80} x2={285} y2={130} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={280} y={90} width={10} height={30} rx={1} fill="#64748b"/></G>
        <G><Line x1={315} y1={110} x2={315} y2={160} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={310} y={120} width={10} height={30} rx={1} fill="#64748b"/></G>
        <G><Line x1={345} y1={90} x2={345} y2={160} stroke="#22c55e" strokeWidth={1.5}/><Rect x={340} y={100} width={10} height={50} rx={1} fill="#4ade80"/></G>
        <G><Line x1={375} y1={50} x2={375} y2={110} stroke="#22c55e" strokeWidth={1.5}/><Rect x={370} y={60} width={10} height={40} rx={1} fill="#4ade80"/></G>
      </Svg>
    </View>
  );
}

// Breaker Block Diagram Wrapper
export function BreakerBlockDiagram() {
  const { language } = useLanguage();
  return (
    <>
      <BearishBreakerBlockDiagram />
      <BullishBreakerBlockDiagram />
    </>
  );
}

// Bearish Rejection Block Diagram
export function BearishRejectionBlockDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 480 280">
        <Rect width={480} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 472 0 Q 480 0 480 8 L 480 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f43f5e"/>
        <SvgText x={30} y={19} fill="#f43f5e" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BEARISH REJECTION BLOCK' : 'REJECTION BLOCK BAJISTA'}</SvgText>
        <Line x1={0} y1={32} x2={480} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Shift content down by 20px to avoid header overlap */}
        <G transform="translate(0, 20)">
          {/* Rejection Block Shaded Area (The Wick) */}
          <Rect x={115} y={20} width={150} height={80} fill="rgba(203,213,225,0.05)" stroke="rgba(148,163,184,0.3)" strokeDasharray="4,4"/>
          
          <Line x1={265} y1={92} x2={465} y2={92} stroke="rgba(148,163,184,0.3)" strokeWidth={1} strokeDasharray="2,2"/>
          <SvgText x={465} y={101} fill="#94a3b8" fontSize={9} fontWeight="600" textAnchor="end">{language === 'en' ? 'Rejection Block (Wick)' : 'Rejection Block (Mecha)'}</SvgText>

          {/* 50% Line */}
          <Line x1={115} y1={60} x2={465} y2={60} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="2,2"/>
          <SvgText x={465} y={69} fill="#cbd5e1" fontSize={9} textAnchor="end">{language === 'en' ? '50% Midpoint' : 'Punto Medio del 50%'}</SvgText>

          {/* OTE Zone */}
          <Rect x={115} y={35} width={150} height={15} fill="rgba(245,158,11,0.15)"/>
          <Line x1={115} y1={50} x2={465} y2={50} stroke="#f59e0b" strokeWidth={1} strokeDasharray="1,2"/>
          <Line x1={115} y1={35} x2={465} y2={35} stroke="#f59e0b" strokeWidth={1} strokeDasharray="1,2"/>
          <SvgText x={465} y={45} fill="#f59e0b" fontSize={9} fontWeight="600" textAnchor="end">{language === 'en' ? 'OTE (61.8% - 79%)' : 'OTE (61.8% - 79%)'}</SvgText>

          {/* Entry arrow (Chevron fixed to point exactly at the wick) */}
          <polygon points="240,32 237,26 243,26" fill="#f59e0b"/>

          {/* Candles */}
          <G><Line x1={65} y1={130} x2={65} y2={180} stroke="#22c55e" strokeWidth={1.5}/><Rect x={60} y={140} width={10} height={30} rx={1} fill="#4ade80"/></G>
          <G><Line x1={100} y1={110} x2={100} y2={150} stroke="#22c55e" strokeWidth={1.5}/><Rect x={95} y={120} width={10} height={20} rx={1} fill="#4ade80"/></G>
          {/* The Rejection Candle */}
          <G><Line x1={135} y1={20} x2={135} y2={130} stroke="#22c55e" strokeWidth={1.5}/><Rect x={130} y={100} width={10} height={20} rx={1} fill="#4ade80"/></G>
          
          <G><Line x1={170} y1={90} x2={170} y2={140} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={165} y={100} width={10} height={30} rx={1} fill="#64748b"/></G>
          <G><Line x1={205} y1={100} x2={205} y2={140} stroke="#22c55e" strokeWidth={1.5}/><Rect x={200} y={110} width={10} height={20} rx={1} fill="#4ade80"/></G>
          {/* The Retest Candle */}
          <G><Line x1={240} y1={38} x2={240} y2={120} stroke="#22c55e" strokeWidth={1.5}/><Rect x={235} y={90} width={10} height={20} rx={1} fill="#4ade80"/></G>
          
          <G><Line x1={275} y1={80} x2={275} y2={170} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={270} y={90} width={10} height={70} rx={1} fill="#64748b"/></G>
          <G><Line x1={310} y1={150} x2={310} y2={240} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={305} y={160} width={10} height={70} rx={1} fill="#64748b"/></G>
        </G>
      </Svg>
    </View>
  );
}

// Bullish Rejection Block Diagram
export function BullishRejectionBlockDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 480 280">
        <Rect width={480} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 472 0 Q 480 0 480 8 L 480 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#22c55e"/>
        <SvgText x={30} y={19} fill="#22c55e" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'BULLISH REJECTION BLOCK' : 'REJECTION BLOCK ALCISTA'}</SvgText>
        <Line x1={0} y1={32} x2={480} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Shift content up by 15px to avoid bottom overlap */}
        <G transform="translate(0, -15)">
          {/* Rejection Block Shaded Area (The Wick) */}
          <Rect x={115} y={200} width={150} height={80} fill="rgba(203,213,225,0.05)" stroke="rgba(148,163,184,0.3)" strokeDasharray="4,4"/>
          
          <Line x1={265} y1={208} x2={465} y2={208} stroke="rgba(148,163,184,0.3)" strokeWidth={1} strokeDasharray="2,2"/>
          <SvgText x={465} y={204} fill="#94a3b8" fontSize={9} fontWeight="600" textAnchor="end">{language === 'en' ? 'Rejection Block (Wick)' : 'Rejection Block (Mecha)'}</SvgText>

          {/* 50% Line */}
          <Line x1={115} y1={240} x2={465} y2={240} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="2,2"/>
          <SvgText x={465} y={236} fill="#cbd5e1" fontSize={9} textAnchor="end">{language === 'en' ? '50% Midpoint' : 'Punto Medio del 50%'}</SvgText>

          {/* OTE Zone */}
          <Rect x={115} y={250} width={150} height={15} fill="rgba(245,158,11,0.15)"/>
          <Line x1={115} y1={250} x2={465} y2={250} stroke="#f59e0b" strokeWidth={1} strokeDasharray="1,2"/>
          <Line x1={115} y1={265} x2={465} y2={265} stroke="#f59e0b" strokeWidth={1} strokeDasharray="1,2"/>
          <SvgText x={465} y={261} fill="#f59e0b" fontSize={9} fontWeight="600" textAnchor="end">{language === 'en' ? 'OTE (61.8% - 79%)' : 'OTE (61.8% - 79%)'}</SvgText>

          {/* Entry arrow (Chevron fixed to point exactly at the wick) */}
          <polygon points="240,268 237,274 243,274" fill="#f59e0b"/>

          {/* Candles */}
          <G><Line x1={65} y1={120} x2={65} y2={170} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={60} y={130} width={10} height={30} rx={1} fill="#64748b"/></G>
          <G><Line x1={100} y1={150} x2={100} y2={190} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={95} y={160} width={10} height={20} rx={1} fill="#64748b"/></G>
          {/* The Rejection Candle */}
          <G><Line x1={135} y1={170} x2={135} y2={280} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={130} y={180} width={10} height={20} rx={1} fill="#64748b"/></G>
          
          <G><Line x1={170} y1={160} x2={170} y2={210} stroke="#22c55e" strokeWidth={1.5}/><Rect x={165} y={170} width={10} height={30} rx={1} fill="#4ade80"/></G>
          <G><Line x1={205} y1={160} x2={205} y2={200} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={200} y={170} width={10} height={20} rx={1} fill="#64748b"/></G>
          {/* The Retest Candle */}
          <G><Line x1={240} y1={180} x2={240} y2={262} stroke="#94a3b8" strokeWidth={1.5}/><Rect x={235} y={190} width={10} height={20} rx={1} fill="#64748b"/></G>
          
          <G><Line x1={275} y1={130} x2={275} y2={220} stroke="#22c55e" strokeWidth={1.5}/><Rect x={270} y={140} width={10} height={70} rx={1} fill="#4ade80"/></G>
          <G><Line x1={310} y1={60} x2={310} y2={150} stroke="#22c55e" strokeWidth={1.5}/><Rect x={305} y={70} width={10} height={70} rx={1} fill="#4ade80"/></G>
        </G>
      </Svg>
    </View>
  );
}

// Rejection Block Diagram Wrapper
export function RejectionBlockDiagram() {
  const { language } = useLanguage();
  return (
    <>
      <BearishRejectionBlockDiagram />
      <BullishRejectionBlockDiagram />
    </>
  );
}

// OTE (Optimal Trade Entry) Fibonacci Diagram
export function OTEDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 480 320">
        <Rect width={480} height={320} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 472 0 Q 480 0 480 8 L 480 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#0ea5e9"/>
        <SvgText x={30} y={19} fill="#0ea5e9" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'OPTIMAL TRADE ENTRY (OTE) FIBONACCI' : 'ENTRADA ÓPTIMA DE TRADE (OTE) FIBONACCI'}</SvgText>
        <Line x1={0} y1={32} x2={480} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8,9].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*28} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* ========================================= */}
        {/* FIBONACCI LEVELS                          */}
        {/* ========================================= */}

        {/* 0.0 High */}
        <Line x1={language === 'en' ? 80 : 115} y1={60} x2={400} y2={60} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="3,3" />
        <Rect x={408} y={54} width={40} height={14} rx={2} fill="#1e293b"/>
        <SvgText x={428} y={63} textAnchor="middle" fill="#f8fafc" fontSize={8} fontWeight="700">0.0</SvgText>
        <SvgText x={language === 'en' ? 70 : 105} y={63} textAnchor="end" fill="#94a3b8" fontSize={9}>{language === 'en' ? 'Swing High' : 'Máximo (Swing High)'}</SvgText>

        {/* 1.0 Low */}
        <Line x1={language === 'en' ? 80 : 115} y1={260} x2={400} y2={260} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="3,3" />
        <Rect x={408} y={254} width={40} height={14} rx={2} fill="#1e293b"/>
        <SvgText x={428} y={263} textAnchor="middle" fill="#f8fafc" fontSize={8} fontWeight="700">1.0</SvgText>
        <SvgText x={language === 'en' ? 70 : 105} y={263} textAnchor="end" fill="#94a3b8" fontSize={9}>{language === 'en' ? 'Swing Low' : 'Mínimo (Swing Low)'}</SvgText>

        {/* 0.5 EQ */}
        <Line x1={language === 'en' ? 80 : 115} y1={160} x2={400} y2={160} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
        <Rect x={408} y={154} width={40} height={14} rx={2} fill="#334155"/>
        <SvgText x={428} y={163} textAnchor="middle" fill="#e2e8f0" fontSize={8}>0.5</SvgText>

        {/* OTE Zone Shading (0.618 to 0.79) */}
        {/* y=183.6 to y=218. Height = 34.4 */}
        <Rect x={language === 'en' ? 80 : 115} y={183.6} width={language === 'en' ? 320 : 285} height={34.4} fill="rgba(14,165,233,0.15)" stroke="rgba(14,165,233,0.3)" strokeWidth={1} strokeDasharray="4,2"/>
        
        {/* OTE Text Watermark */}
        <SvgText x={240} y={205} textAnchor="middle" fill="#0ea5e9" fontSize={16} fontWeight="800" opacity={0.3} letterSpacing="6">{language === 'en' ? 'OTE ZONE' : 'ZONA OTE'}</SvgText>

        {/* 0.618 */}
        <Line x1={language === 'en' ? 80 : 115} y1={183.6} x2={400} y2={183.6} stroke="#0ea5e9" strokeWidth={1} strokeDasharray="4,2" />
        <Rect x={408} y={176.6} width={40} height={14} rx={2} fill="#0284c7"/>
        <SvgText x={428} y={185.6} textAnchor="middle" fill="#ffffff" fontSize={8} fontWeight="700">0.618</SvgText>

        {/* 0.79 */}
        <Line x1={language === 'en' ? 80 : 115} y1={218} x2={400} y2={218} stroke="#0ea5e9" strokeWidth={1} strokeDasharray="4,2" />
        <Rect x={408} y={211} width={40} height={14} rx={2} fill="#0284c7"/>
        <SvgText x={428} y={220} textAnchor="middle" fill="#ffffff" fontSize={8} fontWeight="700">0.79</SvgText>

        {/* 0.705 (Sweet Spot) */}
        <Line x1={language === 'en' ? 80 : 115} y1={201} x2={400} y2={201} stroke="#38bdf8" strokeWidth={1.5} />
        <Rect x={408} y={194} width={40} height={14} rx={2} fill="#0ea5e9"/>
        <SvgText x={428} y={203} textAnchor="middle" fill="#ffffff" fontSize={8} fontWeight="800">0.705</SvgText>
        <SvgText x={395} y={198} textAnchor="end" fill="#38bdf8" fontSize={9} fontWeight="700">{language === 'en' ? '"Sweet Spot"' : '"Punto Ideal"'}</SvgText>

        {/* ========================================= */}
        {/* PRICE PATH                                */}
        {/* ========================================= */}

        {/* Path: Swing Low (260) -> Swing High (60) -> Retrace to Sweet Spot (201) -> Expansion (40) */}
        <Path d="M 120 260 L 200 60 L 280 201 L 360 40" fill="none" stroke="#eab308" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"/>
        
        {/* Path Glow */}
        <Path d="M 120 260 L 200 60 L 280 201 L 360 40" fill="none" stroke="rgba(234,179,8,0.2)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/>

        {/* Anchor Dots */}
        <Circle cx={120} cy={260} r={4} fill="#eab308"/>
        <Circle cx={200} cy={60} r={4} fill="#eab308"/>
        
        {/* Entry Node at 0.705 */}
        <Circle cx={280} cy={201} r={5} fill="#38bdf8" stroke="#0b1120" strokeWidth={2}/>
        <Circle cx={280} cy={201} r={8} fill="none" stroke="#38bdf8" strokeWidth={1} strokeDasharray="2,2"/>
        
        {/* Entry indicator */}
        <Path d="M 280 230 L 280 213" stroke="#38bdf8" strokeWidth={1.5}/>
        <polygon points="280,210 277,215 283,215" fill="#38bdf8"/>
        <Rect x={260} y={235} width={40} height={16} rx={3} fill="#0284c7"/>
        <SvgText x={280} y={246} textAnchor="middle" fill="#ffffff" fontSize={9} fontWeight="700">{language === 'en' ? 'ENTER' : 'ENTRAR'}</SvgText>

        {/* ========================================= */}
        {/* ANNOTATIONS                               */}
        {/* ========================================= */}

        {/* Box highlighting the logic */}
        <Rect x={language === 'en' ? 80 : 15} y={280} width={language === 'en' ? 320 : 450} height={24} rx={4} fill="rgba(14,165,233,0.1)" stroke="rgba(14,165,233,0.2)"/>
        <SvgText x={240} y={295} textAnchor="middle" fill="#bae6fd" fontSize={9}>{language === 'en' ? 'Optimal Trade Entry relies on deep retracements for high Risk-to-Reward.' : 'La Entrada Óptima de Trade se basa en retrocesos profundos para un alto Riesgo-Beneficio.'}</SvgText>
      </Svg>
    </View>
  );
}

// Daily Bias Reversal Diagram
export function DailyBiasReversalDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 280">
        <Rect width={540} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'DAILY BIAS: REVERSAL CANDLES' : 'SESGO DIARIO: VELAS DE REVERSIÓN'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*28} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Center Divider */}
        <Line x1={270} y1={40} x2={270} y2={260} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>

        {/* ========================================= */}
        {/* LEFT PANEL: BULLISH REVERSAL (Bearish Candles) */}
        {/* ========================================= */}
        <SvgText x={135} y={55} textAnchor="middle" fill="#34d399" fontSize={9} fontWeight="700" letterSpacing="1">{language === 'en' ? 'BULLISH REVERSAL SWEEP' : 'BARRIDO DE REVERSIÓN ALCISTA'}</SvgText>

        {/* HTF Key Level (Bottom) */}
        <Line x1={40} y1={230} x2={230} y2={230} stroke="#f59e0b" strokeWidth={1.5} />
        <Rect x={180} y={225} width={65} height={10} rx={2} fill="#0b1120"/>
        <SvgText x={212} y={233} textAnchor="middle" fill="#f59e0b" fontSize={7} fontWeight="700">{language === 'en' ? 'HTF Key Level' : 'Nivel Clave HTF'}</SvgText>

        {/* Candle 1 (Bearish) */}
        {/* Wick: 90 to 200 */}
        <Line x1={110} y1={90} x2={110} y2={200} stroke="#94a3b8" strokeWidth={1.5}/>
        {/* Body: 105 to 175 */}
        <Rect x={100} y={105} width={20} height={70} rx={1} fill="#475569" stroke="#94a3b8" strokeWidth={1}/>
        <SvgText x={110} y={145} textAnchor="middle" fill="#f8fafc" fontSize={11} fontWeight="600">1</SvgText>
        
        {/* Candle 2 (Bearish but Reversing) */}
        {/* Wick sweeps below 200, down to 245, piercing 230 */}
        <Line x1={140} y1={165} x2={140} y2={245} stroke="#94a3b8" strokeWidth={1.5}/>
        {/* Body: 175 to 195 (opens at C1 close) */}
        <Rect x={130} y={175} width={20} height={20} rx={1} fill="#475569" stroke="#94a3b8" strokeWidth={1}/>
        <SvgText x={140} y={189} textAnchor="middle" fill="#f8fafc" fontSize={9} fontWeight="600">2</SvgText>

        {/* Sweep Bracket (L-shape connecting C1 low to C2 wick) */}
        <Path d="M 110 200 L 110 215 L 170 215" fill="none" stroke="#cbd5e1" strokeWidth={1}/>
        
        <SvgText x={135} y={265} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Sweeps prior low into HTF Support & Rejects' : 'Barre mínimo anterior hacia Soporte HTF y Rechaza'}</SvgText>

        {/* ========================================= */}
        {/* RIGHT PANEL: BEARISH REVERSAL (Bullish Candles) */}
        {/* ========================================= */}
        <SvgText x={405} y={55} textAnchor="middle" fill="#fb7185" fontSize={9} fontWeight="700" letterSpacing="1">{language === 'en' ? 'BEARISH REVERSAL SWEEP' : 'BARRIDO DE REVERSIÓN BAJISTA'}</SvgText>

        {/* HTF Key Level (Top) */}
        <Line x1={310} y1={70} x2={500} y2={70} stroke="#f59e0b" strokeWidth={1.5} />
        <Rect x={440} y={65} width={65} height={10} rx={2} fill="#0b1120"/>
        <SvgText x={472} y={73} textAnchor="middle" fill="#f59e0b" fontSize={7} fontWeight="700">{language === 'en' ? 'HTF Key Level' : 'Nivel Clave HTF'}</SvgText>

        {/* Candle 1 (Bullish) */}
        {/* Wick: 100 to 210 (starts low, goes high) */}
        {/* High is at 100 */}
        <Line x1={380} y1={100} x2={380} y2={210} stroke="#22c55e" strokeWidth={1.5}/>
        {/* Body: 125 to 195 (Green) */}
        <Rect x={370} y={125} width={20} height={70} rx={1} fill="#4ade80" stroke="#22c55e" strokeWidth={1}/>
        <SvgText x={380} y={165} textAnchor="middle" fill="#064e3b" fontSize={11} fontWeight="600">1</SvgText>

        {/* Candle 2 (Bullish but Reversing) */}
        {/* Wick sweeps above 100, up to 55, piercing 70 */}
        <Line x1={410} y1={55} x2={410} y2={135} stroke="#22c55e" strokeWidth={1.5}/>
        {/* Body: 105 to 125 (opens at C1 close) */}
        {/* Green body, opens at 125, closes at 105 */}
        <Rect x={400} y={105} width={20} height={20} rx={1} fill="#4ade80" stroke="#22c55e" strokeWidth={1}/>
        <SvgText x={410} y={119} textAnchor="middle" fill="#064e3b" fontSize={9} fontWeight="600">2</SvgText>

        {/* Sweep Bracket (L-shape connecting C1 high to C2 wick) */}
        {/* High of C1 is 100. */}
        <Path d="M 380 100 L 380 85 L 440 85" fill="none" stroke="#cbd5e1" strokeWidth={1}/>

        <SvgText x={405} y={265} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Sweeps prior high into HTF Resistance & Rejects' : 'Barre máximo anterior hacia Resistencia HTF y Rechaza'}</SvgText>

      </Svg>
    </View>
  );
}

// Daily Bias Expansion Confirmation Diagram
export function DailyBiasExpansionDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 280">
        <Rect width={540} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'DAILY BIAS: EXPANSION CANDLES' : 'SESGO DIARIO: VELAS DE EXPANSIÓN'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*28} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Center Divider */}
        <Line x1={270} y1={40} x2={270} y2={260} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>

        {/* ========================================= */}
        {/* LEFT PANEL: BULLISH EXPANSION */}
        {/* ========================================= */}
        <SvgText x={135} y={55} textAnchor="middle" fill="#34d399" fontSize={9} fontWeight="700" letterSpacing="1">{language === 'en' ? 'BULLISH CONFIRMATION' : 'CONFIRMACIÓN ALCISTA'}</SvgText>

        {/* Brackets (Rendered behind candles) */}
        {/* Top Bracket: C1 top wick to right */}
        <Path d="M 100 150 L 100 135 L 180 135" fill="none" stroke="#94a3b8" strokeWidth={1.2}/>
        
        {/* Bottom Bracket: C1 bottom wick to right */}
        <Path d="M 100 230 L 100 245 L 180 245" fill="none" stroke="#94a3b8" strokeWidth={1.2}/>

        {/* 50% Midpoint dotted line for C1 */}
        {/* C1 Midpoint = 190 */}
        <Line x1={115} y1={190} x2={180} y2={190} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="2,2"/>
        <SvgText x={180} y={186} fill="#cbd5e1" fontSize={8} textAnchor="end">{language === 'en' ? '50% Respected' : '50% Respetado'}</SvgText>

        {/* Candle 1 (Bullish) */}
        {/* Wick: 150 to 230 */}
        <Line x1={100} y1={150} x2={100} y2={230} stroke="#22c55e" strokeWidth={1.5}/>
        {/* Body: 160 to 220 (Open=220, Close=160) */}
        <Rect x={85} y={160} width={30} height={60} rx={1} fill="#4ade80" stroke="#22c55e" strokeWidth={1}/>
        
        {/* Candle 2 (Bullish) */}
        {/* Wick: 90 to 170 */}
        <Line x1={150} y1={90} x2={150} y2={170} stroke="#22c55e" strokeWidth={1.5}/>
        {/* Body: 100 to 160 (Open=160, Close=100) */}
        <Rect x={135} y={100} width={30} height={60} rx={1} fill="#4ade80" stroke="#22c55e" strokeWidth={1}/>

        <SvgText x={135} y={265} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Next candle pushes away without violating 50%' : 'La siguiente vela se aleja sin violar el 50%'}</SvgText>

        {/* ========================================= */}
        {/* RIGHT PANEL: BEARISH EXPANSION */}
        {/* ========================================= */}
        <SvgText x={405} y={55} textAnchor="middle" fill="#fb7185" fontSize={9} fontWeight="700" letterSpacing="1">{language === 'en' ? 'BEARISH CONFIRMATION' : 'CONFIRMACIÓN BAJISTA'}</SvgText>

        {/* Brackets (Rendered behind candles) */}
        {/* Top Bracket: C1 top wick to right */}
        <Path d="M 380 90 L 380 75 L 460 75" fill="none" stroke="#94a3b8" strokeWidth={1.2}/>
        
        {/* Bottom Bracket: C1 bottom wick to right */}
        <Path d="M 380 170 L 380 185 L 460 185" fill="none" stroke="#94a3b8" strokeWidth={1.2}/>

        {/* 50% Midpoint dotted line for C1 */}
        {/* C1 Midpoint = 130 */}
        <Line x1={395} y1={130} x2={460} y2={130} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="2,2"/>
        <SvgText x={460} y={126} fill="#cbd5e1" fontSize={8} textAnchor="end">{language === 'en' ? '50% Respected' : '50% Respetado'}</SvgText>

        {/* Candle 1 (Bearish) */}
        {/* Wick: 90 to 170 */}
        <Line x1={380} y1={90} x2={380} y2={170} stroke="#94a3b8" strokeWidth={1.5}/>
        {/* Body: 100 to 160 (Open=100, Close=160) */}
        <Rect x={365} y={100} width={30} height={60} rx={1} fill="#475569" stroke="#94a3b8" strokeWidth={1}/>

        {/* Candle 2 (Bearish) */}
        {/* Wick: 150 to 230 */}
        <Line x1={430} y1={150} x2={430} y2={230} stroke="#94a3b8" strokeWidth={1.5}/>
        {/* Body: 160 to 220 (Open=160, Close=220) */}
        <Rect x={415} y={160} width={30} height={60} rx={1} fill="#475569" stroke="#94a3b8" strokeWidth={1}/>

        <SvgText x={405} y={265} textAnchor="middle" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Next candle pushes away without violating 50%' : 'La siguiente vela se aleja sin violar el 50%'}</SvgText>

      </Svg>
    </View>
  );
}

// Daily Bias Consolidation Diagram
export function DailyBiasConsolidationDiagram() {
  const { language } = useLanguage();
  const intradayCandles = [
    // Asia chop (around y=120)
    {x: 60, o: 120, c: 110, h: 100, l: 125},  // Green
    {x: 75, o: 110, c: 115, h: 105, l: 120},  // Black
    {x: 90, o: 115, c: 105, h: 95, l: 125},   // Green
    
    // London Drop
    {x: 105, o: 105, c: 140, h: 100, l: 150}, // Black
    {x: 120, o: 140, c: 190, h: 130, l: 200}, // Black
    {x: 135, o: 190, c: 220, h: 180, l: 230}, // Black (London Low)
    
    // Reversal up
    {x: 150, o: 220, c: 170, h: 160, l: 225}, // Green
    {x: 165, o: 170, c: 120, h: 110, l: 180}, // Green
    {x: 180, o: 120, c: 80, h: 70, l: 130},   // Green
    {x: 195, o: 80, c: 45, h: 35, l: 90},     // Green (High of Day)
    
    // NY Drop
    {x: 210, o: 45, c: 110, h: 40, l: 120},   // Black
    {x: 225, o: 110, c: 180, h: 100, l: 190}, // Black
    {x: 240, o: 180, c: 240, h: 170, l: 250}, // Black
    {x: 255, o: 240, c: 260, h: 230, l: 270}, // Black (New York Low)
    
    // Close
    {x: 270, o: 260, c: 200, h: 190, l: 265}, // Green
    {x: 285, o: 200, c: 140, h: 130, l: 210}, // Green
  ];

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 320">
        <Rect width={540} height={320} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'DAILY BIAS: CONSOLIDATION CANDLE' : 'SESGO DIARIO: VELA DE CONSOLIDACIÓN'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6,7,8,9,10].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={45+r*28} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Divider */}
        <Line x1={360} y1={50} x2={360} y2={280} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>

        {/* Intraday Action Label */}
        <SvgText x={180} y={305} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="600">{language === 'en' ? 'Intraday Choppy Price Action' : 'Acción del Precio Picada Intradía'}</SvgText>

        {/* Daily Action Label */}
        <SvgText x={450} y={305} textAnchor="middle" fill="#94a3b8" fontSize={10} fontWeight="600">{language === 'en' ? 'Resulting Daily Candle' : 'Vela Diaria Resultante'}</SvgText>

        {/* Intraday Candles */}
        <G>
          {intradayCandles.map((c, i) => {
            const isBull = c.o > c.c; // Y-axis inverted
            const topBody = Math.min(c.o, c.c);
            const bottomBody = Math.max(c.o, c.c);
            const height = bottomBody - topBody;
            
            return (
              <G key={`intraday-${i}`}>
                <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
                <Rect x={c.x - 5} y={topBody} width={10} height={Math.max(2, height)} rx={1} fill={isBull ? "#4ade80" : "#475569"} stroke={isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
              </G>
            )
          })}
        </G>

        {/* Session Labels */}
        
        {/* Asia */}
        <Path d="M 40 85 Q 40 120 52 120" fill="none" stroke="#facc15" strokeWidth={1.5} />
        <Circle cx={55} cy={120} r={3} fill="#facc15" />
        <Rect x={20} y={70} width={40} height={16} rx={3} fill="#facc15" />
        <SvgText x={40} y={81} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'Asia' : 'Asia'}</SvgText>

        {/* London */}
        <Path d="M 120 260 Q 135 260 135 235" fill="none" stroke="#facc15" strokeWidth={1.5} />
        <Circle cx={135} cy={232} r={3} fill="#facc15" />
        <Rect x={95} y={252} width={50} height={16} rx={3} fill="#facc15" />
        <SvgText x={120} y={263} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'London' : 'Londres'}</SvgText>

        {/* New York */}
        <Path d="M 285 280 Q 255 280 255 275" fill="none" stroke="#facc15" strokeWidth={1.5} />
        <Circle cx={255} cy={272} r={3} fill="#facc15" />
        <Rect x={285} y={272} width={50} height={16} rx={3} fill="#facc15" />
        <SvgText x={310} y={283} textAnchor="middle" fill="#0f172a" fontSize={8} fontWeight="700">{language === 'en' ? 'New York' : 'Nueva York'}</SvgText>

        {/* ========================================= */}
        {/* RESULTING DAILY CANDLE (Right side) */}
        {/* ========================================= */}
        
        {/* Wick: From Highest point (35) to Lowest point (270) */}
        <Line x1={450} y1={35} x2={450} y2={270} stroke="#94a3b8" strokeWidth={2}/>
        
        {/* Body: From Open (120) to Close (140) */}
        <Rect x={425} y={120} width={50} height={20} rx={2} fill="#475569" stroke="#94a3b8" strokeWidth={1.5}/>

        {/* Mapping lines */}
        <Line x1={300} y1={120} x2={420} y2={120} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="3,3"/>
        <Line x1={300} y1={140} x2={420} y2={140} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={415} y={115} textAnchor="end" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Daily Open' : 'Apertura Diaria'}</SvgText>
        <SvgText x={415} y={150} textAnchor="end" fill="#94a3b8" fontSize={8}>{language === 'en' ? 'Daily Close' : 'Cierre Diario'}</SvgText>

      </Svg>
    </View>
  );
}

// 4-Hour Profiles: Profile 1 (Asia & London Reversals)
// 4-Hour Profiles: Asia Reversal (10PM)
export function FourHourAsiaReversalDiagram() {
  const { language } = useLanguage();
  const candles = [
    {x: 160, o: 280, c: 330, h: 270, l: 340, isBull: false},
    {x: 190, o: 330, c: 360, h: 320, l: 380, isBull: false}, // 10:00pm
    {x: 220, o: 360, c: 240, h: 230, l: 370, isBull: true},
    {x: 250, o: 240, c: 120, h: 100, l: 260, isBull: true},
    {x: 280, o: 120, c: 130, h: 110, l: 180, isBull: false},
  ];

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 550">
        <Rect width={540} height={550} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? '4-HOUR PROFILES: PROFILE 1' : 'PERFILES DE 4 HORAS: PERFIL 1'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={270} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'ASIA REVERSAL' : 'REVERSIÓN DE ASIA'}</SvgText>

        {/* Candles */}
        {candles.map((c, i) => {
          const topBody = Math.min(c.o, c.c);
          const bottomBody = Math.max(c.o, c.c);
          const height = Math.max(2, bottomBody - topBody);
          return (
            <G key={i}>
              <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
              <Rect x={c.x - 6} y={topBody} width={12} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
            </G>
          );
        })}
        
        {/* Labels */}
        <Line x1={190} y1={390} x2={190} y2={450} stroke="#fb923c" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={190} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? '10:00pm' : '10:00pm'}</SvgText>

        {/* Divider */}
        <Line x1={330} y1={90} x2={330} y2={450} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* Daily Candle */}
        <Line x1={380} y1={100} x2={380} y2={380} stroke="#22c55e" strokeWidth={2}/>
        <Rect x={360} y={130} width={40} height={150} rx={2} fill="#4ade80" stroke="#22c55e" strokeWidth={1.5}/>
        <SvgText x={380} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? 'Daily Candle' : 'Vela Diaria'}</SvgText>
        
        {/* Bottom Text */}
        <SvgText x={270} y={510} textAnchor="middle" fill="#cbd5e1" fontSize={10}>
          <tspan x={270} dy="0">{language === 'en' ? '10:00pm Reversal, 2:00am, 6:00am &' : 'Reversión 10:00pm, 2:00am, 6:00am y'}</tspan>
          <tspan x={270} dy="16">{language === 'en' ? '10:00am Continuation' : 'Continuación 10:00am'}</tspan>
        </SvgText>
      </Svg>
    </View>
  );
}

// 4-Hour Profiles: London Reversal (2AM)
export function FourHourLondonReversalDiagram() {
  const { language } = useLanguage();
  const candles = [
    {x: 160, o: 300, c: 260, h: 250, l: 310, isBull: true},
    {x: 190, o: 260, c: 300, h: 250, l: 320, isBull: false},
    {x: 220, o: 300, c: 330, h: 290, l: 350, isBull: false}, // 2:00am
    {x: 250, o: 330, c: 230, h: 220, l: 340, isBull: true},
    {x: 280, o: 230, c: 130, h: 120, l: 250, isBull: true},
    {x: 310, o: 130, c: 110, h: 90, l: 150, isBull: true},
  ];

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 550">
        <Rect width={540} height={550} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? '4-HOUR PROFILES: PROFILE 1' : 'PERFILES DE 4 HORAS: PERFIL 1'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={270} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'LONDON REVERSAL' : 'REVERSIÓN DE LONDRES'}</SvgText>

        {/* Candles */}
        {candles.map((c, i) => {
          const topBody = Math.min(c.o, c.c);
          const bottomBody = Math.max(c.o, c.c);
          const height = Math.max(2, bottomBody - topBody);
          return (
            <G key={i}>
              <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
              <Rect x={c.x - 6} y={topBody} width={12} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
            </G>
          );
        })}
        
        {/* Labels */}
        <Line x1={220} y1={360} x2={220} y2={450} stroke="#fb923c" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={220} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? '2:00am' : '2:00am'}</SvgText>

        {/* Divider */}
        <Line x1={355} y1={90} x2={355} y2={450} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* Daily Candle */}
        <Line x1={400} y1={90} x2={400} y2={350} stroke="#22c55e" strokeWidth={2}/>
        <Rect x={380} y={110} width={40} height={190} rx={2} fill="#4ade80" stroke="#22c55e" strokeWidth={1.5}/>
        <SvgText x={400} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? 'Daily Candle' : 'Vela Diaria'}</SvgText>
        
        {/* Bottom Text */}
        <SvgText x={270} y={510} textAnchor="middle" fill="#cbd5e1" fontSize={10}>
          <tspan x={270} dy="0">{language === 'en' ? '2:00am Reversal, 6:00am &' : 'Reversión 2:00am, 6:00am y'}</tspan>
          <tspan x={270} dy="16">{language === 'en' ? '10:00am Continuation' : 'Continuación 10:00am'}</tspan>
        </SvgText>
      </Svg>
    </View>
  );
}

// 4-Hour Profiles: Profile 2 (6AM Reversal)
export function FourHourProfile2Diagram() {
  const { language } = useLanguage();
  const candles = [
    {x: 130, o: 340, c: 310, h: 290, l: 360, isBull: true},   // 18:00
    {x: 160, o: 310, c: 320, h: 280, l: 350, isBull: false},  // 22:00
    {x: 190, o: 320, c: 330, h: 300, l: 360, isBull: false},  // 02:00
    {x: 220, o: 330, c: 350, h: 320, l: 390, isBull: false},  // 06:00am (Low)
    {x: 250, o: 350, c: 170, h: 150, l: 370, isBull: true},   // 10:00am
    {x: 280, o: 170, c: 120, h: 100, l: 190, isBull: true},     // 14:00
  ];

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 550">
        <Rect width={540} height={550} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? '4-HOUR PROFILES: PROFILE 2' : 'PERFILES DE 4 HORAS: PERFIL 2'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={270} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'NY 6:00AM CANDLE REVERSAL' : 'REVERSIÓN VELA NY 6:00AM'}</SvgText>

        {/* Candles */}
        {candles.map((c, i) => {
          const topBody = Math.min(c.o, c.c);
          const bottomBody = Math.max(c.o, c.c);
          const height = Math.max(2, bottomBody - topBody);
          return (
            <G key={i}>
              <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
              <Rect x={c.x - 6} y={topBody} width={12} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
            </G>
          );
        })}
        
        {/* Labels */}
        <Line x1={220} y1={400} x2={220} y2={450} stroke="#fb923c" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={220} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? '6:00am' : '6:00am'}</SvgText>

        {/* Divider */}
        <Line x1={340} y1={90} x2={340} y2={450} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* Daily Candle */}
        <Line x1={400} y1={100} x2={400} y2={390} stroke="#22c55e" strokeWidth={2}/>
        <Rect x={380} y={120} width={40} height={220} rx={2} fill="#4ade80" stroke="#22c55e" strokeWidth={1.5}/>
        <SvgText x={400} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? 'Daily Candle' : 'Vela Diaria'}</SvgText>
        
        {/* Bottom Text */}
        <SvgText x={270} y={510} textAnchor="middle" fill="#cbd5e1" fontSize={10}>
          <tspan x={270} dy="0">{language === 'en' ? '6:00am Reversal (During the News Windows) &' : 'Reversión 6:00am (Durante ventana de noticias) y'}</tspan>
          <tspan x={270} dy="16">{language === 'en' ? '10:00am Continuation' : 'Continuación 10:00am'}</tspan>
        </SvgText>
      </Svg>
    </View>
  );
}

// 4-Hour Profiles: Profile 3 (10AM Reversal)
export function FourHourProfile3Diagram() {
  const { language } = useLanguage();
  const candles = [
    {x: 130, o: 330, c: 300, h: 290, l: 360, isBull: true},   // 18:00
    {x: 160, o: 300, c: 310, h: 280, l: 320, isBull: false},  // 22:00
    {x: 190, o: 310, c: 320, h: 290, l: 350, isBull: false},  // 02:00
    {x: 220, o: 320, c: 350, h: 310, l: 360, isBull: false},  // 06:00am
    {x: 250, o: 350, c: 150, h: 140, l: 380, isBull: true},   // 10:00am (Low)
    {x: 280, o: 150, c: 100, h: 80, l: 170, isBull: true},    // 14:00
  ];

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 550">
        <Rect width={540} height={550} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#10b981"/>
        <SvgText x={30} y={19} fill="#10b981" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? '4-HOUR PROFILES: PROFILE 3' : 'PERFILES DE 4 HORAS: PERFIL 3'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Title */}
        <SvgText x={270} y={70} textAnchor="middle" fill="#94a3b8" fontSize={14} fontWeight="800" letterSpacing="1">{language === 'en' ? 'NY 10:00AM CANDLE REVERSAL' : 'REVERSIÓN VELA NY 10:00AM'}</SvgText>

        {/* Candles */}
        {candles.map((c, i) => {
          const topBody = Math.min(c.o, c.c);
          const bottomBody = Math.max(c.o, c.c);
          const height = Math.max(2, bottomBody - topBody);
          return (
            <G key={i}>
              <Line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1.5} />
              <Rect x={c.x - 6} y={topBody} width={12} height={height} rx={1} fill={c.isBull ? "#4ade80" : "#334155"} stroke={c.isBull ? "#22c55e" : "#94a3b8"} strokeWidth={1} />
            </G>
          );
        })}
        
        {/* Labels */}
        <Line x1={250} y1={390} x2={250} y2={450} stroke="#fb923c" strokeWidth={1} strokeDasharray="3,3"/>
        <SvgText x={250} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? '10:00am' : '10:00am'}</SvgText>

        {/* Divider */}
        <Line x1={340} y1={90} x2={340} y2={450} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>
        
        {/* Daily Candle */}
        <Line x1={400} y1={80} x2={400} y2={380} stroke="#22c55e" strokeWidth={2}/>
        <Rect x={380} y={100} width={40} height={230} rx={2} fill="#4ade80" stroke="#22c55e" strokeWidth={1.5}/>
        <SvgText x={400} y={465} textAnchor="middle" fill="#fb923c" fontSize={11} fontWeight="600">{language === 'en' ? 'Daily Candle' : 'Vela Diaria'}</SvgText>
        
        {/* Bottom Text */}
        <SvgText x={270} y={510} textAnchor="middle" fill="#cbd5e1" fontSize={10}>
          <tspan x={270} dy="0">{language === 'en' ? '10:00am Reversal into Continuation' : 'Reversión 10:00am hacia Continuación'}</tspan>
        </SvgText>
      </Svg>
    </View>
  );
}

export function TrendDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 260">
        <Rect width={540} height={260} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#3b82f6"/>
        <SvgText x={30} y={19} fill="#3b82f6" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'MARKET TREND (DIRECTIONAL)' : 'TENDENCIA DEL MERCADO (DIRECCIONAL)'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        <Defs>
          <marker id="arrowUp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <Path d="M 0 0 L 8 4 L 0 8 z" fill="#4ade80" />
          </marker>
          <marker id="arrowDown" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <Path d="M 0 0 L 8 4 L 0 8 z" fill="#f43f5e" />
          </marker>
        </Defs>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(c => (
          <Circle key={`tg-${r}-${c}`} cx={15+c*28} cy={50+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Divider */}
        <Line x1={270} y1={40} x2={270} y2={250} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>

        {/* UPTREND (Left) */}
        <G transform="translate(0, 40)">
          <SvgText x={135} y={15} fill="#4ade80" fontSize={12} fontWeight="700" textAnchor="middle">{language === 'en' ? 'UPTREND' : 'TENDENCIA ALCISTA'}</SvgText>
          
          <Path d="M 40 180 L 80 100 L 110 140 L 170 50 L 200 90 L 250 20" fill="none" stroke="#4ade80" strokeWidth={2} strokeLinejoin="round" markerEnd="url(#arrowUp)"/>
          <Circle cx={40} cy={180} r={3} fill="#4ade80"/>
          <Circle cx={80} cy={100} r={3} fill="#4ade80"/>
          <Circle cx={110} cy={140} r={3} fill="#4ade80"/>
          <Circle cx={170} cy={50} r={3} fill="#4ade80"/>
          <Circle cx={200} cy={90} r={3} fill="#4ade80"/>

          <SvgText x={80} y={90} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Higher High' : 'Máximo Más Alto'}</SvgText>
          <SvgText x={110} y={155} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Higher Low' : 'Mínimo Más Alto'}</SvgText>
          <SvgText x={170} y={40} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Higher High' : 'Máximo Más Alto'}</SvgText>
          <SvgText x={200} y={105} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Higher Low' : 'Mínimo Más Alto'}</SvgText>
        </G>

        {/* DOWNTREND (Right) */}
        <G transform="translate(270, 40)">
          <SvgText x={135} y={15} fill="#f43f5e" fontSize={12} fontWeight="700" textAnchor="middle">{language === 'en' ? 'DOWNTREND' : 'TENDENCIA BAJISTA'}</SvgText>
          
          <Path d="M 40 20 L 80 100 L 110 60 L 170 150 L 200 110 L 250 180" fill="none" stroke="#f43f5e" strokeWidth={2} strokeLinejoin="round" markerEnd="url(#arrowDown)"/>
          <Circle cx={40} cy={20} r={3} fill="#f43f5e"/>
          <Circle cx={80} cy={100} r={3} fill="#f43f5e"/>
          <Circle cx={110} cy={60} r={3} fill="#f43f5e"/>
          <Circle cx={170} cy={150} r={3} fill="#f43f5e"/>
          <Circle cx={200} cy={110} r={3} fill="#f43f5e"/>

          <SvgText x={80} y={115} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Lower Low' : 'Mínimo Más Bajo'}</SvgText>
          <SvgText x={110} y={50} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Lower High' : 'Máximo Más Bajo'}</SvgText>
          <SvgText x={170} y={165} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Lower Low' : 'Mínimo Más Bajo'}</SvgText>
          <SvgText x={200} y={100} fill="#94a3b8" fontSize={10} textAnchor="middle">{language === 'en' ? 'Lower High' : 'Máximo Más Bajo'}</SvgText>
        </G>
      </Svg>
    </View>
  );
}

export function RangeDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 260">
        <Rect width={540} height={260} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#a855f7"/>
        <SvgText x={30} y={19} fill="#a855f7" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'MARKET RANGE (CONSOLIDATION)' : 'RANGO DE MERCADO (CONSOLIDACIÓN)'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        <Defs>
          <marker id="arrowRange" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <Path d="M 0 0 L 8 4 L 0 8 z" fill="#a855f7" />
          </marker>
        </Defs>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(c => (
          <Circle key={`rg-${r}-${c}`} cx={15+c*28} cy={50+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        <G transform="translate(0, 40)">
          {/* Range Boundaries */}
          <Rect x={40} y={50} width={460} height={20} fill="rgba(244,63,94,0.1)" />
          <Line x1={40} y1={70} x2={500} y2={70} stroke="#f43f5e" strokeWidth={1} strokeDasharray="4,4"/>
          <SvgText x={270} y={64} fill="#f43f5e" fontSize={10} fontWeight="600" textAnchor="middle">{language === 'en' ? 'Resistance (Buy-Side Liquidity)' : 'Resistencia (Liquidez Buy-Side)'}</SvgText>

          <Rect x={40} y={170} width={460} height={20} fill="rgba(16,185,129,0.1)" />
          <Line x1={40} y1={170} x2={500} y2={170} stroke="#10b981" strokeWidth={1} strokeDasharray="4,4"/>
          <SvgText x={270} y={184} fill="#10b981" fontSize={10} fontWeight="600" textAnchor="middle">{language === 'en' ? 'Support (Sell-Side Liquidity)' : 'Soporte (Liquidez Sell-Side)'}</SvgText>

          {/* Price Path bouncing between boundaries */}
          <Path d="M 60 120 L 100 60 L 150 180 L 220 55 L 290 175 L 360 65 L 420 185 L 480 120" fill="none" stroke="#a855f7" strokeWidth={2} strokeLinejoin="round" markerEnd="url(#arrowRange)"/>
          <Circle cx={60} cy={120} r={3} fill="#a855f7"/>
          <Circle cx={100} cy={60} r={4} fill="#f43f5e"/>
          <Circle cx={150} cy={180} r={4} fill="#10b981"/>
          <Circle cx={220} cy={55} r={4} fill="#f43f5e"/>
          <Circle cx={290} cy={175} r={4} fill="#10b981"/>
          <Circle cx={360} cy={65} r={4} fill="#f43f5e"/>
          <Circle cx={420} cy={185} r={4} fill="#10b981"/>
        </G>
      </Svg>
    </View>
  );
}

export function BasicLiquidityDiagram() {
  const { language } = useLanguage();
  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 260">
        <Rect width={540} height={260} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill="#f59e0b"/>
        <SvgText x={30} y={19} fill="#f59e0b" fontSize={10} fontWeight="700" letterSpacing="0.5">{language === 'en' ? 'MARKET LIQUIDITY (STOP LOSSES)' : 'LIQUIDEZ DEL MERCADO (STOP LOSSES)'}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        {/* Grid dots */}
        {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18].map(c => (
          <Circle key={`blg-${r}-${c}`} cx={15+c*28} cy={50+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
        )))}

        {/* Divider */}
        <Line x1={270} y1={40} x2={270} y2={250} stroke="rgba(255,255,255,0.1)" strokeWidth={1} strokeDasharray="4,4"/>

        {/* LEFT PANEL: Buy-Side Liquidity */}
        <G transform="translate(0, 40)">
          <SvgText x={135} y={15} fill="#94a3b8" fontSize={12} fontWeight="700" textAnchor="middle">{language === 'en' ? 'BUY-SIDE LIQUIDITY' : 'LIQUIDEZ BUY-SIDE'}</SvgText>
          
          {/* Candlesticks (Swing High) */}
          <G><Line x1={60} y1={130} x2={60} y2={170} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={54} y={140} width={12} height={20} rx={1} fill="#4ade80"/></G>
          <G><Line x1={90} y1={90} x2={90} y2={150} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={84} y={110} width={12} height={30} rx={1} fill="#4ade80"/></G>
          <G><Line x1={120} y1={60} x2={120} y2={120} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={114} y={80} width={12} height={30} rx={1} fill="#4ade80"/></G>
          <G><Line x1={150} y1={70} x2={150} y2={140} stroke="#f43f5e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={144} y={80} width={12} height={40} rx={1} fill="#f43f5e"/></G>
          <G><Line x1={180} y1={100} x2={180} y2={170} stroke="#f43f5e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={174} y={120} width={12} height={40} rx={1} fill="#f43f5e"/></G>

          {/* Liquidity Line (Stop Losses) */}
          <Line x1={100} y1={50} x2={250} y2={50} stroke="#f43f5e" strokeWidth={1.5} strokeDasharray="4,4"/>
          <SvgText x={175} y={40} fill="#f43f5e" fontSize={10} fontWeight="600" textAnchor="middle">{language === 'en' ? 'Stop losses likely resting here' : 'Stop losses descansan aquí'}</SvgText>
          
          {/* Swing High Label */}
          <Line x1={language === 'en' ? 65 : 105} y1={60} x2={120} y2={60} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3,3"/>
          <SvgText x={5} y={63} fill="#94a3b8" fontSize={9} textAnchor="start">{language === 'en' ? 'Swing High' : 'Máximo (Swing High)'}</SvgText>
        </G>

        {/* RIGHT PANEL: Sell-Side Liquidity */}
        <G transform="translate(270, 40)">
          <SvgText x={135} y={15} fill="#94a3b8" fontSize={12} fontWeight="700" textAnchor="middle">{language === 'en' ? 'SELL-SIDE LIQUIDITY' : 'LIQUIDEZ SELL-SIDE'}</SvgText>
          
          {/* Candlesticks (Swing Low) */}
          <G><Line x1={60} y1={50} x2={60} y2={110} stroke="#f43f5e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={54} y={60} width={12} height={30} rx={1} fill="#f43f5e"/></G>
          <G><Line x1={90} y1={70} x2={90} y2={140} stroke="#f43f5e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={84} y={90} width={12} height={35} rx={1} fill="#f43f5e"/></G>
          <G><Line x1={120} y1={110} x2={120} y2={170} stroke="#f43f5e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={114} y={125} width={12} height={25} rx={1} fill="#f43f5e"/></G>
          <G><Line x1={150} y1={90} x2={150} y2={160} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={144} y={110} width={12} height={40} rx={1} fill="#4ade80"/></G>
          <G><Line x1={180} y1={50} x2={180} y2={130} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={174} y={70} width={12} height={40} rx={1} fill="#4ade80"/></G>

          {/* Liquidity Line (Stop Losses) */}
          <Line x1={100} y1={180} x2={250} y2={180} stroke="#10b981" strokeWidth={1.5} strokeDasharray="4,4"/>
          <SvgText x={175} y={195} fill="#10b981" fontSize={10} fontWeight="600" textAnchor="middle">{language === 'en' ? 'Stop losses likely resting here' : 'Stop losses descansan aquí'}</SvgText>
          
          {/* Swing Low Label */}
          <Line x1={language === 'en' ? 65 : 105} y1={170} x2={120} y2={170} stroke="#94a3b8" strokeWidth={1} strokeDasharray="3,3"/>
          <SvgText x={5} y={173} fill="#94a3b8" fontSize={9} textAnchor="start">{language === 'en' ? 'Swing Low' : 'Mínimo (Swing Low)'}</SvgText>
        </G>
      </Svg>
    </View>
  );
}

export function KeyLevelDiagram({ levelName = "KEY LEVEL", type = "open", color = "#f59e0b" }) {
  const { language } = useLanguage();
  let lineY = 120; // Default for 'open' (start of the sequence)
  if (type === 'high') lineY = 40; // Peak of the sequence
  if (type === 'low') lineY = 220; // Bottom of the sequence

  const rectWidth = Math.max(130, levelName.length * 6 + 20);

  return (
    <View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>
      <Svg viewBox="0 0 540 280">
        <Rect width={540} height={280} rx={8} fill="#0b1120" stroke="rgba(255,255,255,0.05)"/>
        
        {/* Header */}
        <Path d="M 0 8 Q 0 0 8 0 L 532 0 Q 540 0 540 8 L 540 32 L 0 32 Z" fill="#111827"/>
        <Circle cx={20} cy={16} r={3} fill={color}/>
        <SvgText x={30} y={19} fill={color} fontSize={10} fontWeight="700" letterSpacing="0.5">{levelName.toUpperCase()}</SvgText>
        <Line x1={0} y1={32} x2={540} y2={32} stroke="rgba(255,255,255,0.05)" strokeWidth={1}/>

        <G transform="translate(0, 32)">
          {/* Subtle grid dots */}
          {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(c => (
            <Circle key={`rg-${r}-${c}`} cx={15+c*30} cy={20+r*30} r={0.8} fill="rgba(148,163,184,0.06)" />
          )))}

          {/* The Dashed Line */}
          <Line x1={15 + rectWidth + 5} y1={lineY} x2={520} y2={lineY} stroke={color} strokeWidth={1.5} strokeDasharray="5,5"/>
          {/* Label Background */}
          <Rect x={15} y={lineY - 12} width={rectWidth} height={24} rx={4} fill="rgba(15,23,42,0.8)" stroke={color} strokeWidth={1} style={{ strokeOpacity: 0.4 }}/>
          <SvgText x={25} y={lineY + 3} textAnchor="start" fill={color} fontSize={10} fontWeight="700">{levelName}</SvgText>

          {/* Generic Price Action Sequence */}
          <G transform={`translate(${Math.max(160, rectWidth + 10)}, 0)`}>
            {/* C1 bear (Opens at y=120) */}
            <G><Line x1={20} y1={110} x2={20} y2={140} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={14} y={120} width={12} height={10} rx={1} fill="#64748b"/></G>
            {/* C2 bear */}
            <G><Line x1={50} y1={125} x2={50} y2={170} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={44} y={130} width={12} height={30} rx={1} fill="#64748b"/></G>
            {/* C3 bear (Lowest wick touches y=220) */}
            <G><Line x1={80} y1={150} x2={80} y2={220} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={74} y={160} width={12} height={40} rx={1} fill="#64748b"/></G>
            {/* C4 bull */}
            <G><Line x1={110} y1={160} x2={110} y2={205} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={104} y={170} width={12} height={30} rx={1} fill="#4ade80"/></G>
            {/* C5 bull */}
            <G><Line x1={140} y1={120} x2={140} y2={180} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={134} y={130} width={12} height={40} rx={1} fill="#4ade80"/></G>
            {/* C6 bull */}
            <G><Line x1={170} y1={70} x2={170} y2={140} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={164} y={80} width={12} height={50} rx={1} fill="#4ade80"/></G>
            {/* C7 bull (Highest wick touches y=40) */}
            <G><Line x1={200} y1={40} x2={200} y2={85} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={194} y={60} width={12} height={20} rx={1} fill="#4ade80"/></G>
            {/* C8 bear */}
            <G><Line x1={230} y1={55} x2={230} y2={100} stroke="#94a3b8" strokeWidth={1.5} strokeLinecap="round"/><Rect x={224} y={60} width={12} height={30} rx={1} fill="#64748b"/></G>
            {/* C9 bull */}
            <G><Line x1={260} y1={80} x2={260} y2={110} stroke="#22c55e" strokeWidth={1.5} strokeLinecap="round"/><Rect x={254} y={85} width={12} height={15} rx={1} fill="#4ade80"/></G>
          </G>
        </G>
      </Svg>
    </View>
  );
}
