# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apiTesting.spec.js >> this is delete api testing
- Location: tests\apiTesting.spec.js:75:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 204
Received: 200
```

# Test source

```ts
  1  | import {test, expect} from'@playwright/test';
  2  | test('this is  api testing',async({ request})=>
  3  | {
  4  |    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1 ')
  5  | 
  6  | 
  7  | 
  8  |  expect(response.status()).toBe(200);
  9  | 
  10 |     // Response should be successful
  11 |     expect(response.ok()).toBeTruthy();
  12 | 
  13 |    
  14 |     const responseBody = await response.json();
  15 | 
  16 |     console.log(JSON.stringify(responseBody, null, 2));
  17 | 
  18 | 
  19 |     expect(responseBody.id).toBe(1);
  20 |    console.log(responseBody.title)
  21 | })
  22 | test('this is  api post testing',async({ request})=>
  23 | {
  24 |  const jsondata=
  25 |    {
  26 |       title: 'this is post',
  27 |       body: 'this is body',
  28 |       userId: 11,
  29 |    }
  30 |    const response = await request.post('https://jsonplaceholder.typicode.com/posts',
  31 |      { data: jsondata}
  32 |    )
  33 |  console.log(await response.json())
  34 |  //const getdata= await request.get('https://jsonplaceholder.typicode.com/posts/101')
  35 |    //  const getdata= await request.get('https://jsonplaceholder.typicode.com/posts',
  36 |    //   { params:{ userId: 11}}
  37 |    //  )
  38 |     expect(response.status()).toBe(201);
  39 |    //  console.log(await getdata.json())
  40 | })
  41 | test('this is put api  testing',async({ request})=>
  42 | {
  43 |  const jsondata=
  44 |    {
  45 |       title: 'manger',
  46 |       body: 'junior',
  47 |    }
  48 |    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1',
  49 |      { data: jsondata}
  50 |    )
  51 |   console.log(await response.json())
  52 |  
  53 |   const putmethod= await response.json()
  54 |    expect(response.status()).toBe(200);
  55 |    expect(putmethod.title).toBe('manger')
  56 |    
  57 | })
  58 | test('this is patch api  testing',async({ request})=>
  59 | {
  60 |  const jsondata=
  61 |    {
  62 |       title: 'ceo',
  63 |       body: 'junior',
  64 |    }
  65 |    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1',
  66 |      { data: jsondata}
  67 |    )
  68 |   console.log(await response.json())
  69 |  
  70 |   const putmethod= await response.json()
  71 |   // expect(response.status()).toBe(200);
  72 |    expect(putmethod.title).toBe('ceo')
  73 |    
  74 | })
  75 | test.only('this is delete api testing',async({ request})=>
  76 | {
  77 |    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1 ')
  78 | 
  79 | 
  80 | 
> 81 |  expect(response.status()).toBe(204);
     |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  82 | 
  83 |  //console.log(await response.json())
  84 | })
```