import React from 'react';
import styles from "./Card.module.css";

function Card({data}) {
    return (
        <div className={styles.card}>
            <ul>
                <li>{data.movie}</li>
                <li>{data.rating}</li>
                <li>{data.actors.join(" , ")}</li>
            </ul>
        </div>
    );
}

export default Card;