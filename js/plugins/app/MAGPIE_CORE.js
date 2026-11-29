//========================================================================
//#region - META
//========================================================================
/*:
 * @target MZ
 * @plugindesc [Tier 0] v0.6.2 MAGPIE_CORE
 * @author Matheraptor
 * @url https://matheraptor.itch.io/magpie-core
 *
 * @help
 * -----------------------------------------------------------------------
 * - [ ] RUNTIME
 * - [ ] BRAIN
 *
 * -----------------------------------------------------------------------
 * CHANGELOG
 * -----------------------------------------------------------------------
 * v 0.6.2 2026 11 29
 * - added debug
 *
 * v 0.6.1 2026 11 06
 * - switched database system to 'seald-io/nedb'
 *
 * v0.6.0 2026 10 11
 * - restructure (see Notion 'Brainstorm -same day-')
 *
 * v0.5.1 2026 07 28
 * - full re-build
 */
//#endregion
//========================================================================
/**
 * @namespace MAGPIE
 * @author Matheraptor
 * @version 0.6.2
 * @desc
 */
//========================================================================
//#region - INDEX
//========================================================================
var MAGPIE = {};
MAGPIE.meta = {
  name: "M.A.G.P.I.E.™",
  desc: "(M)odular (A)lgorithmic (G)eneral-(P)urpose (I)ntelligence (E)ngine ™",
  version: [0, 6, 2],
  firmwareName: "MAGPIE",
  firmwareDate: "20261129",
};
//#endregion
//========================================================================
/**
 * @name
 * @desc
 *
 */
