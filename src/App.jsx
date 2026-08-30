import React from 'react';
import './App.css';
import axios from "axios";

function App() {

  const requisicaoAPI = async () =>{
    const respostaAPI = await axios.get("https://overfast-api.tekrop.fr/heroes");

    console.log(respostaAPI.data);
  }

  requisicaoAPI();

}

export default App;
