function leerColumna(encabezado, hoja){
  const sheet = SpreadsheetApp.openById('1NkKbIBKhPkQ1-rygao_kcUZMwrF-fkuX9NuGA6PH0X8').getSheetByName(hoja)
  const encabezados = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues().flat()
  const columnaIndex = encabezados.findIndex(h => h === encabezado)
    if (columnaIndex === -1) {
    throw new Error('No se encontró la columna "' + encabezado + '"')
  }

  valores = sheet.getRange(2, columnaIndex + 1, sheet.getLastRow()-1).getValues().flat()
  return valores
}

function filtrarTipos(hoja){
  const valores = leerColumna('type', hoja)
  tipos = [...new Set(valores)]
  console.log("Tipos: " + tipos)
}

function generoPorTipo(hoja){
  const terminacionMujeres = ['a', 'ia', 'na', 'ne', 'ie', 'ine', 'ette', 'elle', 'y']
  const nombres = leerColumna('name', hoja)
  const tipos = leerColumna('type', hoja)

  const resultado = {}

  for (let i = 0; i < nombres.length; i++) {
    const nombre = nombres[i].toLowerCase()
    const tipo = tipos[i]

    if (!resultado[tipo]) {
      resultado[tipo] = { mujeres: 0, hombres: 0 }
    }

    const esMujer = terminacionMujeres.some(t => nombre.endsWith(t))

    if (esMujer) {
      resultado[tipo].mujeres++
    } else {
      resultado[tipo].hombres++
    }
  }

  console.log('Los resultados aproximados para cada tipo son:\n', resultado)
}

function sumaTipo(hoja){
  const resultado_sumas = {}
  const tipo_barco = leerColumna('type', hoja)
  const precios = leerColumna('price_per_hour', hoja)

  for (let i = 0; i < tipo_barco.length; i++) {
    if (!resultado_sumas[tipo_barco[i]]) {
      resultado_sumas[tipo_barco[i]] = 0
    }
    resultado_sumas[tipo_barco[i]] += precios[i]
    resultado_sumas[tipo_barco[i]] = Number(resultado_sumas[tipo_barco[i]].toFixed(4))
  }
  console.log('Total por tipo:\n',resultado_sumas)
}


function sumarNombre(hoja, nombre){
  const resultados = {}
  const nombres = leerColumna('name', hoja)
  const precios = leerColumna('price_per_hour', hoja)
  const tipos = leerColumna('type', hoja)
  const fechas = leerColumna('date_made', hoja)

  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] !== nombre){
      continue
    }
    if (!resultados[nombre]) {
      resultados[nombre] = []
    }
    let duplicado = false
    for (let j = 0; j < resultados[nombre].length; j++) {
      const item = resultados[nombre][j]
      if (item.tipo === tipos[i] && item.fecha === fechas[i]) {
        item.total += precios[i]
        duplicado = true
        break
      }
    }
    if (!duplicado) {
      resultados[nombre].push({
        tipo: tipos[i],
        total: precios[i]
      })
    }
  }

  (resultados[nombre] ?? []).forEach(r => {
    r.total = Number(r.total.toFixed(4))
  })

  console.log(nombre, ' encontrados:\n',resultados[nombre])
  return resultados[nombre] ?? []
}

function fechaMaxMin(hoja){
  const resultado_sumas = {}
  const fechas = leerColumna('date_made', hoja)
  const precios = leerColumna('price_per_hour', hoja)

  for (let i = 0; i < fechas.length; i++) {
    if (!resultado_sumas[fechas[i]]) {
      resultado_sumas[fechas[i]] = 0
    }
    resultado_sumas[fechas[i]] += precios[i]
    resultado_sumas[fechas[i]]
  }

  const valores = Object.values(resultado_sumas)
  const fechas_agrupadas = Object.keys(resultado_sumas)
  const max = Math.max(...valores)
  const min = Math.min(...valores)

  const indexFMax = valores.indexOf(max);
  const indexFMin = valores.indexOf(min);

  console.log('Fecha con mas ventas: ' + fechas_agrupadas[indexFMax] + ' - ' + max + '\nFecha con menos ventas: ' + fechas_agrupadas[indexFMin] + ' - ' + min  )

}

function main() {
  filtrarTipos('boats')
  generoPorTipo('boats')
  sumaTipo('boats')
  sumarNombre('boats', 'Jennifer')
  fechaMaxMin('boats')
}
