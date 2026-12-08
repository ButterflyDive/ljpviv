// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Load all the channels within this directory and all subdirectories.
// Channel files must be named *_channel.js.

const channels = require.context(".", true, /_channel\.js$/);
channels.keys().forEach(channels);
