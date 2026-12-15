import { useState } from 'react'
import { supabase } from '../../utils/supabase.js'

export const Busqueda = () => {

    const [dni, setDni] = useState("");
    const [dniBuscado, setDniBuscado] = useState("");
    const [busqueda, setBusqueda] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [busco, setBusco] = useState(false);

    const buscar = async () => {

        if (!dni.trim()) return;

        setCargando(true);
        setBusco(false);
        setBusqueda([]);
        setDniBuscado(dni);

        const termino = dni.trim();

        const { data, error } = await supabase
            .from('asistencia')
            .select('*')
            .or(`dni.eq.${termino},nombre.ilike.%${termino}%,apellido.ilike.%${termino}%`);

        if (error) {
            console.log("Hubo un error:", error);
            setCargando(false);
            setBusco(true);
            return;
        }

        setBusqueda(data);
        setBusco(true);
        setCargando(false);
    };

    // Dar o quitar ingreso
    const DarIngreso = async (id, ingreso) => {

        const { error } = await supabase
            .from('asistencia')
            .update({ ingreso: ingreso })
            .eq('id', id);

        if (error) {
            console.log("Error al actualizar ingreso:", error);
            alert("No se pudo actualizar el ingreso");
            return;
        }

        setBusqueda(busqueda.map(persona =>
            persona.id === id
                ? { ...persona, ingreso: ingreso }
                : persona
        ));
    };

    return (
        <div
            className="container-fluid min-vh-100 d-flex flex-column py-4"
            style={{
                backgroundColor: '#121826',
                color: '#f8fafc'
            }}
        >

            <main className="container">

                <div className="row justify-content-center">

                    <div className="col-md-9 col-lg-7">

                        <div
                            className="card border-0 shadow-lg"
                            style={{
                                backgroundColor: '#1E293B',
                                color: '#f8fafc'
                            }}
                        >

                            <div
                                className="card-header text-white text-center py-4 border-0"
                                style={{ backgroundColor: '#2563EB' }}
                            >
                                <i className="bi bi-search fs-1"></i>

                                <h3 className="fw-bold mb-1 mt-2">
                                    Control de asistencia Nutrición
                                </h3>

                                <p className="mb-0 text-white-50">
                                    Buscá y verificá el ingreso de asistentes
                                </p>
                            </div>

                            <div className="card-body p-4">

                                <label className="form-label fw-bold">
                                    Buscar persona
                                </label>

                                <div className="input-group mb-2">

                                    <span
                                        className="input-group-text border-0"
                                        style={{
                                            backgroundColor: '#334155',
                                            color: '#94A3B8'
                                        }}
                                    >
                                        <i className="bi bi-search"></i>
                                    </span>

                                    <input
                                        type="text"
                                        className="form-control border-0"
                                        placeholder="Ingresá DNI, nombre o apellido..."
                                        value={dni}
                                        onChange={(e) => setDni(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && buscar()}
                                        style={{
                                            backgroundColor: '#334155',
                                            color: 'white',
                                            boxShadow: 'none'
                                        }}
                                    />

                                    <button
                                        className="btn btn-primary px-4"
                                        onClick={buscar}
                                        disabled={cargando || !dni.trim()}
                                    >
                                        {cargando ? 'Buscando...' : 'Buscar'}
                                    </button>

                                </div>

                                <small className="text-white-50">
                                    Podés buscar por DNI, nombre o apellido.
                                </small>

                                <hr
                                    className="my-4"
                                    style={{ borderColor: '#475569' }}
                                />

                                {busqueda.length > 0 && (

                                    <>
                                        <h5 className="fw-bold mb-3">
                                            <i className="bi bi-people-fill me-2 text-primary"></i>
                                            Resultados encontrados ({busqueda.length})
                                        </h5>

                                        {busqueda.map((persona) => (

                                            <div
                                                key={persona.id}
                                                className="card border-0 shadow-sm mb-3"
                                                style={{
                                                    backgroundColor: '#334155',
                                                    color: '#f8fafc'
                                                }}
                                            >

                                                <div className="card-body p-4">

                                                    <div className="d-flex align-items-center gap-3 mb-3">

                                                        <div
                                                            className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style={{
                                                                width: '60px',
                                                                height: '60px',
                                                                backgroundColor: '#475569',
                                                                fontSize: '27px'
                                                            }}
                                                        >
                                                            <i className="bi bi-person-fill"></i>
                                                        </div>

                                                        <div>
                                                            <h4 className="fw-bold mb-1">
                                                                {persona.nombre} {persona.apellido}
                                                            </h4>

                                                            <span className="text-white-50">
                                                                DNI: {persona.dni}
                                                            </span>
                                                        </div>

                                                    </div>

                                                    <hr style={{ borderColor: '#64748b' }} />

                                                    <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">

                                                        <span className="fw-bold">
                                                            Estado de ingreso
                                                        </span>

                                                        {persona.ingreso ? (

                                                            <span className="badge rounded-pill bg-success fs-6 p-2">
                                                                <i className="bi bi-check-circle-fill me-1"></i>
                                                                Ingresó
                                                            </span>

                                                        ) : (

                                                            <span
                                                                className="badge rounded-pill fs-6 p-2"
                                                                style={{
                                                                    backgroundColor: '#450A0A',
                                                                    color: '#fecaca'
                                                                }}
                                                            >
                                                                <i className="bi bi-x-circle-fill me-1"></i>
                                                                No ingresó
                                                            </span>

                                                        )}

                                                    </div>

                                                    {!persona.ingreso && (

                                                        <div
                                                            className="alert border-0 text-center mb-0"
                                                            style={{
                                                                backgroundColor: '#422f13',
                                                                color: '#fcd34d'
                                                            }}
                                                        >

                                                            <h5 className="fw-bold">
                                                                ¡Ingreso pendiente!
                                                            </h5>

                                                            <p>
                                                                Esta persona todavía no tiene registrado su ingreso.
                                                            </p>

                                                            <p className="mb-3">
                                                                ¿Deseás darle ingreso?
                                                            </p>

                                                            <button
                                                                className="btn btn-success px-4"
                                                                onClick={() => DarIngreso(persona.id, true)}
                                                            >
                                                                <i className="bi bi-check-lg me-1"></i>
                                                                Sí, dar ingreso
                                                            </button>

                                                        </div>

                                                    )}

                                                    {persona.ingreso && (

                                                        <div
                                                            className="alert border-0 text-center mb-0"
                                                            style={{
                                                                backgroundColor: '#14532D',
                                                                color: '#bbf7d0'
                                                            }}
                                                        >

                                                            <h5 className="fw-bold mb-1">
                                                                <i className="bi bi-check-circle-fill me-2"></i>
                                                                ¡Ingreso registrado!
                                                            </h5>

                                                            <p className="mb-3">
                                                                Esta persona ya se encuentra registrada como ingresada.
                                                            </p>

                                                            <button
                                                                className="btn btn-outline-light btn-sm"
                                                                onClick={() => DarIngreso(persona.id, false)}
                                                            >
                                                                Deshacer ingreso
                                                            </button>

                                                        </div>

                                                    )}

                                                </div>

                                            </div>

                                        ))}

                                    </>

                                )}

                                {busco && busqueda.length === 0 && (

                                    <div
                                        className="alert text-center border-0 mt-4"
                                        style={{
                                            backgroundColor: '#450A0A',
                                            color: '#fecaca'
                                        }}
                                    >

                                        <i className="bi bi-exclamation-circle-fill fs-1"></i>

                                        <h5 className="fw-bold mt-2">
                                            Persona no encontrada
                                        </h5>

                                        <p className="mb-0">
                                            No encontramos resultados para:
                                            <strong> {dniBuscado}</strong>
                                        </p>

                                    </div>

                                )}

                            </div>
                        </div>

                    </div>
                </div>

            </main>

            {/* FOOTER */}

            <footer
                className="text-center mt-5 pt-3 pb-2"
                style={{
                    borderTop: '1px solid #334155',
                    color: '#94A3B8'
                }}
            >

                <h6 className="mb-1 fw-bold">
                    <span className="text-white">Rivero</span>
                    <span style={{ color: '#2563EB' }}>Software</span>
                </h6>

                <small>
                    © {new Date().getFullYear()} Todos los derechos reservados
                </small>

            </footer>

        </div>
    );
};