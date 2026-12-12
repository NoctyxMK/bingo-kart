import '../styles/Home.css'
import '../styles/Grid.css'
import { useEffect, useState, useRef } from "react"
import {useDroppable} from '@dnd-kit/react';
import {DragDropProvider} from '@dnd-kit/react';

import Header from '../components/Header.jsx'
import Checkbox from '../components/Checkbox.jsx'
import Difficulty from "../enums/Difficulty.js"
import Category from "../enums/Category.js"
import Objective from "../components/Objective.jsx"



function MultiSelectDropdown({title, options, selected, setSelected, placeholder}){

    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef(null)
    const allSelected = selected.length === options.length

    useEffect(() => {
        function handleClickOutside(event){
            if(dropdownRef.current && !dropdownRef.current.contains(event.target)){
                setIsOpen(false)
            }
        }

        function handleEscape(event){
            if (event.key == "Escape"){
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        document.addEventListener("keydown", handleEscape)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleEscape)
        }

    }, [])

    function toggleOption(value){
        setSelected(previous => previous.includes(value) ? previous.filter(item => item !== value) : [...previous, value])
    }

    function toggleAll(){
        setSelected(allSelected ? [] : options.map(option => option.value))
    }

    
    function selectedLabel() {
        if (selected.length === 0) {
            return placeholder
        }

        if (allSelected) {
            return "Tout"
        }

        return options
            .filter(option => selected.includes(option.value))
            .map(option => option.label)
            .join(", ")
    }



    return(
        <div className='param_container'>
            <span>{title}</span>
            <div className='multiselect' ref={dropdownRef}>
                <button type="button" 
                        className={`multiselect_trigger ${isOpen ? "active" : ""}`}
                        onClick={() => setIsOpen(previous => !previous)} 
                        aria-expanded={isOpen}
                >
                    <span>{selectedLabel()}</span>
                    <span className={`dropdown_arrow ${isOpen ? "open" : ""}`}>⌄</span>
                </button>
                {isOpen && (
                    <div className='multiselect_menu'>
                        <div className='multiselect_option select_all'>
                            <Checkbox name={`${title}-all`} label="Tout" checked={allSelected} onChange={toggleAll}/>
                        </div>

                        <div className='multiselect_seperator'/>

                        {options.map(option => (
                            <div className='multiselect_option' key={option.value}>
                                <Checkbox name={`${title}-${option.value}`} label={option.label} checked={selected.includes(option.value)} onChange={() => toggleOption(option.value)}/>
                            </div>
                        ))}

                    </div>
                )}
            </div>
        </div>
    )

}

