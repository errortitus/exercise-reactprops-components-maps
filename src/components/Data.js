var arr = [
    {
        name: "Jessica Koel",
        msg: "Hey,Joel, I here to help you out please...",
        time: "11:26"
    },
    {
        name:"Komeial Bolger",
        msg:"I will send you all Documents as soon a...",
        time:"12:26"
    },
    {
        name:"Tamaara Suiale",
        msg:"Are going to business trip next week",
        time:"8:26"
    },
    {
        name:"Sam Neilson",
        msg:"I suggest to start new business",
        time:"7:16"
    },
    {
        name:"Caroline Nexon",
        msg:"We need to start new research center.",
        time:"9:26"
    },
    {
        name:"Patrick Koeler",
        msg:"May be yes",
        time:"3:26"
    }
]

function Data(props) {
    return(
        <div>
        <h1>props.name</h1>
        <p>props.msg</p>
        <small>props.time</small>
    </div>
    )
}

export default Data;
export {arr,Data};