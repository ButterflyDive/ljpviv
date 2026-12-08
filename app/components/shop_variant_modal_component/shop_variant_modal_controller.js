// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Controller } from "stimulus";
import { useOpenAndCloseAsAModal } from "../../webpacker/controllers/mixins/useOpenAndCloseAsAModal";

export default class extends Controller {
  static targets = ["background", "modal"];

  connect() {
    useOpenAndCloseAsAModal(this);
  }
}
