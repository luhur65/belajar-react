export default function ButtonAction({ handle, text }) {
  return (<button onClick={handle}>{text}</button>);
}