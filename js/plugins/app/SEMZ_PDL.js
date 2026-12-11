//========================================================================
//#region - META
//========================================================================
/*:
 * @target MZ
 * @plugindesc [Tier 3] v0.6.2 SEMZ_PDL
 * @author Matheraptor
 * @url https://matheraptor.itch.io/
 *
 * @help
 *
 *
 * -----------------------------------------------------------------------
 * FEATURES
 * -----------------------------------------------------------------------
 * - [ ]
 *
 * -----------------------------------------------------------------------
 * CHANGELOG
 * -----------------------------------------------------------------------
 * v0.6.1 2026 11 06
 * - initial working build of nedb database system (entity only)
 *
 * v0.6.0 2026 10 31
 * - 0.4.x style integrated database (json) with pools and maps (faulty)
 *
 * v0.5.1 2026 07 28
 * - full re-build
 *
 * v0.4.4.20250827
 * - MAGPIE_SYS 0.9.1 conformity update
 * - Entity_Database integrated into MAGPIE_EntityDatabase
 *
 * v0.4.3.20250824
 * - v0.9.0 MAGPIE.SYS conformity update
 *
 * v0.4.2.20250821
 * - MAGPIE.SYS v0.8.0 conformity update
 *
 * v0.4.1 2025 08 19
 * - updated entity database to entity_data format
 *
 * v0.4.0 2025 07 31
 * - plugin decoupled from SECore and standardized in MAGPIE plugin suite
 *
 * pre-0.4.0
 * - integrated in SECore
 */
//#endregion
//========================================================================
/**
 *
 */
//========================================================================
//#region - INDEX
//========================================================================
var MAGPIE = MAGPIE || {};
MAGPIE.PDL = {};
/** @link https://www.npmjs.com/package/@seald-io/nedb */
const Nedb = require("./js/plugins/app/node_modules/@seald-io/nedb");
/**
 *
 * @typedef {{}} NeDB
 */
/** @type {NeDB} */
var $entity = null;
/** @type {NeDB} */
var $exp = null;
/** @type {NeDB} */
var $key = null;
/** @type {NeDB} */
var $symbol = null;
/** @type {NeDB} */
var $context = null;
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
// #region > proto
//------------------------------------------------------------------------
class PDL {
  //
}

PDL.log = function (message, prefix) {
  MAGPIE.log(message, prefix, true);
};
/**
 *
 * @param {String} label
 * @param {Error} error
 */
