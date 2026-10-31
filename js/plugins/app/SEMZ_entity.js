//========================================================================
//#region - META
//========================================================================
/*:
 * @target MZ
 * @plugindesc [Tier 4] v0.6.0 SEMZ_entity
 * @author Matheraptor
 * @url https://matheraptor.itch.io/
 *
 * @help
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
var MAGPIE = MAGPIE || {};
MAGPIE.ENTITY = {};

//#endregion
//========================================================================
/**
 * @name
 * @desc
 *
 * @typedef {import("./SEMZ_PDL").MAGPIE_DATABASE} MAGPIE_DATABASE
 * @typedef {{
 * ID: Number,
 * type: Number,
 * comp: {}
 * }} entity_data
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
function MAGPIE_ENTITY(data) {
  this.initialize(data);
}
/**
 * @typedef {Number} entityID
 * @param {*} data
 */
MAGPIE_ENTITY.prototype.initialize = function (data) {
  const now = Date.now();
  this.ID = Number(data?.ID) || now;
  this._firmware = "MAGPIE_ENTITY";
  this.type = Number(data?.type);
  this.comp = data?.comp || {};
  this.epoch = now;
  this.gameday = this._get_gameday();
};
/**
 *
 * @param {String} message
 * @param {String} level
 * @param {Boolean} logToConsole
 */
