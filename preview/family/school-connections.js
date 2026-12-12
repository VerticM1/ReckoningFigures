export async function schoolConnections(user){
 const data={action:"schools"};
 if(!user?.emailVerified)throw Error('Sign in and verify your email first.');
 const controller=new AbortController();let timer;
 try{
 const operation=(async()=>{const token=await user.getIdToken();const response=await fetch('https://us-central1-reckoningfigures-bbdae.cloudfunctions.net/familyBilling',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({data})});
 const body=await response.json();if(!response.ok||body.error)throw Error(body.error?.status==='INTERNAL'?'School connections could not be loaded. Please contact support@reckoningfigures.com.':body.error?.message||'Could not load schools.');return body.result;})();
 return await Promise.race([operation,new Promise((_,reject)=>{timer=setTimeout(()=>{reject(Error('Loading schools is taking too long. Please try again.'));controller.abort();},25000);})]);
 }catch(e){if(e instanceof TypeError)throw Error('Could not load schools. Check your connection and try again.');throw e;}finally{clearTimeout(timer);}

}
