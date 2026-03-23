import styles from './Card.module.css';

function Card({ nome, tipo, imagem }) {
    return (
        <div className={styles.card}>
            <img className={styles['card-image']} src={imagem} alt={nome} />
            <h2 className={styles['card-title']}>{nome}</h2>
            <p className={styles['card-text']}>{tipo}</p>
        </div>
    );
}

export default Card;
