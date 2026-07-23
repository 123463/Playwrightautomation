import {test, expect} from'@playwright/test';
test('this is  api testing',async({ request})=>
{
   const response = await request.get('https://jsonplaceholder.typicode.com/posts/1 ')



 expect(response.status()).toBe(200);

    // Response should be successful
    expect(response.ok()).toBeTruthy();

   
    const responseBody = await response.json();

    console.log(JSON.stringify(responseBody, null, 2));


    expect(responseBody.id).toBe(1);
   console.log(responseBody.title)
})
test('this is  api post testing',async({ request})=>
{
 const jsondata=
   {
      title: 'this is post',
      body: 'this is body',
      userId: 11,
   }
   const response = await request.post('https://jsonplaceholder.typicode.com/posts',
     { data: jsondata}
   )
 console.log(await response.json())
 //const getdata= await request.get('https://jsonplaceholder.typicode.com/posts/101')
   //  const getdata= await request.get('https://jsonplaceholder.typicode.com/posts',
   //   { params:{ userId: 11}}
   //  )
    expect(response.status()).toBe(201);
   //  console.log(await getdata.json())
})
test('this is put api  testing',async({ request})=>
{
 const jsondata=
   {
      title: 'manger',
      body: 'junior',
   }
   const response = await request.put('https://jsonplaceholder.typicode.com/posts/1',
     { data: jsondata}
   )
  console.log(await response.json())
 
  const putmethod= await response.json()
   expect(response.status()).toBe(200);
   expect(putmethod.title).toBe('manger')
   
})
test('this is patch api  testing',async({ request})=>
{
 const jsondata=
   {
      title: 'ceo',
      body: 'junior',
   }
   const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1',
     { data: jsondata}
   )
  console.log(await response.json())
 
  const putmethod= await response.json()
  // expect(response.status()).toBe(200);
   expect(putmethod.title).toBe('ceo')
   
})
test.only('this is delete api testing',async({ request})=>
{
   const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1 ')



 expect(response.status()).toBe(204);

 //console.log(await response.json())
})