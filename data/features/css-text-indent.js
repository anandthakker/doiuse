/**
 * CSS text-indent
 * The `text-indent` property applies indentation to lines of inline content in a block.
 * Partial support means a `<length>` works, but the `hanging` and `each-line` keywords do not.
 * @see https://caniuse.com/css-text-indent
 */

/**
 * @type {import('../features').Feature}
 */
export default {
  'text-indent': /(?<![\w$@-])(hanging|each-line)(?![\w-])/i,
};
