import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';

// Svelte compiles every .svelte file into plain JS. `mount` renders <App/> into <div id="app">.
mount(App, { target: document.getElementById('app') });
