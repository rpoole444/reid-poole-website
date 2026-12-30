import test from 'node:test';
import assert from 'node:assert/strict';
import { eventServices } from '../src/data/event-services.ts';
import { pageMetadata, serializeSchema, SITE_URL } from '../src/lib/seo.ts';

test('each booking intent has distinct content, title, canonical and full share metadata', () => {
  const slugs=new Set(), descriptions=new Set(), titles=new Set();
  for(const s of eventServices) {
    const meta=pageMetadata({path:'/live-music/'+s.slug,title:s.title,description:s.description,image:s.image});
    assert.equal(meta.alternates.canonical,SITE_URL+'/live-music/'+s.slug);
    assert.equal(meta.openGraph.url,meta.alternates.canonical);
    assert.equal(meta.twitter.description,meta.description);
    assert.equal(meta.openGraph.images[0].url,SITE_URL+s.image);
    assert.ok(s.moments.length >= 3 && s.questions.length >= 3);
    slugs.add(s.slug); descriptions.add(s.description); titles.add(meta.title.absolute);
  }
  assert.equal(slugs.size,4); assert.equal(descriptions.size,4); assert.equal(titles.size,4);
});
test('preview metadata is explicitly noindex; production canonical is indexable',()=>{
  const original=process.env.VERCEL_ENV;
  try {
    process.env.VERCEL_ENV='preview';
    assert.equal(pageMetadata({path:'/book',title:'Book',description:'Book live music'}).robots.index,false);
    process.env.VERCEL_ENV='production';
    const p=pageMetadata({path:'/book',title:'Book',description:'Book live music'});
    assert.equal(p.robots,undefined);
    assert.equal(p.alternates.canonical,SITE_URL+'/book');
  } finally { if(original===undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV=original; }
});
test('embedded JSON-LD cannot close script tags',()=>{
  const schema={name:'</script><script>alert(1)</script>'};
  const serialized=serializeSchema(schema);
  assert.ok(!serialized.includes('<'));
  assert.deepEqual(JSON.parse(serialized),schema);
});
