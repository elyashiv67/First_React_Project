import React from 'react';
import Card from "../Card/Card.jsx";
import styles from "./CardHolder.module.css";

function CardHolder({data}) {
    return (
        <div className={styles.cardHolder}>
            {data.map(((data,index) => {
              return  <Card key={index} data={data} />
            }))}
        </div>
    );
}

export default CardHolder;