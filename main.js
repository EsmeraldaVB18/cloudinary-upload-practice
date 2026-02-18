const cloudname="dhwcrbcwd"
const preset="ltprxbxq"

const inputf=document.getElementById("fileinput")
const imagen=document.getElementById("imagen")
const boton=document.getElementById("btnSubir")
const estado=document.getElementById("estado")

const subirimg=()=>{

    const foto=inputf.files[0]

    if(!foto){
        alert("Selecciona una imagen primero")
        return
    }

    if(!foto.type.startsWith("image/")){
        alert("Solo se permiten imagenes")
        return
    }

    boton.disabled=true
    estado.textContent="Subiendo..."

    const formdata= new FormData()
    formdata.append('file',foto)
    formdata.append('upload_preset', preset)

    fetch(`https://api.cloudinary.com/v1_1/${cloudname}/image/upload`,{
        method:'POST',
        body:formdata
    })
    .then(response=>{
        if(!response.ok) 
            throw new Error("Falla al subir la imagen")
        return response.json()
    })
    .then(data=>{
        estado.textContent="Imagen subida con exito"
        imagen.src=data.secure_url
    })
    .catch(error=>{
        estado.textContent="Error al subir la imagen"
        console.error(error)
    })
    .finally(()=>{
        boton.disabled=false
    })
}