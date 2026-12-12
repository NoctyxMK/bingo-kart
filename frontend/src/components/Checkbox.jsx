import '../styles/Grid.css'

function Checkbox({checked, name, onChange=()=>{}, disabled, style, label, data}){

    return(
        <label className={"checkbox_container"} {...data}>
            <input type="checkbox" name={name} checked={checked} onChange={onChange} disabled={disabled}></input>
            <span className="checkmark" style={style}></span>
            <p className="label">{label}</p>
        </label>
    )


}

export default Checkbox