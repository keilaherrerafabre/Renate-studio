// ============================================================
//  TURNOS DE RENATE STUDIO — este es el único archivo que
//  necesitas editar para actualizar tu disponibilidad.
//
//  Cómo editarlo desde GitHub:
//  1. Abre tu repositorio «renate-studio» en github.com
//  2. Toca el archivo «turnos.js»
//  3. Toca el lápiz ✏️ (arriba a la derecha) para editar
//  4. Cambia lo que necesites siguiendo los ejemplos de abajo
//  5. Toca «Commit changes» para guardar. En unos minutos
//     tu sitio mostrará los cambios.
//
//  IMPORTANTE: no borres las comillas " " ni las comas , 
//  Escribe las fechas así: año-mes-día. Ejemplo: "2026-12-25"
// ============================================================

window.TURNOS = {

  // ----------------------------------------------------------
  // 1) DÍAS QUE TRABAJAS
  //    Escribe solo los días que trabajas, entre comillas y
  //    separados por comas.
  //    Opciones: "lunes", "martes", "miércoles", "jueves",
  //              "viernes", "sábado", "domingo"
  //    Ejemplo si solo trabajas de lunes a viernes:
  //    diasLaborales: ["lunes", "martes", "miércoles", "jueves", "viernes"],
  // ----------------------------------------------------------
  diasLaborales: ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"],

  // ----------------------------------------------------------
  // 2) HORAS DE INICIO QUE PUEDE ELEGIR LA CLIENTA
  //    Horarios flexibles cada 30 minutos, desde las
  //    8:00 a. m. hasta las 6:00 p. m., que es la última
  //    hora a la que se coge turno. Cada servicio dura unas
  //    4 horas + 30 minutos de descanso, y el sitio esconde
  //    automáticamente las horas que se crucen con un turno
  //    ya ocupado, para que no se solapen las citas.
  //    Escríbelas en formato 24 horas. Ejemplo: "08:00".
  // ----------------------------------------------------------
  horasDeInicio: ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
                  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
                  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
                  "17:00", "17:30", "18:00"],

  // ----------------------------------------------------------
  // 3) CUÁNTOS DÍAS HACIA ADELANTE SE MUESTRAN EN EL SITIO
  //    14 = las próximas dos semanas.
  // ----------------------------------------------------------
  diasAMostrar: 14,

  // ----------------------------------------------------------
  // 4) DÍAS CERRADOS (feriados, vacaciones, días que no trabajas)
  //    Agrega una línea por cada día cerrado, entre comillas
  //    y con coma al final. Ejemplo:
  //    diasCerrados: [
  //      "2026-12-25",
  //      "2027-01-01"
  //    ],
  //    Si no tienes días cerrados, déjalo así: diasCerrados: [],
  // ----------------------------------------------------------
  diasCerrados: [],

  // ----------------------------------------------------------
  // 5) TURNOS YA OCUPADOS
  //    Cuando una clienta te confirme una cita, agrega aquí
  //    ese turno para que deje de aparecer como libre.
  //    Se escribe: "año-mes-día hora". Ejemplo:
  //    turnosOcupados: [
  //      "2026-12-20 08:00",
  //      "2026-12-21 12:30"
  //    ],
  //    Si no tienes turnos ocupados, déjalo así: turnosOcupados: [],
  //    Consejo: de vez en cuando borra las fechas que ya pasaron
  //    para que la lista no se haga muy larga.
  // ----------------------------------------------------------
  turnosOcupados: []"2026-12-22 10:00" 

};
