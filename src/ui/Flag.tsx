/**
 * Bandeiras desenhadas em SVG (iguais em iPhone, Android e navegador, sem depender de emoji).
 * Formato redondo, recortado de uma bandeira 3:2.
 */
import { View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from 'react-native-svg';

import type { FlagId } from '@/content/course';

function UnitedStates() {
  const stripes = Array.from({ length: 13 }, (_, i) => i);
  const stars: [number, number][] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) stars.push([2.2 + c * 4.1 + (r % 2 ? 2 : 0), 2.4 + r * 4]);
  return (
    <G>
      {stripes.map((i) => (
        <Rect key={i} x={0} y={(i * 40) / 13} width={60} height={40 / 13 + 0.05} fill={i % 2 ? '#FFFFFF' : '#B22234'} />
      ))}
      <Rect x={0} y={0} width={26} height={(40 / 13) * 7} fill="#3C3B6E" />
      {stars.map(([x, y], i) => (x < 25 ? <Circle key={i} cx={x} cy={y} r={0.9} fill="#FFFFFF" /> : null))}
    </G>
  );
}

function Mexico() {
  return (
    <G>
      <Rect x={0} y={0} width={20} height={40} fill="#006847" />
      <Rect x={20} y={0} width={20} height={40} fill="#FFFFFF" />
      <Rect x={40} y={0} width={20} height={40} fill="#CE1126" />
      {/* Escudo simplificado: ramos verdes, águia marrom e o nopal. */}
      <Path d="M24.5 23.5 Q30 30.5 35.5 23.5" stroke="#3B7A2A" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Ellipse cx={30} cy={19} rx={4.2} ry={4.8} fill="#8B5A2B" />
      <Circle cx={31.6} cy={15.4} r={1.7} fill="#8B5A2B" />
      <Path d="M27 21.5 L33 21.5" stroke="#3B7A2A" strokeWidth={1.2} strokeLinecap="round" />
    </G>
  );
}

function Argentina() {
  const rays = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8);
  return (
    <G>
      <Rect x={0} y={0} width={60} height={13.4} fill="#74ACDF" />
      <Rect x={0} y={13.3} width={60} height={13.4} fill="#FFFFFF" />
      <Rect x={0} y={26.6} width={60} height={13.4} fill="#74ACDF" />
      {rays.map((a, i) => (
        <Path key={i} d={`M${30 + Math.cos(a) * 3.2} ${20 + Math.sin(a) * 3.2} L${30 + Math.cos(a) * 5.6} ${20 + Math.sin(a) * 5.6}`} stroke="#F6B40E" strokeWidth={1} strokeLinecap="round" />
      ))}
      <Circle cx={30} cy={20} r={3.2} fill="#F6B40E" />
    </G>
  );
}

function Colombia() {
  return (
    <G>
      <Rect x={0} y={0} width={60} height={20} fill="#FCD116" />
      <Rect x={0} y={20} width={60} height={10} fill="#003893" />
      <Rect x={0} y={30} width={60} height={10} fill="#CE1126" />
    </G>
  );
}

const DRAW: Record<FlagId, () => React.JSX.Element> = { us: UnitedStates, mx: Mexico, ar: Argentina, co: Colombia };

/** Bandeira redonda com aro claro. */
export function Flag({ id, size = 56, ring = '#FFFFFF' }: { id: FlagId; size?: number; ring?: string }) {
  const Draw = DRAW[id];
  const clip = `flag-${id}`;
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Defs>
        <ClipPath id={clip}>
          <Circle cx={20} cy={20} r={19} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${clip})`}>
        <G transform="translate(-10 0)">
          <Draw />
        </G>
      </G>
      <Circle cx={20} cy={20} r={19} stroke={ring} strokeOpacity={0.9} strokeWidth={1.6} fill="none" />
    </Svg>
  );
}

/** Várias bandeiras sobrepostas (a primeira na frente). */
export function FlagStack({ ids, size = 56, ring }: { ids: FlagId[]; size?: number; ring?: string }) {
  if (ids.length === 1) return <Flag id={ids[0]} size={size} ring={ring} />;
  const small = Math.round(size * 0.78);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {ids.map((id, i) => (
        <View key={id} style={{ marginLeft: i ? -small * 0.42 : 0, zIndex: ids.length - i }}>
          <Flag id={id} size={i ? small * 0.86 : small} ring={ring} />
        </View>
      ))}
    </View>
  );
}
