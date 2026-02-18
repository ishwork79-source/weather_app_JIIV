import './App.css';
// import Loading from './components/loading/loading';
import Navbar from './components/navbar/navbar';
import SearchBar from './components/searchbar/searchbar';
import Weather from './components/weather/weather';
import Footer from './components/footer/footer';

function App() {
  return (
    <div className="App">
      {/* <Loading /> */}
      <Navbar />
      <SearchBar />
      <Weather />
      <Footer />
    </div>
  );
}

export default App;
