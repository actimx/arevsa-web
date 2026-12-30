const catalog = [
  {
    "sku": 100,
    "name": "Diagnóstico de falla",
    "from": false,
    "mxn": 500,
    "unit": "",
    "detail": "Para equipos que no encienden, se apagan o no calientan. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 101,
    "name": "Preventivo de paso",
    "from": false,
    "mxn": 900,
    "unit": "",
    "detail": "Limpieza de quemador, revisión del encendido y prueba de agua caliente. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 102,
    "name": "De paso con desincrustación",
    "from": true,
    "mxn": 1300,
    "unit": "",
    "detail": "Incluye el preventivo y retiro de sarro del serpentín si el modelo lo permite. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 103,
    "name": "Preventivo de depósito",
    "from": false,
    "mxn": 850,
    "unit": "",
    "detail": "Revisión de quemador, piloto y purga cuando el tanque lo permite. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 104,
    "name": "Rápida recuperación",
    "from": false,
    "mxn": 900,
    "unit": "",
    "detail": "Mantenimiento preventivo y prueba de funcionamiento. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 105,
    "name": "Cambio de sensor o termopar",
    "from": true,
    "mxn": 650,
    "unit": "",
    "detail": "Mano de obra para una pieza accesible. Refacción aparte. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 106,
    "name": "Instalación de paso",
    "from": true,
    "mxn": 1500,
    "unit": "",
    "detail": "En sitio preparado, con conexiones compatibles y ventilación adecuada. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 107,
    "name": "Instalación de depósito",
    "from": true,
    "mxn": 1600,
    "unit": "",
    "detail": "Sobre base existente y con conexiones listas. Sin obra civil. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 108,
    "name": "Retiro de boiler anterior",
    "from": true,
    "mxn": 350,
    "unit": "",
    "detail": "Adicional a la instalación. No incluye traslado ni disposición final. Envía foto de la placa, conexiones y tipo de gas."
  },
  {
    "sku": 200,
    "name": "Limpieza interior promocional",
    "from": false,
    "mxn": 500,
    "unit": "",
    "detail": "Solo unidad interior de 1 t y filtros. Sujeta a ruta y disponibilidad. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 201,
    "name": "Mantenimiento de 1 t",
    "from": false,
    "mxn": 850,
    "unit": "",
    "detail": "Servicio completo en domicilio para un equipo de una tonelada. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 202,
    "name": "Mantenimiento de 1.5 t",
    "from": false,
    "mxn": 900,
    "unit": "",
    "detail": "Servicio completo en domicilio para un equipo de tonelada y media. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 203,
    "name": "Mantenimiento de 2 t",
    "from": false,
    "mxn": 1000,
    "unit": "",
    "detail": "Servicio completo en domicilio para un equipo de dos toneladas. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 204,
    "name": "Mantenimiento de 3 t",
    "from": true,
    "mxn": 1300,
    "unit": "",
    "detail": "Equipo residencial de pared con acceso normal. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 205,
    "name": "Dos o más de 1 t",
    "from": false,
    "mxn": 800,
    "unit": " c/u",
    "detail": "Dos por $1,600 o tres por $2,400 en el mismo domicilio y visita. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 206,
    "name": "Dos o más de 1.5 t",
    "from": false,
    "mxn": 850,
    "unit": " c/u",
    "detail": "Mismo domicilio y visita. Dos equipos por $1,700. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 207,
    "name": "Dos o más de 2 t",
    "from": false,
    "mxn": 950,
    "unit": " c/u",
    "detail": "Mismo domicilio y visita. Dos equipos por $1,900. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 208,
    "name": "Limpieza profunda",
    "from": true,
    "mxn": 1200,
    "unit": "",
    "detail": "Servicio completo con desmontaje de turbina si el diseño lo permite. El completo incluye lavado de unidad interior y exterior, filtros, drenaje y prueba. Gas y reparaciones se cotizan aparte. Indica tonelaje, cantidad de equipos y piso."
  },
  {
    "sku": 300,
    "name": "Diagnóstico a domicilio",
    "from": false,
    "mxn": 500,
    "unit": "",
    "detail": "Revisión de un equipo y presupuesto de reparación. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 301,
    "name": "Destape de drenaje",
    "from": true,
    "mxn": 600,
    "unit": "",
    "detail": "Como servicio independiente. Sin modificar la trayectoria. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 302,
    "name": "Cambio de capacitor",
    "from": true,
    "mxn": 650,
    "unit": "",
    "detail": "Mano de obra en equipo compatible. Pieza aparte. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 303,
    "name": "Cambio de sensor",
    "from": true,
    "mxn": 700,
    "unit": "",
    "detail": "Mano de obra por sensor accesible. Pieza aparte. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 304,
    "name": "Cambio de motor ventilador",
    "from": true,
    "mxn": 1000,
    "unit": "",
    "detail": "Mano de obra. Se confirma según unidad interior o exterior. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 305,
    "name": "Búsqueda de fuga",
    "from": true,
    "mxn": 850,
    "unit": "",
    "detail": "Prueba de hermeticidad. Reparación y refrigerante por separado. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 306,
    "name": "Reparación de fuga",
    "from": true,
    "mxn": 1500,
    "unit": "",
    "detail": "Fuga localizada en conexión accesible. Carga aparte. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 307,
    "name": "Revisión y recarga",
    "from": true,
    "mxn": 1500,
    "unit": "",
    "detail": "Incluye refrigerante según cantidad acordada. Requiere circuito hermético. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 308,
    "name": "Reparación de tarjeta",
    "from": true,
    "mxn": 1500,
    "unit": "",
    "detail": "Se confirma en taller según daño, modelo y componentes requeridos. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 309,
    "name": "Cambio de compresor",
    "from": true,
    "mxn": 2800,
    "unit": "",
    "detail": "Mano de obra residencial. Compresor, materiales y carga aparte. Si autorizas la reparación del mismo equipo, abonamos los $500 del diagnóstico al presupuesto aprobado. Envía marca, modelo, código de error y síntoma."
  },
  {
    "sku": 400,
    "name": "Instalación de 1 t",
    "from": true,
    "mxn": 1700,
    "unit": "",
    "detail": "Primer piso. Equipo y kit original proporcionados por el cliente. La instalación básica incluye montaje, conexiones, vacío, drenaje básico y prueba. También cotizamos equipo nuevo con instalación. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 401,
    "name": "Instalación de 1.5 t",
    "from": true,
    "mxn": 1900,
    "unit": "",
    "detail": "Primer piso con kit completo y alimentación lista. La instalación básica incluye montaje, conexiones, vacío, drenaje básico y prueba. También cotizamos equipo nuevo con instalación. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 402,
    "name": "Instalación de 2 t",
    "from": true,
    "mxn": 2400,
    "unit": "",
    "detail": "Primer piso con kit completo y alimentación lista. La instalación básica incluye montaje, conexiones, vacío, drenaje básico y prueba. También cotizamos equipo nuevo con instalación. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 403,
    "name": "Segundo piso de 1 t",
    "from": true,
    "mxn": 2200,
    "unit": "",
    "detail": "Precio total básico con acceso seguro. Maniobra especial aparte. La instalación básica incluye montaje, conexiones, vacío, drenaje básico y prueba. También cotizamos equipo nuevo con instalación. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 404,
    "name": "Segundo piso de 1.5 t",
    "from": true,
    "mxn": 2500,
    "unit": "",
    "detail": "Precio total básico con acceso seguro. La instalación básica incluye montaje, conexiones, vacío, drenaje básico y prueba. También cotizamos equipo nuevo con instalación. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 405,
    "name": "Segundo piso de 2 t",
    "from": true,
    "mxn": 3000,
    "unit": "",
    "detail": "Precio total básico con acceso seguro. La instalación básica incluye montaje, conexiones, vacío, drenaje básico y prueba. También cotizamos equipo nuevo con instalación. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 406,
    "name": "Desinstalación de 1 t",
    "from": true,
    "mxn": 800,
    "unit": "",
    "detail": "Retiro de ambas unidades accesibles. Sin traslado. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 407,
    "name": "Reubicación de 1 t",
    "from": true,
    "mxn": 2500,
    "unit": "",
    "detail": "Retiro y reinstalación en el mismo domicilio con kit reutilizable. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 408,
    "name": "Tubería adicional de 1 a 1.5 t",
    "from": true,
    "mxn": 580,
    "unit": " por metro",
    "detail": "Par de cobre aislado instalado. Se confirma diámetro y longitud. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 409,
    "name": "Tubería adicional de 2 t",
    "from": true,
    "mxn": 760,
    "unit": " por metro",
    "detail": "Par de cobre aislado instalado. Canaleta aparte. Envía fotos del muro, exterior y preparación eléctrica."
  },
  {
    "sku": 500,
    "name": "Visita y diagnóstico",
    "from": false,
    "mxn": 500,
    "unit": "",
    "detail": "Revisión de una falla en un circuito residencial. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 501,
    "name": "Cambio de contacto o apagador",
    "from": false,
    "mxn": 500,
    "unit": "",
    "detail": "Primer punto en caja existente. Cada punto adicional similar cuesta $200. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 502,
    "name": "Contacto o apagador nuevo",
    "from": true,
    "mxn": 550,
    "unit": "",
    "detail": "Por punto con canalización disponible. Sin ranuras ni resanes. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 503,
    "name": "Instalación de lámpara",
    "from": true,
    "mxn": 500,
    "unit": "",
    "detail": "Primer punto preparado. Cada lámpara sencilla adicional desde $300. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 504,
    "name": "Ventilador de techo",
    "from": true,
    "mxn": 850,
    "unit": "",
    "detail": "Punto existente con soporte adecuado y altura normal. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 505,
    "name": "Cambio de pastilla de un polo",
    "from": true,
    "mxn": 550,
    "unit": "",
    "detail": "En tablero compatible y tras validar el circuito. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 506,
    "name": "Cambio de pastilla de dos polos",
    "from": true,
    "mxn": 750,
    "unit": "",
    "detail": "En tablero compatible y tras validar el circuito. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 507,
    "name": "Circuito para minisplit",
    "from": true,
    "mxn": 1500,
    "unit": "",
    "detail": "Mano de obra hasta 10 m en ruta visible y con espacio en tablero. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 508,
    "name": "Cambio de centro de carga",
    "from": true,
    "mxn": 2500,
    "unit": "",
    "detail": "Mano de obra para tablero pequeño. Requiere revisión previa. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 509,
    "name": "Sistema de tierra física",
    "from": true,
    "mxn": 2000,
    "unit": "",
    "detail": "Sujeto a evaluación del sitio, recorrido y mediciones. Precios de mano de obra. Cable, protecciones, canalización, dispositivos y trabajos de albañilería se presupuestan por separado. Envía fotos exteriores del área y del equipo a conectar."
  },
  {
    "sku": 600,
    "name": "Diagnóstico de estufa",
    "from": false,
    "mxn": 500,
    "unit": "",
    "detail": "Revisión de encendido y funcionamiento en estufa residencial. Servicios de gas sujetos a compatibilidad del equipo y disponibilidad de técnico especializado. Se confirma el alcance antes de agendar. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 601,
    "name": "Mantenimiento de estufa",
    "from": true,
    "mxn": 900,
    "unit": "",
    "detail": "Cuatro quemadores superiores. Sin horno ni desengrasado profundo. Servicios de gas sujetos a compatibilidad del equipo y disponibilidad de técnico especializado. Se confirma el alcance antes de agendar. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 602,
    "name": "Conexión de estufa",
    "from": true,
    "mxn": 700,
    "unit": "",
    "detail": "Punto de gas listo y compatible. Incluye prueba de hermeticidad. Servicios de gas sujetos a compatibilidad del equipo y disponibilidad de técnico especializado. Se confirma el alcance antes de agendar. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 603,
    "name": "Conversión de gas de estufa",
    "from": true,
    "mxn": 1500,
    "unit": "",
    "detail": "Cuatro quemadores, modelo compatible. Kit aprobado y horno aparte. Servicios de gas sujetos a compatibilidad del equipo y disponibilidad de técnico especializado. Se confirma el alcance antes de agendar. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 604,
    "name": "Cambio de llave o mezcladora",
    "from": true,
    "mxn": 600,
    "unit": "",
    "detail": "Un punto de lavabo o fregadero con conexiones accesibles. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 605,
    "name": "Cambio de regadera",
    "from": true,
    "mxn": 500,
    "unit": "",
    "detail": "En salida existente, sin modificar tubería. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 606,
    "name": "Reparación de fuga de agua",
    "from": true,
    "mxn": 650,
    "unit": "",
    "detail": "Fuga visible y accesible. Sin romper muro o piso. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 607,
    "name": "Cambio de mecanismo de WC",
    "from": true,
    "mxn": 600,
    "unit": "",
    "detail": "Mano de obra en tanque convencional. Kit por separado. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 608,
    "name": "Instalación de sanitario",
    "from": true,
    "mxn": 950,
    "unit": "",
    "detail": "Salida compatible y piso listo. Retiro del anterior aparte. Envía fotos de la instalación y describe el problema."
  },
  {
    "sku": 609,
    "name": "Destape sencillo",
    "from": true,
    "mxn": 650,
    "unit": "",
    "detail": "Lavabo o fregadero. Sin maquinaria ni intervención en drenaje principal. Envía fotos de la instalación y describe el problema."
  }
]
