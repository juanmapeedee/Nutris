import { useState } from 'react'

import { Lista } from './components/Lista.jsx'
import { Busqueda } from './components/Busqueda.jsx'
import { Insertar } from './components/Insertar.jsx'

function App() {

    const [seccion, setSeccion] = useState('inicio');

    const opciones = [
        {
            id: 'insertar',
            titulo: 'Agregar asistente',
            descripcion: 'Registrar una nueva persona en la lista.',
            icono: 'bi-person-plus-fill',
            color: '#14532D'
        },
        {
            id: 'lista',
            titulo: 'Ver lista',
            descripcion: 'Consultar, editar y eliminar asistentes.',
            icono: 'bi-people-fill',
            color: '#2563EB'
        },
        {
            id: 'busqueda',
            titulo: 'Buscar persona',
            descripcion: 'Buscar un asistente mediante su DNI.',
            icono: 'bi-search',
            color: '#450A0A'
        }
    ];

    return (
        <div
            className="container-fluid min-vh-100 d-flex flex-column py-4"
            style={{
                backgroundColor: '#121826',
                color: '#f8fafc'
            }}
        >

            {/* CONTENIDO PRINCIPAL */}

            <main className="container flex-grow-1">

                <div className="text-center mb-5">

                    <h1 className="fw-bold mb-2">
                        Control de asistencia.
                    </h1>


                </div>

                {/* MENU PRINCIPAL */}

                {seccion === 'inicio' && (

                    <div className="row justify-content-center g-4">

                        {opciones.map((opcion) => (

                            <div
                                className="col-12 col-md-6 col-lg-4"
                                key={opcion.id}
                            >

                                <div
                                    onClick={() => setSeccion(opcion.id)}
                                    className="card h-100 border-0 shadow-lg text-center"
                                    style={{
                                        backgroundColor: '#1E293B',
                                        color: 'white',
                                        cursor: 'pointer',
                                        transition: 'transform 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-6px)'
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)'
                                    }}
                                >

                                    <div className="card-body p-5">

                                        <div
                                            className="rounded-4 d-inline-flex align-items-center justify-content-center mb-4"
                                            style={{
                                                backgroundColor: opcion.color,
                                                width: '85px',
                                                height: '85px'
                                            }}
                                        >

                                            <i
                                                className={`bi ${opcion.icono}`}
                                                style={{ fontSize: '38px' }}
                                            ></i>

                                        </div>

                                        <h4 className="fw-bold mb-3">
                                            {opcion.titulo}
                                        </h4>

                                        <p className="text-white-50 mb-4">
                                            {opcion.descripcion}
                                        </p>

                                        <span className="btn btn-outline-light px-4">
                                            Ingresar
                                            <i className="bi bi-arrow-right ms-2"></i>
                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

                {/* BOTON VOLVER */}

                {seccion !== 'inicio' && (

                    <div className="mb-4">

                        <button
                            className="btn btn-outline-light"
                            onClick={() => setSeccion('inicio')}
                        >
                            <i className="bi bi-arrow-left me-2"></i>
                            Volver al menú
                        </button>

                    </div>

                )}

                {/* COMPONENTES */}

                {seccion === 'insertar' && <Insertar />}

                {seccion === 'lista' && <Lista />}

                {seccion === 'busqueda' && <Busqueda />}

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
    )
}

export default App