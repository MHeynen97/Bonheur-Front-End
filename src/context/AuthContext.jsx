import {createContext, useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import isTokenValid from "../helper/isTokenValid.js";
import getPageElements from "../helper/getPageElements.js";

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
        if (token) {
            const decodedToken = jwtDecode(token);
            console.log(decodedToken);

            //Check op geldigheid token
            if (isTokenValid(decodedToken)) {
                getPageElements(token);
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setAuthState({
                    isAuth: true,
                    user: {
                        email: decodedToken.email,
                        roles: decodedToken.role,
                    },
                    status: 'done',
                })
            }
            else
            {
              setAuthState({
                  ...authState,
                  status: 'done',
              })
            }
        }
        else{
            {
                setAuthState({
                    ...authState,
                    status: 'done',
                })
            }
        }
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
            status: 'done',
        });
        navigate('/Edit')
    }

    function logout(){
        localStorage.removeItem('accessToken');
        console.log("logout");
        setAuthState({
            isAuth: false,
            user: null,
            status: 'done',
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