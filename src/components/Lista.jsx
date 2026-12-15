import { useState, useEffect } from 'react'
import { supabase } from '../../utils/supabase.js'

export const Lista = () => {

    const [asistentes, setAsistentes] = useState([]);
    const [editando, setEditando] = useState(null);
    const [formulario, setFormulario] = useState({
        nombre: '',
        apellido: '',
        dni: '',
        ingreso: false
    });

    useEffect(() => {
        async function GetLista() {
            const { data, error } = await supabase
                .from('asistencia')
                .select('*')
                .order('apellido', { ascending: true })
                .order('nombre', { ascending: true });

            if (error) {
                console.log("Error al traer los datos", error);
                return;
            }

            setAsistentes(data);
        }

        GetLista();
    }, []);

    const Editar = (asistente) => {
        setEditando(asistente.id);

        setFormulario({
            nombre: asistente.nombre,
            apellido: asistente.apellido,
            dni: asistente.dni,
            ingreso: asistente.ingreso
        });
    };

    const CambiarValor = (e) => {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: name === 'ingreso' ? value === 'true' : value
        });
    };

    const Guardar = async (id) => {

        const { error } = await supabase
            .from('asistencia')
            .update({
                nombre: formulario.nombre,
                apellido: formulario.apellido,
                dni: formulario.dni,
                ingreso: formulario.ingreso
            })
            .eq('id', id);

        if (error) {
            console.log("Error al modificar:", error);
            alert("No se pudieron guardar los cambios");
            return;
        }

        setAsistentes(asistentes.map(asistente =>
            asistente.id === id
                ? { ...asistente, ...formulario }
                : asistente
        ));

        setEditando(null);
        alert("Asistente modificado correctamente");
    };

    const Eliminar = async (id) => {

        const confirmar = window.confirm(
            "¿Estás seguro de eliminar este asistente?"
        );

        if (!confirmar) return;

        const { error } = await supabase
            .from('asistencia')
            .delete()
            .eq('id', id);

        if (error) {
            console.log("Error al eliminar:", error);
            alert("No se pudo eliminar el asistente");
            return;
        }

        setAsistentes(asistentes.filter(
            asistente => asistente.id !== id
        ));

        alert("Asistente eliminado correctamente");
    };

    return (
        <div
            className="container-fluid min-vh-100 py-5"
            style={{ backgroundColor: '#121826', color: '#f8f9fa' }}
        >
            <div className="container">

                <div className="mb-4">
                    <h2 className="fw-bold mb-1">
                        Lista de asistentes
                    </h2>
                    <p className="text-white-50 mb-0">
                        Administración y control de asistencia
                    </p>
                </div>

                <div
                    className="card border-0 shadow-lg"
                    style={{ backgroundColor: '#1E293B' }}
                >

                    <div
                        className="card-header border-0 py-3 d-flex justify-content-between align-items-center"
                        style={{ backgroundColor: '#2563EB' }}
                    >
                        <h5 className="text-white fw-bold mb-0">
                            Asistentes registrados
                        </h5>

                        <span className="badge bg-light text-primary">
                            Total: {asistentes.length}
                        </span>
                    </div>

                    <div className="card-body p-0">
                        <div className="table-responsive">

                            <table
                                className="table table-hover align-middle mb-0"
                                style={{
                                    '--bs-table-bg': '#1E293B',
                                    '--bs-table-color': '#f8fafc',
                                    '--bs-table-hover-bg': '#334155',
                                    '--bs-table-hover-color': '#ffffff',
                                    '--bs-table-border-color': '#475569'
                                }}
                            >
                                <thead>
                                    <tr>
                                        <th className="py-3 px-3">ID</th>
                                        <th className="py-3 px-3">Nombre</th>
                                        <th className="py-3 px-3">Apellido</th>
                                        <th className="py-3 px-3">DNI</th>
                                        <th className="py-3 px-3">Ingreso</th>
                                        <th className="py-3 px-3 text-center">Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {asistentes.map((asistente) => (
                                        <tr key={asistente.id}>

                                            <td className="px-3">
                                                {asistente.id}
                                            </td>

                                            {editando === asistente.id ? (
                                                <>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="nombre"
                                                            value={formulario.nombre}
                                                            onChange={CambiarValor}
                                                            style={{
                                                                backgroundColor: '#334155',
                                                                color: 'white',
                                                                borderColor: '#475569'
                                                            }}
                                                        />
                                                    </td>

                                                    <td>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="apellido"
                                                            value={formulario.apellido}
                                                            onChange={CambiarValor}
                                                            style={{
                                                                backgroundColor: '#334155',
                                                                color: 'white',
                                                                borderColor: '#475569'
                                                            }}
                                                        />
                                                    </td>

                                                    <td>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="dni"
                                                            value={formulario.dni}
                                                            onChange={CambiarValor}
                                                            style={{
                                                                backgroundColor: '#334155',
                                                                color: 'white',
                                                                borderColor: '#475569'
                                                            }}
                                                        />
                                                    </td>

                                                    <td>
                                                        <select
                                                            className="form-select"
                                                            name="ingreso"
                                                            value={String(formulario.ingreso)}
                                                            onChange={CambiarValor}
                                                            style={{
                                                                backgroundColor: '#334155',
                                                                color: 'white',
                                                                borderColor: '#475569'
                                                            }}
                                                        >
                                                            <option value="true">Ingresó</option>
                                                            <option value="false">No ingresó</option>
                                                        </select>
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2 justify-content-center">
                                                            <button
                                                                className="btn btn-success btn-sm"
                                                                onClick={() => Guardar(asistente.id)}
                                                            >
                                                                Guardar
                                                            </button>

                                                            <button
                                                                className="btn btn-secondary btn-sm"
                                                                onClick={() => setEditando(null)}
                                                            >
                                                                Cancelar
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td className="px-3 fw-semibold">
                                                        {asistente.nombre}
                                                    </td>

                                                    <td>{asistente.apellido}</td>

                                                    <td>{asistente.dni}</td>

                                                    <td>
                                                        {asistente.ingreso ? (
                                                            <span
                                                                className="badge rounded-pill px-3 py-2"
                                                                style={{
                                                                    backgroundColor: '#14532D',
                                                                    color: '#bbf7d0'
                                                                }}
                                                            >
                                                                Ingresó
                                                            </span>
                                                        ) : (
                                                            <span
                                                                className="badge rounded-pill px-3 py-2"
                                                                style={{
                                                                    backgroundColor: '#450A0A',
                                                                    color: '#fecaca'
                                                                }}
                                                            >
                                                                No ingresó
                                                            </span>
                                                        )}
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2 justify-content-center">
                                                            <button
                                                                className="btn btn-primary btn-sm"
                                                                onClick={() => Editar(asistente)}
                                                            >
                                                                Editar
                                                            </button>

                                                            <button
                                                                className="btn btn-danger btn-sm"
                                                                onClick={() => Eliminar(asistente.id)}
                                                            >
                                                                Eliminar
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}

                                    {asistentes.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="text-center py-5 text-white-50"
                                            >
                                                No hay asistentes registrados.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div
                        className="card-footer border-0 text-white-50 text-end"
                        style={{ backgroundColor: '#1E293B' }}
                    >
                        Total de registros: {asistentes.length}
                    </div>

                </div>
            </div>
        </div>
    );
}