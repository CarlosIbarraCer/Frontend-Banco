import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';

import { useLanguage } from '../contexts/LanguageContext';

const letters = 'LouBank'.split('');

export const GreenBankSplash = () => {
  const { translate } = useLanguage();
  const letterAnimations = useRef(letters.map(() => new Animated.Value(0))).current;
  const glowPulse = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const letterLoops = letterAnimations.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 70),
          Animated.timing(value, {
            toValue: 1,
            duration: 520,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 520,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: true,
          }),
        ])
      )
    );

    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    const progressLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    letterLoops.forEach((animation) => animation.start());
    glowLoop.start();
    progressLoop.start();

    return () => {
      letterLoops.forEach((animation) => animation.stop());
      glowLoop.stop();
      progressLoop.stop();
    };
  }, [glowPulse, letterAnimations, progress]);

  return (
    <View className="flex-1 items-center justify-center bg-[#fffdf5]">
      <Animated.View
        className="absolute h-64 w-64 rounded-full bg-amber-200/40"
        style={{
          transform: [
            {
              scale: glowPulse.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1.4],
              }),
            },
          ],
          opacity: glowPulse.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 0.7],
          }),
        }}
      />
      <View className="flex-row space-x-2">
        {letters.map((letter, index) => (
          <Animated.Text
            key={`${letter}-${index}`}
            className="text-5xl font-semibold tracking-wide text-amber-500"
            style={{
              opacity: letterAnimations[index].interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 1],
              }),
              transform: [
                {
                  translateY: letterAnimations[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [6, -6],
                  }),
                },
                {
                  scale: letterAnimations[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1.06],
                  }),
                },
              ],
            }}>
            {letter}
          </Animated.Text>
        ))}
      </View>
      <Text className="mt-6 text-center text-xs uppercase tracking-[0.4em] text-slate-500">
        {translate('Banca reinventada')}
      </Text>
      <View className="mt-10 h-2 w-40 overflow-hidden rounded-full bg-amber-100">
        <Animated.View
          className="absolute h-full w-16 rounded-full"
          style={{
            backgroundColor: '#f7c948',
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-40, 160],
                }),
              },
            ],
          }}
        />
      </View>
    </View>
  );
};
