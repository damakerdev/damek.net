import React, { useEffect, useRef } from "react";

interface GameData {
    id: string;
    title: string;
    description: string;
    link: string;
    logo?: string;
    bgImg?: string;
}

interface GameCardProps {
    game: GameData;
}

export default function GameCard({ game }: GameCardProps){
    const cardRef = useRef<HTMLAnchorElement>(null);
    const animframeRef = useRef<number | null>(null);
    const tgt= useRef({x:0,y:0,angle: 0, scale: 1})
    const curr= useRef({x:0, y:0, angle: 0, scale: 1})
    const animate = () => {
        const lerp =0.1;
        curr.current.x+=(tgt.current.x-curr.current.x)*lerp;
        curr.current.y+=(tgt.current.y-curr.current.y)*lerp;
        curr.current.angle+=(tgt.current.angle-curr.current.angle)*lerp;
        curr.current.scale+=(tgt.current.scale-curr.current.scale)*lerp;
    
        if(cardRef.current){
            const {x,y,angle,scale}=curr.current;
            cardRef.current.style.transform=`
                scale3d(${scale},${scale},${scale})
                rotate3d(${x},${y},0,${angle}deg)
            `
        }

        const done = Math.abs(tgt.current.x - curr.current.x)<0.001 && Math.abs(tgt.current.y-curr.current.y)<0.001 && Math.abs(tgt.current.angle - curr.current.angle)<0.001 && Math.abs(tgt.current.scale - curr.current.scale)<0.001;

        if(!done){
            animframeRef.current=requestAnimationFrame(animate);
        } else {
            animframeRef.current=null;
        }
    }

    const startAnimate = () =>{
        if(animframeRef.current===null){
            animframeRef.current= requestAnimationFrame(animate);
        }
    }

    const rotateWithMouse=(e:React.MouseEvent<HTMLAnchorElement>)=>{
        const el = cardRef.current;
        if(!el) return;
        const bounds = el.getBoundingClientRect();
        const nx = (e.clientX-(bounds.left + bounds.width /2))/(bounds.width/2);
        const ny = (e.clientY - (bounds.top+bounds.height/2))/(bounds.height/2)
        const dist = Math.hypot(nx,ny);
        tgt.current={
            x:ny,
            y: -nx,
            angle: Math.min(dist,1)*10,
            scale: 1.015
        }
        startAnimate();
    }

    const resetTilt = ()=>{
        tgt.current = { x:0, y:0, angle: 0, scale: 1};
        startAnimate();
    }

    useEffect(()=>{
        return()=>{
            if(animframeRef.current!==null){
                cancelAnimationFrame(animframeRef.current);
            }
        }
    },[]);

    return (
        <a 
            ref={cardRef} 
            href={game.link} 
            target="_blank" 
            rel="noreferrer" 
            className={`card ${game.id}`} 
            style={
                game.bgImg ? ({"--card-bg-image":`url(${game.bgImg})`} as React.CSSProperties) : undefined
            }
            onMouseMove={rotateWithMouse} 
            onMouseLeave={resetTilt}
        >
            <div>
                {game.logo ? (
                    <img src={game.logo} alt={game.title} className="card-logo"/>
                ) : (
                    <h3>{game.title}</h3>
                )}
            </div>
        
            <div>
        	    <p>{game.description}</p>
            </div>
        </a>
    )
}