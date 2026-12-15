import { useState } from 'react'
import { supabase } from '../../utils/supabase.js'

export const Insertar = () => {

    const [autorizado, setAutorizado] = useState(false);
    const [password, setPassword] = useState("");
    const [errorPassword, setErrorPassword] = useState(false);

    const [formulario, setFormulario] = useState({
        nombre: '',
        apellido: '',
        dni: ''
    });

    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState("");

    // Verificar contraseña
    const VerificarPassword = () => {

        if (password === 'nutris2026') {
            setAutorizado(true);
            setErrorPassword(false);
        } else {
            setErrorPassword(true);
        }
    };

    // Cambiar valores del formulario
    const CambiarValor = (e) => {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    // Insertar asistente en Supabase
    const InsertarAsistente = async () => {

        if (
            !formulario.nombre.trim() ||
            !formulario.apellido.trim() ||
            !formulario.dni.trim()
        ) {
            setMensaje("Completá todos los campos.");
            return;
        }

        setCargando(true);
        setMensaje("");

        const { error } = await supabase
            .from('asistencia')
            .insert([{
                nombre: formulario.nombre,
                apellido: formulario.apellido,
                dni: formulario.dni,
                ingreso: false
            }]);

        if (error) {
            console.log("Error al insertar:", error);
            setMensaje("No se pudo agregar el asistente. Verificá los datos.");
            setCargando(false);
            return;
        }

        setMensaje("¡Asistente agregado correctamente!");

        setFormulario({
            nombre: '',
            apellido: '',
            dni: ''
        });

        setCargando(false);
    };

    return (
        <div
            className="container"
            style={{
                backgroundColor: '#121826',
                color: '#f8f9fa'
            }}
        >

            {/* CONTENIDO PRINCIPAL */}

            <main className="container flex-grow-1">

                <div className="row justify-content-center">

                    <div className="col-md-7 col-lg-5">

                        <div
                            className="card border-0 shadow-lg"
                            style={{
                                backgroundColor: '#1E293B',
                                color: '#f8fafc'
                            }}
                        >

                            {/* ENCABEZADO */}

                            <div
                                className="card-header text-center border-0 py-4"
                                style={{ backgroundColor: '#2563EB' }}
                            >
                                <h3 className="fw-bold mb-1">
                                    <i className="bi bi-person-plus-fill me-2"></i>
                                    Agregar asistente
                                </h3>

                                <p className="mb-0 text-white-50">
                                    Sistema de control asistencia Nutrición
                                </p>
                            </div>

                            <div className="card-body p-4">

                                {!autorizado ? (

                                    // SOLICITAR CONTRASEÑA

                                    <div className="text-center">

                                        <div className="mb-3">
                                            <i
                                                className="bi bi-lock-fill"
                                                style={{
                                                    fontSize: '55px',
                                                    color: '#2563EB'
                                                }}
                                            ></i>
                                        </div>

                                        <h5 className="fw-bold mb-2">
                                            Acceso restringido
                                        </h5>

                                        <p className="text-white-50">
                                            Ingresá la contraseña para habilitar la carga de asistentes.
                                        </p>

                                        <input
                                            type="password"
                                            className="form-control mb-3"
                                            placeholder="Contraseña"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && VerificarPassword()}
                                            style={{
                                                backgroundColor: '#334155',
                                                color: 'white',
                                                borderColor: '#475569'
                                            }}
                                        />

                                        {errorPassword && (
                                            <div className="alert alert-danger">
                                                Contraseña incorrecta.
                                            </div>
                                        )}

                                        <button
                                            className="btn btn-primary w-100 py-2"
                                            onClick={VerificarPassword}
                                        >
                                            <i className="bi bi-unlock-fill me-2"></i>
                                            Desbloquear
                                        </button>

                                    </div>

                                ) : (

                                    // FORMULARIO DE CARGA

                                    <div>

                                        <div className="alert alert-success text-center">
                                            <i className="bi bi-shield-check me-2"></i>
                                            Acceso autorizado
                                        </div>

                                        <h5 className="fw-bold mb-4">
                                            Datos del asistente
                                        </h5>

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Nombre
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                name="nombre"
                                                placeholder="Nombre"
                                                value={formulario.nombre}
                                                onChange={CambiarValor}
                                                style={{
                                                    backgroundColor: '#334155',
                                                    color: 'white',
                                                    borderColor: '#475569'
                                                }}
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label">
                                                Apellido
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                name="apellido"
                                                placeholder="Apellido"
                                                value={formulario.apellido}
                                                onChange={CambiarValor}
                                                style={{
                                                    backgroundColor: '#334155',
                                                    color: 'white',
                                                    borderColor: '#475569'
                                                }}
                                            />

                                        </div>

                                        <div className="mb-4">

                                            <label className="form-label">
                                                DNI
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                name="dni"
                                                placeholder="Número de DNI"
                                                value={formulario.dni}
                                                onChange={CambiarValor}
                                                style={{
                                                    backgroundColor: '#334155',
                                                    color: 'white',
                                                    borderColor: '#475569'
                                                }}
                                            />

                                        </div>

                                        <button
                                            className="btn btn-success w-100 py-2"
                                            onClick={InsertarAsistente}
                                            disabled={cargando}
                                        >
                                            {cargando ? 'Agregando...' : 'Agregar asistente'}
                                        </button>

                                        {mensaje && (
                                            <div className="alert alert-info text-center mt-3 mb-0">
                                                {mensaje}
                                            </div>
                                        )}

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </main>

            {/* FOOTER */}

            <footer
                className="text-center mt-4 pt-3 pb-2"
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