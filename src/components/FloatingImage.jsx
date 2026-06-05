import {useEffect, useState} from 'react';

export default function FloatingImage({img}){
    const [position, setPosition] = useState({ 
        x: Math.random() * (window.innerWidth-250),
        y: Math.random() * (window.innerHeight-250)
    });
    const [paused,setPaused]=useState(false);

    useEffect(()=>{
        let dx=(Math.random()-0.5)*2;
        let dy=(Math.random()-0.5)*2;

        const interval=setInterval(()=>{
            if(!paused){
                setPosition((prevPos)=>{
                    let newX=prevPos.x+dx;
                    let newY=prevPos.y+dy;
                    if(newX<0 || newX>window.innerWidth-250) dx*=-1;
                    if(newY<0 || newY>window.innerHeight-250) dy*=-1;
                    return {x: newX, y: newY};
                });
            }
        }, 30); // ~60 FPS

        return () => clearInterval(interval);
    }, [paused]);


    return (
    <img
      src={img.url}
      alt=""
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: "220px",
        borderRadius: "12px",
        cursor: "pointer",
        transition: "transform 0.3s",
        transform: paused ? "scale(1.15)" : "scale(1)",
      }}
    />
  );
}