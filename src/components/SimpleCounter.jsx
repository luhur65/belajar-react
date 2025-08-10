import { useState } from "react";
import ButtonAction from "./ButtonAction";

export default function SimpleCounter() {
  const [counter, setCounter] = useState(0);

  // Untuk menambah counter
  function Tambah() {
    setCounter(counter + 1);
  }

  // Untuk mengurangi counter
  function Kurang() {
    setCounter(counter - 1);
  }

  // Untuk reset counter ke 0
  function Reset() {
    setCounter(0);
  }

  return (
    <>
      <div id="simplecounter">
        <ButtonAction handle={Kurang} text="-" />
        <span>{counter}</span>
        <ButtonAction handle={Tambah} text="+" />
      </div>
      <ButtonAction handle={Reset} text="Reset!" />
    </>
  );
}