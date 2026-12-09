// Run explicitly for the Swagger experiment. This file is excluded from CI.
const { test, expect } = require('@playwright/test');

test('Запис залишається доступним для перевірки у Swagger', async ({ request }) => {
  const petId = Number(process.env.DEMO_PET_ID);
  expect(Number.isSafeInteger(petId) && petId > 1_000_000_000).toBeTruthy();
  expect((await request.get(`pet/${petId}`)).status()).toBe(404);
  const pet = { id: petId, name: 'QA-Student-Cat-Demo', photoUrls: [], status: 'available' };
  const post = await request.post('pet', { data: pet });
  expect(post.status()).toBe(200);
  const get = await request.get(`pet/${petId}`);
  expect(get.status()).toBe(200);
  expect(await get.json()).toMatchObject(pet);
  console.log(`Swagger petId: ${petId}`);
  // DELETE is intentionally omitted only for this temporary experiment.
  // Delete this exact ID after the Swagger screenshot. The main CRUD test always cleans up.
});
