'use server'
import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"

import { AuthState } from "@/types/authState"
import { redirect } from "next/navigation"

export async function login(previousState: AuthState, formData: FormData): Promise<AuthState> {
    const email = formData.get("email")
    const password = formData.get("password")

    if(typeof email != "string") {return {message: "failed, email was not a string"}}
    if(typeof password != "string") {return {message: "failed password was not a string"}}

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    })

    if(error) {return {message: error.message};}
    
    redirect("/")
}

export async function logout(){
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {error} = await supabase.auth.signOut()

    if (error) {throw new Error(error.message)}
}