import './App.css';
import Evento from './components/Evento';
import Form from './components/Form';
/* import HelloWorld from './components/HelloWorld';
import SayMayName from './components/SayMyName';
import Pessoa from './components/Pessoa';
import Frase from './components/Frase';
import List from './components/List'; */

function App() {

  const nome = "Maria"

  return (
    <div className='App'>
      <h1>Testando Eventos</h1>
      <Evento numero="1" />
      <Evento numero="2" />
      <Form />

      {/* <h1>Testando CSS</h1>
      <Frase />
      <Frase />
      <SayMayName nome="João Guilherme" /> Usando Props
      <SayMayName nome="Letícia" />
      <SayMayName nome={nome} /> Pegando via variável

      Props referente a 'Pessoa'
      <Pessoa 
        nome="Rodrigo" 
        idade="20" 
        profissao="Dev" 
        foto="https//via.plaeholder.com/150" 
      />
      <List /> */}
    </div>
  );
}

export default App;
