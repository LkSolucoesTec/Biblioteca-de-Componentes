// Importações necessárias do SDK do Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Importa a função do Firestore

// Sua configuração do app da web do Firebase que você forneceu
const firebaseConfig = {
  apiKey: "AIzaSyA-17XfEKDJuBgsApw_hc2A0FPl4u_0How",
  authDomain: "biblioteca-de-componentes.firebaseapp.com",
  projectId: "biblioteca-de-componentes",
  storageBucket: "biblioteca-de-componentes.firebasestorage.app",
  messagingSenderId: "626562014255",
  appId: "1:626562014255:web:be7b903943d91c2f957ada"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Inicializa o Firestore e o exporta para que possamos usá-lo em outros arquivos
export const db = getFirestore(app);