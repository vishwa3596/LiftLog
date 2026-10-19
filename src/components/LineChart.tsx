import { Fragment } from 'react'
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native'
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg'
import { ChartSeries } from '../types'

type LineChartProps = {
  title: string
  subtitle: string
  unit: string
  series: ChartSeries[]
  emptyMessage: string
}

const buildPath = (
  values: number[],
  width: number,
  height: number,
  paddingLeft: number,
  paddingBottom: number,
  maxValue: number,
) => {
  if (!values.length) {
    return ''
  }

  const chartWidth = width - paddingLeft - 16
  const chartHeight = height - paddingBottom - 16

  return values
    .map((value, index) => {
      const x =
        values.length === 1
          ? paddingLeft + chartWidth / 2
          : paddingLeft + (index / (values.length - 1)) * chartWidth
      const y = 12 + chartHeight - (value / maxValue) * chartHeight
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')
}

export function LineChart({
  title,
  subtitle,
  unit,
  series,
  emptyMessage,
}: LineChartProps) {
  const { width: windowWidth } = useWindowDimensions()
  const chartWidth = Math.max(Math.min(windowWidth - 72, 360), 240)
  const chartHeight = 220
  const paddingLeft = 30
  const paddingBottom = 32
  const flattenedValues = series.flatMap((entry) => entry.points.map((point) => point.value))
  const hasData = flattenedValues.length > 0
  const maxValue = Math.max(...flattenedValues, 1)
  const longestSeries =
    series.slice().sort((left, right) => right.points.length - left.points.length)[0] ?? null

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      {hasData ? (
        <>
          <Svg width={chartWidth} height={chartHeight} style={styles.chart}>
            {[0, 0.25, 0.5, 0.75, 1].map((step) => {
              const y = 12 + (chartHeight - paddingBottom - 16) * step
              const labelValue = Math.round(maxValue * (1 - step))
              return (
                <Fragment key={step.toString()}>
                  <Line
                    x1={paddingLeft}
                    y1={y}
                    x2={chartWidth - 16}
                    y2={y}
                    stroke="rgba(148, 163, 184, 0.16)"
                    strokeWidth={1}
                  />
                  <SvgText
                    x={2}
                    y={y + 4}
                    fill="#94A3B8"
                    fontSize={10}
                  >{`${labelValue}${unit}`}</SvgText>
                </Fragment>
              )
            })}

            {series.map((entry) => {
              const values = entry.points.map((point) => point.value)
              const path = buildPath(
                values,
                chartWidth,
                chartHeight,
                paddingLeft,
                paddingBottom,
                maxValue,
              )

              return (
                <Fragment key={entry.label}>
                  <Path d={path} fill="none" stroke={entry.color} strokeWidth={3} />
                  {values.map((value, index) => {
                    const chartSpan = chartWidth - paddingLeft - 16
                    const chartVerticalSpan = chartHeight - paddingBottom - 16
                    const x =
                      values.length === 1
                        ? paddingLeft + chartSpan / 2
                        : paddingLeft + (index / (values.length - 1)) * chartSpan
                    const y = 12 + chartVerticalSpan - (value / maxValue) * chartVerticalSpan

                    return (
                      <Circle
                        key={`${entry.label}-${index}`}
                        cx={x}
                        cy={y}
                        r={4}
                        fill={entry.color}
                        stroke="#020617"
                        strokeWidth={2}
                      />
                    )
                  })}
                </Fragment>
              )
            })}

            {longestSeries?.points.map((point, index) => {
              const chartSpan = chartWidth - paddingLeft - 16
              const x =
                longestSeries.points.length === 1
                  ? paddingLeft + chartSpan / 2
                  : paddingLeft + (index / (longestSeries.points.length - 1)) * chartSpan

              return (
                <SvgText
                  key={point.label}
                  x={x}
                  y={chartHeight - 8}
                  fill="#94A3B8"
                  fontSize={10}
                  textAnchor="middle"
                >
                  {point.label}
                </SvgText>
              )
            })}
          </Svg>

          <View style={styles.legendRow}>
            {series.map((entry) => (
              <View key={entry.label} style={styles.legendItem}>
                <View style={[styles.legendSwatch, { backgroundColor: entry.color }]} />
                <Text style={styles.legendText}>{entry.label}</Text>
              </View>
            ))}
          </View>
        </>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.14)',
    padding: 16,
    gap: 10,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 18,
  },
  chart: {
    marginTop: 8,
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendSwatch: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    color: '#CBD5E1',
    fontSize: 12,
  },
  emptyState: {
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyText: {
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
})
