import { NativeScriptConfig } from '@nativescript/core';

export default {
  id: 'org.nativescript.visionostypescript',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  ios: {
    discardUncaughtJsExceptions: false,
  },
} as NativeScriptConfig;
