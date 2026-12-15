import { NativeScriptConfig } from '@nativescript/core';

export default {
  id: 'org.nativescript.visionossvelte',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  ios: {
    discardUncaughtJsExceptions: false,
  },
} as NativeScriptConfig;
