//0.1.1
const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");

const projectRoot = path.join(__dirname, "..", "..", "..");
const skillsPath = path.join(projectRoot, "data", "Skills.json");
// const creaturesPath = path.join(projectRoot, "data", "notion_creatures.csv");
// const traitsPath = path.join(projectRoot, "data", "notion_traits.csv");
const speciesPath = path.join(projectRoot, "data", "test_species.json");
const traitsPath = path.join(projectRoot, "data", "test_traits.json");
const dataPath = path.join(projectRoot, "data", "Skills_test.json");
const droppedFilepath = process.argv[2];

const creatureTableName = "creature";
const traitTableName = "skills database";

const skillMessageType = 1;
const skillIdColumn = "skillId";
const creatureTable = {
  name: "name",
  rarity: "Rarity",
  type: "Type",
  set: "Set",
  evoCost: "EvoCost",
  heritage: "Heritage",
  physicalMutation: "Phys. mutation",
  metabolism: "Metabolism",
  metabolicMutation: "Metab. mutation",
  reproduction: "Reproduction",
  reproductiveMutation: "Reprod. mutation",
  END: "END",
  SEN: "SEN",
  DEX: "DEX",
  PWR: "PWR",
  MASS: "MASS",
  diet: "Diet",
  EVO: "EVO",
  types: {
    clade: "CLADE",
    species: "SPECIES",
    variant: "VARIANT",
    creature: "CREATURE",
  },
};
const traitTable = {
  name: "name",
  type: "Type",
  types: {
    evo: "EVO",
    energy: "ENERGY",
    mass: "MASS",
    pwr: "POWER",
    dex: "DEXTERITY",
    sen: "SENSE",
    exp: "EXP",
  },
  set: "Set",
  rarity: "Rarity",
  NRG: "NRG",
  STA: "STA",
  SEN: "SEN",
  DEX: "DEX",
  PWR: "PWR",
  MASS: "MASS",
  evoCost: "EvoCost",
  restr: "Restriction",
  primary: "Primary ability",
  secondary: "Secondary ability",
};

/**
 *
 * @param {Date} date
 */
function timestamp(date) {
  if (!date) date = new Date();
  const pad0 = (num, length = 2) => num.toString().padStart(length, "0");
  const year = pad0(date.getUTCFullYear(), 4);
  const month = pad0(date.getUTCMonth() + 1);
  const day = pad0(date.getUTCDate());
  const hour = pad0(date.getUTCHours());
  const minute = pad0(date.getUTCMinutes());
  return year + month + day + hour + minute;
}

function backupFilename(date) {
  return path.join(projectRoot, "data", `Skills_${timestamp(date)}.json.bak`);
}

