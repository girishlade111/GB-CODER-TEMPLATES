import * as React from 'react';
import * as ReactNativeScript from 'react-nativescript';
import { MainStack } from './components/MainStack';

Object.assign(global, { __DEV__: false });
ReactNativeScript.start(React.createElement(MainStack, {}, null));
