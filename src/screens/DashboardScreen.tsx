import { Pressable, View, Text } from 'react-native'
import { CalendarMonth } from '../components/CalendarMonth'
import { LineChart } from '../components/LineChart'
import { getTimeSeries } from '../lib/workout'
import { appStyles } from '../styles/appStyles'
import { CompletedSession, MetricWindow } from '../types'

type DashboardScreenProps = {
  sessions: CompletedSession[]
  dashboardMetric: MetricWindow
  onMetricChange: (metric: MetricWindow) => void
}

export function DashboardScreen({
  sessions,
  dashboardMetric,
  onMetricChange,
}: DashboardScreenProps) {
  const timeSeries = getTimeSeries(sessions, dashboardMetric)

  return (
    <View style={appStyles.sectionStack}>
      <CalendarMonth sessions={sessions} />

      <View style={appStyles.metricToggleRow}>
        {(['weekly', 'monthly'] as MetricWindow[]).map((metric) => (
          <Pressable
            key={metric}
            onPress={() => onMetricChange(metric)}
            style={[
              appStyles.metricToggle,
              dashboardMetric === metric && appStyles.metricToggleActive,
            ]}
          >
            <Text
              style={[
                appStyles.metricToggleText,
                dashboardMetric === metric && appStyles.metricToggleTextActive,
              ]}
            >
              {metric === 'weekly' ? 'Weekly Hours' : 'Monthly Hours'}
            </Text>
          </Pressable>
        ))}
      </View>

      <LineChart
        title={dashboardMetric === 'weekly' ? 'Weekly workout hours' : 'Monthly active hours'}
        subtitle="Roll this between weekly and monthly to keep workout time trends visible."
        unit="h"
        series={timeSeries}
        emptyMessage="Complete a workout and your training time will appear here."
      />
    </View>
  )
}