function processSkillsDatabase() {
  const prefix = "[TOOL|NOTION_SKILLS].processSkillsDatabase: ";
  try {
    if (!fs.existsSync(skillsPath))
      throw new Error("could not find 'Skills.json'");
    const filename = backupFilename();
    fs.copyFileSync(skillsPath, filename);
    console.log(`${prefix}backup created at: ${filename}`);
    return JSON.parse(fs.readFileSync(skillsPath, "utf8"));
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}

function main() {
  const prefix = "[TOOL|NOTION_SKILLS].main: ";
  try {
    if (!droppedFilepath || !fs.existsSync(droppedFilepath))
      throw new Error("invalid input file");
    let data = processSkillsDatabase();
    if (!data || !Array.isArray(data))
      throw new Error("unable to process database");
    const filename = path.basename(droppedFilepath).toLowerCase();
    const csvRaw = fs.readFileSync(droppedFilepath, "utf8");
    //2. parse csv into an array of objects using headers
    //this automatically strips outer quotes and handles inner commas
    const records = parse(csvRaw, {
      columns: true, //uses top row as object properties
      skip_empty_lines: true,
      trim: true, //cleans up trailing spaces
    });
    if (filename.includes(creatureTableName))
      return processCreatureDatabase(records, data);
    if (filename.includes(traitTableName)) return processTraits(records, data);
    throw new Error("unrecognized table");
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}
/**
 * @todo processSpeciesMeta
 *
 * @typedef {{
 * skillId: Number,
 * speciesName: String,
 * rarity: String,
 * set: String,
 * evoCost: String,
 * heritage: Number,
 * physicalMutation: Number,
 * metabolism: Number,
 * metabolicMutation: Number,
 * reproduction: Number,
 * reproductiveMutation: Number,
 * END: Number,
 * SEN: Number,
 * DEX: Number,
 * PWR: Number,
 * MASS: Number,
 * diet: Number,
 * EVO: Number
 * }} speciesRecord
 * @param {{}[]} data
 * @param {Number} skillId
 * @param {speciesRecord} record
 */
function processSpeciesMeta(data, skillId, record) {
  const prefix = `[TOOL|NOTION_SKILLS].processSpeciesMeta[${skillId}]: `;
  try {
    const valid = data[skillId]?.note;
    if (typeof valid !== "string")
      throw new Error(`${valid} is invalid skill note`);
    const speciesName = record.speciesName.replace(" ", "_");
    if (speciesName.length < 1)
      throw new Error(`'${speciesName}' is invalid speciesName`);
    console.log(prefix + `processing '${speciesName}'...`);
    if (record.rarity.length < 1)
      throw new Error(`'${record.rarity}' is invalid rarity`);
    const cardBase = `<Card Base: Creature_${record.rarity}_${speciesName}>`;
    const rarity =
      record.rarity.charAt(0).toUpperCase() + record.rarity.slice(1);
    const set = record.set.toUpperCase();
    const cardSet = set.length > 1 ? `\n<Card Type: ${set}>` : "";
    const cardType = `<Card Type: Creature>\n<Card Type: ${rarity}>${cardSet}`;
    const species = record.speciesName.split(" ");
    const cardSpecies = `<genus:${species[0]}><species:${species[1]}>`;
    const calculateEvoCost = (evoCost) => {
      if (typeof evoCost !== "string" || evoCost.length < 1) return 0;
      const tags = evoCost.split(")");
      let sum = 0;
      for (const tag of tags) {
        sum = sum + Number(tag.replace("(evo", "")) || 0;
      }
      return Number(sum);
    };
    const evoCost = `\n<evoCost:${calculateEvoCost(record.evoCost)}>`;
    const physicalMutation = Number(record?.physicalMutation)
      ? `<physicalMutation:${record.physicalMutation}>`
      : "";
    const physique = `<heritageId:${record.heritage}>${physicalMutation}`;
    if (!Number(record.heritage))
      throw new Error(`${record.heritage} is invalid heritageId`);
    const metabolicMutation = Number(record?.metabolicMutation)
      ? `<metabolicMutation:${record.metabolicMutation}>`
      : "";
    const metabolism = `<metabolismId:${record.metabolism}>${metabolicMutation}`;
    if (!Number(record.metabolism))
      throw new Error(`${record.metabolism} is invalid metabolismId`);
    const reproductiveMutation = Number(record?.reproductiveMutation)
      ? `<reproductiveMutation:${record.reproductiveMutation}>`
      : "";
    const reproduction = `<reproductionId:${record.reproduction}>${reproductiveMutation}`;
    if (!Number(record.reproduction))
      throw new Error(`${record.reproduction} is invalid reproductionId`);
    if (!Number(record.END)) throw new Error(`${record.END} is invalid END`);
    const endurance = `<END:${record.END}>`;
    if (!Number(record.SEN)) throw new Error(`${record.SEN} is invalid SEN`);
    const sense = `<SEN:${record.SEN}>`;
    if (!Number(record.DEX))
      console.warn(prefix + `${record.DEX} is unusual DEX`);
    const dexterity = `<DEX:${record.DEX}>`;
    if (!Number(record.PWR))
      console.warn(prefix + `${record.PWR} is unusual PWR`);
    const power = `<PWR:${record.PWR}>`;
    if (!Number(record.MASS))
      console.warn(prefix + `${record.MASS} is unusual MASS`);
    const mass = `<MASS:${record.MASS}>`;
    if (!Number(record.EVO))
      console.warn(prefix + `${record.EVO} is unusual EVO`);
    const evolution = `<EVO:${record.EVO}>`;
    if (!Number(record.diet)) throw new Error(`${record.diet} is invalid diet`);
    const diet = `\n<diet:${record.diet}>`;
    const cardPassives =
      `<Card Passives>\n` +
      `Enter Wild: Eval {$HIMS.initSpecies(${skillId})}\n` +
      "Require false\n" +
      "</Card Passives>";
    data[skillId].note =
      `${cardBase}\n${cardType}\n${cardSpecies}\n${physique}\n${metabolism}` +
      `\n${reproduction}\n${endurance}\n${sense}\n${dexterity}\n${power}\n${mass}` +
      `\n${evolution}\n${diet}\n${evoCost}\n\n${cardPassives}`;
    return true;
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}

function skillIdFromCardName(string) {
  if (!string || !string.includes("]")) return 0;
  return Number(string.slice(1, string.indexOf("]")));
}
function getSkillIdColumn(row) {
  return parseInt(row[skillIdColumn], 10);
}
function processCreatureDatabase(records, data) {
  processSpecies(records, data);
  processClades(records, data);
  processVariants(records, data);
  processCreatures(records, data);
}
function processSpecies(records, data) {
  const prefix = "[TOOL|NOTION_SKILLS].processSpecies: ";
  try {
    const speciary = [];
    let editedData = 0;
    let count = -1;
    //3. map custom Notion columns to target structure
    const species = records.filter(
      (row) => row[creatureTable.type] === creatureTable.types.species,
    );
    for (const row of species) {
      count++;
      try {
        //Look up specific ID column from Notion
        const skillId = getSkillIdColumn(row);
        if (isNaN(skillId)) continue;
        //Explicit mapping zone
        //adjust the strings inside row["..."] to match columns
        //Build the clean object block
        const record = {
          skillId: skillId,
          speciesName: row[creatureTable.name],
          rarity: row[creatureTable.rarity].replace(".png", ""),
          set: row[creatureTable.set] || "",
          evoCost: row[creatureTable.evoCost] || "",
          heritage: skillIdFromCardName(row[creatureTable.heritage]),
          physicalMutation: skillIdFromCardName(
            row[creatureTable.physicalMutation],
          ),
          metabolism: skillIdFromCardName(row[creatureTable.metabolism]),
          metabolicMutation: skillIdFromCardName(
            row[creatureTable.metabolicMutation],
          ),
          reproduction: skillIdFromCardName(row[creatureTable.reproduction]),
          reproductiveMutation: skillIdFromCardName(
            row[creatureTable.reproductiveMutation],
          ),
          END: Number(row[creatureTable.END]),
          SEN: Number(row[creatureTable.SEN]),
          DEX: Number(row[creatureTable.DEX]),
          PWR: Number(row[creatureTable.PWR]),
          MASS: Number(row[creatureTable.MASS]),
          diet: Number(row[creatureTable.diet]),
          EVO: Number(row[creatureTable.EVO]),
        };
        speciary.push(record);
        const skill = processSpeciesMeta(data, skillId, record);
        if (!!skill) editedData++;
      } catch (e) {
        console.error(prefix + e.message, e);
        continue;
      }
    }
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 1), "utf8");
    console.log(prefix + `${editedData} records edited at ${dataPath}`);
    fs.writeFileSync(speciesPath, JSON.stringify(speciary, null, 4), "utf8");
    console.log(
      prefix + `${speciary.length} records generated at ${speciesPath}`,
    );
    // return editedData;
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}
function processClades(records, data) {
  const prefix = "[TOOL|NOTION_SKILLS].processClades: ";
  try {
    const cladiary = [];
    let editedData = 0;
    let count = -1;
    const clades = records.filter(
      (row) => row[creatureTable.type] === creatureTable.types.clade,
    );
    for (const row of clades) {
      count++;
      try {
        const skillId = getSkillIdColumn(row);
        if (isNaN(skillId)) continue;
        const record = {
          skillId: skillId,
          cladeName: row[creatureTable.name],
          rarity: row[creatureTable.rarity],
          heritage: skillIdFromCardName(row[creatureTable.heritage]),
          physicalMutation: skillIdFromCardName(
            row[creatureTable.physicalMutation],
          ),
          metabolism: skillIdFromCardName(row[creatureTable.metabolism]),
          metabolicMutation: skillIdFromCardName(
            row[creatureTable.metabolicMutation],
          ),
          reproduction: skillIdFromCardName(row[creatureTable.reproduction]),
          reproductiveMutation: skillIdFromCardName(
            row[creatureTable.reproductiveMutation],
          ),
          END: Number(row[creatureTable.END]),
          SEN: Number(row[creatureTable.SEN]),
          DEX: Number(row[creatureTable.DEX]),
          PWR: Number(row[creatureTable.PWR]),
          MASS: Number(row[creatureTable.MASS]),
          diet: Number(row[creatureTable.diet]),
          EVO: Number(row[creatureTable.EVO]),
        };
        cladiary.push(record);
        const clade = processCladeMeta(data, skillId, record);
        if (!!clade) editedData++;
      } catch (e) {
        console.error(prefix + e.message, e);
      }
    }
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}
/**
 * @todo processCladeMeta
 */
function processCladeMeta(data, skillId, record) {
  //
}
/**
 * @todo processVariants
 * @param {*} records
 * @param {*} data
 */
function processVariants(records, data) {
  //
}
/**
 * @todo processVariantMeta
 * @param {*} data
 * @param {*} skillId
 * @param {*} record
 */
function processVariantMeta(data, skillId, record) {
  //
}
/**
 * @todo processCreatures
 * @param {*} records
 * @param {*} data
 */
function processCreatures(records, data) {
  //
}

function processTraits(records, data) {
  const prefix = "[TOOL|NOTION_SKILLS].processTraits: ";
  try {
    const traits = records.filter(
      (row) => row[skillTable.meta.status] === skillTable.meta.stati.ready,
    );
    let editedData = 0;
    let count = -1;
    for (const row of traits) {
      count++;
      try {
        const skillId = getSkillIdColumn(row);
        if (isNaN(skillId)) continue;
        const skill = processSkillSchema(data, skillId, row);
        if (!!skill) editedData++;
      } catch (e) {
        console.error(prefix + e.message, e);
      }
    }
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 1), "utf8");
    console.log(prefix + `${editedData} records edited at ${dataPath}`);
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}

/**
 *
 *
 *
 * @typedef {{
 * id: Number,
 * animationId: Number,
 * damage: {
 * critical: Boolean,
 * elementId: Number,
 * formula: String,
 * type: Number,
 * variance: Number,
 * },
 * description: String,
 * effects: {
 * code: Number,
 * dataId: Number,
 * value1: Number,
 * value2: Number
 * }[],
 * hitType: Number,
 * iconIndex: Number,
 * message1: String,
 * message2: String,
 * mpCost: Number,
 * name: String,
 * note: String,
 * occasion: Number,
 * repeats: Number,
 * requiredWtypeId1: Number,
 * requiredWtypeId2: Number,
 * scope: Number,
 * speed: Number,
 * stypeId: Number,
 * successRate: Number,
 * tpCost: Number,
 * tpGain: Number,
 * messageType: Number
 * }} skillSchema
 */
/**
 * @audit-ok processSkillSchema
 * @version 1.0.0
 * @param {skillSchema[]} data
 * @param {Number} skillId
 * @param {record} record
 */
function processSkillSchema(data, skillId, row) {
  const prefix = `[TOOL|NOTION_SKILLS].processSkillSchema[${skillId}]: `;
  try {
    if (isNaN(data[skillId]?.id)) throw new Error("invalid skill data");
    const rowId = Number(row[skillTable.id]);
    if (isNaN(rowId)) throw new Error("invalid record");
    if (row[skillTable.meta.status !== skillTable.meta.stati.ready])
      throw new Error("row is not ready to be exported. ");
    const rawName = String(row[skillTable.name]);
    const skillName = rawName.slice(rawName.indexOf("]") + 1).trim();
    console.log(prefix + `processing '${skillName}'...`);
    /** @type {skillSchema} */
    const record = {
      id: skillId,
      animationId: Number(row[skillTable.animationId]),
      damage: {
        critical: parseNotionCheckbox(row[skillTable.damage.critical]),
        elementId: parseNotionSkillCode(row[skillTable.damage.elementId]) || 0,
        formula: String(row[skillTable.damage.formula]),
        type: parseNotionSkillCode(row[skillTable.damage.type]),
        variance: Number(row[skillTable.damage.variance]),
      },
      description: parseNotionString(row[skillTable.description]),
      effects: parseNotionSkillEffects(row[skillTable.effects]),
      hitType: parseNotionSkillCode(row[skillTable.hitType]),
      iconIndex: Number(row[skillTable.iconIndex]),
      message1: String(row[skillTable.message1]),
      message2: String(row[skillTable.message2]),
      mpCost: Number(row[skillTable.mpCost]),
      name: skillName,
      note: parseNotionString(row[skillTable.note]),
      occasion: parseNotionSkillCode(row[skillTable.occasion]),
      repeats: Number(row[skillTable.repeats]),
      requiredWtypeId1: parseNotionSkillCode(row[skillTable.requiredWtypeId1]),
      requiredWtypeId2: parseNotionSkillCode(row[skillTable.requiredWtypeId2]),
      scope: parseNotionSkillCode(row[skillTable.scope]),
      speed: Number(row[skillTable.speed]),
      stypeId: parseNotionSkillCode(row[skillTable.stypeId]),
      successRate: Number(row[skillTable.successRate]),
      tpCost: Number(row[skillTable.tpCost]),
      tpGain: Number(row[skillTable.tpGain]),
      messageType: skillMessageType,
    };
    data[skillId] = record;
    return true;
  } catch (e) {
    console.error(prefix + e.message, e);
  }
}
/**
 *
 * @param {String} string
 * @returns {{
 * code: Number,
 * dataId: Number,
 * value1: Number,
 * value2: Number
 * }[]}
 */
function parseNotionSkillEffects(string) {
  return string
    .split(";")
    .map((fx) => {
      if (!!fx && fx.length > 0) {
        const code = fx.split(".");
        return {
          code: Number(code[0] + code[2]),
          dataId: Number(code[4]) || 0,
          value1: Number(code[6]) || 0,
          value2: Number(code[8]) || 0,
        };
      }
    })
    .filter((obj) => !!obj && Number(obj?.code));
}
function parseNotionSkillCode(string) {
  return Number(string.slice(string.indexOf("[") + 1, string.indexOf("]")));
}
function parseNotionCheckbox(string) {
  if (string === "Yes") return true;
  else return false;
}
function parseNotionString(string) {
  if (typeof string !== "string") return "";
  return string.replaceAll("\r", "");
}
const skillTable = {
  id: "skillId",
  animationId: "Animation",
  damage: {
    critical: "Critical hits",
    elementId: "Damage element",
    formula: "Formula",
    type: "Damage type",
    variance: "Damage variance",
  },
  description: "Description",
  effects: "effects",
  hitType: "Hit type",
  iconIndex: "iconIndex",
  message1: "Message1",
  message2: "Message2",
  mpCost: "MP cost",
  name: "name",
  note: "note",
  occasion: "Occasion",
  repeats: "Repeat",
  requiredWtypeId1: "Req. Wtype1",
  requiredWtypeId2: "Req. Wtype2",
  scope: "Scope",
  speed: "Speed",
  stypeId: "Skill type",
  successRate: "Success",
  tpCost: "TP cost",
  tpGain: "TP gain",
  meta: {
    set: "Set",
    status: "Status",
    stati: {
      unverified: "unverified",
      incomplete: "incomplete",
      inReview: "in review",
      unMapped: "unmapped",
      discontinued: "Discontinued",
      ready: "Ready",
    },
    type: "TCG type",
    types: {
      creature: "Creature:species",
      trait: "Trait",
      instinct: "Instinct",
      exp: "Exp",
      event: "Event",
      habitat: "Habitat",
      implicit: "Implicit",
    },
    subType: "Sub types",
    subTypes: {
      block: "Block",
      impact: "Stress",
      move: "Comfort",
      emote: "Emote",
      common: "Common",
      uncommon: "Scarse",
      rare: "Rare",
      unique: "Unique",
      instant: "Instant",
      permanent: "Permanent",
      tribute: "Tribute",
      resource: "Resource",
      territory: "Territory",
      survive: "Survive",
      compete: "Compete",
      interact: "Interact",
      adapt: "Adapt",
      habCombo: "Habcombo",
      comboHab: "Combohab",
      evoCombo: "Evocombo",
      comboEvo: "Comboevo",
      ender: "Ender",
    },
  },
};

main();
