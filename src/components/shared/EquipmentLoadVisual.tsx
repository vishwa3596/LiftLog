import { StyleSheet, Text, View } from 'react-native'
import Svg, { Circle, G, Line, Rect, Text as SvgText } from 'react-native-svg'
import {
  calculatePlatesForWeight,
  getStackPlateZone,
  STACK_ZONE_COLORS,
  TOTAL_STACK_PLATES,
  weightToStackPlates,
} from '@liftlog/exercise-animations'
import { EquipmentType } from '../../domain/types'
import { formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'

type EquipmentLoadVisualProps = {
  equipmentType: EquipmentType
  weightKg: number
}

const PLATE_HEIGHT_BY_KG: Record<number, number> = {
  25: 56,
  20: 52,
  15: 46,
  10: 40,
  5: 32,
  2.5: 25,
  1.25: 20,
  1: 18,
  0.5: 15,
}

const PLATE_WIDTH_BY_KG: Record<number, number> = {
  25: 10,
  20: 9,
  15: 8,
  10: 7.5,
  5: 6.5,
  2.5: 5.5,
  1.25: 5,
  1: 4.5,
  0.5: 4,
}

function BarbellVisual({ weightKg }: { weightKg: number }) {
  const calc = calculatePlatesForWeight(weightKg, 20)
  const plates = calc.plates
  const centerY = 44
  const leftCollarX = 96
  const rightCollarX = 224

  let leftOffset = 0
  const leftNodes = plates.map((plate, index) => {
    const w = PLATE_WIDTH_BY_KG[plate.kg] ?? 7
    const h = PLATE_HEIGHT_BY_KG[plate.kg] ?? 32
    const x = leftCollarX - 5 - leftOffset - w
    leftOffset += w + 1.5
    return (
      <Rect
        key={`l-${index}`}
        x={x}
        y={centerY - h / 2}
        width={w}
        height={h}
        rx={2}
        fill={plate.color}
        stroke="#09090B"
        strokeWidth={1}
      />
    )
  })

  let rightOffset = 0
  const rightNodes = plates.map((plate, index) => {
    const w = PLATE_WIDTH_BY_KG[plate.kg] ?? 7
    const h = PLATE_HEIGHT_BY_KG[plate.kg] ?? 32
    const x = rightCollarX + 5 + rightOffset
    rightOffset += w + 1.5
    return (
      <Rect
        key={`r-${index}`}
        x={x}
        y={centerY - h / 2}
        width={w}
        height={h}
        rx={2}
        fill={plate.color}
        stroke="#09090B"
        strokeWidth={1}
      />
    )
  })

  const breakdown =
    plates.length > 0
      ? `${plates.map((p) => formatWeight(p.kg)).join(' + ')} kg / side · 20 kg bar`
      : '20 kg Olympic bar'

  return (
    <View style={styles.visualWrap}>
      <Svg width="100%" height={88} viewBox="0 0 320 88">
        {/* Main bar shaft */}
        <Rect x={14} y={centerY - 3} width={292} height={6} rx={3} fill="#CBD5E1" />
        {/* Knurling marks */}
        <Line x1={122} y1={centerY - 3} x2={122} y2={centerY + 3} stroke="#64748B" strokeWidth={1.2} />
        <Line x1={198} y1={centerY - 3} x2={198} y2={centerY + 3} stroke="#64748B" strokeWidth={1.2} />
        {/* Inner collars */}
        <Rect x={leftCollarX - 4} y={centerY - 9} width={5} height={18} rx={1.5} fill="#94A3B8" />
        <Rect x={rightCollarX - 1} y={centerY - 9} width={5} height={18} rx={1.5} fill="#94A3B8" />
        {/* Left & Right IPF plates */}
        {leftNodes}
        {rightNodes}
      </Svg>
      <Text style={styles.caption}>{breakdown}</Text>
    </View>
  )
}

const getDumbbellZoneColor = (weightKg: number): string => {
  if (weightKg <= 12.5) return '#10B981' // Green (light)
  if (weightKg <= 25) return '#EAB308' // Yellow (medium)
  return '#EF4444' // Red (heavy)
}

function DumbbellPairVisual({ weightKg }: { weightKg: number }) {
  const clamped = Math.max(2.5, Math.min(40, weightKg || 2.5))
  const scale = 0.65 + ((clamped - 2.5) / 37.5) * 0.55 // scales head size from 2.5 to 40 kg
  const headW = Math.round(18 * scale)
  const headH = Math.round(38 * scale)
  const handleW = 34
  const cy = 44
  const headColor = getDumbbellZoneColor(clamped)

  const renderSingleDb = (cx: number, keyPrefix: string) => {
    const leftX = cx - handleW / 2 - headW
    const rightX = cx + handleW / 2
    return (
      <G key={keyPrefix}>
        {/* Chrome handle */}
        <Rect
          x={cx - handleW / 2}
          y={cy - 4}
          width={handleW}
          height={8}
          rx={3}
          fill="#CBD5E1"
        />
        {/* Left solid colored head */}
        <Rect
          x={leftX}
          y={cy - headH / 2}
          width={headW}
          height={headH}
          rx={5}
          fill={headColor}
          stroke="#09090B"
          strokeWidth={1.6}
        />
        {/* Right solid colored head */}
        <Rect
          x={rightX}
          y={cy - headH / 2}
          width={headW}
          height={headH}
          rx={5}
          fill={headColor}
          stroke="#09090B"
          strokeWidth={1.6}
        />
        {/* Weight stamp */}
        <SvgText
          x={cx}
          y={cy + headH / 2 + 15}
          textAnchor="middle"
          fill={headColor}
          fontSize={10}
          fontWeight="800"
        >
          {formatWeight(weightKg)} kg
        </SvgText>
      </G>
    )
  }

  return (
    <View style={styles.visualWrap}>
      <Svg width="100%" height={92} viewBox="0 0 320 92">
        {renderSingleDb(96, 'db-left')}
        {renderSingleDb(224, 'db-right')}
      </Svg>
      <Text style={styles.caption}>
        Pair of {formatWeight(weightKg)} kg dumbbells ({formatWeight(weightKg * 2)} kg total)
      </Text>
    </View>
  )
}

function CableStackVisual({ weightKg }: { weightKg: number }) {
  const activePlates = weightToStackPlates(weightKg)
  const zone = getStackPlateZone(Math.max(1, activePlates))
  const zoneInfo = STACK_ZONE_COLORS[zone]
  const stackX = 112
  const stackW = 96
  const plateH = 4.2
  const gap = 1.6
  const startY = 8

  return (
    <View style={styles.visualWrap}>
      <Svg width="100%" height={130} viewBox="0 0 320 130">
        {/* Guide rails */}
        <Line x1={stackX + 14} y1={4} x2={stackX + 14} y2={126} stroke="#3F3F46" strokeWidth={2} />
        <Line x1={stackX + stackW - 14} y1={4} x2={stackX + stackW - 14} y2={126} stroke="#3F3F46" strokeWidth={2} />
        {/* Cable line */}
        <Line x1={160} y1={0} x2={160} y2={startY} stroke="#CBD5E1" strokeWidth={1.8} />

        {Array.from({ length: TOTAL_STACK_PLATES }, (_, idx) => {
          const plateNum = idx + 1
          const isSelected = plateNum <= activePlates
          const isPinPlate = plateNum === activePlates
          const plateZone = getStackPlateZone(plateNum)
          const plateColor = STACK_ZONE_COLORS[plateZone].stroke
          const y = startY + idx * (plateH + gap)

          return (
            <G key={`stack-${plateNum}`}>
              <Rect
                x={stackX}
                y={y}
                width={stackW}
                height={plateH}
                rx={1.5}
                fill={isSelected ? plateColor : '#27272A'}
                fillOpacity={isSelected ? 0.92 : 0.7}
                stroke={isPinPlate ? '#FAFAFA' : '#09090B'}
                strokeWidth={isPinPlate ? 1.1 : 0.6}
              />
              {isPinPlate ? (
                <>
                  <Line
                    x1={stackX + stackW}
                    y1={y + plateH / 2}
                    x2={stackX + stackW + 14}
                    y2={y + plateH / 2}
                    stroke={colors.primary}
                    strokeWidth={2}
                  />
                  <Circle
                    cx={stackX + stackW + 16}
                    cy={y + plateH / 2}
                    r={3.5}
                    fill={colors.primary}
                  />
                </>
              ) : null}
            </G>
          )
        })}

        {/* Weight readout */}
        <SvgText x={242} y={62} fill={colors.text} fontSize={16} fontWeight="900">
          {formatWeight(weightKg)} kg
        </SvgText>
        <SvgText x={242} y={78} fill={zoneInfo.stroke} fontSize={10} fontWeight="700">
          {activePlates} / {TOTAL_STACK_PLATES} plates
        </SvgText>
      </Svg>
      <Text style={styles.caption}>
        Cable Stack · {zoneInfo.label} ({zoneInfo.range})
      </Text>
    </View>
  )
}

export function EquipmentLoadVisual({ equipmentType, weightKg }: EquipmentLoadVisualProps) {
  if (equipmentType === 'dumbbell') {
    return <DumbbellPairVisual weightKg={weightKg} />
  }
  if (equipmentType === 'cable') {
    return <CableStackVisual weightKg={weightKg} />
  }
  if (equipmentType === 'barbell' || equipmentType === 'machine') {
    return <BarbellVisual weightKg={weightKg} />
  }
  return (
    <View style={styles.bwWrap}>
      <Text style={styles.bwTitle}>
        {weightKg > 0 ? `BW + ${formatWeight(weightKg)} kg` : 'Bodyweight'}
      </Text>
      <Text style={styles.caption}>Added belt / assistance load</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  visualWrap: {
    borderRadius: radii.lg,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingTop: 6,
    paddingBottom: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  caption: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginTop: 2,
  },
  bwWrap: {
    borderRadius: radii.lg,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 4,
  },
  bwTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '900',
  },
})
