export default async function handler(req, res) {
  const host = req.headers.host;
  const protocol = host?.includes('localhost') ? 'http' : 'https';
  const baseUrl = `${protocol}://${host}`;

  const meta = {
    title: 'อินดี้คิดส์ปาร์ตี้ 3',
    description: '26 DECEMBER 2026 | จองบัตรออนไลน์ 150฿',
    image: `${baseUrl}/indie-kids-3.png`,
  };

  const htmlRes = await fetch(`${baseUrl}/index.html`);
  let html = await htmlRes.text();

  html = html
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(/property="og:url" content=".*?"/, `property="og:url" content="${baseUrl}/"`)
    .replace(/property="og:title" content=".*?"/, `property="og:title" content="${meta.title}"`)
    .replace(/property="og:description" content=".*?"/, `property="og:description" content="${meta.description}"`)
    .replace(/property="og:image" content=".*?"/, `property="og:image" content="${meta.image}"`)
    .replace(/name="twitter:image" content=".*?"/, `name="twitter:image" content="${meta.image}"`);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}