import React from 'react';
import { Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');

const CurvedBackground = () => {
  const height = 400;
  // The y-coordinate for the start and end of the curve (the "shoulders")
  const shoulderHeight = height * 0.95;
  // The y-coordinate for the peak of the inverted curve. A smaller value makes the curve go higher.
  const peakHeight = height * 0.8;

  // Construct the SVG path for an inverted (concave) curve.
  // M = Move to, H = Horizontal line, V = Vertical line, C = Cubic Bézier curve, Z = Close path.
  const d = `
    M0,0
    H${width}
    V${shoulderHeight}
    C ${width * 0.75},${peakHeight} ${width * 0.25},${peakHeight} 0,${shoulderHeight}
    Z
  `;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      // eslint-disable-next-line react-native/no-inline-styles
      style={{ position: 'absolute', top: 0 }}
    >
      <Path d={d} fill="#1E90FF" />
    </Svg>
  );
};

export default CurvedBackground;
