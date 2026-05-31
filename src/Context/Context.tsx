import React, { createContext, useState } from 'react'

export const counterContext = createContext<ContextType | null>(null);

type prop = {
    children: React.ReactNode
}
export type ContextType = {
    num: number;
    setNum: React.Dispatch<React.SetStateAction<number>>;
};
export const NumberContext = ({ children }: prop) => {
    const [num, setNum] = useState(10)
    return (
        <counterContext.Provider value={{ num, setNum }} >
            {children}
        </counterContext.Provider>
    )
}
export default NumberContext;