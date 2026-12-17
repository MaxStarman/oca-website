const {onRequest} = require('firebase-functions/v2/https');
const instagram = require('./instagram');
const youtube = require('./youtube');

const options = {region: 'europe-west1', invoker: 'public', timeoutSeconds: 20, maxInstances: 2};

exports.instagramFeed = onRequest({
    ...options,
    secrets: ['INSTAGRAM_ACCESS_TOKEN', 'INSTAGRAM_ACCOUNT_ID']
}, instagram);

exports.youtubeFeed = onRequest({
    ...options,
    secrets: ['YOUTUBE_API_KEY']
}, youtube);
