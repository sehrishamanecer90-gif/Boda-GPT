function doGet() {
  return ContentService.createTextOutput('Formulario RSVP activo');
}

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = e.parameter;

  sheet.appendRow([
    new Date(),
    data.nombre || '',
    data.telefono || '',
    data.email || '',
    data.asistencia || '',
    data.numeroAcompanantes || '',
    data.acompanante_1 || '',
    data.acompanante_2 || '',
    data.acompanante_3 || '',
    data.acompanante_4 || '',
    data.acompanante_5 || '',
    data.numeroNinos || '',
    data.nino_nombre_1 || '',
    data.nino_edad_1 || '',
    data.nino_trona_1 || '',
    data.nino_nombre_2 || '',
    data.nino_edad_2 || '',
    data.nino_trona_2 || '',
    data.nino_nombre_3 || '',
    data.nino_edad_3 || '',
    data.nino_trona_3 || '',
    data.nino_nombre_4 || '',
    data.nino_edad_4 || '',
    data.nino_trona_4 || '',
    data.nino_nombre_5 || '',
    data.nino_edad_5 || '',
    data.nino_trona_5 || '',
    data.banquete || '',
    data.transporte || '',
    data.alojamientoHotel || '',
    data.fechaEnvio || ''
  ]);

  const mensaje =
    'Nueva confirmación de boda:\n\n' +
    'Nombre: ' + (data.nombre || '') + '\n' +
    'Teléfono: ' + (data.telefono || '') + '\n' +
    'Email: ' + (data.email || '') + '\n' +
    'Asistencia: ' + (data.asistencia || '') + '\n' +
    'Número de acompañantes: ' + (data.numeroAcompanantes || '') + '\n' +
    'Acompañante 1: ' + (data.acompanante_1 || '') + '\n' +
    'Acompañante 2: ' + (data.acompanante_2 || '') + '\n' +
    'Acompañante 3: ' + (data.acompanante_3 || '') + '\n' +
    'Acompañante 4: ' + (data.acompanante_4 || '') + '\n' +
    'Acompañante 5: ' + (data.acompanante_5 || '') + '\n' +
    'Número de niños: ' + (data.numeroNinos || '') + '\n' +
    'Niño/a 1: ' + (data.nino_nombre_1 || '') + ' | Edad: ' + (data.nino_edad_1 || '') + ' | Trona: ' + (data.nino_trona_1 || '') + '\n' +
    'Niño/a 2: ' + (data.nino_nombre_2 || '') + ' | Edad: ' + (data.nino_edad_2 || '') + ' | Trona: ' + (data.nino_trona_2 || '') + '\n' +
    'Niño/a 3: ' + (data.nino_nombre_3 || '') + ' | Edad: ' + (data.nino_edad_3 || '') + ' | Trona: ' + (data.nino_trona_3 || '') + '\n' +
    'Niño/a 4: ' + (data.nino_nombre_4 || '') + ' | Edad: ' + (data.nino_edad_4 || '') + ' | Trona: ' + (data.nino_trona_4 || '') + '\n' +
    'Niño/a 5: ' + (data.nino_nombre_5 || '') + ' | Edad: ' + (data.nino_edad_5 || '') + ' | Trona: ' + (data.nino_trona_5 || '') + '\n' +
    'Banquete / alergias: ' + (data.banquete || '') + '\n' +
    'Transporte: ' + (data.transporte || '') + '\n' +
    'Alojamiento hotel: ' + (data.alojamientoHotel || '');

  MailApp.sendEmail({
    to: 'sehrish90@hotmail.es',
    subject: 'Nueva confirmación RSVP boda',
    body: mensaje
  });

  return ContentService.createTextOutput('OK');
}