function Grid(){
    
    const [size, setSize] = useState(3) //taille grid
    const [game, setGame] = useState("mk8dx")
    const [difficulty, setDifficulty] = useState(["EASY"])
    const [category, setCategory] = useState(["RANKING"])
    const [currentObjectives, setCurrentObjectives] = useState([
        {
            id: 0,
            desc: "Faire dernier deux fois d’affilée",
            category: Category.RANKING,
            difficulty: Difficulty.EASY
        },
        {
            id: 1,
            desc: "Finir 1er avec l'antenne",
            category: Category.RANKING,
            difficulty: Difficulty.MEDIUM
        },
        {
            id: 2,
            desc: "Finir dans le top 3 quatre fois de suite",
            category: Category.RANKING,
            difficulty: Difficulty.HARD
        },
        {
            id: 3,
            desc: "Finir premier avec 0 pièce",
            category: Category.RANKING,
            difficulty: Difficulty.EXPERT
        },
        {
            id: 4,
            desc: "Finir '1er' 3 fois d'affilée",
            category: Category.RANKING,
            difficulty: Difficulty.HARDCORE
        },
        {
            id: 5,
            desc: "Faire dernier deux fois d’affilée",
            category: Category.RANKING,
            difficulty: Difficulty.EASY
        },
        {
            id: 6,
            desc: "Finir 1er avec l'antenne",
            category: Category.RANKING,
            difficulty: Difficulty.MEDIUM
        },
        {
            id: 7,
            desc: "Finir dans le top 3 quatre fois de suite",
            category: Category.RANKING,
            difficulty: Difficulty.HARD
        },
        {
            id: 8,
            desc: "Finir premier avec 0 pièce",
            category: Category.RANKING,
            difficulty: Difficulty.EXPERT
        }
    ])

    const [gridObjectives, setGridObjectives] = useState(Array(size*size).fill(null))



    useBackground()


    function handleDragEnd(event){
        console.log("Source: ", event.operation.source.id)
        console.log("Destination: ", event.operation.target.id)
        
        const sourceId = String(event.operation.source.id)
        const targetId = String(event.operation.target.id)

        const fromGrid = sourceId.startsWith("placed-")
        const fromList = sourceId.startsWith("list-")
        const toGrid = targetId.startsWith("grid-")

        const sourceIndex = fromGrid ? Number(sourceId.replace("placed-", "")) : Number(sourceId.replace("list-", ""))

        const targetIndex = Number(targetId.replace("grid-", ""))

        const newGrid = [...gridObjectives]

        if (fromGrid && targetId === "list") {
            const obj = newGrid[sourceIndex]

            if (!obj) {
                return
            }

            newGrid[sourceIndex] = null
            setGridObjectives(newGrid)
            setCurrentObjectives(prev => [...prev, obj])

            return
        }   

        if (fromGrid && toGrid) {

            const obj = newGrid[sourceIndex]
            newGrid[sourceIndex] = newGrid[targetIndex]
            newGrid[targetIndex] = obj
        
        } else if (fromList && toGrid) {
    
            const objectiveId = Number(sourceId.replace("list-", ""))
            const obj = currentObjectives.find((x) => x.id === objectiveId)
        
            if (!obj) return
        
            newGrid[targetIndex] = obj
            setCurrentObjectives(currentObjectives.filter((x) => x.id !== objectiveId))
        }

        setGridObjectives(newGrid)

    }
    
    return(
        <>
        <Header />
        <div className='create_grid_page'>
            <section className='grid_title'>
                <h1>Création de grille</h1>
            </section>
            
            
            <section className="grid_param">
                <div className="param_container">
                    <span>Taille de la grille</span>
                    <select className="grid_size" value={size} onChange={(e) => setSize(Number(e.target.value))}>
                        <option value="3">3x3</option>
                        <option value="4">4x4</option>
                        <option value="5">5x5</option>
                    </select>
                </div>

                <div className="param_container">
                    <span>Sélection du jeu</span>
                    <select className="grid_game" value={game} onChange={(e) => setGame(e.target.value)}>
                        <option value="mk8dx">Mario Kart 8 Deluxe</option>
                        <option value="mkw">Mario Kart World</option>
                        <option value="mkwii_rr">Mario Kart Wii - Retro Rewind</option>
                    </select>
                </div>

                <MultiSelectDropdown 
                    title="Selection de la difficulté"
                    options={Object.entries(Difficulty).map(([value, data]) => ({
                        value,
                        ...data
                    }))}
                    selected={difficulty}
                    setSelected={setDifficulty}
                    placeholder="Choisir une difficulté"
                />

                <MultiSelectDropdown 
                    title="Selection de la catégorie"
                    options={Object.entries(Category).map(([value, data]) => ({
                        value,
                        ...data
                    }))}
                    selected={category}
                    setSelected={setCategory}
                    placeholder="Choisir une catégorie"    
                />

                <div className="grid_generation">
                    <button className="create_grid_btn">Créer</button>
                    <button className="generate_grid_btn">Générer aléatoirement</button>
                </div>
            </section>

            <section className='grid_objectives'>
                <DragDropProvider
                    onDragEnd={handleDragEnd}
                >
                <DroppableObjectives>
                    {currentObjectives.map(objective => (
                        <Objective key={objective.id} {...objective}/>
                    ))}
                </DroppableObjectives>
                
                <div className='grid'>
                    {gridObjectives.map((objective, index) => (
                        <DroppableGridPos key={index} id={index}>
                            {objective && (
                                <Objective {...objective} fromGrid={true} gridIndex={index}/>
                            )}
                        </DroppableGridPos>
                    ))}
                </div>
                </DragDropProvider>
            </section>

        </div>
        
        </>
    )
}

function DroppableGridPos({id, children}){
    const {ref} = useDroppable({id: `grid-${id}`})

    return(
        <div ref={ref} className='grid_pos'>
            {children}
        </div>
    )

}

function DroppableObjectives({children}) {
    const {ref} = useDroppable({id: "list"})
    return (
        <div ref={ref} className="objectives">
            {children}
        </div>
    )
}


function useBackground(){

   useEffect(() => {
        document.title = "Bingo Kart - Create Grid";

    
  }, []);  


}


export default Grid