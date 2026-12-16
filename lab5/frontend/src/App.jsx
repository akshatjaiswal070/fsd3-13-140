import Booklist from "./component/Booklist";
import MyButton from "./component/MyButton";
import ProductList from "./component/ProductList";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
        {/* List of Books */}
      </h2>

      {/* <Booklist /> */}

      <div className="flex justify-center mt-6">
        {/* <MyButton /> */}
        <ProductList />
      </div>
    </div>
  );
}

export default App;