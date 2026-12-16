import { Link } from "react-router"
import Swal from "sweetalert2"

const Register = () => {
  const Alerta=()=> {
        Swal.fire({
        title: "- Regresó a la pantalla de inicio -",
        showClass: { popup: `
        animate__animated
        animate__fadeInUp
        animate__faster` },
        hideClass: { popup: `
        animate__animated
        animate__fadeOutDown
        animate__faster` }
        });
    }


  return (
    <>
        <h1>Página de Registro</h1>
        <Link onClick={Alerta} to="/"Regresar>Regresar</Link>
    </>
  )
}

export default Register