const fs = require('fs');
const path = require('path');

const srcPath = 'C:/Users/CodeHead/Desktop/htdocs/FuturesTraining/src/components/diagrams/TradingDiagrams.jsx';
const destDir = path.resolve(__dirname, 'src/components/diagrams');
const destPath = path.join(destDir, 'TradingDiagrams.js');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

let code = fs.readFileSync(srcPath, 'utf8');

// Imports
code = code.replace(
  "import React from 'react';",
  "import React from 'react';\nimport { View, Text as RNText } from 'react-native';\nimport Svg, { Rect, Path, Circle, Text as SvgText, Line, G, Defs, LinearGradient, Stop } from 'react-native-svg';"
);

// Tags
code = code.replace(/<svg/g, '<Svg');
code = code.replace(/<\/svg>/g, '</Svg>');
code = code.replace(/<rect/g, '<Rect');
code = code.replace(/<circle/g, '<Circle');
code = code.replace(/<path/g, '<Path');
code = code.replace(/<line /g, '<Line '); // Space to avoid matching linearGradient
code = code.replace(/<text/g, '<SvgText');
code = code.replace(/<\/text>/g, '</SvgText>');
code = code.replace(/<g/g, '<G');
code = code.replace(/<\/g>/g, '</G>');
code = code.replace(/<defs/g, '<Defs');
code = code.replace(/<\/defs>/g, '</Defs>');
code = code.replace(/<linearGradient/g, '<LinearGradient');
code = code.replace(/<\/linearGradient>/g, '</LinearGradient>');
code = code.replace(/<stop/g, '<Stop');

// Divs to Views
code = code.replace(/<div className="[^"]*">/g, '<View style={{ marginBottom: 24, overflow: "hidden", borderRadius: 12, backgroundColor: "#0f172a" }}>');
code = code.replace(/<\/div>/g, '</View>');

// Spans to RNText
code = code.replace(/<span className="[^"]*"\s*\/>/g, '<View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: "#ccc" }} />'); // Self closing spans for badges
code = code.replace(/<span className="[^"]*">/g, '<RNText style={{color: "#fff", fontSize: 12, marginLeft: 4}}>');
code = code.replace(/<\/span>/g, '</RNText>');

// Remove className attributes from svg components
code = code.replace(/ className="[^"]*"/g, '');

fs.writeFileSync(destPath, code);
console.log('Converted TradingDiagrams successfully!');
