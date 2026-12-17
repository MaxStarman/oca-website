const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');

const {projects} = JSON.parse(readFileSync(resolve(__dirname, '../.firebaserc'), 'utf8'));
if (!projects.staging || process.env.GCLOUD_PROJECT !== projects.staging) {
    console.error('This Firebase configuration can only deploy to the staging project in .firebaserc.');
    process.exit(1);
}
