const { test, expect } = require('@playwright/test');

test('Повний CRUD-цикл улюбленця', async ({ request }, testInfo) => {
  const petId = Date.now() * 1000 + Math.floor(Math.random() * 1000);
  const pet = { id: petId, name: 'QA-Student-Cat', photoUrls: [], status: 'available' };
  const evidence = [];
  let created = false;

  async function send(method, path, data) {
    const response = await request[method](path, { data, timeout: 20_000 });
    const text = await response.text();
    evidence.push({ method, path, request: data, status: response.status(), response: text });
    console.log(`${method.toUpperCase()} ${path}: ${response.status()}`);
    return response;
  }

  console.log(`petId: ${petId}`);
  try {
    const before = await send('get', `pet/${petId}`);
    expect(before.status()).toBe(404);

    created = true;
    const post = await send('post', 'pet', pet);
    expect(post.status()).toBe(200);
    expect(await post.json()).toMatchObject(pet);

    const get = await send('get', `pet/${petId}`);
    expect(get.status()).toBe(200);
    expect(await get.json()).toMatchObject(pet);

    const updated = { ...pet, name: 'QA-Student-Cat-Updated' };
    const put = await send('put', 'pet', updated);
    expect(put.status()).toBe(200);
    expect(await put.json()).toMatchObject(updated);
    const afterUpdate = await send('get', `pet/${petId}`);
    expect(afterUpdate.status()).toBe(200);
    expect(await afterUpdate.json()).toMatchObject(updated);

    const deleted = await send('delete', `pet/${petId}`);
    expect(deleted.status()).toBe(200);
    const afterDelete = await send('get', `pet/${petId}`);
    expect(afterDelete.status()).toBe(404);
    created = false;
  } finally {
    if (created) {
      const cleanup = await send('delete', `pet/${petId}`);
      expect([200, 404]).toContain(cleanup.status());
      expect((await send('get', `pet/${petId}`)).status()).toBe(404);
    }
    await testInfo.attach('CRUD requests and responses', {
      body: JSON.stringify(evidence, null, 2), contentType: 'application/json',
    });
  }
});
