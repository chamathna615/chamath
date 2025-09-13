import { useState } from "react";

function StateComp() {
    const [value, setValue ] = useState(0);

    return(
        <div>
        <h1>value: {value}</h1>
        <div>
            <button onClick={() => setValue(value +1 )}>INCREMENT</button>
        </div>
        <div>
           <button onClick={() => setValue(value -1 )}>DECREMENT</button> 
        </div>
        </div>
    )

     
    }

    export default StateComp;