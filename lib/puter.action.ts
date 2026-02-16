import puter from "@heyputer/puter.js";

export const putersignin = async () => await puter.auth.signIn();

export const putersignout = () => puter.auth.signOut();

export const getcurrentuser = async ()=>{
    try{
        return await puter.auth.getUser();
    }
    catch{
        return null;
    }
}