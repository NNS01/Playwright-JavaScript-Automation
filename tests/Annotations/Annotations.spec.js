const{test, expect} =require('@playwright/test');

test("Test-1 Only", async ()=>{
    console.log("Test -1 Only Annotation")
})

test.skip("Test-2 skip", async ()=>{
    console.log("Test -1 skip Annotation")
})

test.fixme("Test-3 fixme", async ()=>{
    console.log("Test -1 fixme Annotation")
})

test.fail("Test-4 fail", async () => {
  console.log("Test -1 fail Annotation");
   expect(1).toBe(2);
});
