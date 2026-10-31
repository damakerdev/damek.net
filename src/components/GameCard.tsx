interface GameData {
    id: string;
    title: string;
    description: string;
    link: string;
}

interface GameCardProps {
    game: GameData;
}

export default function GameCard({ game }: GameCardProps){
    return (
        <a href={game.link} target="_blank" className={`card ${game.id}`}>
        	<h3>{game.title}</h3>
        	<p>{game.description}</p>
        </a>
    )
}