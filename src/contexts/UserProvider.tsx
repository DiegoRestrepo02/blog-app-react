import { useState } from "react";
import { UserContext } from "./UserContext";

// Agregue el ": { children: React.ReactNode }" para que no me salga error
export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState({
        logged: false,
        name: "",
        email: ""
    });

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
};