//========================================================================
//#region - META
//========================================================================
/*:
 * @target MZ
 * @plugindesc [Tier 3] v0.6.1 SEMZ_PDL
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
  const interval = 5 * 60 * 1000;
  const autoCompaction = (db) => {
    db.persistence.setAutocompactionInterval(interval);
  };
  autoCompaction($entity);
  autoCompaction($exp);
  autoCompaction($key);
  autoCompaction($symbol);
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
  console.log(`[DATABASE].reset: ${Number(result)} entries cleared.`);
  MAGPIE_DATABASE.compact(db);
};
MAGPIE_DATABASE.count = async function (db) {
  return await db.countAsync({});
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
 * @param {*} query
 * @returns {MAGPIE_ENTITY}
 */
MAGPIE_DATABASE._get_entity = async function (query) {
  const blob = await MAGPIE_DATABASE.findOne($entity, query);
  return MAGPIE_DATABASE._entity_reviver(blob);
};
MAGPIE_DATABASE._getByID_entity = async function (entityID) {
  return await MAGPIE_DATABASE._get_entity({ _id: entityID });
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {*}
 */
MAGPIE_DATABASE._set_entity = async function (entity) {
  const blob = MAGPIE_DATABASE._entity_replacer(entity);
  return await MAGPIE_DATABASE.insert($entity, blob);
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns {*}
 */
MAGPIE_DATABASE._reset_entity = async function (entity) {
  const blob = MAGPIE_DATABASE._entity_replacer(entity);
  return await MAGPIE_DATABASE.update($entity, { _id: entity.ID }, blob);
};
/**
 *
 * @param {MAGPIE_ENTITY} entity
 * @returns
 */
MAGPIE_DATABASE._entity_replacer = function (entity) {
  return {
    _id: entity.ID,
    type: Number(entity.type),
    comp: Array.from(entity.comp.entries()),
    epoch: Number(entity.epoch),
    gameday: Number(entity.gameday),
  };
};
/**
 *
 * @param {*} blob
 * @returns {MAGPIE_ENTITY}
 */
MAGPIE_DATABASE._entity_reviver = function (blob) {
  return new MAGPIE_ENTITY({
    ID: blob._id,
    type: blob.type,
    comp: blob.comp,
    epoch: blob.epoch,
    gameday: blob.gameday,
  });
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
 * @typedef {{
 * layerID: Number,
 * slot: Number,
 * target: Number,
 * retain: Boolean
 * }} hive_registry
 */
//------------------------------------------------------------------------
// #region > class
//------------------------------------------------------------------------
/** @type {hive_registry} */
HIVE.registry = new Map();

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
/**
 *
 * @param {entityID} entityID
 * @returns {MAGPIE_ENTITY}
 */
HIVE.getEntity = function (entityID) {
  return $entity.getByID(entityID);
};
/**
 *
 * @param {expID} expID
 * @returns {MAGPIE_EXP}
 */
HIVE.getExp = function (expID) {
  return $exp.getByID(expID);
};
/**
 *
 * @param {keyID} keyID
 * @returns {MAGPIE_KEY}
 */
HIVE.getKey = function (keyID) {
  return $key.getByID(keyID);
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
 *
 */
//========================================================================
// END OF FILE
//========================================================================