MAGPIE_ENTITY.prototype.log = function (message, level, logToConsole) {
  MAGPIE_HIMS.prototype.log({ message, level, logToConsole });
};
MAGPIE_ENTITY.prototype.error = function (message, error) {
  MAGPIE.error(message, error, true, false);
};
MAGPIE_ENTITY.prototype.ePrefix = function (funcName) {
  return `[ENTITY-${this.ID}].${funcName}: `;
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > class
//------------------------------------------------------------------------

// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > component
//------------------------------------------------------------------------
/**
 *
 * @param {String} compName
 * @returns
 */
MAGPIE_ENTITY.prototype.getComp = function (compName) {
  return this.comp[compName];
};
/**
 *
 * @param {String} compName
 * @param {*} data
 */
MAGPIE_ENTITY.prototype.addComp = function (compName, data) {
  this.comp[compName] = data;
};
MAGPIE_ENTITY.prototype.removeComp = function (compName) {
  delete this.comp[compName];
};
MAGPIE_ENTITY.prototype.setComp = function (compName, data) {
  const hasComp = this.getComp(compName);
  if (!hasComp) return this.addComp(compName, data);
  return (this.comp[compName] = data);
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > refresh
//------------------------------------------------------------------------
/**
 *
 * @param {Number} swtichID
 * @param {Number} dt
 */
MAGPIE_ENTITY.prototype.refresh = function (switchID, dt) {
  const ePrefix = `[ENTITY-${this.ID}].refresh: `;
  try {
    //
  } catch (e) {
    MAGPIE_HIMS.error(ePrefix + e.message, e);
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
// #region > getters
//------------------------------------------------------------------------
MAGPIE_ENTITY.prototype._get_gameday = function () {
  return MAGPIE.SHELDEREVO._get_gameday();
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 * @todo convert all CREATURE func to ENTITY
 * @typedef {{
 * ID: Number,
 * name: String,
 * speciesID: Number,
 * comp: {
 * nickname: String,
 * birthday: gameday,
 * level: Number,
 * isActor: Number,
 * states: stateID[]
 * }
 * }} creature_data
 * @typedef {Number} creatureId
 * @typedef {Number} speciesId
 * @typedef {Number} creature_lvl
 */
//------------------------------------------------------------------------
// #region > Creature
//------------------------------------------------------------------------
/**
 *
 * @param {*} data
 */
MAGPIE_ENTITY.prototype.setupCreature = function (data) {
  this.addComp("birthday", data?.birthday || NaN);
  this.addComp("level", data?.level || 0);
  this.addComp("isActor", data?.isActor || false);
  this.addComp("states", data?.states || []);
};
MAGPIE_ENTITY.prototype.name = function () {
  return this.getComp("name");
};
MAGPIE_ENTITY.prototype.states = function () {
  return this.getComp("states");
};
MAGPIE_ENTITY.prototype.isActor = function () {
  return !!this.getComp("isActor");
};
MAGPIE_ENTITY.prototype.actorId = function () {
  return Number(this.getComp("isActor"));
};
MAGPIE_ENTITY.prototype.skillCard = function () {
  return $dataSkills[this.type];
};
MAGPIE_ENTITY.prototype.species = function () {
  return this.skillCard();
};
MAGPIE_ENTITY.prototype.physique = function () {
  const physiqueId = Number(this.species()?.meta?.physiqueId);
  return $dataArmors[physiqueId];
};
MAGPIE_ENTITY.prototype.metabolism = function () {
  const metabolismId = Number(this.species()?.meta?.metabolismId);
  return $dataArmors[metabolismId];
};
MAGPIE_ENTITY.prototype.reproduction = function () {
  const reproductionId = Number(this.species()?.meta?.reproductionId);
  return $dataArmors[reproductionId];
};
MAGPIE_ENTITY.prototype.isCreature = function () {
  return !!this.reproduction();
};
MAGPIE_ENTITY.prototype.nickname = function () {
  return this.species()?.name;
};
MAGPIE_ENTITY.prototype.battlerName = function () {
  const name = this.nickname();
  return name.replaceAll(" ", "_");
};
/**
 * @desc returns the enemy index from the RMMZ 'Enemies' db page
 * @returns {Number}
 */
MAGPIE_ENTITY.prototype.enemyId = function () {
  return 4;
};

MAGPIE_ENTITY.prototype.birthday = function () {
  return this.getComp("birthday");
};
MAGPIE_ENTITY.prototype.level = function () {
  return this.getComp("level");
};
MAGPIE_ENTITY.prototype.evo = function () {
  return Number(this.skillCard()?.meta?.evo);
};
MAGPIE_ENTITY.prototype.sex = function () {
  return Number(this.getComp("sex"));
};
/**
 * @todo creature.habitat
 * @returns
 */
MAGPIE_ENTITY.prototype.habitat = function () {
  return;
};
MAGPIE_ENTITY.prototype.actor = function () {
  return $gameActors.actor(this.actorId());
};
/**
 *
 * @returns {Game_Enemy}
 */
MAGPIE_ENTITY.prototype.enemy = function () {
  return $gameTroop.members().find((enemy) => enemy?._creatureID === this.ID);
};
MAGPIE_ENTITY.prototype.enemyIndex = function () {
  return this.enemy()?.index();
};
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > param
//------------------------------------------------------------------------
MAGPIE_ENTITY.prototype.END = function () {
  return Number(this.getComp("END"));
};
MAGPIE_ENTITY.prototype.AGGRO = function () {
  return Number(this.getComp("AGGRO"));
};
MAGPIE_ENTITY.prototype.MASS = function () {
  return Number(this.getComp("MASS"));
};
MAGPIE_ENTITY.prototype.SEN = function () {
  return Number(this.getComp("SEN"));
};
MAGPIE_ENTITY.prototype.DEX = function () {
  return Number(this.getComp("DEX"));
};
MAGPIE_ENTITY.prototype.FIT = function () {
  return Number(this.getComp("FIT"));
};
MAGPIE_ENTITY.prototype.DIET = function () {
  return Number(this.getComp("DIET"));
};
MAGPIE_ENTITY.prototype._get_DIET = function () {
  const sum = this.MASS() + this.AGGRO() + this.DEX() + this.SEN() + this.FIT();
  return sum * this.END();
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > init
//------------------------------------------------------------------------
MAGPIE_ENTITY.prototype.initSex = function () {
  const sexes = Object.values(SHELDEX.CREATURE_SEXES);
  const index = Math.floor(Math.random() * sexes.length);
  this.setComp("sex", sexes[index]);
};
MAGPIE_ENTITY.prototype.initLevel = function () {
  const ePrefix = this.ePrefix("initLevel");
  try {
    const skillCard = this.skillCard();
    if (!skillCard) throw new Error(`${skillCard} is invalid skillCard`);
    const gameday = $TIME.gameday;
    const birthday = Number(this.birthday());
    if (isNaN(birthday) || birthday > gameday)
      throw new Error(`${birthday} is invalid birthday`);
    const evo = this.evo();
    const level = Math.ceil((gameday - birthday) / evo);
    if (isNaN(level)) throw new Error(`${level} is invalid level`);
    this.setComp("level", level);
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {entity_data} data
 */
MAGPIE_ENTITY.spawnCreature = function (data) {
  const ePrefix = this.ePrefix("spawnCreature");
  try {
    const speciesID = Number(data?.type);
    const isSpecies = !!$dataSkills[speciesID];
    if (!speciesID || !isSpecies)
      throw new Error(`${speciesID} is invalid species`);
    const creature = new MAGPIE_ENTITY(data);
    const actorId = Number(data?.actorId);
    if (actorId) creature.setupActor(actorId);
    return creature;
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
/**
 *
 * @param {Number} actorId
 * @returns {Boolean}
 */
MAGPIE_ENTITY.prototype.setupActor = function (actorId) {
  const ePrefix = this.ePrefix("setupActor");
  try {
    const actor = $gameActors[actorId];
    if (!actor) throw new Error(`${actorId} is invalid actorId`);
    actor._creatureID = this.ID;
    this.setComp("isActor", actorId);
    return true;
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
MAGPIE_ENTITY.prototype.isValidCreature = function () {
  return (
    this.isValidSpecies() &&
    this.isValidPhysique() &&
    this.isValidMetabolism() &&
    this.isValidReproduction()
  );
};
MAGPIE_ENTITY.prototype.isValidSpecies = function () {
  if (!$dataSkills[this.type])
    throw new Error(`${this.type} is invalid speciesID`);
};
MAGPIE_ENTITY.prototype.isValidPhysique = function () {
  const physique = this.physique();
  if (!$dataArmors[physique])
    throw new Error(`${physique} is invalid physiqueID`);
};
MAGPIE_ENTITY.prototype.isValidMetabolism = function () {
  const metabolism = this.metabolism();
  if (!$dataArmors[metabolism])
    throw new Error(`${metabolism} is invalid metabolismID`);
};
MAGPIE_ENTITY.prototype.isValidReproduction = function () {
  const reproduction = this.reproduction();
  if (!$dataArmors[reproduction])
    throw new Error(`${reproduction} is invalid reproductionID`);
};
/**
 * @todo creature.setupSpecies
 * @returns
 */
MAGPIE_ENTITY.prototype.setupSpecies = function () {
  const ePrefix = this.ePrefix("setupSpecies");
  try {
    if (!this.isValidCreature()) return false;
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
MAGPIE_ENTITY.prototype._set_species = function (speciesID) {
  const ePrefix = this.ePrefix("_set_species");
  try {
    if (!Number(speciesID) || !$dataSkills[speciesID])
      throw new Error(`${speciesID} is invalid speciesID`);
    this.type = speciesID;
    return this.setupSpecies();
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
MAGPIE_ENTITY.prototype.spawnEnemy = function (enemyIndex = NaN) {
  const ePrefix = this.ePrefix("spawnEnemy");
  try {
    const spawnStates = this.states() || [];
    const stats = SHELDEX._get_baseStatStates();
    spawnStates.push(...stats);
    if (!enemyIndex) enemyIndex = $gameTroop.aliveMembers().length;
    const members = $gameTroop.members();
    /** @type {Game_Enemy} */
    const enemy = members[enemyIndex];
    /** @todo spawnEnemy overflow */
    if (!enemy) throw new Error("no room in Troop to spawn");
    enemy.appear();
    enemy.gainHp(1);
    enemy.transform(this.enemyId());
    enemy._name = this.battlerName();
    $gameTroop.makeUniqueNames();
    enemy.setupClass(Number($dataEnemies[this.enemyId()].meta.classId));
    enemy.changeExp(this.growthExp());
    const params = SHELDEX.PARAM;
    enemy.addParam(params.END, this.END() - 1);
    enemy.addParam(params.AGGRO, this.AGGRO() - 1);
    enemy.addParam(params.MASS, this.MASS() - 1);
    enemy.addParam(params.SEN, this.SEN() - 1);
    enemy.addParam(params.DEX, this.DEX() - 1);
    enemy.addParam(params.FIT, this.FIT() - 1);
    enemy.addParam(params.DIET, this.DIET());
    enemy.recoverAll();
    enemy.setTp(enemy.mtp);
    if (enemy.tpRate() < SHELDEX.HUNGER_TPRATE)
      spawnStates.push(SHELDEX.INJURY.HUNGER);
    for (const stateId of spawnStates) {
      enemy.addState(stateId);
    }
    enemy.addState(SHELDEX.STATE.IMMORTAL);
    enemy._habitat = this.habitat() || 0;
    if (enemy._habitat > 0) enemy.addState(enemy._habitat);
    this.gameday = this._get_gameday();
    this.addComp("isSpawned", true);
    return true;
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
MAGPIE_ENTITY.prototype.unspawnEnemy = function () {
  const enemy = this.enemy();
  if (!enemy) return false;
  enemy.transform(1);
  delete enemy._creatureID;
  enemy.hide();
  this.removeComp("isSpawned");
};
// #endregion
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
// #region - CREATURE
//========================================================================

MAGPIE_CREATURE.prototype._get_mass = function (options) {
  const battler = this.battler();
  if (battler) return battler.def;
  const base = this.physique().params[SHELDEX.PARAM.MASS];
};
MAGPIE_CREATURE.prototype._get_aggro = function (options) {
  const battler = this.battler();
  if (battler) return battler.atk;
  return this.physique().params[SHELDEX.PARAM.AGGRO];
};
MAGPIE_CREATURE.prototype._get_dex = function (options) {
  const battler = this.battler();
  if (battler) return battler.mdf;
  return this.physique().params[SHELDEX.PARAM.DEX];
};
MAGPIE_CREATURE.prototype._get_sen = function (options) {
  const battler = this.battler();
  if (battler) return battler.mat;
  return this.physique().params[SHELDEX.PARAM.SEN];
};
MAGPIE_CREATURE.prototype._get_sta = function (options) {
  const battler = this.battler();
  if (battler) return battler.mmp;
  return this.metabolism().params[SHELDEX.PARAM.END];
};
MAGPIE_CREATURE.prototype._get_fit = function (options) {
  const battler = this.battler();
  if (battler) return battler.mhp;
  return this._get_sumStats();
};
MAGPIE_CREATURE.prototype._get_sumStats = function () {
  const mass = this._get_mass();
  const aggro = this._get_aggro();
  const dex = this._get_dex();
  const sen = this._get_sen();
  return mass + aggro + dex + sen;
};
MAGPIE_CREATURE.prototype._get_diet = function (options) {
  const sum = this._get_sumStats();
  const sta = this._get_sta();
  return sta * sum;
};
MAGPIE_CREATURE.prototype.initLevel = function () {
  const ePrefix = this.ePrefix("initLevel");
  try {
    const skillCard = this.skillCard();
    if (!skillCard) throw new Error(`${skillCard} is invalid skillCard`);
    const gameday = $TIME.gameday;
    const birthday = this.birthday();
    if (birthday > gameday)
      throw new Error(`'${birthday}' is invalid birthday`);
    const evo = this.evo();
    const level = Math.ceil((gameday - birthday) / evo);
    this.comp.level = level;
    return level;
  } catch (e) {
    this.error(ePrefix + e.message, e);
  }
};
MAGPIE_CREATURE.prototype.growthExp = function () {
  return this.level() * this.evo();
};
// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Enemy
//------------------------------------------------------------------------
// Game_Enemy.prototype.;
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
// #region - SPECIES
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Proto
//------------------------------------------------------------------------

// #endregion
//------------------------------------------------------------------------
/**
 * @name
 * @desc
 * @typedef {{
 * id: Number,
 * effects: skillEffects,
 * meta: {
 * genus: String,
 * species: String,
 * physiqueId: String,
 * metabolismId: String,
 * reproductionId: String,
 * classId: String,
 * enemyId: String,
 * },
 * name: String,
 * iconIndex: icon_index,
 * }} skillCard
 *
 * @typedef {Object} skillEffects
 */
//------------------------------------------------------------------------
// #region > SkillCard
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
// #region - EDITS
//========================================================================
/**
 * @name
 * @desc
 *
 */
//------------------------------------------------------------------------
// #region > Battler
//------------------------------------------------------------------------
/**
 *
 * @param {Game_Battler} battler
 * @returns {Boolean}
 */
MAGPIE_ENTITY.isBattlerCreature = function (battler) {
  return battler.isCreature();
};
/**
 *
 * @param {Game_Battler} battler
 * @returns {creatureId}
 */
MAGPIE_ENTITY.battlerCreatureID = function (battler) {
  return battler.creatureID();
};
/**
 *
 * @returns {Boolean}
 */
Game_Battler.prototype.isCreature = function () {
  return !!this._creatureID;
};
/**
 *
 * @returns {creatureId}
 */
Game_Battler.prototype.creatureID = function () {
  return Number(this._creatureID);
};
Game_Battler.prototype.END = function () {
  return this.mmp;
};
Game_Battler.prototype.STA = function () {
  return this.mp;
};
Game_Battler.prototype.FIT = function () {
  return this.mhp;
};
Game_Battler.prototype.RES = function () {
  return this.hp;
};
Game_Battler.prototype.MASS = function () {
  return this.def;
};
Game_Battler.prototype.AGGRO = function () {
  return this.atk;
};
Game_Battler.prototype.DEX = function () {
  return this.mdf;
};
Game_Battler.prototype.SEN = function () {
  return this.mat;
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
