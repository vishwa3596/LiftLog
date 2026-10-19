import { ReactNode, useEffect, useRef, useState } from 'react'
import { Animated, GestureResponderEvent, Pressable, Text, View } from 'react-native'
import { appStyles } from '../styles/appStyles'

type SwipeRevealDeleteProps = {
  children: ReactNode
  onDelete: () => void
}

const DELETE_WIDTH = 76
const SWIPE_START_DISTANCE = 5

export function SwipeRevealDelete({ children, onDelete }: SwipeRevealDeleteProps) {
  const translateX = useRef(new Animated.Value(0)).current
  const revealedRef = useRef(false)
  const onDeleteRef = useRef(onDelete)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const touchRef = useRef<{ x: number; y: number; offset: number; swiping: boolean } | null>(null)
  const [revealed, setRevealed] = useState(false)
  onDeleteRef.current = onDelete
  revealedRef.current = revealed

  const close = (animated = false) => {
    setRevealed(false)
    revealedRef.current = false
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
    if (animated) {
      Animated.spring(translateX, { toValue: 0, useNativeDriver: true, bounciness: 0 }).start()
    } else {
      translateX.setValue(0)
    }
  }

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
  }, [])

  const getTouch = (event: GestureResponderEvent) =>
    event.nativeEvent.touches[0] ?? event.nativeEvent.changedTouches[0]

  const onTouchStart = (event: GestureResponderEvent) => {
    const touch = getTouch(event)
    if (!touch) return
    touchRef.current = {
      x: touch.pageX,
      y: touch.pageY,
      offset: revealedRef.current ? -DELETE_WIDTH : 0,
      swiping: false,
    }
  }

  const onTouchMove = (event: GestureResponderEvent) => {
    const start = touchRef.current
    const touch = getTouch(event)
    if (!start || !touch) return
    const dx = touch.pageX - start.x
    const dy = touch.pageY - start.y
    if (!start.swiping && (Math.abs(dx) <= SWIPE_START_DISTANCE || Math.abs(dx) <= Math.abs(dy) * 1.15)) return
    start.swiping = true
    translateX.setValue(Math.max(-DELETE_WIDTH, Math.min(0, start.offset + dx)))
  }

  const onTouchEnd = (event: GestureResponderEvent) => {
    const start = touchRef.current
    const touch = getTouch(event)
    touchRef.current = null
    if (!start?.swiping || !touch) return

    const dx = touch.pageX - start.x
    const shouldReveal = start.offset + dx < -DELETE_WIDTH / 2 || dx < -35
    if (shouldReveal) {
      setRevealed(true)
      revealedRef.current = true
      Animated.spring(translateX, { toValue: -DELETE_WIDTH, useNativeDriver: true, bounciness: 0 }).start()
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
      closeTimerRef.current = setTimeout(() => close(true), 3000)
    } else {
      close(true)
    }
  }

  return (
    <View
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
      style={appStyles.swipeRow}
    >
      <Pressable onPress={onDelete} style={appStyles.swipeDeleteButton} accessibilityLabel="Delete set">
        <Text style={appStyles.swipeDeleteButtonText}>Delete</Text>
      </Pressable>
      <Animated.View style={[appStyles.swipeRowContent, { transform: [{ translateX }] }]}>
        {children}
      </Animated.View>
    </View>
  )
}
