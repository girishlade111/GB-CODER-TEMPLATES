import Application from '@ember/application';
import config from './config/environment';

export default class App extends Application {
  modulePrefix = config.modulePrefix;
  rootElement = 'body';
}
