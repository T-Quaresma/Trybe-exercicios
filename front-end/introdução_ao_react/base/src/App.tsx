import { toolKit } from './data';
import ToolDisplay from './components/ToolDisplay';
import ToolButtons from './components/ToolButtons';
import ImageDisplay from './components/ImageDisplay';
import { useState } from 'react';
import './App.css'

function App() {

  const [index, setIndex] = useState(0);
  const [showImage, setShowImage] = useState(true);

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

  function handleClick() {
    setShowImage(!showImage);
  }

  return (
    <>
      <h1 className="app-title">Caixa de ferramentas de uma Pessoa Desenvolvedora</h1>
      <div className="app-container">
        <div className="content-box">
          <ToolDisplay currentTool={toolKit[index]} />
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
