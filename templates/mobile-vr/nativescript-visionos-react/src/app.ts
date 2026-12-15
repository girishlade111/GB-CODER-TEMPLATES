import * as React from 'react';
import * as ReactNativeScript from 'react-nativescript';
import { BaseNavigationContainer } from '@react-navigation/core';
import { stackNavigatorFactory } from 'react-nativescript-navigation';
import { SpatialHome } from './components/SpatialHome';
import { SpatialScene } from './components/SpatialScene';

const Stack = stackNavigatorFactory();
Object.assign(global, { __DEV__: false });

ReactNativeScript.start(
  React.createElement(
    BaseNavigationContainer,
    {},
    React.createElement(
      Stack.Navigator,
      { initialRouteName: 'SpatialHome' },
      React.createElement(Stack.Screen, { name: 'SpatialHome', component: SpatialHome }),
      React.createElement(Stack.Screen, { name: 'SpatialScene', component: SpatialScene }),
    ),
  ),
);
