
import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import { COLORS } from './theme/colors';
import { MoraProvider, useMora } from './context/MoraStore';

function MoraAppContent() {
  const { tutorialCompleted, markTutorialCompleted } = useMora();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.app}>
        <AppNavigator
          hasVisitedBefore={tutorialCompleted}
          onTutorialComplete={markTutorialCompleted}
        />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <MoraProvider>
      <MoraAppContent />
    </MoraProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  app: {
    flex: 1,
  },
});