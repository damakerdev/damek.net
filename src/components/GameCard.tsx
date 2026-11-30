import React, { useEffect, useRef } from "react";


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
    const cardRef = useRef<HTMLAnchorElement>(null);
    const rotateWithMouse=(e:React.MouseEvent<HTMLAnchorElement>)=>{
        const el = cardRef.current;
        if(!el) return;
        const bounds = el.getBoundingClientRect();
        const leftX = e.clientX - bounds.x;
        const topY = e.clientY - bounds.y;
        const center = {
            x: leftX - bounds.width/2,
            y: topY - bounds.height/2,
        }
        const dist = Math.hypot(center.x,center.y);
        el.style.transform = `
            scale3d(1.01,1.01,1.01)
            rotate3d(
                ${center.y/100},
                ${-center.x/100},
                0,
                ${Math.log(dist+1)*2}deg
            )
        `
    }
    const resetTilt = ()=>{
        if(!cardRef.current) return;
        cardRef.current.style.transform="";
    }

    return (
        <a ref={cardRef} href={game.link} target="_blank" rel="noreferrer" className={`card ${game.id}`} onMouseMove={rotateWithMouse} onMouseLeave={resetTilt}>
        	<h3>{game.title}</h3>
        	<p>{game.description}</p>
        </a>
    )
}