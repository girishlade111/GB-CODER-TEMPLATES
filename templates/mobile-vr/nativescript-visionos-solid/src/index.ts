import { render } from '@nativescript-community/solid-js';
import { Application } from '@nativescript/core';
import { Home } from './routes/home';

document.body.actionBarHidden = false;
render(Home, document.body);
Application.run({ create: () => document as unknown as never });
