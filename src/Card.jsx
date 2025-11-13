import React from 'react';

function Card({data}) {
    return (
        <div>
            <ul>
                <li>{data.movie}</li>
                <li>{data.rating}</li>
                <li>{data.actors.join(" , ")}</li>
            </ul>
        </div>
    );
}

export default Card;