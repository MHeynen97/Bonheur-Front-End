import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";

function AuthContextProvider({ children }) {
    const [authState, setAuthState] = useState({
        isAuth: false,
        user: null,
        status: 'pending',
    })
    const navigate = useNavigate();

    function login(){
        setAuthState({
            isAuth: true,
            user: 'test',
            status: 'logged in',
        });
        navigate('/Edit')
    }

    function logout(){
        setAuthState({
            isAuth: false,
            user: null,
            status: 'pending',
        });
        navigate('/')
    }

    const data = {
        isAuth: authState.isAuth,
        ...authState,
        login: login,
        logout: logout,
    };

    useEffect(() => {
        // check of er nog een token in Local Storage staat
        // ZO JA: haal dan de nieuwe data op en zet deze in de state:
        setAuthState({
            user: {
                username: 'Piet',
                email: 'pieter@gmail.com',
                id: 23,
            },
            status: 'done',
        });

        // ZO NEE:
        setAuthState({
            user: null,
            status: 'done',
        });
    }, []);

    return (
        <AuthContext.Provider value={data}>
            {authState.status === 'pending'
                ? <p>Loading...</p>
                : children
            }
        </AuthContext.Provider>
    );
}

export default AuthContextProvider;