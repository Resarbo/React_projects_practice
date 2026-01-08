type Props = {
  onClick: () => void;
};

function ButtonAdd({ onClick }: Props) {
  return (
    <button onClick={onClick} type="button" className="btn btn-primary">
      Agregar
    </button>
  );
}

export default ButtonAdd;
