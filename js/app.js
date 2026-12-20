/* =========================================
   TRADEPRO - APPLICATION CORE
   Version 1.0.0
========================================= */

"use strict";

const TradePro = (() => {
  const state = {
    symbol: "XAUUSD",
    timeframe: "1m",
    watchlist: ["XAUUSD", "EURUSD", "GBPUSD", "BTCUSD", "ETHUSD"],
    theme: "dark"
  };

  const events = new Map();

  function on(event, callback) {
    if (!events.has(event)) events.set(event, []);
    events.get(event).push(callback);
  }

  function emit(event, data) {
    (events.get(event) || []).forEach(callback => callback(data));
  }

  function setSymbol(symbol) {
    if (typeof symbol !== "string" || !symbol.trim()) return;
    state.symbol = symbol.trim().toUpperCase();
    emit("symbolChanged", state.symbol);
  }

  function setTimeframe(timeframe) {
    const allowed = ["1m","5m","15m","30m","1h","2h","4h","1d","1w","1M"];
    if (!allowed.includes(timeframe)) return;
    state.timeframe = timeframe;
    emit("timeframeChanged", timeframe);
  }

  function addToWatchlist(symbol) {
    if (typeof symbol !== "string" || !symbol.trim()) return;
    const value = symbol.trim().toUpperCase();
    if (!state.watchlist.includes(value)) {
      state.watchlist.push(value);
      emit("watchlistChanged", [...state.watchlist]);
    }
  }

  function removeFromWatchlist(symbol) {
    state.watchlist = state.watchlist.filter(item => item !== symbol);
    emit("watchlistChanged", [...state.watchlist]);
  }

  function getState() {
    return {
      ...state,
      watchlist: [...state.watchlist]
    };
  }

  function calculateRisk(balance, riskPercent) {
    const b = Number(balance);
    const r = Number(riskPercent);

    if (!Number.isFinite(b) || !Number.isFinite(r) || b < 0 || r < 0 || r > 100) {
      throw new Error("Invalid risk calculation parameters");
    }

    return {
      riskAmount: b * r / 100,
      riskPercent: r,
      balance: b
    };
  }

  return {
    on,
    emit,
    setSymbol,
    setTimeframe,
    addToWatchlist,
    removeFromWatchlist,
    getState,
    calculateRisk
  };
})();

window.TradePro = TradePro;

document.addEventListener("DOMContentLoaded", () => {
  console.info("TradePro application initialized.");
  TradePro.emit("appReady", TradePro.getState());
});
