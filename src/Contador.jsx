import { useState } from "react";

const Contador = () => {
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(contadorAnterior => contadorAnterior + 1);
    }

    return (
        <div className="container">
            <div className="contador">
                <h1 className="titulo">Contador: </h1>
                <div className="display-contador">
                    <div className="visual-contador">
                        <p>{contador}</p>
                    </div>
                    <div>
                        <button onClick={incrementar}>+</button>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default Contador;