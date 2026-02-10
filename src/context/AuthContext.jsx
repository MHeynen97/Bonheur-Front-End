import {createContext, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {jwtDecode} from "jwt-decode";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext({});

function AuthContextProvider({ children }) {
    const [authState, setAuthState] = useState({
        isAuth: false,
        user: null,
        status: 'pending',
    })

    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        if(token) {
            const decodedToken = jwtDecode(token);
            console.log(decodedToken);
        }
        // check of er nog een token in Local Storage staat
        // ZO JA: haal dan de nieuwe data op en zet deze in de state:
        // eslint-disable-next-line react-hooks/set-state-in-effect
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

    const navigate = useNavigate();

    function login(userDetails) {
        localStorage.setItem('accessToken', userDetails.token );
        setAuthState({
            isAuth: true,
            user: {
                email: userDetails.user.email,
                roles: userDetails.user.roles,
            },
            status: 'logged in',
        });
        navigate('/Edit')
    }

    function logout(){
        localStorage.removeItem('accessToken');
        console.log("logout");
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