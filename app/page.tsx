import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import { Suspense } from "react";

export default function Page() {
  
  

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>welcome to townhall :P</h1>
        
        <Suspense fallback={<p>loading...</p>}>
          <CheckLogin />
        </Suspense>
      </main>
    </div>
  );
}

async function CheckLogin(){
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {data, error} = await supabase.auth.getUser();

  /*Later this SHOULD BE CHANGED TO THROW NEW ERROR. i have it set as console.warn so i can actually login... 
  or yk maybe throw new error is inappropriate consider that someone going on the website for the first time
  wouldn't be able to do anything if the auth session is missing*/

  if(error) {console.warn(error.message)}

  if(!data.user) return (<p>not logged in</p>)

  return(
    <p>Logged in as {data.user.email}</p>
  )
}