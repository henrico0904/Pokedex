import styles from './Header.module.css';

function Header() {
    return (
        <>
            <header className={styles.header}>
                <h1 className={styles['card-title']}>Time de Kanto</h1>
            </header>
        </>
    );
}

export default Header;
