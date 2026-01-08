import Card, { CardBody } from "./components/Card";
import List from "./components/List";
import Button from "./components/Button";
import ButtonAdd from "./components/ButtonAdd";
import ButtonDelete from "./components/ButtonDelete";
import { useState } from "react";

function app() {
  // const list: string[] = ["Goku", "Vegeta", "Trunks", "Piccolo"];
  const handleSelect = (elemento: string) => {
    console.log("imprimiendo", elemento);
  };

  const [isLoading, setIsLoading] = useState(true);
  const handleClick = () => setIsLoading(!isLoading);

  const [listItems, setListItems] = useState<string[]>([
    "Goku",
    "Vegeta",
    "Trunks",
    "Piccolo",
  ]);
  const handleAdd = () => {
    setListItems([...listItems, "Miniom"]);
  };

  const handleDelete = () => {
    setListItems(listItems.slice(0, -1));
  };

  return (
    <Card>
      <CardBody title="Hola Mundo" text="Este es el texto" />
      <ButtonAdd onClick={handleAdd} />
      <ButtonDelete onClick={handleDelete} />
      {listItems.length !== 0 ? (
        <List data={listItems} onSelect={handleSelect} />
      ) : (
        "No hay elementos para mostrar"
      )}
      <Button onClick={handleClick} isLoading={isLoading}>
        {isLoading ? "Hola Mundo" : "Cargando..."}
      </Button>
    </Card>
  );
}

export default app;
