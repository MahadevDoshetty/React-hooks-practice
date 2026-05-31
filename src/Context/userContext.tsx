import React, { createContext, useState, type ReactNode } from 'react'
type User = { // State Variable type
    name: String,
    age: Number
}
type Users = {  // Context type
    user: Object,
    setUser: React.Dispatch<React.SetStateAction<User>> // You cannot directly give Object as type, you have to specify 
}
export const newContext = createContext<Users | null>(null)
type prop = {
    children: ReactNode
}
const userContext = ({ children }: prop) => {
    const [user, setUser] = useState<User>({
        name: "",
        age: 0
    })
    return (
        <newContext.Provider value={{ user, setUser }} >
            {children}
        </newContext.Provider>
    )
}

export default userContext