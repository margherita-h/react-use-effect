import { useState } from 'react'
import { useEffect } from 'react'

export default function FormShimpent() {

    const [larghezza, setLarghezza] = useState("100")
    const [altezza, setAltezza] = useState("20")
    const [profondita, setProfondita] = useState("20")
    const [messaggio, setMessaggio] = useState("")

    const cf = 12;

    useEffect(() => {
        const sum = Number(larghezza) + Number(altezza) + Number(profondita);

        // early return
        setMessaggio("Il costo è " + cf);

        if (sum >= 150 && sum <= 750) {
            const increasedSum = sum * 0.10
            setMessaggio("Il costo è " + increasedSum.toFixed(2));
        } else if (sum > 750) {
            setMessaggio("Non è possibile spedire il paaco");
        }

    }, [larghezza, altezza, profondita]);

    return (
        <>
            {/* Crea un form dove l'utente inserisce la larghezza, l'altezza e la profondita di un pacco, inoltre aggiumgi una parte dedicata dove utente può calcolare totale delle dimensioni e vedere il prezzo da pagare    */}
            <div className="container mt-5">

                <h2 className="text-center mb-4">
                    Calcolo costo spedizione
                </h2>

                <form>


                    <input type="text" />
                    <input type="email" name="" id="" />
                    <div className="mb-3">
                        <label className="form-label">
                            Larghezza (cm)
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={larghezza}
                            onChange={(event) => setLarghezza(event.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Altezza (cm)
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={altezza}
                            onChange={(event) => setAltezza(event.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Profondità (cm)
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={profondita}
                            onChange={(event) => setProfondita(event.target.value)}
                        />

                    </div>

                </form>
                <div className="mt-4">
                    <p className="form-control">
                        {messaggio}
                    </p>
                </div>
            </div>
        </>
    )
}

