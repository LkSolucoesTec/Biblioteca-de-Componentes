import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA-17XfEKDJuBgsApw_hc2A0FPl4u_0How",
  authDomain: "biblioteca-de-componentes.firebaseapp.com",
  projectId: "biblioteca-de-componentes",
  storageBucket: "biblioteca-de-componentes.firebasestorage.app",
  messagingSenderId: "626562014255",
  appId: "1:626562014255:web:be7b903943d91c2f957ada"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Componente para a Animação de Loading
const LoadingAnimation = () => (
  <div className="loading-container">
    <div className="loading-balls">
      <div className="ball"></div>
      <div className="ball"></div>
      <div className="ball"></div>
    </div>
    <div className="loading-shadows">
      <div className="shadow"></div>
      <div className="shadow"></div>
      <div className="shadow"></div>
    </div>
  </div>
);

function App() {
  const [componentsList, setComponentsList] = useState([]);
  const [title, setTitle] = useState('Meu Novo Componente');
  const [htmlCode, setHtmlCode] = useState('<!-- Escreva seu HTML aqui -->');
  const [cssCode, setCssCode] = useState('/* Escreva seu CSS aqui */');
  const [jsCode, setJsCode] = useState('// Escreva seu JavaScript aqui');
  const [srcDoc, setSrcDoc] = useState('');
  const [currentId, setCurrentId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState('');
  
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);

  const canvasRef = useRef(null);
  const componentsCollectionRef = collection(db, "components");

  const showNotification = (message) => { /* ...código sem alterações... */
    setNotification(message);
    setTimeout(() => { setNotification(''); }, 2000);
  };

  const handleSaveOrUpdateComponent = async () => { /* ...código sem alterações... */
    if (!title) { return; }
    const componentData = { title, htmlCode, cssCode, jsCode, updatedAt: new Date() };
    try {
      if (currentId) {
        const componentDoc = doc(db, "components", currentId);
        await updateDoc(componentDoc, componentData);
        showNotification("Componente atualizado!");
      } else {
        await addDoc(componentsCollectionRef, { ...componentData, createdAt: new Date() });
        showNotification("Componente salvo!");
      }
      fetchComponents();
    } catch (error) { console.error("Erro: ", error); }
  };
  
  const fetchComponents = async () => { /* ...código sem alterações... */
    setIsLoading(true);
    try {
      const data = await getDocs(componentsCollectionRef);
      setComponentsList(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (error) { console.error("Erro:", error); }
    setIsLoading(false);
  };

  const handleLoadComponent = (component) => { /* ...código sem alterações... */
    setCurrentId(component.id);
    setTitle(component.title);
    setHtmlCode(component.htmlCode);
    setCssCode(component.cssCode);
    setJsCode(component.jsCode);
  };

  const handleDeleteComponent = async (id) => { /* ...código sem alterações... */
    const componentDoc = doc(db, "components", id);
    try {
      await deleteDoc(componentDoc);
      if (id === currentId) { handleNewComponent(); }
      fetchComponents();
      showNotification("Componente deletado.");
    } catch (error) { console.error("Erro:", error); }
  };

  const handleNewComponent = () => { /* ...código sem alterações... */
    setCurrentId(null);
    setTitle('Meu Novo Componente');
    setHtmlCode('<!-- Escreva seu HTML aqui -->');
    setCssCode('/* Escreva seu CSS aqui */');
    setJsCode('// Escreva seu JavaScript aqui');
  };

  useEffect(() => {
    setIsPreviewLoading(true);
    const timeout = setTimeout(() => {
      // Atualiza o srcDoc para ter um fundo transparente e texto escuro (para contraste)
      setSrcDoc(
        `<html>
          <head>
            <style>
              body { 
                background-color: transparent;
                color: #222; /* Cor de texto padrão para o preview */
              }
              ${cssCode}
            </style>
          </head>
          <body>
            ${htmlCode}
            <script>${jsCode}</script>
          </body>
        </html>`
      );
      setIsPreviewLoading(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, [htmlCode, cssCode, jsCode]);

  useEffect(() => { /* ...código sem alterações... */
    fetchComponents();
  }, []);

  useEffect(() => { /* ...código sem alterações... */
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let columns = Math.floor(width / 16);
    let rainDrops = Array(columns).fill(1);
    const alphabet = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const fontSize = 16;
    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#00BFFF';
      ctx.font = fontSize + 'px monospace';
      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
        if (rainDrops[i] * fontSize > height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };
    const intervalId = setInterval(draw, 55);
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      rainDrops = Array(columns).fill(1);
    }
    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="font-sans" style={{ fontFamily: '"Poppins", sans-serif' }}>
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-[-1]"></canvas>
      
      <div className="flex h-screen relative z-10 text-white">
        {notification && ( <div className="absolute top-4 right-4 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg z-20 animate-pulse">{notification}</div> )}

        <aside className="w-64 p-4 flex flex-col overflow-y-auto sidebar-glass">
          <div className="btn-container btn-green mb-4" style={{width: '100%'}}>
            <button onClick={handleNewComponent} className="btn-glass"> + Novo Componente</button>
          </div>
          <h2 className="text-xl font-bold mb-4 text-[#00BFFF] [text-shadow:_0_0_5px_rgba(0,191,255,0.7)]">Meus Componentes</h2>
          <div className="flex-grow">
            {isLoading ? ( <p className="text-gray-400">Carregando...</p> ) : (
              <ul>
                {componentsList.map((component) => (
                  <li key={component.id} className={`mb-2 flex justify-between items-center p-2 rounded-md transition-colors text-gray-200 ${ currentId === component.id ? 'bg-blue-600/50' : 'hover:bg-blue-500/20' }`}>
                    <span className="cursor-pointer flex-grow truncate" onClick={() => handleLoadComponent(component)}>{component.title}</span>
                    <button onClick={() => handleDeleteComponent(component.id)} className="ml-2 text-gray-400 hover:text-red-500 font-bold" title="Deletar componente">X</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* MAIOR TRANSPARÊNCIA NO PAINEL PRINCIPAL */}
        <main className="flex-1 flex flex-col bg-gray-800/20 backdrop-blur-sm">
          <div className="flex items-center justify-between p-2 bg-transparent border-b-2 border-gray-700/50">
            <input type="text" value={title} onChange={(e) => setTitle(e.e.target.value)} placeholder="Dê um título ao componente" className="bg-gray-700/80 text-white p-2 rounded-md border border-gray-600 w-1/3"/>
            <div className="btn-container btn-blue" style={{width: '180px'}}>
              <button onClick={handleSaveOrUpdateComponent} className="btn-glass">Salvar</button>
            </div>
          </div>
          
          {/* PAINEL DE PREVIEW COM EFEITO GLASS */}
          <div className="flex-1 m-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 overflow-hidden">
            {isPreviewLoading ? (
              <LoadingAnimation />
            ) : (
              <iframe srcDoc={srcDoc} title="output" sandbox="allow-scripts" width="100%" height="100%" className="bg-transparent"/>
            )}
          </div>
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-transparent">
            <div className="editor-card p-4">
              <h2 className="text-lg font-bold mb-2 text-white/90">HTML</h2>
              <textarea value={htmlCode} onChange={(e) => setHtmlCode(e.target.value)} className="flex-grow bg-transparent text-white/90 focus:outline-none resize-none" spellCheck="false" />
            </div>
            <div className="editor-card p-4">
              <h2 className="text-lg font-bold mb-2 text-white/90">CSS</h2>
              <textarea value={cssCode} onChange={(e) => setCssCode(e.target.value)} className="flex-grow bg-transparent text-white/90 focus:outline-none resize-none" spellCheck="false" />
            </div>
            <div className="editor-card p-4">
              <h2 className="text-lg font-bold mb-2 text-white/90">JavaScript</h2>
              <textarea value={jsCode} onChange={(e) => setJsCode(e.target.value)} className="flex-grow bg-transparent text-white/90 focus:outline-none resize-none" spellCheck="false" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

