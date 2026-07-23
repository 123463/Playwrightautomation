import { test, expect, browser } from '@playwright/test';
import fs from 'fs';
test('test01', async ({ request }) => {
 const response = await request.post('https://dummyjson.com/auth/login', {
    headers: {
      'Content-Type': 'application/json'
    },
    data: {
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 30
    }
  });

  // expect(response.ok()).toBeTruthy();

  const body = await response.json();

  console.log(body);

  fs.writeFileSync(
    'token.json',
    JSON.stringify(body, null, 2)
  );
});


test('Get Current User', async ({ request }) => {

  const token = JSON.parse(
    fs.readFileSync('token.json', 'utf-8')
  ).accessToken;

  const response = await request.get(
    'https://dummyjson.com/auth/me',
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  expect(response.ok()).toBeTruthy();

  console.log(await response.json());
});