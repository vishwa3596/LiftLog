import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import Svg, { Circle, Path } from 'react-native-svg'
import { signInWithGoogle } from '../../storage/supabaseSync'
import { colors, radii } from '../../theme/tokens'

export function AuthScreen() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError('')
    try {
      await signInWithGoogle()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.')
      setLoading(false)
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        {/* Minimal Obsidian + Volt Emblem */}
        <View style={styles.logoWrap}>
          <Svg width={64} height={64} viewBox="0 0 64 64">
            <Circle
              cx={32}
              cy={32}
              r={26}
              fill="none"
              stroke={colors.primary}
              strokeWidth={6}
            />
            <Path
              d="M35 15L22 35H32L29 49L42 29H32L35 15Z"
              fill={colors.primary}
            />
          </Svg>
        </View>

        <Text style={styles.eyebrow}>OBSIDIAN · VOLT</Text>
        <Text style={styles.title}>LIFTLOG</Text>
        <Text style={styles.subtitle}>
          Sign in with Google to start fresh, sync your splits, goals &amp; workouts to the cloud, or import your Hevy CSV history.
        </Text>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          onPress={() => void handleGoogleSignIn()}
          disabled={loading}
          style={[styles.googleBtn, loading && styles.googleBtnDisabled]}
          accessibilityRole="button"
        >
          <Text style={styles.googleBtnText}>
            {loading ? 'Redirecting to Google…' : 'Continue with Google'}
          </Text>
        </Pressable>

        <Text style={styles.footnote}>
          Your email ID is used as your unique account identifier.
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28,
    alignItems: 'center',
    gap: 12,
  },
  logoWrap: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 6,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  googleBtn: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: radii.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    marginTop: 4,
  },
  googleBtnDisabled: {
    opacity: 0.6,
  },
  googleBtnText: {
    color: colors.primaryText,
    fontSize: 15,
    fontWeight: '900',
  },
  footnote: {
    color: colors.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
  },
})
