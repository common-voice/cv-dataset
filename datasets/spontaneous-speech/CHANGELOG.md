# Spontaneous Speech (SPS) Changelog

## Current Release

### [Corpus 6.0](sps-corpus-6.0-2026-12-04.json)

- **Date released**: 14 December 2026
- **Clip cut-off date**: 04 December 2026
- **Total hours**: 551
- **Total validated hours**: 304
- **Number of languages**: 89

**New languages since last release**: Bengali (`bn`), Corsican (`co`), Northwest Gbaya (`gya`), Hungarian (`hu`), Igbo (`ig`), Ikposso (`kpo`), Brazilian Portuguese (`pt-BR`), Shan (`shn`), Xichangana (`ts-MZ`)

#### Data Fixes in Corpus 6.0

Our quality checks of the recent releases found some data issues, now fixed. These affect the statistics here:

- **Data after the cut-off:** transcriptions, votes and reports added after the cut-off date were read. Only data up to the cut-off is now used.

## Past Releases

### [Corpus 5.0](sps-corpus-5.0-2026-09-11.json)

- **Date released**: 16 September 2026
- **Clip cut-off date**: 11 September 2026
- **Total hours**: 541
- **Total validated hours**: 302
- **Number of languages**: 80

**New languages since last release**: Swahili (`sw`), Chinese (China) (`zh-CN`)

#### Statistics Corrections for Corpus 1.0 to 4.0

- The statistics of Corpus 1.0, 2.0, 3.0 and 4.0 counted some recordings of Bukusu (`bxk`), Kabardian (`kbd`), and Papantla Totonac (`top`) multiple times, because of a bug. This happened for a single user per dataset, where the user changed their demographics during the initial period of SPS data collection where SCS profiles were not yet available. The bug is found and fixed in v5.0, and for completeness we also updated the statistics of older datasets to match the reality.

### [Corpus 4.0](sps-corpus-4.0-2026-06-12.json)

- **Date released**: 17 June 2026
- **Clip cut-off date**: 12 June 2026
- **Total hours**: 509
- **Total validated hours**: 269
- **Number of languages**: 78

**New languages since last release**: Amharic (`am`), Lango (`laj`), Mon (`mnw`), Afaan Oromo (`om`), Shimaore (`swb`), Tatar (`tt`)

### [Corpus 3.0](sps-corpus-3.0-2026-03-09.json)

- **Date released**: 18 March 2026
- **Clip cut-off date**: 09 March 2026
- **Total hours**: 502
- **Total validated hours**: 265
- **Number of languages**: 72

**New languages since last release**: Danish (`da`), Esperanto (`eo`), Croatian (`hr`), Javanese (`jv`), Dutch (`nl`), Pashto (`ps`), Rakhine (`rki`), Sinhala (`si`), Sundanese (`su`), Tudaga (`tuq`)

#### Dataset Changes in Corpus 3.0

The following changes affect SPS datasets starting with Corpus 3.0. For bundler internals, see the [SPS Bundler documentation](https://github.com/common-voice/spontaneous-speech/tree/main/spontaneous-speech-bundler).

##### New files in archive

- **Datasheets**: each locale archive now includes a `README.md` datasheet with language description, statistics, and community context (generated from [cv-datasheets](https://github.com/common-voice/cv-datasheets), schema v2.0.0). Full releases only.
- **QA summary**: `ss-corpus-{locale}.qa-summary.json` with processing metrics per locale.

##### TSV field changes

- added `age`, `gender`, `accents`, `variant` columns -- demographics are cross-referenced from SCS profiles when the contributor has one, with SCS data taking priority
- added `char_per_sec` column -- characters per second of transcription relative to audio duration
- added `quality_tags` column -- pipe-separated quality flags (see [Quality Tags](README.md#quality-tags) in the README)
- disfluency markers in `transcription` are now standardized to `[disfluency]` tags

##### Statistics structure

The per-locale statistics JSON differs from SCS (relevant for programmatic consumers):

- `duration` is a nested object: `total_ms`, `total_hrs`, `validated_ms`, `validated_hrs`, `avg_ms`, `min_ms`, `max_ms`, `avg_chars_per_sec`
- `buckets` contains per-split detail: `train`, `dev`, `test`, each with `clips`, `users`, `duration_ms`, `duration_hrs`
- `demographics` replaces the SCS `splits` key, with `age`, `gender`, `accent`, and `variant` breakdowns
- SPS-specific objects: `questions`, `audios`, `transcriptions`, `reported` (with `reasons` breakdown)
- accents and variants use machine tokens in statistics; non-predefined values are grouped as `user_defined`
- `generated_at` timestamp is included

### [Corpus 2.0](sps-corpus-2.0-2025-12-05.json)

- **Date released**: 17 December 2025
- **Clip cut-off date**: 05 December 2025
- **Total hours**: 447
- **Total validated hours**: 263
- **Number of languages**: 62

**New languages since last release**: Spanish (`es`), Tashlhiyt (`shi`), Shona (`sn`), Thai (`th`)

### [Corpus 1.0](sps-corpus-1.0-2025-09-05.json)

First Spontaneous Speech release.

- **Date released**: 17 September 2025
- **Clip cut-off date**: 05 September 2025
- **Total hours**: 422
- **Total validated hours**: 258
- **Number of languages**: 58

**Languages**: Arvanitika (`aat`), Adyghe (`ady`), Gheg Albanian (`aln`), Aragonese (`an`), Bashkir (`ba`), Basaa (`bas`), Betawi (`bew`), Breton (`br`), Bodo (`brx`), Sabah Bisaya (`bsy`), Bukusu (`bxk`), Catalan (`ca`), Eastern Min (`cdo`), Chiga (`cgg`), Heng Hua (`cpx`), Welsh (`cy`), German (`de`), Cypriot Greek (`el-CY`), English (`en`), French (`fr`), Frisian (`fy-NL`), Irish (`ga-IE`), Galician (`gl`), Alsatian (`gsw`), Manx (`gv`), Gorani (`hac`), Wixarika (`hch`), Georgian (`ka`), Kabardian (`kbd`), Nubi (`kcn`), Konzo (`koo`), Kelabit (`kzi`), Lendu (`led`), Ligurian (`lij`), Kenyi (`lke`), Thur (`lth`), Latvian (`lv`), Mixteco Yucuhiti (`meh`), Melanau (`mel`), Michoacan Mazahua (`mmc`), Sabah Malay (`msi`), Bahasa Malay (`ms-MY`), Western Penan (`pne`), Puno Quechua (`qxp`), Russian (`ru`), Ruuli (`ruc`), Amba (`rwm`), Scots (`sco`), Serian Bidayuh (`sdo`), Sena (`seh`), Sa'ban (`snv`), Toba Qom (`tob`), Papantla Totonac (`top`), Turkish (`tr`), Rutoro (`ttj`), Kuku (`ukv`), Ushojo (`ush`), Kenyah (`xkl`)
