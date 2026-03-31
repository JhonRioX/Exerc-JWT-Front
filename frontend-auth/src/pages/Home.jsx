import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import "../styles/global.css";

const API = import.meta.env.VITE_API_URL;

export default function Home() {
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    const entrar = async () => {
        try {
            const res = await axios.post(`${API}/login`, { login, senha });

            // SALVA TOKEN
            localStorage.setItem("token", res.data.token);

            alert("Login realizado com sucesso!");

            // REDIRECIONA
            navigate("/adm");
        } catch (err) {
            alert(err.response?.data?.error || "Erro no login");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>Colégio SENAI</h1>

            <p>Faça login para acessar a área administrativa</p>

            <input placeholder="Login" onChange={e => setLogin(e.target.value)}/><br/>

            <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)}/><br/>

            <button onClick={entrar}>Entrar</button>
        </div>
    );
}