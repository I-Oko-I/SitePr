import { Provider } from 'react-redux';
import './App.css';
import CMain from './ToDoLst/CMain';
import { store } from './ToDoLst/Store';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <CMain></CMain>
      </Provider>
    </div>
  );
}

export default App;
