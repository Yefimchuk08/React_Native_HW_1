import { Image, Platform, StyleSheet, Text, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo} // style замість className
        />
      }
    >
      <View className="flex-row items-center gap-2">
        <Text className="text-2xl font-bold">Welcome!</Text>
        <HelloWave />
      </View>

      <View className="gap-2 mb-2">
        <Text className="text-lg font-semibold">Step 1: Try it</Text>

        <Text>
          Edit <Text className="font-bold">app/(tabs)/index.tsx</Text> to see changes.
          Press{' '}
          <Text className="font-bold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </Text>{' '}
          to open developer tools.
        </Text>
      </View>

      <View className="gap-2 mb-2">
        <Link href="/modal">
          <Link.Trigger>
            <Text className="text-lg font-semibold">Step 2: Explore</Text>
          </Link.Trigger>
        </Link>

        <Text>
          Tap the Explore tab to learn more about what's included in this starter app.
        </Text>
      </View>

      <View className="gap-2 mb-2">
        <Text className="text-lg font-semibold">Step 3: Get a fresh start</Text>

        <Text>
          When you're ready, run <Text className="font-bold">npm run reset-project</Text> to get a
          fresh app directory.
        </Text>
      </View>

      <View className="bg-red-500 p-4 rounded-xl mt-4">
        <Text className="text-white text-xl">Tailwind працює ✅</Text>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 290,
    height: 178,
  },
});