PDL.error = function (label, error) {
  const message = `${label}: ` + error.message;
  MAGPIE.error(message, error, true, false);
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Obj
//------------------------------------------------------------------------
MAGPIE.PDL._createSave = DataManager.createGameObjects;
DataManager.createGameObjects = function () {
  MAGPIE.PDL._createSave.call(this);
  // $entity = new MAGPIE_
  MAGPIE_DATABASE.initDB();
};
MAGPIE.PDL._setupNewGame = MAGPIE_HIMS.prototype.setupNewGame;
MAGPIE_HIMS.prototype.setupNewGame = function () {
  MAGPIE.PDL._setupNewGame.call(this);
  //
};
MAGPIE.PDL._makeSave = DataManager.makeSaveContents;
DataManager.makeSaveContents = function () {
  const contents = MAGPIE.PDL._makeSave.call(this);
  contents.entity = $entity;
  contents.exp = $exp;
  contents.key = $key;
  contents.symbol = $symbol;
  contents.context = $context;
  return contents;
};
MAGPIE.PDL._loadSave = DataManager.extractSaveContents;
DataManager.extractSaveContents = function (contents) {
  MAGPIE.PDL._loadSave.call(this, contents);
  $entity = contents.entity;
  $exp = contents.exp;
  $key = contents.key;
  $symbol = contents.symbol;
  $context = contents.context;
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
 * @typedef {{}} db_query
 * @typedef {*} db_result
 * @typedef {*} db_blob
 *
 * @typedef {{
 * _id: Number,
 * type: Number,
 * comp: {}[],
 * epoch: Number,
 * gameday: Number
 * }} entity_blob
 *
 * @typedef {{
 * _id: Number,
 * subjectID: Number,
 * targetID: Number,
 * keys: Number[]
 * }} exp_blob
 *
 * @typedef {{
 * _id: Number,
 * type: Number,
 * label: String,
 * originID: Number
 * }} key_blob
 *
 * @typedef {{
 * _id: Number,
 * type: Number,
 * STAT: Number[]
 * }} symbol_blob
 *
 * @typedef {{
 * _id: Number,
 * type: Number,
 * urgency: Number,
 * gravity: Number,
 * entities: Number[],
 * exps: Number[],
 * keys: Number[],
 * symbols: Number[]
 * }} context_blob
 *
 *
 */
//========================================================================
// #region - DB
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > proto
//------------------------------------------------------------------------
class MAGPIE_DATABASE {}
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > NeDB
//------------------------------------------------------------------------
MAGPIE_DATABASE.initDB = function () {
  const path = require("path");
  const baseSavePath = process.cwd();
  const saveFolder = path.join(baseSavePath, "save");
  $entity = new Nedb({
    filename: path.join(saveFolder, "entities.db"),
    autoload: true,
  });
  $exp = new Nedb({
    filename: path.join(saveFolder, "exps.db"),
    autoload: true,
  });
  $key = new Nedb({
    filename: path.join(saveFolder, "keys.db"),
    autoload: true,
  });
  $symbol = new Nedb({
    filename: path.join(saveFolder, "symbols.db"),
    autoload: true,
  });
  $context = new Nedb({
    filename: path.join(saveFolder, "contexts.db"),
    autoload: true,
  });
  const interval = 5 * 60 * 1000;
  const autoCompaction = (db) => {
    db.persistence.setAutocompactionInterval(interval);
  };
  autoCompaction($entity);
  autoCompaction($exp);
  autoCompaction($key);
  autoCompaction($symbol);
  autoCompaction($context);
  console.log(
    `[MAGPIE_DATABASE].initDB: db files initialized at '${saveFolder}'`,
  );
};
/**
 *
 * @param {Nedb} db
 * @param {*} entry
 * @returns {Promise<*>}
 * @audit-ok db stringify
 */
MAGPIE_DATABASE.insert = function (db, entry) {
  return new Promise((resolve, reject) => {
    db.insert(entry, (err, newDoc) => (err ? reject(err) : resolve(newDoc)));
  });
};
/**
 *
 * @param {Nedb} db
 * @param {{}} query
 * @returns {Promise<{}[]>}
 * @audit-ok db rehydrate
 */
MAGPIE_DATABASE.find = function (db, query) {
  return new Promise((resolve, reject) => {
    db.find(query, (err, docs) => (err ? reject(err) : resolve(docs)));
  });
};
/**
 *
 * @param {Nedb} db
 * @param {{}} query
 * @returns {Promise<{}>}
 */
MAGPIE_DATABASE.findOne = function (db, query) {
  return new Promise((resolve, reject) => {
    db.findOne(query, (err, doc) => (err ? reject(err) : resolve(doc)));
  });
};
/**
 *
 * @param {Nedb} db
 * @param {{}} query
 * @param {{}} updateQuery modification operators ($set, $inc, $push)
 * - $set: overwrites specific fields without modifying the rest of the object
 * - $inc: increments or decrements a numeric value directly
 * - $push: appends an item into an array field
 * @param {{
 * multi: Boolean,
 * upsert: Boolean,
 * returnUpdatedDocs: Boolean
 * }} options update options
 * - upsert: when true, if none exists, create new one with query params
 * - returnUpdatedDocs: when true, returns the array with the mod'ed docs,
 * else it returns the amount modified
 * @returns {Promise<Number>}
 */
MAGPIE_DATABASE.update = function (db, query, updateQuery, options = {}) {
  return new Promise((resolve, reject) => {
    db.update(query, updateQuery, options, (err, numAffected) =>
      err ? reject(err) : resolve(numAffected),
    );
  });
};
MAGPIE_DATABASE.replace = function (db, query, entry) {
  return new Promise((resolve, reject) => {
    db.update(query, entry, (err, numAffected) =>
      err ? reject(err) : resolve(numAffected),
    );
  });
};
/**
 *
 * @param {Nedb} db
 * @param {{}} query
 * @param {Boolean} multi if true, deletes all matching
 * @returns {Promise<Number>}
 */
MAGPIE_DATABASE.remove = function (db, query, multi = false) {
  return new Promise((resolve, reject) => {
    db.remove(query, { multi: multi }, (err, numRemoved) =>
      err ? reject(err) : resolve(numRemoved),
    );
  });
};
/**
 *
 * @param {Nedb} db
 * @returns {Promise<Number>} numRemoved
 */
MAGPIE_DATABASE.clear = function (db) {
  return new Promise((resolve, reject) => {
    db.remove({}, { multi: true }, (err, numRemoved) => {
      err ? reject(err) : resolve(numRemoved);
    });
  });
};
MAGPIE_DATABASE.compact = function (db) {
  db.persistence.compactDatafile();
};
MAGPIE_DATABASE.reset = async function (db) {
  result = await MAGPIE_DATABASE.clear(db);
  const count = await MAGPIE_DATABASE.count(db);
  const dbName = MAGPIE_DATABASE._get_dbName(db);
  if (isNaN(count) || count > 0)
    throw new Error(`[DATABASE].reset(${dbName}) failed. `);
  MAGPIE_DATABASE.compact(db);
  console.log(
    `[DATABASE].reset(${dbName}): ${Number(result)} entries cleared.`,
  );
};
MAGPIE_DATABASE.count = async function (db) {
  return await db.countAsync({});
};
/**
 *
 * @param {Nedb} db
 * @returns {String}
 */
MAGPIE_DATABASE._get_dbName = function (db) {
  const name = String(db?.filename);
  if (!name) throw new Error(`${db} is invalid db. `);
  const cut = name.lastIndexOf("\\");
  return name.slice(cut + 1);
  // return dbName.replace(".db", "");
};
/**
 *
 * @param {Nedb} db
 * @param {String} type
 * @param {db_query} query
 * @returns {Promise<*[]>}
 */
MAGPIE_DATABASE._get_all = async function (db, type, query) {
  const arr = await MAGPIE_DATABASE.find(db, query);
  const results = [];
  arr.forEach((blob) => {
    const reviver = MAGPIE_DATABASE[`_${type}_reviver`];
    if (Number(blob?._id) && reviver) results.push(reviver(blob));
  });
  return results;
};
// #endregion
//------------------------------------------------------------------------

/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > entities
//------------------------------------------------------------------------
/**
 *
 * @param {db_query} query
 * @returns {Promise<MAGPIE_ENTITY[]>}
 */
MAGPIE_DATABASE._get_all_entity = async function (query) {
  return await MAGPIE_DATABASE._get_all($entity, "entity", query);
};
/**
 *
 * @param {entityID} entityID
 * @returns {Promise<MAGPIE_ENTITY>}
 */
MAGPIE_DATABASE._getByID_entity = async function (entityID) {
  const blob = await MAGPIE_DATABASE.findOne($entity, { _id: entityID });
  if (Number(blob?._id)) return MAGPIE_DATABASE._entity_reviver(blob);
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._set_entity = async function (entity) {
  const blob = MAGPIE_DATABASE._entity_replacer(entity);
  if (!Number(entity?.ID)) return false;
  return await MAGPIE_DATABASE.insert($entity, blob);
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._reset_entity = async function (entity) {
  const blob = MAGPIE_DATABASE._entity_replacer(entity);
  if (!Number(entity?.ID)) return false;
  return await MAGPIE_DATABASE.update($entity, { _id: entity.ID }, blob);
};
MAGPIE_DATABASE._delete_entity = async function (entityID) {
  return await MAGPIE_DATABASE.remove($entity, { _id: entityID });
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {entity_blob}
 */
MAGPIE_DATABASE._entity_replacer = function (entity) {
  try {
    if (!Number(entity?.ID)) throw new Error(`${entity} is invalid entity`);
    return {
      _id: entity.ID,
      type: Number(entity.type),
      comp: Array.from(entity.comp.entries()),
      epoch: Number(entity.epoch),
      gameday: Number(entity.gameday),
    };
  } catch (e) {
    PDL.error("[DATABASE]._entity_replacer", e);
  }
};
/**
 *
 * @param {entity_blob} blob
 * @returns {MAGPIE_ENTITY}
 */
MAGPIE_DATABASE._entity_reviver = function (blob) {
  try {
    if (!Number(blob?._id)) throw new Error(`${blob} is invalid entity_blob`);
    return new MAGPIE_ENTITY({
      ID: blob._id,
      type: blob.type,
      comp: blob.comp,
      epoch: blob.epoch,
      gameday: blob.gameday,
    });
  } catch (e) {
    PDL.error("[DATABASE]._entity_reviver", e);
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
// #region > exps
//------------------------------------------------------------------------
/**
 *
 * @param {db_query} query
 * @returns {Promise<MAGPIE_EXP[]>}
 */
MAGPIE_DATABASE._get_all_exp = async function (query) {
  return await MAGPIE_DATABASE._get_all($exp, "exp", query);
};
/**
 *
 * @param {expID} expID
 * @returns {Promise<MAGPIE_EXP>}
 */
MAGPIE_DATABASE._getByID_exp = async function (expID) {
  const blob = await MAGPIE_DATABASE.findOne($exp, { _id: expID });
  if (Number(blob?._id)) return MAGPIE_DATABASE._exp_reviver(blob);
};
/**
 *
 * @param {MAGPIE_EXP} exp
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._set_exp = async function (exp) {
  const blob = MAGPIE_DATABASE._exp_replacer(exp);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.insert($exp, blob);
};
/**
 *
 * @param {MAGPIE_EXP} exp
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._reset_exp = async function (exp) {
  const blob = MAGPIE_DATABASE._exp_replacer(exp);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.update($exp, { _id: exp.ID }, blob);
};
/**
 *
 * @param {MAGPIE_EXP} exp
 * @returns {exp_blob}
 */
MAGPIE_DATABASE._exp_replacer = function (exp) {
  try {
    if (!Number(exp?.ID)) throw new Error(`${exp} is invalid exp`);
    return {
      _id: exp.ID,
      subjectID: Number(exp.subjectID),
      targetID: Number(exp.targetID),
      keys: exp.keys,
    };
  } catch (e) {
    PDL.error("[DATABASE]._exp_replacer", e);
  }
};
/**
 *
 * @param {exp_blob} blob
 */
MAGPIE_DATABASE._exp_reviver = function (blob) {
  try {
    if (!Number(blob?._id)) throw new Error(`${blob} is invalid exp_blob`);
    return new MAGPIE_EXP({
      ID: blob._id,
      subjectID: blob.subjectID,
      targetID: blob.targetID,
      keys: blob.keys,
    });
  } catch (e) {
    PDL.error("[DATABASE]._exp_reviver", e);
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
// #region > keys
//------------------------------------------------------------------------
/**
 *
 * @param {db_query} query
 * @returns {Promise<MAGPIE_KEY[]>}
 */
MAGPIE_DATABASE._get_all_key = async function (query) {
  return await MAGPIE_DATABASE._get_all($key, "key", query);
};
/**
 *
 * @param {keyID} keyID
 * @returns {Promise<MAGPIE_KEY>}
 */
MAGPIE_DATABASE._getByID_key = async function (keyID) {
  const blob = await MAGPIE_DATABASE.findOne($key, { _id: keyID });
  if (Number(blob?._id)) return MAGPIE_DATABASE._key_reviver(blob);
};
/**
 *
 * @param {MAGPIE_KEY} key
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._set_key = async function (key) {
  const blob = MAGPIE_DATABASE._key_replacer(key);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.insert($key, blob);
};
/**
 *
 * @param {MAGPIE_KEY} key
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._reset_key = async function (key) {
  const blob = MAGPIE_DATABASE._key_replacer(key);
  if (!Number(blob._id)) return false;
  return await MAGPIE_DATABASE.update($key, { _id: key.ID }, blob);
};
/**
 *
 * @param {MAGPIE_KEY} key
 * @returns {key_blob}
 */
MAGPIE_DATABASE._key_replacer = function (key) {
  try {
    if (!Number(key?.ID)) throw new Error(`${key} is invalid key`);
    return {
      _id: key.ID,
      type: key.type,
      label: key.label,
      originID: key.originID,
    };
  } catch (e) {
    PDL.error("[DATABASE]._key_replacer", e);
  }
};
/**
 *
 * @param {key_blob} blob
 * @returns {MAGPIE_KEY}
 */
MAGPIE_DATABASE._key_reviver = function (blob) {
  try {
    if (!Number(blob?._id)) throw new Error(`${blob} is invalid key_blob`);
    return new MAGPIE_KEY({
      ID: blob._id,
      type: blob.type,
      label: blob.label,
      originID: blob.originID,
    });
  } catch (e) {
    PDL.error("[DATABASE]._key_reviver", e);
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
// #region > symbols
//------------------------------------------------------------------------
/**
 *
 * @param {db_query} query
 * @returns {Promise<MAGPIE_SYMBOL[]>}
 */
MAGPIE_DATABASE._get_all_symbol = async function (query) {
  return await MAGPIE_DATABASE._get_all($symbol, "symbol", query);
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {Promise<MAGPIE_SYMBOL>}
 */
MAGPIE_DATABASE._getByID_symbol = async function (symbolID) {
  const blob = await MAGPIE_DATABASE.findOne($symbol, { _id: symbolID });
  if (Number(blob?._id)) return MAGPIE_DATABASE._symbol_reviver(blob);
};
/**
 *
 * @param {MAGPIE_SYMBOL} symbol
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._set_symbol = async function (symbol) {
  const blob = MAGPIE_DATABASE._symbol_replacer(symbol);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.insert($symbol, blob);
};
/**
 *
 * @param {MAGPIE_SYMBOL} symbol
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._reset_symbol = async function (symbol) {
  const blob = MAGPIE_DATABASE._symbol_replacer(symbol);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.update($symbol, { _id: symbol.ID }, blob);
};
/**
 *
 * @param {MAGPIE_SYMBOL} symbol
 * @returns {symbol_blob}
 */
MAGPIE_DATABASE._symbol_replacer = function (symbol) {
  try {
    if (!Number(symbol?.ID)) throw new Error(`${symbol} is invalid symbol`);
    return {
      _id: Number(symbol.ID),
      type: Number(symbol.type),
      STAT: Array.from(symbol.STAT),
    };
  } catch (e) {
    PDL.error("[DATABASE]._symbol_replacer", e);
  }
};
/**
 *
 * @param {symbol_blob} blob
 * @returns {MAGPIE_SYMBOL}
 */
MAGPIE_DATABASE._symbol_reviver = function (blob) {
  try {
    if (!Number(blob?._id)) throw new Error(`${blob} is invalid symbol_blob`);
    return new MAGPIE_SYMBOL({
      ID: blob._id,
      type: blob.type,
      STAT: blob.STAT,
    });
  } catch (e) {
    PDL.error("[DATABASE]._symbol_reviver", e);
  }
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 * @typedef {Number} contextID
 *
 */
//------------------------------------------------------------------------
// #region > contexts
//------------------------------------------------------------------------
/**
 *
 * @param {db_query} query
 * @returns {Promise<MAGPIE_CONTEXT[]>}
 */
MAGPIE_DATABASE._get_all_context = async function (query) {
  return await MAGPIE_DATABASE._get_all($context, "context", query);
};
/**
 *
 * @param {contextID} contextID
 * @returns {Promise<MAGPIE_CONTEXT>}
 */
MAGPIE_DATABASE._getByID_context = async function (contextID) {
  const blob = await MAGPIE_DATABASE.findOne($context, { _id: contextID });
  if (Number(blob?._id)) return MAGPIE_DATABASE._context_reviver(blob);
};
/**
 *
 * @param {MAGPIE_CONTEXT} context
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._set_context = async function (context) {
  const blob = MAGPIE_DATABASE._context_replacer(context);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.insert($context, blob);
};
/**
 *
 * @param {MAGPIE_CONTEXT} context
 * @returns {Promise<db_result>}
 */
MAGPIE_DATABASE._reset_context = async function (context) {
  const blob = MAGPIE_DATABASE._context_replacer(context);
  if (!Number(blob?._id)) return false;
  return await MAGPIE_DATABASE.update($context, { _id: context.ID }, blob);
};
/**
 *
 * @param {MAGPIE_CONTEXT} context
 * @returns {context_blob}
 */
MAGPIE_DATABASE._context_replacer = function (context) {
  try {
    if (!Number(context?.ID)) throw new Error(`${context} is invalid context`);
    return {
      _id: Number(context.ID),
      type: Number(context.type),
      urgency: Number(context.urgency),
      gravity: Number(context.gravity),
      entities: Array.from(context.entities),
      exps: Array.from(context.exps),
      keys: Array.from(context.keys),
      symbols: Array.from(context.symbols),
    };
  } catch (e) {
    PDL.error("[DATABASE]._context_replacer", e);
  }
};
/**
 *
 * @param {context_blob} blob
 * @returns {MAGPIE_CONTEXT}
 */
MAGPIE_DATABASE._context_reviver = function (blob) {
  try {
    if (!Number(blob?._id)) throw new Error(`${blob} is invalid context blob`);
    return new MAGPIE_CONTEXT({
      ID: blob._id,
      type: blob.type,
      urgency: blob.urgency,
      gravity: blob.gravity,
      entities: blob.entities,
      exps: blob.exps,
      keys: blob.keys,
      symbols: blob.symbols,
    });
  } catch (e) {
    PDL.error("[DATABASE]._context_reviver", e);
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
 */
//========================================================================
// #region - HIVE
//========================================================================
class HIVE {}
/**
 * @name
 * @desc
 *
 * @typedef {Map<entityID, registryEntry>} hive_registry
 *
 * @typedef {Number} layerID
 *
 * @typedef {{
 * layerID: Number,
 * target: Number,
 * retain: Boolean
 * }} registryEntry
 *
 * @typedef {Map<entityID, MAGPIE_ENTITY>} hive_layer
 *
 *
 */
//------------------------------------------------------------------------
// #region > class
//------------------------------------------------------------------------
/** @type {hive_registry} */
HIVE.registry = new Map();
/** @type {hive_layer} */
HIVE._baseLayer = new Map();
/** @type {hive_layer} */
HIVE._gameLayer = new Map();
/** @type {hive_layer} */
HIVE._standardLayer = new Map();
/** @type {Map<expID, MAGPIE_EXP>} */
HIVE._exps = new Map();
/** @type {Map<keyID, MAGPIE_KEY>} */
HIVE._keys = new Map();
/** @type {Map<symbolID, MAGPIE_SYMBOL>} */
HIVE._symbols = new Map();
/** @type {Map<contextID, MAGPIE_CONTEXT} */
HIVE._contexts = new Map();

HIVE.error = function (message, error) {
  MAGPIE.error(message, error, true, false);
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > get
//------------------------------------------------------------------------
HIVE._get_layer = function (layerID, entityID = NaN) {
  const layers = ["_baseLayer", "_gameLayer", "_standardLayer"];
  const layer = layerID || HIVE._get_registryEntry(entityID)?.layerID;
  return layers[layer];
};
/**
 *
 * @param {entityID} entityID
 * @returns {registryEntry}
 */
HIVE._get_registryEntry = function (entityID) {
  return HIVE.registry.get(entityID);
};
/**
 *
 * @param {entityID} entityID
 * @returns {Promise<MAGPIE_ENTITY>}
 */
HIVE.getEntity = async function (entityID) {
  const registee = HIVE._get_registryEntry(entityID);
  if (registee?.layerID)
    return HIVE._get_entitySync(entityID, registee.layerID);
  return await MAGPIE_DATABASE._getByID_entity(entityID);
};
/**
 *
 * @param {entityID} entityID
 * @param {layerID} layerID
 * @returns {MAGPIE_ENTITY}
 */
HIVE._get_entitySync = function (entityID, layerID) {
  const layer = HIVE._get_layer(layerID, entityID);
  return HIVE[layer]?.get(entityID);
};
/**
 *
 * @param {expID} expID
 * @returns {Promise<MAGPIE_EXP>}
 */
HIVE.getExp = async function (expID) {
  const exp = HIVE._exps.get(expID);
  if (exp?.ID) return exp;
  return await MAGPIE_DATABASE._getByID_exp(expID);
};
/**
 *
 * @param {expID} expID
 * @returns {MAGPIE_EXP}
 */
HIVE._get_expSync = function (expID) {
  return HIVE._exps.get(expID);
};
/**
 *
 * @param {keyID} keyID
 * @returns {Promise<MAGPIE_KEY>}
 */
HIVE.getKey = async function (keyID) {
  const key = HIVE._keys.get(keyID);
  if (key?.ID) return key;
  return await MAGPIE_DATABASE._getByID_key(keyID);
};
/**
 *
 * @param {keyID} keyID
 * @returns {MAGPIE_KEY}
 */
HIVE._get_keySync = function (keyID) {
  return HIVE._keys.get(keyID);
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {Promise<MAGPIE_SYMBOL>}
 */
HIVE.getSymbol = async function (symbolID) {
  const symbol = HIVE._symbols.get(symbolID);
  if (symbol?.ID) return symbol;
  return await MAGPIE_DATABASE._getByID_symbol(symbolID);
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {MAGPIE_SYMBOL}
 */
HIVE._get_symbolSync = function (symbolID) {
  return HIVE._symbols.get(symbolID);
};
/**
 *
 * @param {contextID} contextID
 */
HIVE._get_context = async function (contextID) {
  const context = HIVE._contexts.get(contextID);
  if (context?.ID) return context;
  return await MAGPIE_DATABASE._getByID_context(contextID);
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > set
//------------------------------------------------------------------------
/**
 *
 * @param {entityID} entityID
 * @param {registryEntry} options
 */
HIVE._set_registryEntry = function (entityID, options) {
  const ePrefix = "_set_registryEntry: ";
  try {
    if (!Number(entityID)) throw new Error(`${entityID} is invalid entityID`);
    const layerID = Number(options?.layerID) || 2;
    const target = Number(options?.target);
    const retain = options?.retain;
    /** @type {registryEntry} */
    const registee = { layerID, target, retain };
    HIVE.registry.set(entityID, registee);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {registryEntry}
 */
HIVE._set_entitySync = function (entity, options) {
  const ePrefix = "_set_entitySync: ";
  try {
    if (!entity?.ID) throw new Error(`${entity} is invalid entity`);
    const layerID = Number(options?.layerID) || 2;
    /** @type {hive_layer} */
    const layer = HIVE[HIVE._get_layer(layerID)];
    if (!layer) throw new Error(`${layerID} is invalid layerID`);
    layer.set(entity.ID, entity);
    HIVE._set_registryEntry(entity.ID, options);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {Promise<registryEntry>}
 */
HIVE.setEntity = async function (entity, options) {
  const ePrefix = "setEntity: ";
  try {
    if (!entity?.ID) throw new Error(`${entity} is invalid entity`);
    const registee = HIVE._set_entitySync(entity);
    if (!registee) throw new Error(`unable to set entity[${entity.ID}]`);
    return await MAGPIE_DATABASE._set_entity(entity);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {entityID} entityID
 * @returns {MAGPIE_ENTITY}
 */
HIVE._unset_entity = function (entityID) {
  const ePrefix = "_unset_entity: ";
  try {
    const registee = HIVE._get_registryEntry(entityID);
    if (!registee?.layerID) throw new Error(`${entityID} not in registry`);
    const entity = HIVE._get_entitySync(entityID, registee.layerID);
    if (!entity?.ID) throw new Error(`entity[${entityID}] not in layer`);
    /** @type {hive_layer} */
    const layer = HIVE[HIVE._get_layer(registee.layerID)];
    if (!layer) throw new Error(`${registee.layerID} is invalid layerID`);
    layer.delete(entityID);
    HIVE.registry.delete(entityID);
    return entity;
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};

/**
 *
 * @param {MAGPIE_EXP} exp
 */
HIVE._set_exp = function (exp) {
  const ePrefix = "_set_exp: ";
  try {
    if (!exp?.ID) throw new Error(`${exp} is invalid exp`);
    HIVE._exps.set(exp.ID, exp);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {expID} expID
 * @returns {MAGPIE_EXP}
 */
HIVE._unset_exp = function (expID) {
  const exp = HIVE._get_expSync(expID);
  HIVE._exps.delete(expID);
  return exp;
};

/**
 *
 * @param {MAGPIE_KEY} key
 */
HIVE._set_key = function (key) {
  const ePrefix = "_set_key: ";
  try {
    if (!key?.ID) throw new Error(`${key} is invalid key`);
    HIVE._keys.set(key.ID, key);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {keyID} keyID
 * @returns {MAGPIE_KEY}
 */
HIVE._unset_key = function (keyID) {
  const key = HIVE._get_keySync(keyID);
  HIVE._keys.delete(keyID);
  return key;
};

/**
 *
 * @param {MAGPIE_SYMBOL} symbol
 */
HIVE._set_symbol = function (symbol) {
  const ePrefix = "_set_symbol: ";
  try {
    if (!symbol?.ID) throw new Error(`${symbol} is invalid symbol`);
    HIVE._symbols.set(symbol.ID, symbol);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {MAGPIE_SYMBOL}
 */
HIVE._unset_symbol = function (symbolID) {
  const symbol = HIVE._get_symbolSync(symbolID);
  HIVE._symbols.delete(symbolID);
  return symbol;
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > load
//------------------------------------------------------------------------
/**
 *
 * @param {entityID} entityID
 * @param {registryEntry} options
 * @returns {Promise<MAGPIE_ENTITY>}
 */
HIVE._load_entity = async function (entityID, options) {
  const ePrefix = "_load_entity: ";
  try {
    if (!Number(entityID)) throw new Error(`${entityID} is invalid entityID`);
    const entity = await MAGPIE_DATABASE._getByID_entity(entityID);
    if (!entity?.ID) throw new Error(`${entity} is invalid entity`);
    HIVE._set_entitySync(entity, options);
    return entity;
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {entityID} entityID
 * @returns {Promise<db_result>}
 */
HIVE._unload_entity = async function (entityID) {
  const ePrefix = "_unload_entity: ";
  try {
    if (!Number(entityID)) throw new Error(`${entityID} is invalid entityID`);
    const entity = HIVE._unset_entity(entityID);
    if (!entity?.ID) throw new Error(`unable to unset entity[${entityID}]`);
    return await MAGPIE_DATABASE._set_entity(entity);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};

/**
 *
 * @param {expID} expID
 * @returns {Promise<MAGPIE_EXP>}
 */
HIVE._load_exp = async function (expID) {
  const ePrefix = "_load_exp: ";
  try {
    if (!Number(expID)) throw new Error(`${expID} is invalid expID`);
    const exp = await MAGPIE_DATABASE._getByID_exp(expID);
    if (!exp?.ID) throw new Error(`${exp} is invalid exp`);
    HIVE._set_exp(exp);
    return exp;
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {expID} expID
 * @returns {Promise<db_result>}
 */
HIVE._unload_exp = async function (expID) {
  const ePrefix = "_unload_exp: ";
  try {
    if (!Number(expID)) throw new Error(`${expID} is invalid expID`);
    const exp = HIVE._unset_exp(expID);
    if (!exp?.ID) throw new Error(`exp[${expID}] not in buffer`);
    return await MAGPIE_DATABASE._set_exp(exp);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};

/**
 *
 * @param {keyID} keyID
 * @returns {Promise<MAGPIE_KEY>}
 */
HIVE._load_key = async function (keyID) {
  const ePrefix = "_load_key: ";
  try {
    if (!Number(keyID)) throw new Error(`${keyID} is invalid keyID`);
    const key = await MAGPIE_DATABASE._getByID_key(keyID);
    if (!key?.ID) throw new Error(`${key} is invalid key`);
    HIVE._set_key(key);
    return key;
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {keyID} keyID
 * @returns {Promise<db_result>}
 */
HIVE._unload_key = async function (keyID) {
  const ePrefix = "_unload_key: ";
  try {
    if (!Number(keyID)) throw new Error(`${keyID} is invalid keyID`);
    const key = HIVE._unset_key(keyID);
    if (!key?.ID) throw new Error(`key[${keyID}] is not in buffer`);
    return await MAGPIE_DATABASE._set_key(key);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};

/**
 *
 * @param {symbolID} symbolID
 * @returns {Promise<MAGPIE_SYMBOL>}
 */
HIVE._load_symbol = async function (symbolID) {
  const ePrefix = "_load_symbol: ";
  try {
    if (!Number(symbolID)) throw new Error(`${symbolID} is invalid symbolID`);
    const symbol = await MAGPIE_DATABASE._getByID_symbol(symbolID);
    if (!symbol?.ID) throw new Error(`${symbol} is invalid symbol`);
    HIVE._set_symbol(symbol);
    return symbol;
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {symbolID} symbolID
 * @returns {Promise<db_result>}
 */
HIVE._unload_symbol = async function (symbolID) {
  const ePrefix = "_unload_symbol: ";
  try {
    if (!Number(symbolID)) throw new Error(`${symbolID} is invalid symboldID`);
    const symbol = HIVE._unset_symbol(symbolID);
    if (!symbol?.ID) throw new Error(`symbol[${symbolID}] is not in buffer`);
    return await MAGPIE_DATABASE._set_symbol(symbol);
  } catch (e) {
    HIVE.error(ePrefix + e.message, e);
  }
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 * @todo hive layers
 */
//------------------------------------------------------------------------
// #region > layers
//------------------------------------------------------------------------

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
// #region - DATA
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Skill
//------------------------------------------------------------------------
PDL._import_Notion_table = function (filename) {
  const prefix = "[PDL]._import_Notion_table: ";
  try {
    const fs = require("fs");
    const filepath = process.cwd() + "/data/" + filename;
    if (!filename || fs.existsSync(filepath))
      throw new Error("invalid filename");
    const rawData = fs.readFileSync(filepath, "utf8");
    if (!rawData) throw new Error(`invalid data at '${filepath}'`);
    const data = JSON.parse(rawData);
    if (!Array.isArray(data)) throw new Error(`${data} is invalid data array`);
    for (const record of data) {
      try {
        PDL._prime_speciesSkill(record?.skillId, record);
      } catch (e) {
        console.error(prefix + e.message, e);
      }
    }
  } catch (e) {
    PDL.error(prefix, e);
  }
};
PDL._prime_speciesSkill = function (skillId, data) {
  const ePrefix = "[PDL]._init_species: ";
  try {
    if (!Number(skillId)) throw new Error(`${skillId} is invalid skill ID. `);
    if (!data) throw new Error(`missing data. `);
    const species = $dataSkills[skillId];
    console.log(ePrefix + `processing skill[${skillId}]...`);
    for (const prop in Object.keys(data)) {
      if (prop === "skillId") continue;
      species.meta[prop] = String(data[prop]);
    }
  } catch (e) {
    PDL.error(ePrefix, e);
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
 */
//========================================================================
// #region - START
//========================================================================
// MAGPIE_DATABASE._reboot_db = MAGPIE.SHELDEREVO._reboot_db;
MAGPIE.SHELDEREVO._reboot_db = async function () {
  const prefix = "[DATABASE]._reboot_db";
  try {
    console.log(`${prefix}...`);
    await MAGPIE_DATABASE._reboot_contexts();
    await MAGPIE_DATABASE._reboot_entities();
    await MAGPIE_DATABASE._reboot_exps();
    await MAGPIE_DATABASE._reboot_keys();
    await MAGPIE_DATABASE._reboot_symbols();
    console.log(`${prefix} completed.`);
    return true;
  } catch (e) {
    PDL.error(prefix, e);
  }
};
MAGPIE_DATABASE._reboot_contexts = async function () {
  await MAGPIE_DATABASE.reset($context);
};
MAGPIE_DATABASE._reboot_entities = async function () {
  await MAGPIE_DATABASE.reset($entity);
};
MAGPIE_DATABASE._reboot_exps = async function () {
  await MAGPIE_DATABASE.reset($exp);
};
MAGPIE_DATABASE._reboot_keys = async function () {
  await MAGPIE_DATABASE.reset($key);
};
MAGPIE_DATABASE._reboot_symbols = async function () {
  await MAGPIE_DATABASE.reset($symbol);
};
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
// #region - DEBUG
//========================================================================
PDL.DEBUG = {};
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > db
//------------------------------------------------------------------------
PDL.DEBUG.DB = {};
PDL.DEBUG.DB._entity_test = async function () {
  const prefix = "[PDL|DEBUG]._test_entity";
  try {
    PDL.log(`${prefix}...`, "debug");
    const oldCount = await MAGPIE_DATABASE.count($entity);
    const entityType = 1;
    const newEntity = new MAGPIE_ENTITY({ type: entityType });
    if (!Number(newEntity?.ID))
      throw new Error(`${newEntity} is invalid entity`);
    PDL.log(`${prefix}: [ENTITY-${newEntity.ID}] created. `);
    const saved = await MAGPIE_DATABASE._set_entity(newEntity);
    if (!saved)
      throw new Error(`_set_entity failed;\n${saved} is invalid db_result. `);
    const gotQuery = await MAGPIE_DATABASE._get_all_entity({
      type: entityType,
    });
    if (!Array.isArray(gotQuery) || !gotQuery.find((e) => e?.ID))
      throw new Error(`_get_entity failed;\n${gotQuery} is invalid result. `);
    const gotByID = await MAGPIE_DATABASE._getByID_entity(newEntity.ID);
    if (!Number(gotByID?.ID))
      throw new Error(
        `_getByID_entity failed;\n${gotByID} is invalid entity. `,
      );
    PDL.log(`${prefix}: [ENTITY-${newEntity.ID}] saved. `);
    /** @desc updated entity type */
    const updE = 2;
    newEntity.type = updE;
    const reset = await MAGPIE_DATABASE._reset_entity(newEntity);
    if (!reset) throw new Error("_reset_entity failed. ");
    const updatedEntity = await MAGPIE_DATABASE._getByID_entity(newEntity.ID);
    if (updatedEntity?.type !== updE)
      throw new Error("updated entity type mismatch");
    if (!updatedEntity.isValidEntity())
      throw new Error("updated entity is invalid entity. ");
    PDL.log(`${prefix}: [ENTITY-${newEntity.ID}] updated. `);
    const deletion = await MAGPIE_DATABASE._delete_entity(updatedEntity.ID);
    const newCount = await MAGPIE_DATABASE.count($entity);
    const deleted = await MAGPIE_DATABASE._getByID_entity(newEntity.ID);
    if (!deletion || newCount !== oldCount || deleted?.ID)
      throw new Error("entity deletion failed. ");
    PDL.log(`${prefix}: [ENTITY-${newEntity.ID}] deleted. `);
    PDL.log(`${prefix}: passed. `, "debug");
  } catch (e) {
    PDL.error(prefix, e);
  }
};
/**
 * @audit exp_test
 */
PDL.DEBUG.DB._exp_test = async function () {
  try {
    const subjectID = 100;
    const targetID = 200;
    const keys = [100, 200, 300];
    const newExp = new MAGPIE_EXP({
      subjectID,
      targetID,
      keys,
    });
    if (!Number(newExp?.ID)) throw new Error(`${newExp} is invalid exp. `);
    const saved = await MAGPIE_DATABASE._set_exp(newExp);
    if (!saved)
      throw new Error(`_set_exp failed; ${saved}\nis invalid db_result. `);
    const gotQuery = await MAGPIE_DATABASE._get_exp({ subjectID: subjectID });
    if (!Number(gotQuery?.ID))
      throw new Error(`_get_exp failed;\n${gotQuery} is invalid exp. `);
    const updSubj = 101;
    const updTgt = 201;
    const updKeys = [101, 201, 301];
    newExp.subjectID = updSubj;
    newExp.targetID = updTgt;
    newExp.keys = updKeys;
    const reset = await MAGPIE_DATABASE._reset_exp(newExp);
    if (!reset) throw new Error("_reset_exp failed. ");
    const updExp = await MAGPIE_DATABASE._getByID_exp(newExp.ID);
    if (!Number(updExp?.ID))
      throw new Error(`_getByID_exp failed;\n${updExp} is invalid exp. `);
    if (updExp.subjectID !== updSubj)
      throw new Error("updated subjectID mismatch. ");
    if (updExp.targetID !== updTgt)
      throw new Error("udpated targetID mismatch. ");
    if (updExp.keys[0] !== updKeys[0])
      throw new Error("updated keys mismatch. ");
    const deletion = await MAGPIE_DATABASE._delete_exp(updExp.ID);
    if (!deletion) throw new Error("exp deletion failed. ");
    PDL.log("[PDL].DEBUG: exp_test passed. ", "debug");
  } catch (e) {
    PDL.error("[PDL|DEBUG]._test_exp", e);
  }
};
/**
 * @todo key_test
 */
PDL.DEBUG.DB._key_test = async function () {};
/**
 * @todo symbol_test
 */
PDL.DEBUG.DB._symbol_test = async function () {};
/**
 * @todo context_test
 */
PDL.DEBUG.DB._context_test = async function () {};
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
 *
 */
//========================================================================
// END OF FILE
//========================================================================
