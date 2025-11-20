import React,{useState} from 'react';
import Table from "../TableWrraper/Table/Table.jsx";
import Button from "../Button/Button.jsx";
import CardHolder from "../CardWrapper/CardHolder/CardHolder.jsx";



function Screen({data}) {
    const [toggleView, setToggleView] = useState(true);
    function chooseCardOrTable() {
        setToggleView(!toggleView);
    }
    return (
        <div>
            {toggleView ? (<Table data={data} />):(<CardHolder data={data} />)}
            <Button onClick={chooseCardOrTable}></Button>
        </div>
    );
}

export default Screen;