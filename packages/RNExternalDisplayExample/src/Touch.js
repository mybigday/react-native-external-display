// @flow

import React, { useRef, useState } from 'react'
import { View, Text, Button, Animated } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ExternalDisplay, { getScreens } from 'react-native-external-display'
import {
  GestureHandlerRootView,
  GestureDetector,
  usePanGesture,
  TouchableOpacity,
  RectButton,
} from 'react-native-gesture-handler'
import ScreenControl from './utils/ScreenControl'

function Draggable() {
  const translateX = useRef(new Animated.Value(0)).current
  const offsetX = useRef(0)
  const pan = usePanGesture({
    runOnJS: true,
    onUpdate: (e) => translateX.setValue(offsetX.current + e.translationX),
    onDeactivate: (e) => {
      offsetX.current += e.translationX
    },
  })
  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={{
          padding: 8,
          backgroundColor: 'blue',
          transform: [{ translateX }],
        }}
      >
        <Text style={{ color: 'white', fontSize: 16 }}>
          Gesture Handler Pan (Drag me)
        </Text>
      </Animated.View>
    </GestureDetector>
  )
}

type Props = {
  onBack: () => void,
}

export default function Example(props: Props) {
  const { onBack } = props
  const [info, setInfo] = useState(getScreens())

  const [on, setOn] = useState(true)
  const [mount, setMount] = useState(true)
  const [screen, setScreen] = useState(null)
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: 'black',
      }}
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        {mount && (
          <ExternalDisplay
            mainScreenStyle={{ flex: 1 }}
            fallbackInMainScreen
            screen={on && (screen || Object.keys(info)[0])}
            onScreenConnect={setInfo}
            onScreenDisconnect={setInfo}
          >
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#333',
              }}
            >
              <Button
                title="React Native Button"
                onPress={() => alert('Working')}
              />
              <TouchableOpacity
                onPress={() => {
                  alert('Working')
                }}
                style={{ padding: 8 }}
              >
                <Text style={{ color: 'white', fontSize: 16 }}>
                  Gesture Handler Button
                </Text>
              </TouchableOpacity>

              <RectButton
                style={{ padding: 8, backgroundColor: 'green' }}
                onPress={() => {
                  alert('Working')
                }}
              >
                <Text style={{ color: 'white', fontSize: 16 }}>
                  Gesture Handler RectButton
                </Text>
              </RectButton>
              <Draggable />
            </View>
          </ExternalDisplay>
        )}
      </GestureHandlerRootView>
      <ScreenControl
        on={on}
        mount={mount}
        onSelectScreen={setScreen}
        onChangeMount={setMount}
        onToggle={setOn}
        onBack={onBack}
      />
    </SafeAreaView>
  )
}
