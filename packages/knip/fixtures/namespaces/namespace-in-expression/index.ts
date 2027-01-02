import * as de from './de.ts';
import * as en from './en.ts';
import * as handlers from './handlers.ts';
import * as methods from './methods.ts';
import * as shapes from './shapes.ts';

const getMessages = (lang: string) => {
  return lang === 'de' ? de : en;
};

class Node {
  methods = methods;
}

const table = handlers as Record<string, () => void>;

const shape = shapes as Record<string, string>;

console.log(getMessages('de'), new Node(), table[process.argv[2]], shape, shapes.circle);
