import { toolKit } from './data';
import ToolDisplay from './components/ToolDisplay';
import ToolButtons from './components/ToolButtons';
import ImageDisplay from './components/ImageDisplay';
import ToolInputs from './components/ToolInputs';
import { useState } from 'react';
import './App.css'

function App() {

  const [index, setIndex] = useState(0);
  const [showImage, setShowImage] = useState(true);
  const [newTool, setNewTool] = useState("");
  const [tool, setTool] = useState(toolKit);

  function handleNextClick() {
    if (index + 1 < tool.length) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  function handlePreviousClick() {
    if (index - 1 >= 0) {
      setIndex(index - 1);
    } else {
      setIndex(tool.length - 1);
    }
  }

  function handleClick() {
    setShowImage(!showImage);
  }

  function handleToolAdition(event: React.ChangeEvent<HTMLInputElement>) {
    setNewTool(event.target.value);
  }

  function handleAddClick() {
    if (newTool.trim() === "") return;
    setTool([...tool, newTool]);
    setNewTool('');
  }
  return (
    <>
      <h1 className="app-title">Caixa de ferramentas de uma Pessoa Desenvolvedora</h1>
      <div className="app-container">
        <div className="content-box">
          <ToolDisplay currentTool={tool[index]} />
          <ToolInputs
            onAdition={handleToolAdition}
            onAddingClick={handleAddClick}
            addingTool={newTool}
          />
          <ToolButtons
            onPrevious={handlePreviousClick}
            onNext={handleNextClick}
            onImageClick={handleClick}
          />
          <ImageDisplay imageState={showImage} />
        </div>
      </div>
    </>

  );
}

export default App
