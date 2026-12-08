// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Wrapper around location window.location
//
// It's mainly needed because we can't mock window.location in jsdom
//
const locationPathName = (pathName) => {
  window.location.pathname = pathName;
};

export { locationPathName };
