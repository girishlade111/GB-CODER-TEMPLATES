import * as React from 'react';
import { BaseNavigationContainer } from '@react-navigation/core';
import { stackNavigatorFactory } from 'react-nativescript-navigation';
import { AppStateProvider } from '../state/AppStateContext';
import { ScreenOne } from './ScreenOne';
import { ScreenTwo } from './ScreenTwo';

const StackNavigator = stackNavigatorFactory();

export function MainStack() {
  return (
    <AppStateProvider>
      <BaseNavigationContainer>
        <StackNavigator.Navigator initialRouteName="One">
          <StackNavigator.Screen name="One" component={ScreenOne} />
          <StackNavigator.Screen name="Two" component={ScreenTwo} />
        </StackNavigator.Navigator>
      </BaseNavigationContainer>
    </AppStateProvider>
  );
}
