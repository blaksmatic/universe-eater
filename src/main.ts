import { GameRuntime } from './runtime';
import { getUiText, syncDocumentLanguage } from './i18n';

const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (!ctx) {
  throw new Error('Universe Eater could not acquire a 2D rendering context.');
}

syncDocumentLanguage();

const platform = window as Window & {
  initGameSharing?: (getCard: () => { title: string }) => (() => void) | undefined;
};
const shareGame = platform.initGameSharing?.(() => ({ title: getUiText('shareTitle') }));
const runtime = new GameRuntime(canvas, ctx, shareGame);
runtime.start();

// Debug/testing hook (also used by the automated playtest harness).
(window as unknown as { __universeEater?: unknown }).__universeEater = runtime;
