module.exports = async function (req, res) {
    if (req.method !== 'GET') return res.status(405).end();
    const key = process.env.YOUTUBE_API_KEY;
    if (!key) return res.status(503).json({error: 'Feed unavailable'});
    const id = req.query.id;
    if (id !== undefined && (typeof id !== 'string' || !/^[\w-]{11}$/.test(id))) return res.status(400).json({error: 'Invalid video id'});
    const url = new URL(`https://www.googleapis.com/youtube/v3/${id ? 'videos' : 'search'}`);
    url.search = new URLSearchParams(id
        ? {key, id, part: 'snippet'}
        : {key, channelId: 'UCmZl5oAf_0DArAIUyv7PKHg', order: 'date', part: 'snippet', type: 'video', maxResults: '5'});
    try {
        const response = await fetch(url, {signal: AbortSignal.timeout(10000)});
        if (!response.ok) return res.status(502).json({error: 'Feed unavailable'});
        const feed = await response.json();
        res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
        return res.status(200).json(feed);
    } catch {
        return res.status(502).json({error: 'Feed unavailable'});
    }
};
