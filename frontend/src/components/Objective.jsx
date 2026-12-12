import "../styles/Objective.css"
import {useDraggable} from '@dnd-kit/react';

function Objective({id, desc, category, difficulty, fromGrid = false, gridIndex}){
    
    const {ref} = useDraggable({
        id: fromGrid ? `placed-${gridIndex}` : `list-${id}`,
    })
    
    return(
        <>
        <div className="objective" style={{background: difficulty.color}} ref={ref}>
            <img src={category.image}/>
            <p>{desc}</p> 
        </div>
        </>
    )
}


export default Objective