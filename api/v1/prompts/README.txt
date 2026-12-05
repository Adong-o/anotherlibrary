AI prompt files, two per design: <id>.md (the exact prompt) and <id>.short.md (the brief).
The release is split into two zips to stay under upload limits. These files are in anotherlibrary-1.3.0-prompts.zip:
unzip it and put its "prompts" folder here (api/v1/prompts), replacing this one.
The site and the CLI do not need them (prompts are built in the browser and by the CLI); a static host needs them for /api/v1/prompts/<id>.md.
npm run build:api writes them again from the sources.
