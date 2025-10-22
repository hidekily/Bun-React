import { GoogleLogin } from "@react-oauth/google";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";


const GoogleAuth = () =>{
    const [isLight, setIsLight] = useState(true)
    const [user, setUser] = useState(null)

    useEffect(() => {
        const theme = isLight ? "light" : "dark";
        document.body.setAttribute('data-theme', theme)
    }, [isLight]);

    return(
        <>
            <div className="googleAuth-container">
                <div className="googleAuth-box">
                    <div className="sep1">
                        <a className="objects1" data-theme='light' onClick={() => setIsLight(!isLight)}></a>
                        <a className="objects2" data-theme='light'></a>
                        <a className="objects3" data-theme='light'></a>
                    </div>
                    <div className="sep2">
                        <div className="authinfo-box">
                            <div className="secondAuthBox-box">
                                <div className="infos1">
                                    <h1>{user?.name || "nome"}</h1>
                                    <h1>TESTE</h1>
                                </div>
                                <div className="infos2">
                                    <GoogleLogin
                                        onSuccess={(response) =>{
                                            const decoded = jwtDecode(response.credential as string);
                                            setUser(decoded)
                                        }}
                                        onError={() => console.log("deu errado")}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default GoogleAuth