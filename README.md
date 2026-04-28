# Board GAS

La funcion leerColumna() se creo para facilitar la extraccion de los datos y evitar repetir el mismo codigo en todas las funciones.

Tambien a todos los resultados de las sumas decimales se les aplico toFixed(4) debido a que por la manera en que Javascript maneja los decimales muchos numeros se transforman en fracciones infinitas, lo que provoca pequeñas impresiciones. Se escogio el 4 por que en el documento original tenian maximo 4 digitos decimales.

Para identificar los generos de los nombres y debido la falta de un campo especifico para eso, se tomo en cuenta las terminaciones de los nombres. Por lo que los resultados mostrados son una aproximacion.
