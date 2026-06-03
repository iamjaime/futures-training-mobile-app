import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { useLanguage } from '../../contexts/LanguageContext';

const HTML_TEMPLATE = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <script src="https://unpkg.com/lightweight-charts@4.2.1/dist/lightweight-charts.standalone.production.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { margin: 0; padding: 0; background-color: #0b1120; color: #fff; font-family: sans-serif; overflow: hidden; }
    #container { display: flex; flex-direction: column; height: 100vh; width: 100vw; padding: 16px; box-sizing: border-box; }
    .chart-wrapper { position: relative; flex: 1; min-height: 200px; border-radius: 12px; background: #0f172a; border: 1px solid #1e293b; overflow: hidden; margin-bottom: 16px; }
    .chart-wrapper:last-child { margin-bottom: 0; }
    .chart-container { width: 100%; height: 100%; }
    #tv-attr-logo { display: none !important; }
    
    /* Overlay Styles */
    .overlay-box { position: absolute; z-index: 10; pointer-events: none; border-width: 2px; animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
    .overlay-dashed { width: 100%; border-top: 2px dashed; opacity: 0.5; position: absolute; top: 50%; transform: translateY(-50%); }
    .overlay-label { position: absolute; font-size: 10px; font-weight: bold; padding: 2px 6px; border-radius: 4px; white-space: nowrap; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
    
    .svg-layer { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 10; }
    
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: .7; }
    }
  </style>
</head>
<body>
  <div id="container"></div>

  <script>
    let chart = null;
    let series = null;
    let secondaryChart = null;
    let secondarySeries = null;
    let scenario = null;
    let language = 'en';
    let isPlaying = false;
    let currentIndex = 0;
    let playInterval = null;
    let isCorrect = false;
    let foundZones = [];
    let rafId = null;

    window.onerror = function(message, source, lineno, colno, error) {
      sendMessage('ERROR', { message: message + ' at line ' + lineno });
      return false;
    };

    // Elements
    const container = document.getElementById('container');
    
    function parseToUnix(t) {
      if (typeof t === 'string') {
        if (t.includes(' ')) {
          const [datePart, timePart] = t.split(' ');
          const [year, month, day] = datePart.split('-');
          const [hour, minute] = timePart.split(':');
          // Use UTC for intraday to prevent timezone offset bugs
          return Date.UTC(year, month - 1, day, hour, minute, 0) / 1000;
        } else {
          const [year, month, day] = t.split('-');
          return Date.UTC(year, month - 1, day, 0, 0, 0) / 1000;
        }
      }
      return t;
    }

    function processData(data) {
      return data.map(d => ({ ...d, time: parseToUnix(d.time) }));
    }

    function sendMessage(type, payload) {
      try {
        const msg = JSON.stringify({ type, payload });
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(msg);
        } else if (window.parent) {
          window.parent.postMessage(msg, '*');
        }
      } catch (e) {
        console.error('Failed to send message:', e);
      }
    }

    function initChart(dataPayload) {
      scenario = dataPayload.scenario;
      language = dataPayload.language;

      if (scenario.data) scenario.data = processData(scenario.data);
      if (scenario.secondaryData) scenario.secondaryData = processData(scenario.secondaryData);
      if (scenario.targetZones) {
         scenario.targetZones = scenario.targetZones.map(tz => {
            if (tz.startTime) tz.startTime = parseToUnix(tz.startTime);
            if (tz.endTime) tz.endTime = parseToUnix(tz.endTime);
            if (tz.cisdLine && tz.cisdLine.time) tz.cisdLine.time = parseToUnix(tz.cisdLine.time);
            if (tz.smtLine && tz.smtLine.time) tz.smtLine.time = parseToUnix(tz.smtLine.time);
            if (tz.smtLine && tz.smtLine.start) tz.smtLine.start.time = parseToUnix(tz.smtLine.start.time);
            if (tz.smtLine && tz.smtLine.end) tz.smtLine.end.time = parseToUnix(tz.smtLine.end.time);
            if (tz.smtLine && tz.smtLine.secondaryStart) tz.smtLine.secondaryStart.time = parseToUnix(tz.smtLine.secondaryStart.time);
            if (tz.smtLine && tz.smtLine.secondaryEnd) tz.smtLine.secondaryEnd.time = parseToUnix(tz.smtLine.secondaryEnd.time);
            return tz;
         });
      }

      const isIntraday = scenario.data.some(d => {
        if (typeof d.time === 'string') return d.time.includes(' ');
        return typeof d.time === 'number' && d.time % 86400 !== 0;
      });

      container.innerHTML = ''; // Clear

      // Primary Chart DOM
      const primaryWrapper = document.createElement('div');
      primaryWrapper.className = 'chart-wrapper';
      const primaryTitle = document.createElement('div');
      primaryTitle.className = 'absolute top-3 left-3 z-20 bg-indigo-900/80 border border-indigo-500/30 text-indigo-100 text-xs font-bold px-3 py-1.5 rounded';
      if (scenario.primaryChartTitle) {
        primaryTitle.innerText = scenario.primaryChartTitle[language] || scenario.primaryChartTitle.en;
        primaryWrapper.appendChild(primaryTitle);
      }
      
      const primaryDiv = document.createElement('div');
      primaryDiv.className = 'chart-container';
      primaryWrapper.appendChild(primaryDiv);
      
      const primaryOverlays = document.createElement('div');
      primaryWrapper.appendChild(primaryOverlays);
      const primarySvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      primarySvg.setAttribute('class', 'svg-layer');
      primaryWrapper.appendChild(primarySvg);
      
      container.appendChild(primaryWrapper);

      // Create Chart
      chart = LightweightCharts.createChart(primaryDiv, {
        autoSize: true,
        layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#94a3b8' },
        grid: { vertLines: { color: 'rgba(255, 255, 255, 0.03)' }, horzLines: { color: 'rgba(255, 255, 255, 0.03)' } },
        timeScale: { timeVisible: isIntraday, borderColor: 'rgba(255, 255, 255, 0.1)', barSpacing: 15, rightOffset: 12 },
        rightPriceScale: { borderColor: 'rgba(255, 255, 255, 0.1)', autoScale: true },
      });

      series = chart.addCandlestickSeries({
        upColor: '#10b981', downColor: '#ef4444', borderVisible: false, wickUpColor: '#10b981', wickDownColor: '#ef4444',
      });

      currentIndex = scenario.staticChart ? scenario.data.length : Math.min(4, scenario.data.length);
      series.setData(scenario.data.slice(0, currentIndex));
      chart.timeScale().setVisibleLogicalRange({ from: -0.5, to: Math.max(10, scenario.data.length + 1) });

      let secondaryOverlays, secondarySvg;

      // Secondary Chart
      if (scenario.secondaryData) {
        const secWrapper = document.createElement('div');
        secWrapper.className = 'chart-wrapper';
        const secondaryTitle = document.createElement('div');
        secondaryTitle.className = 'absolute top-3 left-3 z-20 bg-slate-800/80 border border-slate-600/50 text-slate-300 text-xs font-bold px-3 py-1.5 rounded';
        if (scenario.secondaryChartTitle) {
          const titleText = scenario.secondaryChartTitle[language] || scenario.secondaryChartTitle.en;
          if (titleText) {
            secondaryTitle.innerText = titleText;
            secWrapper.appendChild(secondaryTitle);
          }
        }
        const secDiv = document.createElement('div');
        secDiv.className = 'chart-container';
        secWrapper.appendChild(secDiv);
        
        secondaryOverlays = document.createElement('div');
        secWrapper.appendChild(secondaryOverlays);
        secondarySvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        secondarySvg.setAttribute('class', 'svg-layer');
        secWrapper.appendChild(secondarySvg);

        container.appendChild(secWrapper);

        secondaryChart = LightweightCharts.createChart(secDiv, {
          autoSize: true,
          layout: { background: { type: 'solid', color: 'transparent' }, textColor: '#94a3b8' },
          grid: { vertLines: { color: 'rgba(255, 255, 255, 0.03)' }, horzLines: { color: 'rgba(255, 255, 255, 0.03)' } },
          timeScale: { timeVisible: isIntraday, borderColor: 'rgba(255, 255, 255, 0.1)', barSpacing: 15, rightOffset: 12 },
          rightPriceScale: { borderColor: 'rgba(255, 255, 255, 0.1)', autoScale: true },
        });

        secondarySeries = secondaryChart.addCandlestickSeries({
          upColor: '#10b981', downColor: '#ef4444', borderVisible: false, wickUpColor: '#10b981', wickDownColor: '#ef4444',
        });
        secondarySeries.setData(scenario.secondaryData);
        secondaryChart.timeScale().setVisibleLogicalRange({ from: -0.5, to: Math.max(10, scenario.secondaryData.length + 1) });

        let isSyncingLeft = false, isSyncingRight = false;
        chart.timeScale().subscribeVisibleLogicalRangeChange((range) => {
          if (range !== null && !isSyncingRight) {
            isSyncingLeft = true;
            secondaryChart.timeScale().setVisibleLogicalRange(range);
            setTimeout(() => { isSyncingLeft = false; }, 50);
          }
        });
        secondaryChart.timeScale().subscribeVisibleLogicalRangeChange((range) => {
          if (range !== null && !isSyncingLeft) {
            isSyncingRight = true;
            chart.timeScale().setVisibleLogicalRange(range);
            setTimeout(() => { isSyncingRight = false; }, 50);
          }
        });
      }

      // Handle Clicks
      chart.subscribeClick((param) => {
        if (currentIndex < scenario.data.length) {
          sendMessage('FEEDBACK', language === 'en' ? '⏳ Please let the chart finish playing first.' : '⏳ Por favor, deja que el gráfico termine de reproducerse primero.');
          return;
        }

        const zones = scenario.targetZones || (scenario.targetZone ? [scenario.targetZone] : []);
        if (zones.length === 0) return;
        if (!param.point) return;

        let clickedTime = param.time;
        
        if (!clickedTime) {
          const logical = chart.timeScale().coordinateToLogical(param.point.x);
          if (logical !== null) {
            const index = Math.floor(logical);
            if (index >= 0 && index < scenario.data.length) clickedTime = scenario.data[index].time;
          }
        }

        if (clickedTime) {
          const clickedPrice = series.coordinateToPrice(param.point.y);
          let closestZone = null;
          let closestDiff = Infinity;

          for (const zone of zones) {
            const isPriceMatch = clickedPrice <= zone.topPrice && clickedPrice >= zone.bottomPrice;
            const isTimeMatch = clickedTime >= zone.startTime && (zone.extendRight || clickedTime <= (zone.endTime || zone.startTime));
            if (isPriceMatch && isTimeMatch) {
              const diff = Math.abs(clickedTime - zone.startTime);
              if (diff < closestDiff) { closestDiff = diff; closestZone = zone; }
            }
          }

          if (closestZone) {
            isCorrect = true;
            foundZones = zones;
            sendMessage('PASS', scenario.successMessage ? (scenario.successMessage[language] || scenario.successMessage.en) : (language === 'en' ? '✅ Correct!' : '✅ ¡Correcto!'));
          } else {
            sendMessage('FAIL', scenario.failureMessage ? (scenario.failureMessage[language] || scenario.failureMessage.en) : (language === 'en' ? '❌ Incorrect. Try again.' : '❌ Incorrecto. Intenta de nuevo.'));
          }
        }
      });

      // Overlay Render Loop
      function updateOverlays() {
        if (foundZones.length > 0) {
          const ts = chart.timeScale();
          const pw = chart.priceScale('right').width();
          const aw = primaryDiv.clientWidth - pw;

          let htmlOverlays = '';
          let svgContent = '';
          let secSvgContent = '';

          for (const zone of foundZones) {
            if (!zone.smtLine && !zone.cisdLine) {
              const startX = ts.timeToCoordinate(zone.startTime);
              const endX = ts.timeToCoordinate(zone.endTime || zone.startTime);
              const topY = series.priceToCoordinate(zone.topPrice);
              const bottomY = series.priceToCoordinate(zone.bottomPrice);

              if (startX !== null && endX !== null && topY !== null && bottomY !== null) {
                let left = Math.min(startX, endX);
                let width = zone.extendRight ? (aw - left) : (Math.abs(endX - startX) + 28);
                if (!zone.extendRight) left -= 14;
                const top = Math.min(topY, bottomY);
                const height = Math.abs(bottomY - topY);

                let bc = '#10b981', bg = 'rgba(16, 185, 129, 0.2)', tc = '#34d399';
                if (zone.type === 'bearish') { bc = '#ef4444'; bg = 'rgba(239, 68, 68, 0.2)'; tc = '#f87171'; }
                else if (zone.type === 'ifvg') { bc = '#f59e0b'; bg = 'rgba(245, 158, 11, 0.2)'; tc = '#fbbf24'; }

                let lp = zone.extendRight ? 'top: -28px; right: 16px;' : 'top: -20px; left: 100%; margin-left: 12px;';
                
                const labelText = typeof zone.label === 'object' ? (zone.label[language] || zone.label.en) : (zone.label || 'ZONE');
                
                htmlOverlays += \`
                  <div class="overlay-box" style="left: \${left}px; top: \${top}px; width: \${width}px; height: \${height}px; border-color: \${bc}; background: \${bg}; box-shadow: 0 0 15px \${bg};">
                    <div class="overlay-dashed" style="border-color: \${bc}"></div>
                    <span class="overlay-label" style="\${lp} background: #0f172a; border: 1px solid \${bc}; color: \${tc};">\${labelText}</span>
                  </div>
                \`;
              }
            } else if (zone.cisdLine) {
              const startX = ts.timeToCoordinate(zone.cisdLine.time);
              const endX = ts.timeToCoordinate(zone.startTime);
              const y = series.priceToCoordinate(zone.cisdLine.price);
              if (startX !== null && endX !== null && y !== null) {
                const midX = (startX + endX) / 2;
                svgContent += \`
                  <line x1="\${startX-10}" y1="\${y}" x2="\${endX+15}" y2="\${y}" stroke="#3b82f6" stroke-width="2" />
                  <rect x="\${midX-25}" y="\${y-10}" width="50" height="20" fill="#0f172a" rx="4" />
                  <text x="\${midX}" y="\${y+4}" fill="#3b82f6" font-size="10" font-weight="bold" text-anchor="middle">CISD</text>
                \`;
              }
            } else if (zone.smtLine) {
              const startX = ts.timeToCoordinate(zone.smtLine.start.time);
              const endX = ts.timeToCoordinate(zone.smtLine.end.time);
              const startY = series.priceToCoordinate(zone.smtLine.start.price);
              const endY = series.priceToCoordinate(zone.smtLine.end.price);
              
              if (startX !== null && endX !== null && startY !== null && endY !== null) {
                const c = zone.type === 'bearish' ? '#ef4444' : '#10b981';
                const lx = endX + 25; const ly = endY + (zone.type === 'bearish' ? -25 : 25);
                const lText = typeof zone.label === 'object' ? (zone.label[language] || zone.label.en) : (zone.label || 'SMT');
                
                svgContent += \`
                  <line x1="\${startX}" y1="\${startY}" x2="\${endX}" y2="\${endY}" stroke="\${c}" stroke-width="3" />
                  <rect x="\${lx-45}" y="\${ly-10}" width="90" height="20" fill="#0f172a" stroke="\${c}" rx="4" />
                  <text x="\${lx}" y="\${ly+4}" fill="\${c}" font-size="10" font-weight="bold" text-anchor="middle">\${lText}</text>
                \`;
                
                if (zone.smtLine.secondaryStart && secondaryChart) {
                  const secTs = secondaryChart.timeScale();
                  const sx = secTs.timeToCoordinate(zone.smtLine.secondaryStart.time);
                  const ex = secTs.timeToCoordinate(zone.smtLine.secondaryEnd.time);
                  const sy = secondarySeries.priceToCoordinate(zone.smtLine.secondaryStart.price);
                  const ey = secondarySeries.priceToCoordinate(zone.smtLine.secondaryEnd.price);
                  if (sx !== null && ex !== null && sy !== null && ey !== null) {
                    secSvgContent += \`<line x1="\${sx}" y1="\${sy}" x2="\${ex}" y2="\${ey}" stroke="\${c}" stroke-width="3" />\`;
                  }
                }
              }
            }
          }
          primaryOverlays.innerHTML = htmlOverlays;
          primarySvg.innerHTML = svgContent;
          if (secondarySvg) secondarySvg.innerHTML = secSvgContent;
        } else {
          primaryOverlays.innerHTML = '';
          primarySvg.innerHTML = '';
          if (secondarySvg) secondarySvg.innerHTML = '';
        }
        rafId = requestAnimationFrame(updateOverlays);
      }
      
      updateOverlays();
    }

    function playBar() {
      if (currentIndex < scenario.data.length) {
        series.update(scenario.data[currentIndex]);
        currentIndex++;
        sendMessage('TICK', { currentIndex, total: scenario.data.length });
        if (currentIndex >= scenario.data.length) {
          pauseBar();
          sendMessage('COMPLETED', { completed: true });
        }
      }
    }

    function startPlay() {
      if (!playInterval && currentIndex < scenario.data.length) {
        isPlaying = true;
        playInterval = setInterval(playBar, 1000);
      }
    }

    function pauseBar() {
      isPlaying = false;
      if (playInterval) clearInterval(playInterval);
      playInterval = null;
    }

    function resetChart() {
      pauseBar();
      isCorrect = false;
      foundZones = [];
      currentIndex = scenario.staticChart ? scenario.data.length : Math.min(4, scenario.data.length);
      series.setData(scenario.data.slice(0, currentIndex));
      chart.timeScale().setVisibleLogicalRange({ from: -0.5, to: Math.max(10, scenario.data.length + 1) });
      sendMessage('TICK', { currentIndex, total: scenario.data.length });
    }

    window.addEventListener('message', (event) => {
      try {
        // Handle React Native postMessage which usually sends a string in event.data
        // But window.postMessage might send an object, or we might need to parse.
        let msg = event.data;
        if (typeof msg === 'string') {
          msg = JSON.parse(msg);
        }
        if (msg.type === 'INIT') {
          initChart(msg.payload);
        } else if (msg.type === 'PLAY') {
          startPlay();
        } else if (msg.type === 'PAUSE') {
          pauseBar();
        } else if (msg.type === 'RESET') {
          resetChart();
        }
      } catch (e) {
         // ignore
      }
    });
    
    // For React Native WebView window.postMessage sometimes requires document message listener
    document.addEventListener('message', (event) => {
      try {
        let msg = event.data;
        if (typeof msg === 'string') {
          msg = JSON.parse(msg);
        }
        if (msg.type === 'INIT') initChart(msg.payload);
        else if (msg.type === 'PLAY') startPlay();
        else if (msg.type === 'PAUSE') pauseBar();
        else if (msg.type === 'RESET') resetChart();
      } catch (e) {}
    });

    // Notify React Native that the WebView environment is loaded and ready
    sendMessage('READY', { ready: true });
  </script>
</body>
</html>
`;

export default function ChartSimulator({ scenario, onPass, onFail }) {
  const { language } = useLanguage();
  const webviewRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(scenario.staticChart);
  const [feedback, setFeedback] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [debugError, setDebugError] = useState(null);

  const sendMessageToWebview = (msgObj) => {
    const msgStr = JSON.stringify(msgObj);
    if (Platform.OS === 'web') {
      if (webviewRef.current && webviewRef.current.contentWindow) {
        webviewRef.current.contentWindow.postMessage(msgStr, '*');
      }
      return;
    }
    
    if (!webviewRef.current) return;
    if (webviewRef.current.injectJavaScript) {
      // Escape for string injection
      const escaped = msgStr.replace(/'/g, "\\'").replace(/"/g, '\\"');
      webviewRef.current.injectJavaScript(`window.postMessage('${escaped}', '*'); true;`);
    }
    if (webviewRef.current.postMessage) {
      webviewRef.current.postMessage(msgStr);
    }
  };

  // Listen to messages from raw iframe on Web
  useEffect(() => {
    if (Platform.OS === 'web') {
      const handleWebMessage = (event) => {
        // Simple filter to ensure it's from our iframe
        if (!event.data || typeof event.data !== 'string') return;
        handleMessage({ nativeEvent: { data: event.data }, data: event.data });
      };
      window.addEventListener('message', handleWebMessage);
      return () => window.removeEventListener('message', handleWebMessage);
    }
  }, [scenario, language]);

  // Re-init if scenario changes
  useEffect(() => {
    setIsPlaying(false);
    setIsCompleted(scenario.staticChart);
    setIsCorrect(false);
    setFeedback(null);
    if (webviewRef.current && !isLoading) {
      sendMessageToWebview({ type: 'INIT', payload: { scenario, language } });
    }
  }, [scenario, language]);

  const handleMessage = (event) => {
    try {
      const dataStr = event.nativeEvent?.data || event.data;
      if (!dataStr) return;
      const data = JSON.parse(dataStr);
      if (data.type === 'READY') {
        setIsLoading(false);
        sendMessageToWebview({ type: 'INIT', payload: { scenario, language } });
      } else if (data.type === 'ERROR') {
        setDebugError(data.payload.message);
      } else if (data.type === 'FEEDBACK') {
        setFeedback(data.payload);
      } else if (data.type === 'PASS') {
        setIsCorrect(true);
        setFeedback(data.payload);
        if (onPass) onPass();
      } else if (data.type === 'FAIL') {
        setIsCorrect(false);
        setFeedback(data.payload);
        if (onFail) onFail();
      } else if (data.type === 'COMPLETED') {
        setIsPlaying(false);
        setIsCompleted(true);
      } else if (data.type === 'TICK') {
        // can use for progress bar if needed
      }
    } catch (e) {
      console.warn('Failed to parse WebView message', e);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      sendMessageToWebview({ type: 'PAUSE' });
      setIsPlaying(false);
    } else {
      sendMessageToWebview({ type: 'PLAY' });
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    sendMessageToWebview({ type: 'RESET' });
    setIsPlaying(false);
    setIsCompleted(scenario.staticChart);
    setIsCorrect(false);
    setFeedback(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{language === 'en' ? 'SIMULATOR' : 'SIMULADOR'}</Text>
          </View>
          <Text style={styles.title}>{scenario.title[language] || scenario.title.en}</Text>
        </View>
        <Text style={styles.prompt}>{scenario.prompt[language] || scenario.prompt.en}</Text>
      </View>

      <View style={[styles.chartArea, { height: scenario.secondaryData ? 500 : 350 }]}>
        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6366f1" />
            <Text style={styles.loadingText}>Loading Chart...</Text>
          </View>
        )}
        
        {debugError && (
          <View style={{ position: 'absolute', top: 10, left: 10, backgroundColor: 'red', padding: 10, zIndex: 999 }}>
            <Text style={{ color: 'white' }}>{debugError}</Text>
          </View>
        )}
        
        {Platform.OS === 'web' ? (
          <iframe
            ref={webviewRef}
            srcDoc={HTML_TEMPLATE}
            style={{ width: '100%', height: '100%', border: 'none', backgroundColor: 'transparent' }}
          />
        ) : (
          <WebView
            ref={webviewRef}
            source={{ html: HTML_TEMPLATE }}
            style={styles.webview}
            onMessage={handleMessage}
            scrollEnabled={false}
            bounces={false}
            originWhitelist={['*']}
            javaScriptEnabled={true}
          />
        )}
      </View>

      <View style={styles.controls}>
        {feedback && (
          <View style={[styles.feedbackBox, isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect]}>
            <Text style={[styles.feedbackText, isCorrect ? styles.textCorrect : styles.textIncorrect]}>
              {feedback}
            </Text>
          </View>
        )}

        <View style={styles.btnRow}>
          {!scenario.staticChart && (
            <>
              <TouchableOpacity 
                style={[
                  styles.btn, 
                  isPlaying ? styles.btnActive : styles.btnPrimary,
                  (isCompleted || isCorrect) && styles.btnDisabled
                ]} 
                onPress={togglePlay}
                disabled={isCompleted || isCorrect}
              >
                <Text style={styles.btnText}>
                  {isPlaying 
                    ? (language === 'en' ? '⏸ Pause' : '⏸ Pausa') 
                    : isCompleted 
                      ? (language === 'en' ? '🏁 Completed' : '🏁 Completado') 
                      : (language === 'en' ? '▶️ Play Bar-by-Bar' : '▶️ Reproducir Barra por Barra')}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.btn, styles.btnSecondary]} 
                onPress={handleReset}
              >
                <Text style={styles.btnText}>{language === 'en' ? 'RESET' : 'REINICIAR'}</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
    overflow: 'hidden',
  },
  header: {
    padding: 16,
    backgroundColor: 'rgba(49, 46, 129, 0.3)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(99, 102, 241, 0.2)',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  prompt: {
    color: '#c7d2fe',
    fontSize: 14,
    lineHeight: 20,
  },
  chartArea: {
    backgroundColor: '#0b1120',
    position: 'relative',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    backgroundColor: '#0b1120',
  },
  loadingText: {
    color: '#64748b',
    marginTop: 12,
  },
  controls: {
    padding: 16,
    backgroundColor: '#0f172a',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  feedbackBox: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
    alignItems: 'center',
  },
  feedbackCorrect: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  feedbackIncorrect: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  feedbackText: {
    fontSize: 14,
    fontWeight: '600',
  },
  textCorrect: {
    color: '#34d399',
  },
  textIncorrect: {
    color: '#f87171',
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: '#4f46e5',
  },
  btnActive: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  btnSecondary: {
    backgroundColor: '#334155',
  },
  btnDisabled: {
    backgroundColor: '#1e293b',
    opacity: 0.5,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
