import './App.css'
import { useState } from 'react'
import { books } from './data'
import Header from './components/Header';
import Book from './components/Book';
import Buttons from './components/Buttons';
import ListSelector from './components/ListSelector';
import BookList from './components/BookList';
import type { BookProps } from './types/BookTypes';
function App() {

  //Use states

  // pegando o primeiro livro da lista
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentBook = books[currentIndex];
  // lista de desejos
  const [wishList, setWishList] = useState<BookProps[]>([])
  const isWish = wishList.some(books => books.title === currentBook.title)
  // lista de favoritos
  const [favoriteList, setfavoriteList] = useState<BookProps[]>([])
  const isFavorite = favoriteList.some(books => books.title === currentBook.title)
  //lista de lendo
  const [readingList, setReadingList] = useState<BookProps[]>([])
  const isReading = readingList.some(books => books.title === currentBook.title)
  // lista de lidos
  const [doneReadingList, setDoneReadingList] = useState<BookProps[]>([])
  const isDone = doneReadingList.some(books => books.title === currentBook.title)
  // renderizar a lista desejada
  const [activeList, setActiveList] = useState(0);

  //botões de acessar livros da lista principal

  // botão de passar para o proximo livro da lista
  function handleNextClick() {
    if (currentIndex + 1 < books.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  }
  // botão de passar para o livro anterior da lista
  function handlePreviousClick() {
    if (currentIndex - 1 >= 0) {
      setCurrentIndex(currentIndex - 1)
    } else {
      setCurrentIndex(books.length - 1)
    }
  }

  //botões para adicionar os livros as listas secundarias

  // botão de adicionar a lista de desejo
  function handleAddToWishOnCLick() {
    if (!isWish) {
      setWishList([...wishList, currentBook])
    }
  }
  // botão de adicionar a lista de favoritos
  function handleAddToFavoritesOnCLick() {
    if (!isFavorite) {
      setfavoriteList([...favoriteList, currentBook])
    }
  }
  // botão de adicionar aos sendo lidos
  function handleAddToReadingOnClick() {
    if (!isReading) {
      setReadingList([...readingList, currentBook])
    }
  }
  // botão de adicionar os lidos
  function handleAddToDoneReadingOnCLick() {
    setDoneReadingList([...doneReadingList, currentBook])
  }

  //Exibição de listas secundarias

  // botão para exibir lista de favoritos
  function handleDisplayFavorites() {
    setActiveList(1)
  }
  // botão para exibir lista de WishList
  function handleDisplayWishList() {
    setActiveList(0)
  }
  // botão para exibir lista de lidos
  function handleDisplayRead() {
    setActiveList(3)
  }
  // botão para exibir lista de sendo lidos
  function handleDisplayReading() {
    setActiveList(2)
  }

  return (
    <>
      <Header />
      <Book
        wishClass={isWish}
        bookInfo={currentBook}
        favoriteClass={isFavorite}
        readingClass={isReading}
        doneReadingClass={isDone}
      />
      <Buttons
        onNext={handleNextClick}
        onPrevious={handlePreviousClick}
        onAddToWish={handleAddToWishOnCLick}
        onAddToFavorites={handleAddToFavoritesOnCLick}
        onAddToReading={handleAddToReadingOnClick}
        onAddToDoneReading={handleAddToDoneReadingOnCLick}
      />
      {activeList === 0 && <BookList title='WishList' books={wishList} />}
      {activeList === 1 && <BookList title='Favorites' books={favoriteList} />}
      {activeList === 2 && <BookList title='Reading' books={readingList} />}
      {activeList === 3 && <BookList title='Completed' books={doneReadingList} />}

      <ListSelector
        onChangeToFavorites={handleDisplayFavorites}
        onChangeToRead={handleDisplayRead}
        onChangeToReading={handleDisplayReading}
        onChangeToWish={handleDisplayWishList}
      />
    </>
  )
}

export default App
