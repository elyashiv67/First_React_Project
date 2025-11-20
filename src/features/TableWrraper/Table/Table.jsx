import "./Table.css"
import Row from "../Row/Row.jsx";
function Table({data}) {
return (
    <>
        <table className={"Table"}>
            <thead>
            <tr>
            <th>movie:</th>
            <th>rating:</th>
            <th>actors:</th>
            </tr>
            </thead>
            <tbody>
            {data.map(((data,index) => {
             return  ( <Row key={index} data={data} />)
            }))}
            </tbody>
        </table>
    </>
)
}
export default Table