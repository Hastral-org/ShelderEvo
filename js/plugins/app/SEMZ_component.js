//========================================================================
//#region - META
//========================================================================
/*:
 * @target MZ
 * @plugindesc [Tier 5] v0.6.2 SEMZ_component
 * @author Matheraptor
 * @url https://matheraptor.itch.io/
 *
 * @help
 *
 *
 */
//#endregion
//========================================================================
/**
 *
 */
//========================================================================
//#region - INDEX
//========================================================================
// var MAGPIE = MAGPIE || {};
MAGPIE.COMPONENT = {};
//#endregion
//========================================================================
/**
 * @name
 * @desc
 *
 */
//========================================================================
// #region - SYSTEM
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Proto
//------------------------------------------------------------------------
function MAGPIE_COMPONENT(data) {
  this.initialize(data);
}
MAGPIE_COMPONENT.prototype.initialize = function (data) {
  this.ID = Number(data?.ID) || Date.now();
  this._firmware = "MAGPIE_COMPONENT";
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
// #region - METAST.
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Proto
//------------------------------------------------------------------------
function MAGPIE_METASTATE(data) {
  this.initialize(data);
}
MAGPIE_METASTATE.prototype.initialize = function (data) {
  const stamp = MAGPIE.UTILITY.epoch();
  this.meta = {
    isMetastate: true,
    name: MAGPIE.name + " Metastate",
    desc: "Metadata of the 'game-verse' (game universe)",
    version: MAGPIE.version,
    firmwareName: "MAGPIE_METASTATE",
    created: stamp,
    updated: stamp,
  };
  this.date = new MAGPIE_DATE(data?.date);
  this.hive = new Map();
  if (!data?.contents) data.contents = {};
  this.contents = data.contents;
  this.setup();
};
MAGPIE_METASTATE.prototype.setup = async function () {
  const ePrefix = "[METASTATE].setup: ";
  try {
    const version = MAGPIE.printVersion(this.meta.version);
    const firmwareDate = this.meta.firmwareDate;
    const date = this.date.printDate();
    const stamp = `[v${version} ${firmwareDate}] ` + `[metadate: ${date}]`;
    MAGPIE.log(ePrefix + stamp);
  } catch (e) {
    MAGPIE.error(ePrefix + e.message, e);
  }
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
 * @typedef {Number} expID
 *
 */
//========================================================================
// #region - EXP
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > proto
//------------------------------------------------------------------------
/**
 *
 * @param {{
 * ID: Number,
 * subjectID: entityID,
 * targetID: entityID,
 * keys: keyID[]
 * }} data
 * @returns {new MAGPIE_EXP}
 */
function MAGPIE_EXP(data) {
  this.initialize(data);
}
MAGPIE_EXP.prototype.initialize = function (data) {
  this.ID = Number(data?.ID) || Date.now();
  this.subjectID = Number(data?.subjectID);
  this.targetID = Number(data?.targetID);
  /** @type {keyID[]} */
  this.keys = Array.isArray(data?.keys) ? data?.keys : [];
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
 * @typedef {Number} keyID
 *
 */
//========================================================================
// #region - KEY
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > proto
//------------------------------------------------------------------------
/**
 *
 * @param {{
 * ID: Number,
 * type: Number,
 * label: String,
 * originID: Number
 * }} data
 * @returns {new MAGPIE_KEY}
 */
function MAGPIE_KEY(data) {
  this.initialize(data);
}
MAGPIE_KEY.prototype.initialize = function (data) {
  this.ID = Date.now();
  this.type = Number(data?.type);
  this.label = String(data?.label);
  this.originID = Number(data?.originID);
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
 * @typedef {Number} symbolID
 */
//========================================================================
// #region - SYMBOL
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > proto
//------------------------------------------------------------------------
function MAGPIE_SYMBOL(data) {
  this.initialize(data);
}
MAGPIE_SYMBOL.prototype.initialize = function (data) {
  this.ID = Date.now();
  this.type = Number(data?.type);
  const stats = Array.isArray(data?.STAT) ? data.STAT : [];
  this.STAT = new Float64Array(stats);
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
// #region - CONTEXT
//========================================================================
/**
 * @name
 * @desc
 *
 * @typedef {{
 * ID: Number,
 * type: Number,
 * urgency: Number,
 * gravity: Number,
 * entities: Number[],
 * exps: Number[],
 * keys: Number[],
 * symbols: Number[]
 * }} context_data
 */
//------------------------------------------------------------------------
// #region > proto
//------------------------------------------------------------------------
/**
 *
 * @param {context_data} data
 * @returns {new MAGPIE_CONTEXT}
 */
function MAGPIE_CONTEXT(data) {
  this.initialize(data);
}
MAGPIE_CONTEXT.prototype.initialize = function (data) {
  this.ID = Number(data?.ID) || Date.now();
  this.type = Number(data?.type) || 0;
  this.urgency = Number(data?.urgency) || 0;
  this.gravity = Number(data?.gravity) || 0;
  const entities = Array.isArray(data?.entities) ? data.entities : [];
  this.entities = new Float64Array(entities);
  const exps = Array.isArray(data?.exps) ? data.exps : [];
  this.exps = new Float64Array(exps);
  const keys = Array.isArray(data?.keys) ? data.keys : [];
  this.keys = new Float64Array(keys);
  const symbols = Array.isArray(data?.symbols) ? data.symbols : [];
  this.symbols = new Float64Array(symbols);
};
/**
 *
 * @param {Float64Array} elementType
 * @param {Number} elementID
 * @returns {Number} elementType.length
 */
MAGPIE_CONTEXT.prototype._add_element = function (elementType, elementID) {
  const arr = Array.from(elementType);
  arr.push(elementID);
  elementType = new Float64Array(arr);
  return elementType.length;
};
/**
 *
 * @param {Float64Array} elementType
 * @param {Number} elementID
 * @returns {Number} elementType.length
 */
MAGPIE_CONTEXT.prototype._remove_element = function (elementType, elementID) {
  const arr = Array.from(elementType);
  const index = arr.indexOf(elementID);
  const newArr = arr.splice(arr[index], 1);
  elementType = new Float64Array(newArr);
  return elementType.length;
};
/**
 *
 * @param {entityID} entityID
 * @returns {Number} entities.length
 */
MAGPIE_CONTEXT.prototype._add_entity = function (entityID) {
  return this._add_element(this.entities, entityID);
};
/**
 *
 * @param {entityID} entityID
 * @returns {Number} entities.length
 */
MAGPIE_CONTEXT.prototype._remove_entity = function (entityID) {
  return this._remove_element(this.entities, entityID);
};
/**
 *
 * @param {expID} expID
 * @returns {Number} exps.length
 */
MAGPIE_CONTEXT.prototype._add_exp = function (expID) {
  return this._add_element(this.exps, expID);
};
/**
 *
 * @param {expID} expID
 * @returns {Number} exps.length
 */
MAGPIE_CONTEXT.prototype._remove_exp = function (expID) {
  return this._remove_element(this.exps, expID);
};
/**
 *
 * @param {keyID} keyID
 * @returns {Number} keys.length
 */
MAGPIE_CONTEXT.prototype._add_key = function (keyID) {
  return this._add_element(this.keys, keyID);
};
/**
 *
 * @param {keyID} keyID
 * @returns {Number} keys.length
 */
MAGPIE_CONTEXT.prototype._remove_key = function (keyID) {
  return this._remove_element(this.keys, keyID);
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {Number} symbols.length
 */
MAGPIE_CONTEXT.prototype._add_symbol = function (symbolID) {
  return this._add_element(this.symbols, symbolID);
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {Number} symbols.length
 */
MAGPIE_CONTEXT.prototype._remove_element = function (symbolID) {
  return this._remove_element(this.symbols, symbolID);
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
 *
 * @desc back to {@link }
 *
 */
//========================================================================
// END OF FILE
//========================================================================
