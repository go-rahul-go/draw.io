interface Authstate {
    isSignedIn: boolean,
    username: string | null,
    userID: string | null
}


type AuthContext = {
    isSignedIn: boolean,
    username: string | null,
    userID: string | null,
    refresAuth: () => Promise<boolean>,
    signIn: () => Promise<boolean>,
   signOut: () => Promise<boolean>
}