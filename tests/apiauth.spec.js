import { test, expect, browser } from '@playwright/test';

test('this is api auth testing', async ({ request, browser }) => {
  const response = await request.post('https://dummyjson.com/auth/login', {
    headers: {
      'Content-Type': 'application/json'
    },
    data: JSON.stringify({
      username: 'emilys',
      password: 'emilyspass'
    })
  });

  expect(response.ok()).toBeTruthy();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('accessToken');

  const context = await browser.newContext();
  await context.addInitScript(token => {
    window.localStorage.setItem('accessToken', token);
  }, body.accessToken);

  await context.storageState({ path: 'auth.json' });
  await context.close();
});
test('this is storage state using api authentatication', async({ browser, request})=>
{
    const apiContext = await request.newContext({
    baseURL: 'https://reqres.in/api',
    extraHTTPHeaders: {
      'x-api-key': 'reqres-free-v1'
    }
  });

  // Step 1: Login
  const loginResponse = await apiContext.post('/login', {
    data: {
      email: 'eve.holt@reqres.in',
      password: 'cityslicka'
    }
  });

  expect(loginResponse.ok()).toBeTruthy();

  const loginBody = await loginResponse.json();
  const token = loginBody.token;

  console.log('Token:', token);

  // Step 2: Use token in another request
  const usersResponse = await apiContext.get('/users/2', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  expect(usersResponse.ok()).toBeTruthy();

  const user = await usersResponse.json();

  expect(user.data.id).toBe(2);
  expect(user.data.email).toBe('janet.weaver@reqres.in');

});