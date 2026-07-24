import{test, expect,} from '@playwright/test';
test.describe('Automation Exercise',()=>{
/*test('this is a new test', async({page})=>{

    await page.goto('https://google.com');
  await page.locator("//textarea[@name='q' and @role='combobox']").fill('playwright');
 
  await page.locator('//div[@jsname="IVmF1e"]').nth(0).click();
   await page.waitForTimeout(4000);
})*/

test('this is register page', async({page}, testinfo)=>{
await test.step('Navigate to url "http://automationexercise.com"', async()=>
{
   await page.goto('http://automationexercise.com');
  // await page.waitForTimeout(6000);
});
await test.step(' Verify that home page is visible successfully', async()=>{
       const logo= await page.locator('//img[@alt="Website for automation practice"]')
       await page.screenshot({path: "download/abc.png"});
       await testinfo.attach('homepage',{
      path :"download/abc.png" ,
         contentType : "image/png",
    
} )

      await  expect(logo).toBeVisible();
  });
  await test.step(' Click on "Signup / Login button" ', async()=>{
  
     await page.locator("//a[@href='/login']").click();
  });
  await test.step('Verify "New User Signup!" is visible', async()=>{
    
    const  signupText= await page.locator("//div[@class='signup-form'][.//h2[normalize-space()='New User Signup!']]").innerText();
   //await  expect(signupText).toEqual('New User Signup!');
    await expect(signupText).toBeTruthy();
    await expect(signupText).toContain('Signup!')
  });
  await test.step('Enter name and email address', async()=>{
    await page.locator('//input[@placeholder="Name" and @data-qa="signup-name"]').fill('tajniha123');
    await page.locator('//input[@data-qa="signup-email"]').fill('tajniha98@gmail.com')
   // await page.pause();
    await page.waitForTimeout(2000);
    
  });
  await test.step('Click "Signup |button"', async({})=>{
  
    await page.locator('//button[@data-qa="signup-button"]').click();
           await testinfo.attach('abc',{
      body : await page.screenshot() ,
         contentType : "image/png",
    
} )


  });
  await test.step('Verify that "ENTER ACCOUNT INFORMATION" is visible', async({})=>{

    const accountInfo= await page.locator('//h2/b[normalize-space()="Enter Account Information"]').innerText();
    await expect(accountInfo).toEqual('ENTER ACCOUNT INFORMATION');
  
    
  });
  await test.step(' Fill details: Title, Name, Email, Password, Date of birth', async({})=>{
  
    //await page.locator('//input[@type="radio"]]').click();
    await page.locator('//input[@id="id_gender2"]').click();
    await page.locator('//input[@type="password" and @data-qa="password" and @id="password"]').fill('Taj@1234'); 
  await page.locator('//select[@id="days"]').selectOption({value : "4"});
   await page.locator('//select[@id="months"]').selectOption({index : 3});
   await page.locator('//select[@id="years"]').selectOption({label : "1990"});
     await page.waitForTimeout(2000);

  });
  await test.step(' Select checkbox "Sign up for our newsletter!"', async({})=>{
  
    // await page.locator("//input[@id='newsletter']").click();
    //expect(page.locator("//input[@id='newsletter']")).toBeChecked();
    
  //  await page.waitForTimeout(2000);
  });
await test.step(' Select checkbox "Receive special offers from our partners!"', async({})=>{

  //await page.locator("//input[@type='checkbox' and @id='optin']").click();
  //   expect(page.locator("//input[@type='checkbox' and @id='optin']")).toBeChecked();
    
  });
await test.step('Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number', async({})=>{
  await page.mouse.wheel(0, 7000);
  //await page.waitForTimeout(2000);
  
  await page.locator('//input[@id="first_name"]').fill('Taj Niha'); 
  await page.locator('//input[@id="last_name"]').fill('Shaik'); 
  await page.locator('//input[@id="company"]').fill('ABC Corp'); 
  await page.locator('//input[@id="address1"]').fill('123 Main St'); 
   await page.locator('//input[@id="address2"]').fill('Apt 4B'); 
   await page.locator('//select[@id="country"]').selectOption({label : "United States"}); 
   await page.locator('//input[@id="state"]').fill('California'); 
  await page.locator('//input[@id="city"]').fill('Los Angeles'); 
  await page.locator('//input[@id="zipcode"]').fill('90210'); 
  await page.locator('//input[@id="mobile_number"]').fill('555-1234'); 
    
  });
await test.step('Click "Create Account button"', async({})=>{
  await page.locator('//button[@data-qa="create-account"]').click();
    
  });
await test.step(' Verify that "ACCOUNT CREATED!" is visible', async({})=>{
  await page.waitForTimeout(2000);
  const accreate= await page.locator('//b[text()="Account Created!"]')
  await expect(accreate).toBeVisible();
    
  });
await test.step(' Click "Continue button"', async({})=>{
  await page.locator('//a[@data-qa="continue-button"]').click();
    
  });
await test.step('  Verify that "Logged in as username is visible"', async({})=>{
  // await page.locator('//a[contains(.,"Logged in as")]/b').allTextContents().then((text)=>{})
  const loggedInText= await page.locator('//a[contains(.,"Logged in as")]/b').innerText();
  await expect(loggedInText).toBeTruthy();

  });
await test.step(' Click "Delete Account button"', async({})=>{
  await page.locator('//a[contains(.,"Delete Account")]').click();
    
  });
await test.step(' Verify that "ACCOUNT DELETED! is visible and click "Continue" button"', async({})=>{
  const acdel=await page.locator('//b[text()="Account Deleted!"]')
  await expect(acdel).toBeVisible();
  await page.locator('//a[@data-qa="continue-button"]').click();

await testinfo.attach('abc',{
    path : "token.json",
    contentType : "application/json",
    
} )


  

    
  });


})

});
