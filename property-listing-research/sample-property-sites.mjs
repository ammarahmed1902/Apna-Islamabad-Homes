const urls = [
  'https://kunjee.com/Sale/House/Islamabad',
  'https://www.sabzproperty.com/',
  'https://www.olx.com.pk/islamabad_g4060615/houses_c1721',
];
for (const url of urls) {
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    const text = await res.text();
    console.log('\n--- ' + url + ' ---');
    console.log('status', res.status, 'content-type', res.headers.get('content-type'), 'length', text.length);
    console.log(text.slice(0, 500).replace(/\s+/g, ' '));
    const matches = [...text.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    console.log('ldjson', matches.length);
    console.log('__NEXT_DATA__', text.includes('__NEXT_DATA__'));
    console.log('windowData', /window\.__|__NUXT__|__APOLLO_STATE__|dataLayer|listing/.test(text));
  } catch (error) {
    console.log('\n--- ' + url + ' ---');
    console.log('error', error.message);
  }
}
