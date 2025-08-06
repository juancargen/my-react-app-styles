// import "./styles.css"
// import styles from "./Card.module.css"
// import styles from "./Card.module.sass"
// import styles from "./Card.module.scss"

const Card = () => {
    const textStyles = {
        color: "lightcoral", 
        fontSize: "2ren", 
        textAlign: "center",
    }

    return (
        // <div className="card">
        // <div className={styles.card}>
        // <div style={{color: "lightcoral", fontSize: "2ren", textAlign: "center"}}>
        <div style={textStyles}>
            Soy una card!
        </div>
    )
}

export default Card;