import { toolKit } from './data';
import ToolDisplay from './components/ToolDisplay';
import ToolButtons from './components/ToolButtons';
import { useState } from 'react';
import './App.css'

function App() {

  const [index, setIndex] = useState(0);

  function handleNextClick() {
    if (index + 1 < toolKit.length) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function handlePreviousClick() {
    if (index - 1 >= 0) {
      setIndex(index - 1);
    } else {
      setIndex(setIndex.length - 1);
    }
  }

  return (
    <>

      <h1>Caixa de ferramentas de uma Pessoa Desenvolvedora</h1>
      <ToolDisplay currentTool={toolKit[index]} />
      <ToolButtons onPrevious={handlePreviousClick} onNext={handleNextClick} />

    </>
  );
}

export default App
