module.exports = async function (req, res) {
    if (req.method !== 'GET') return res.status(405).end();
    const token = process.env.INSTAGRAM_ACCESS_TOKEN;
    const account = process.env.INSTAGRAM_ACCOUNT_ID;
    if (!token || !account) return res.status(503).json({error: 'Feed unavailable'});
    const url = new URL(`https://graph.instagram.com/v21.0/${encodeURIComponent(account)}/media`);
    url.search = new URLSearchParams({fields: 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}', limit: '5', access_token: token});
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
