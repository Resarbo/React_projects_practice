type Props = {
  onClick: () => void;
};

function ButtonDelete({ onClick }: Props) {
  return (
    <button onClick={onClick} type="button" className="btn btn-primary">
      Eliminar
    </button>
  );
}

export default ButtonDelete;
