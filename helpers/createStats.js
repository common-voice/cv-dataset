const fs = require("fs/promises");
const path = require("path");
const process = require("node:process");
const {
  DATASET_TYPES,
  buildFolderPath,
  getLocaleFromFilename,
  validateDatasetType,
} = require("./common");

const USAGE = "Usage: node helpers/createStats.js <dataset-type> <stats-folder>";

const showUsage = () => {
  console.error("\n" + USAGE);
  console.error("\nExample:");
  console.error("  node helpers/createStats.js scripted-speech stats-folder");
  console.error("\nDataset Types: " + DATASET_TYPES.join(", "));
  console.error();
};

// Share of a locale's clips, 0 for a locale with no clips (not NaN, which JSON writes as null)
const ratio = (value, clips) =>
  clips ? Number((value / clips).toFixed(4)) : 0;

const scriptedSpeech = async (statsFolder) => {
  const stats = await fs.readdir(statsFolder);

  const completeStats = { locales: {} };

  for (const file of stats) {
    const locale = getLocaleFromFilename(file);

    const content = await fs.readFile(path.join(statsFolder, file), {
      encoding: "utf-8",
    });

    const json = JSON.parse(content);
    const l = json.locales[locale];
    const numOfClips = l.clips;
    const localeSplits = l.splits;

    for (const [key, value] of Object.entries(localeSplits.age)) {
      localeSplits.age[key] = ratio(value, numOfClips);
    }

    for (const [key, value] of Object.entries(localeSplits.gender)) {
      localeSplits.gender[key] = ratio(value, numOfClips);
    }

    completeStats["locales"][locale] = l;
  }

  let totalDuration = 0;
  let totalValidDurationSecs = 0;
  let totalHrs = 0;
  let totalValidHrs = 0;

  Object.keys(completeStats.locales).forEach((locale) => {
    totalDuration += completeStats.locales[locale].duration;
    totalValidDurationSecs += completeStats.locales[locale].validDurationSecs;
    totalHrs += completeStats.locales[locale].totalHrs;
    totalValidHrs += completeStats.locales[locale].validHrs;
  });

  const result = {
    ...completeStats,
    totalDuration: Math.round(totalDuration),
    totalValidDurationSecs: Math.round(totalValidDurationSecs),
    totalHrs: Math.round(totalHrs),
    totalValidHrs: Math.round(totalValidHrs),
  };

  console.log(JSON.stringify(result));
};

const spontaneousSpeech = async (statsFolder) => {
  const stats = await fs.readdir(statsFolder);

  const completeStats = { locales: {} };

  for (const file of stats) {
    const locale = getLocaleFromFilename(file);

    const content = await fs.readFile(path.join(statsFolder, file), {
      encoding: "utf-8",
    });

    const json = JSON.parse(content);
    const l = json.locales[locale];
    const numOfClips = l.clips;

    for (const [key, value] of Object.entries(l.demographics.age)) {
      l.demographics.age[key] = ratio(value, numOfClips);
    }

    for (const [key, value] of Object.entries(l.demographics.gender)) {
      l.demographics.gender[key] = ratio(value, numOfClips);
    }

    completeStats["locales"][locale] = l;
  }

  let totalDurationMs = 0;
  let totalValidDurationMs = 0;
  let totalHrs = 0;
  let totalValidHrs = 0;

  Object.keys(completeStats.locales).forEach((locale) => {
    totalDurationMs += completeStats.locales[locale].duration.total_ms;
    totalValidDurationMs += completeStats.locales[locale].duration.validated_ms;
    totalHrs += completeStats.locales[locale].duration.total_hrs;
    totalValidHrs += completeStats.locales[locale].duration.validated_hrs;
  });

  const result = {
    ...completeStats,
    totalDurationMs: Math.round(totalDurationMs),
    totalValidDurationMs: Math.round(totalValidDurationMs),
    totalHrs: Math.round(totalHrs),
    totalValidHrs: Math.round(totalValidHrs),
  };

  console.log(JSON.stringify(result));
};

const main = async () => {
  const args = process.argv;
  const datasetType = args[2];
  const statsFolder = args[3];

  if (!datasetType || !statsFolder) {
    showUsage();
    throw new Error("Must provide dataset type and stats folder");
  }

  validateDatasetType(datasetType);

  const folderPath = buildFolderPath(datasetType, statsFolder);

  switch (datasetType) {
    case "scripted-speech":
      await scriptedSpeech(folderPath);
      break;
    case "spontaneous-speech":
      await spontaneousSpeech(folderPath);
      break;
    default:
      throw new Error(`No handler for dataset type "${datasetType}"`);
  }
};

console.error(USAGE);
main().catch((error) => {
  if (error.message.includes("not a valid dataset type")) showUsage();
  console.error(error);
  process.exit(1);
});
