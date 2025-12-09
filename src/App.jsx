import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./counterSlice";

export default function App() {
  const count = useSelector((state) => state.counter.value);
  const disPatch = useDispatch();

  return (
    <div className="App">
      {count}
      <button onClick={() => disPatch(increment())}>increment</button>
      <button onClick={() => disPatch(decrement())}>decrement</button>
      <button onClick={() => disPatch(reset())}>reset</button>
    </div>
  );
}