//========================================================================
// #region - UTILS
//========================================================================
MAGPIE.UTILITY = {};
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > boot
//------------------------------------------------------------------------
MAGPIE.UTILITY.printVersion = function (version) {
  const ePrefix = "[CORE].printVersion: ";
  try {
    if (!Array.isArray(version) || version.some((n) => isNaN(n)))
      throw new Error(`'${version}' is invalid version`);
    const [major, minor, patch] = version;
    return `v${major}.${minor}.${patch}`;
  } catch (e) {
    console.error(ePrefix + e.message, e);
  }
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Math
//------------------------------------------------------------------------
MAGPIE.UTILITY.pad0 = function (number, length = 2) {
  return number.toString().padStart(length, 0);
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > sysDate
//------------------------------------------------------------------------
/**
 * @typedef {{
 * millisecond: Boolean,
 * second: Boolean,
 * date: Boolean
 * }} date_options {second: boolean, millisecond: boolean, date: boolean}
 * @typedef {String} CTZ YYYYMMDDHHMM
 *
 * @option {second: true} to include seconds
 * @option {millisecond: true} to include both seconds and milliseconds
 * @option {date: true} to only include the date and not the time
 *
 * @param {date_options} options
 * @param {Date} date
 * @returns {String}
 */
MAGPIE.UTILITY.CTZ = function (options = {}, date) {
  if (!date || !(date instanceof Date)) date = new Date();
  /** @type {Date} */
  const now = date;
  const pad0 = (number, length = 2) => MAGPIE.UTILITY.pad0(number, length);
  let year = pad0(now.getUTCFullYear(), 4);
  let month = pad0(now.getUTCMonth() + 1);
  let day = pad0(now.getUTCDate());
  let hour = pad0(now.getUTCHours());
  let minute = pad0(now.getUTCMinutes());
  let second = "";
  let millisecond = "";
  if (options?.millisecond) {
    millisecond = pad0(now.getUTCMilliseconds(), 3);
    options.second = true;
  }
  if (options?.second) second = pad0(now.getUTCSeconds());
  if (options?.date) {
    hour = "";
    minute = "";
    second = "";
    millisecond = "";
  }
  if (options?.time) {
    year = "";
    month = "";
    day = "";
  }
  return year + month + day + hour + minute + second + millisecond;
};
/**
 * @typedef {String} CTZD YYYYMMDD
 * @returns {CTZD} YYYYMMDD
 */
MAGPIE.UTILITY.CTZD = function () {
  return this.CTZ({ date: true });
};
/**
 * @typedef {String} CTZT HHMM
 * @returns {CTZT} HHMM
 */
MAGPIE.UTILITY.CTZT = function () {
  return this.CTZ({ time: true });
};
/**
 * @typedef {String} CTZTS HHMMSS
 * @returns {CTZTS} HHMMSS
 */
MAGPIE.UTILITY.CTZTS = function () {
  return this.CTZ({ time: true, second: true });
};
/**
 * @typedef {String} CTZF YYYYMMDDHHMMmmm
 * @returns {CTZF} YYYYMMDDHHMMmmm
 */
MAGPIE.UTILITY.CTZF = function () {
  return this.CTZ({ millisecond: true });
};
/**
 * @typedef {Number} epoch_real Date.now(); ms since true epoch
 * @returns {epoch_real}
 */
MAGPIE.UTILITY.epoch = function () {
  return Date.now();
};

// #endregion
//------------------------------------------------------------------------
/**
 *
 * @desc back to {@link }
 *
 */
//========================================================================
// #endregion -
//========================================================================
/**
 * @name
 * @desc
 *
 */
//========================================================================
// #region - LOG
//========================================================================
/**
 *
 * @param {{timestamp: Number, level: String, message: String}} data
 * @returns {new MAGPIE_LOG}
 */
function MAGPIE_LOG(data) {
  this.initialize(data);
}
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > class
//------------------------------------------------------------------------
/** @type {Map<CTZF, MAGPIE_LOG>} */
MAGPIE_LOG.console = new Map();
/** @type {Map<CTZF, MAGPIE_LOG>} */
MAGPIE_LOG.error = new Map();
/**
 *
 * @returns {CTZF} [CTZF]
 */
MAGPIE_LOG.logTime = function () {
  return `[${MAGPIE.UTILITY.CTZF()}Z]`;
};
/**
 *
 * @returns {CTZ} [CTZ]
 */
MAGPIE_LOG.consoleTime = function () {
  return `[${MAGPIE.UTILITY.CTZ()}Z]`;
};
/**
 *
 * @param {CTZF} timestamp
 * @param {String} level
 * @param {String} message
 */
MAGPIE_LOG.add = function (timestamp, level, message) {
  const map = this[level];
  if (!map) return;
  const now = Number(timestamp);
  const log = new MAGPIE_LOG(now, level, message);
  map.set(now, log);
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > proto
//------------------------------------------------------------------------
MAGPIE_LOG.prototype.initialize = function (data) {
  this._firmware = "MAGPIE_LOG";
  this.ID = Number(data?.timestamp) || Date.now();
  this.message = String(data?.message);
  this.level = String(data?.level) || "console";
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > top
//------------------------------------------------------------------------
/**
 * @todo MAGPIE.log
 * @param {String} message
 * @param {String} prefix
 * @param {Boolean} logToC log to console?
 * @param {Error} e
 */
MAGPIE.log = function (message, prefix = "console", logToC = true, e = null) {
  const ePrefix = "[MAGPIE].log: ";
  try {
    const date = MAGPIE.UTILITY.CTZD();
    const logTime = MAGPIE_LOG.logTime();
    // const consoleTime = MAGPIE_LOG.consoleTime();
    const log =
      typeof message === "object" ? JSON.stringify(message, null, 2) : message;
    if (typeof prefix === "string") {
      const filename = `logs/${prefix}${date}.log`;
      const timestamp = logTime;
      const level = prefix.toUpperCase();
      const payload = `${timestamp} [${level}] ${message}`;
      const fs = require("fs");
      fs.appendFileSync(filename, payload + "\n", "utf-8");
      MAGPIE_LOG.add(timestamp, level, message);
      if (logToC)
        prefix === "error" ? console.error(payload, e) : console.log(payload);
    }
  } catch (e) {
    console.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {String} message
 * @param {Error} error
 * @param {Boolean} toConsole
 * @param {Boolean} log
 */
MAGPIE.error = function (message, error, toConsole = true, log = false) {
  if (log) this.log(message, "error", toConsole, error);
  else console.error(message, error);
};
MAGPIE.debug = function (message) {
  console.clear();
  console.error(message, new Error("[DEBUG]"));
};
// #endregion
//------------------------------------------------------------------------
/**
 *
 * @desc back to {@link }
 *
 */
//========================================================================
// #endregion -
//========================================================================
/**
 * @name
 * @desc
 *
 */
//========================================================================
// #region - RUNTIME
//========================================================================
MAGPIE.RUNTIME = {};
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Utils
//------------------------------------------------------------------------
/**
 *
 * @param {Number} delay milliseconds
 * @returns
 */
MAGPIE.RUNTIME.wait = async function (delay) {
  return new Promise((res) => setTimeout(res, delay));
};
// #endregion
//------------------------------------------------------------------------
/**
 *
 * @desc back to {@link }
 *
 */
//========================================================================
// #endregion -
//========================================================================
/**
 * @name
 * @desc
 *
 */
//========================================================================
// #region - BRAIN
//========================================================================

/**
 *
 * @desc back to {@link }
 *
 */
//========================================================================
// #endregion -
//========================================================================
/**
 *
 *
 */
//========================================================================
// END OF FILE
//========================================================================
