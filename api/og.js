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
    .replace('content="อินดี้คิดส์ปาร์ตี้ 3"', `content="${meta.title}"`)
    .replace('content="26 DECEMBER 2026 | จองบัตรออนไลน์ 150฿"', `content="${meta.description}"`)
    .replace('content=""', `content="${meta.image}"`);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}