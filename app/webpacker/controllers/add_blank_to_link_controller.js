// free signals: https://194-242-56-10.sslip.io/m/gh
import { Controller } from "stimulus";

export default class extends Controller {
  connect() {
    this.element.querySelectorAll("a").forEach(function (link) {
      link.target = "_blank";
    });
  }
}
