import './line.scss'

function Line({
    className = "standart",
    width = "100%"
}) {
    const LineClass = `line_${className}`.trim();

    return (
        <div
            className={LineClass} 
            style={{ '--line-width': width }}
        />
    )
}

export default Line;