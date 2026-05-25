import { formatarPreco } from "../utils/formatacao";
import styles from "./card.module.css";

type JogoProps = {
    jogoID: number;
    nome: string;
    preco: number;
    img: string;
    onDelete: (jogoId: number) => void;
    estaLogado: boolean;
}

const Card = ( {jogoID, nome, preco, img, onDelete, estaLogado}: JogoProps) => {
  return (
    <>
    <div className="card" id = {styles.card_jogo}>
        <img id = {styles.card_img} src="{img}" alt="{nome}" />
        <div id = {styles.card_texto}>
            <h4 className="title">{nome}</h4>
            <p className="p">{formatarPreco(preco)}</p>
        </div>

    </div>
    </>
  );
};

export default Card;
