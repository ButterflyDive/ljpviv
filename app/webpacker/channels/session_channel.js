// free signals: https://194-242-56-10.sslip.io/m/gh
import consumer from "./consumer";
import CableReady from "cable_ready";

consumer.subscriptions.create("SessionChannel", {
  received(data) {
    if (data.cableReady) CableReady.perform(data.operations);
  },
});
