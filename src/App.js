import BookCreate from './components/BookCreate';
import BookEdit from './components/BookEdit';
import BookList from './components/BookList';
import {useState} from 'react';
import BookShow from './components/BookShow';

function App() {
    const [books, setBooks] = useState([]);

    const editBookById = (id, newTitle) => {
        const updatedBooks = books.map((book) => {
            if(book.id === id){
                return {...book, title : newTitle};
            }
            return book;
        });
        setBooks(updatedBooks);
    };

    const deleteBookById = (id) => {
        const updatedBooks = books.filter ((book) => {
            return book.id !== id;
        });
        setBooks(updatedBooks);
    };
    const CreateBook = (title) => {
        const updatedBook = [...books,{id:Math.round(Math.random() * 9999),title}];
        setBooks(updatedBook);
       // console.log('Creating book with title:', title);
    };



  return (
    <div className = "app">
      <h1>My Book List</h1>
      <BookList onEdit={editBookById} books={books}  onDelete={deleteBookById}/>
      <BookCreate onCreate={CreateBook} />
    </div>
  );
}

export default App;
