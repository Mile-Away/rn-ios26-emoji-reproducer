/**
 * Reproducer: Emoji renders as [?] boxes on iOS 26 simulator
 * https://github.com/facebook/react-native/issues/56183
 */

import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';

function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Emoji Rendering Test</Text>
        <Text style={styles.subtitle}>
          iOS 26 Simulator - All emoji below should render correctly
        </Text>

        <View style={styles.section}>
          <Text style={styles.label}>Inline emoji:</Text>
          <Text style={styles.text}>Hello {'\u{1F680}'} World {'\u{1F3A8}'} Test {'\u{2705}'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Direct emoji characters:</Text>
          <Text style={styles.text}>React Native is awesome!</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Pure emoji sequence:</Text>
          <Text style={styles.emoji}>{'\u{1F600}\u{1F603}\u{1F604}\u{1F601}\u{1F606}\u{1F605}'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Flag emoji:</Text>
          <Text style={styles.text}>{'\u{1F1FA}\u{1F1F8}'} {'\u{1F1E8}\u{1F1F3}'} {'\u{1F1EF}\u{1F1F5}'} {'\u{1F1EC}\u{1F1E7}'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Mixed text and emoji:</Text>
          <Text style={styles.text}>Coffee {'\u{2615}'} in the morning, code {'\u{1F4BB}'} all day, sleep {'\u{1F634}'} at night</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Emoji with skin tone modifiers:</Text>
          <Text style={styles.text}>{'\u{1F44D}\u{1F3FB}'} {'\u{1F44D}\u{1F3FC}'} {'\u{1F44D}\u{1F3FD}'} {'\u{1F44D}\u{1F3FE}'} {'\u{1F44D}\u{1F3FF}'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Heart variants:</Text>
          <Text style={styles.text}>{'\u{2764}\u{FE0F}'} {'\u{1F9E1}'} {'\u{1F49B}'} {'\u{1F49A}'} {'\u{1F499}'} {'\u{1F49C}'}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>
            Expected: All emoji render as colorful icons{'\n'}
            Actual on iOS 26 sim: All emoji render as [?] boxes
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  content: {padding: 20},
  title: {fontSize: 24, fontWeight: 'bold', marginBottom: 4},
  subtitle: {fontSize: 14, color: '#666', marginBottom: 24},
  section: {marginBottom: 16},
  label: {fontSize: 12, color: '#999', marginBottom: 4, fontWeight: '600'},
  text: {fontSize: 18, lineHeight: 28},
  emoji: {fontSize: 32},
  info: {
    marginTop: 24,
    padding: 12,
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFEEBA',
  },
  infoText: {fontSize: 14, color: '#856404'},
});

export default App;
