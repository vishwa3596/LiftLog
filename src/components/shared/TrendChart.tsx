import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg'
import { TrendPoint } from '../../domain/analytics'
import { formatWeight } from '../../domain/workout'
import { colors, radii } from '../../theme/tokens'

type TrendChartProps = {
  points: TrendPoint[]
  color?: string
  targetValue?: number
  height?: number
  emptyLabel?: string
}

export function TrendChart({
  points,
  color = colors.primary,
  targetValue,
  height = 156,
  emptyLabel = 'Log workouts to see your trend',
}: TrendChartProps) {
  const { width: windowWidth } = useWindowDimensions()
  const chartWidth = Math.max(240, Math.min(440, windowWidth - 76))
  const padLeft = 36
  const padRight = 14
  const padTop = 16
  const padBottom = 26
  const innerWidth = chartWidth - padLeft - padRight
  const innerHeight = height - padTop - padBottom

  if (points.length === 0) {
    return (
      <View style={[styles.emptyBox, { height: 84 }]}>
        <Text style={styles.emptyText}>{emptyLabel}</Text>
      </View>
    )
  }

  const values = points.map((p) => p.value)
  if (targetValue && targetValue > 0) values.push(targetValue)
  const rawMax = Math.max(...values)
  const rawMin = Math.min(...values)
  const span = Math.max(5, rawMax - rawMin)
  const minVal = Math.max(0, Math.floor((rawMin - span * 0.2) / 5) * 5)
  const maxVal = Math.ceil((rawMax + span * 0.15) / 5) * 5
  const range = Math.max(1, maxVal - minVal)

  const getX = (index: number) =>
    points.length === 1 ? padLeft + innerWidth / 2 : padLeft + (index / (points.length - 1)) * innerWidth
  const getY = (val: number) => padTop + innerHeight - ((val - minVal) / range) * innerHeight

  const pathD = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(p.value).toFixed(1)}`)
    .join(' ')

  const yTicks = [minVal, Math.round((minVal + maxVal) / 2), maxVal]

  return (
    <View style={styles.container}>
      <Svg width={chartWidth} height={height}>
        {yTicks.map((tick) => {
          const y = getY(tick)
          return (
            <Line
              key={`grid-${tick}`}
              x1={padLeft}
              y1={y}
              x2={chartWidth - padRight}
              y2={y}
              stroke={colors.border}
              strokeWidth={1}
              strokeDasharray="3 4"
            />
          )
        })}

        {yTicks.map((tick) => (
          <SvgText
            key={`ylabel-${tick}`}
            x={padLeft - 6}
            y={getY(tick) + 3}
            fontSize={10}
            fill={colors.textMuted}
            textAnchor="end"
          >
            {tick}
          </SvgText>
        ))}

        {targetValue && targetValue > 0 ? (
          <>
            <Line
              x1={padLeft}
              y1={getY(targetValue)}
              x2={chartWidth - padRight}
              y2={getY(targetValue)}
              stroke={colors.success}
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <SvgText
              x={chartWidth - padRight}
              y={getY(targetValue) - 5}
              fontSize={10}
              fontWeight="700"
              fill={colors.success}
              textAnchor="end"
            >
              Goal {formatWeight(targetValue)} kg
            </SvgText>
          </>
        ) : null}

        {points.length > 1 ? (
          <Path d={pathD} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        ) : null}

        {points.map((point, index) => {
          const cx = getX(index)
          const cy = getY(point.value)
          const showLabel =
            points.length <= 5 || index === 0 || index === points.length - 1 || index === Math.floor(points.length / 2)
          return (
            <Circle
              key={`${point.dateIso}-${index}`}
              cx={cx}
              cy={cy}
              r={4}
              fill={color}
              stroke={colors.bg}
              strokeWidth={2}
            />
          )
        })}

        {points.map((point, index) => {
          const showLabel =
            points.length <= 5 || index === 0 || index === points.length - 1 || index === Math.floor(points.length / 2)
          if (!showLabel) return null
          return (
            <SvgText
              key={`xlabel-${point.dateIso}-${index}`}
              x={getX(index)}
              y={height - 6}
              fontSize={10}
              fill={colors.textMuted}
              textAnchor="middle"
            >
              {point.label}
            </SvgText>
          )
        })}
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 6,
  },
  emptyBox: {
    backgroundColor: colors.bg,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 12,
  },
})
