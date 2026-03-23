import Card from './components/Card';
import Header from './components/Header.jsx';
import './App.css';

function App() {
    const pokemons = [
        {
            id: 1,
            nome: 'Charizard',
            tipo: 'Fogo',
            imagem: '/charizard.gif',
        },
        {
            id: 2,
            nome: 'Gengar',
            tipo: 'Fantasma',
            imagem: '/gengargif.gif',
        },
        {
            id: 3,
            nome: 'Cyther',
            tipo: 'Grama',
            imagem: '/cyther.gif',
        },
        {
            id: 4,
            nome: 'Gyrados',
            tipo: 'Agua',
            imagem: '/gyrados.webp',
        },
        {
            id: 5,
            nome: 'Dragonite',
            tipo: 'Dragão',
            imagem: '/dragonite.gif',
        },
        {
            id: 6,
            nome: 'Mew',
            tipo: 'Psiquico',
            imagem: '/mew.gif',
        },
    ];

    return (
        <>
            <Header />
            <div className='cards-container'>
                {pokemons.map((pokemon) => (
                    <Card
                        key={pokemon.id}
                        nome={pokemon.nome}
                        tipo={pokemon.tipo}
                        imagem={pokemon.imagem}
                    />
                ))}
            </div>
        </>
    );
}

export default App;
