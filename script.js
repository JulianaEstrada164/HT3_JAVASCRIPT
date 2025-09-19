document.getElementById("formulario").addEventListener("submit", function(e){
  e.preventDefault()
  let n = parseInt(document.getElementById("numero").value)
  let r = ""
  let suma = 0
  if(n < 1 || n > 10 || isNaN(n)){
    r = "<p style='color:red;'>Error: ingresa un número entre 1 y 10.</p>"
  } else {
    for(let i=1;i<=10;i++){
      let res = n*i
      r += n + " x " + i + " = " + res + "<br>"
      suma += res
    }
    r += "<strong>La suma total es: " + suma + "</strong>"
  }
  document.getElementById("resultado").innerHTML = r
})
