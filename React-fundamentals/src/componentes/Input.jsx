export default function Input(props) {
  return (
    <div>
      <input
        type="text"
        placeholder="Busca tu película favorita"
        onChange={props.onChange}
      />
      <button onClick={props.onClick}>Buscar</button>
    </div>
  );
}
