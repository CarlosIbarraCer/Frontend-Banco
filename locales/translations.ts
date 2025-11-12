type Language = 'es' | 'maya' | 'nah';

type TranslationEntry = Record<Language, string>;

const translationEntries: Record<string, TranslationEntry> = {
  Inicio: {
    es: 'Inicio',
    maya: 'Táanil',
    nah: 'Pehuaztli',
  },
  Transferencias: {
    es: 'Transferencias',
    maya: 'Kuutajoʼ',
    nah: 'Tlanemiltiliztli',
  },
  Configuración: {
    es: 'Configuración',
    maya: 'Confuguración',
    nah: 'Tlayecoli',
  },
  'Centro de control': {
    es: 'Centro de control',
    maya: 'Centro u meyaj',
    nah: 'Tlaixcuīloli',
  },
  'Administra las políticas de seguridad, alertas y la conexión con tu agregador de finanzas abiertas.': {
    es: 'Administra las políticas de seguridad, alertas y la conexión con tu agregador de finanzas abiertas.',
    maya: 'Táan u meyaj baʼal táan u páajtal, alertas yéetel a conexión ichil banca abierta.',
    nah: 'Xicpatla tlatlacayotl, avisos huan tlaliloyan ica moagregador de banca abierta.',
  },
  'Alertas en tiempo real': {
    es: 'Alertas en tiempo real',
    maya: 'Alertas tu kʼíinil',
    nah: 'Avisos tla axcan',
  },
  'Recibe notificaciones cuando detectemos nuevos cargos o abonos.': {
    es: 'Recibe notificaciones cuando detectemos nuevos cargos o abonos.',
    maya: 'K a kaxtik notificaciones tumeen ka kaxtikoʼoboʼ nuevos cargos wa abonos.',
    nah: 'Xiqui notificación tlen ticmaticāh yancuic tlatlaxtiloyan.',
  },
  'Requerir biometría': {
    es: 'Requerir biometría',
    maya: 'Baʼal u kʼáat biometría',
    nah: 'Monequi biometría',
  },
  'Solicita Face ID o Huella para aprobar cada movimiento sensible.': {
    es: 'Solicita Face ID o Huella para aprobar cada movimiento sensible.',
    maya: 'K a kʼáat Face ID wa huella u beetik táan maʼaloʼob.',
    nah: 'Xicchihua Face ID o xocoyotl para motēquitl tlatlacayotl.',
  },
  'Sincronización automática': {
    es: 'Sincronización automática',
    maya: 'Sincronización automático',
    nah: 'Sincronización otomática',
  },
  'Mantén tus cuentas abiertas actualizadas sin intervención manual.': {
    es: 'Mantén tus cuentas abiertas actualizadas sin intervención manual.',
    maya: 'Ma kax u kʼáateʼ a kuentaʼoʼb u meyajoʼ ma tu beetik jumpʼéel.',
    nah: 'Ximocuitlahui motlapehualiztli banca abierta sin tlatoani.',
  },
  'Integración abierta': {
    es: 'Integración abierta',
    maya: 'Integración jaatsʼkab',
    nah: 'Tlayectlalli bankayotl',
  },
  'Última sync {{date}}': {
    es: 'Última sync {{date}}',
    maya: 'Última sync {{date}}',
    nah: 'Tlamantli sync {{date}}',
  },
  Sincronizado: {
    es: 'Sincronizado',
    maya: 'Sincronizado',
    nah: 'Mopatlac',
  },
  Sincronizando: {
    es: 'Sincronizando',
    maya: 'Sincronizando',
    nah: 'Ticpatla',
  },
  Atención: {
    es: 'Atención',
    maya: 'Tuuch',
    nah: 'Tlachilistli',
  },
  '{{count}} instituciones': {
    es: '{{count}} instituciones',
    maya: '{{count}} instituciones',
    nah: '{{count}} instituciones',
  },
  'Ver permisos y alcances': {
    es: 'Ver permisos y alcances',
    maya: 'Áantal permisos yéetel yokol',
    nah: 'Xikonita permisos huan tlajyohuiliztli',
  },
  'Refrescar sincronización': {
    es: 'Refrescar sincronización',
    maya: 'Kuxeʼ u sincronización',
    nah: 'Tlapohua sincronización',
  },
  'Idioma de la app': {
    es: 'Idioma de la app',
    maya: 'Tʼaanoʼ le appoʼ',
    nah: 'Tlahtolli ipan app',
  },
  'Selecciona uno de los idiomas disponibles': {
    es: 'Selecciona uno de los idiomas disponibles',
    maya: 'Píit jumpʼéel tʼaanoʼ tu kaajal',
    nah: 'Xicpehpeni se tlahtolli tlen onca',
  },
  'Vista previa instantánea': {
    es: 'Vista previa instantánea',
    maya: 'Áantal tu kʼaaba',
    nah: 'Niman tlatzatziliztli',
  },
  'Texto principal': {
    es: 'Texto principal',
    maya: 'Tsʼíib nojoch',
    nah: 'Tlajtol tlen ica',
  },
  'Apoyo para comunidades mayas': {
    es: 'Apoyo para comunidades mayas',
    maya: 'Áantajoʼob tu mayaʼoʼb',
    nah: 'Tlapalehuiliztli para maya',
  },
  'Apoyo para comunidades nahuas': {
    es: 'Apoyo para comunidades nahuas',
    maya: 'Áantajoʼob tu nawaʼoʼb',
    nah: 'Tlapalehuiliztli para nahua',
  },
  Actividad: {
    es: 'Actividad',
    maya: 'Meentʼaʼal',
    nah: 'Tlen tlamantli',
  },
  Transferencias: {
    es: 'Transferencias',
    maya: 'Kuutajoʼ',
    nah: 'Tlanemiltiliztli',
  },
  'Orquesta tus envíos SPEI': {
    es: 'Orquesta tus envíos SPEI',
    maya: 'Táan a maʼaloʼob a SPEI',
    nah: 'Xicpatla motlánemilistli SPEI',
  },
  'Conecta con contactos frecuentes o prepara transferencias para tus flujos en finanzas abiertas.': {
    es: 'Conecta con contactos frecuentes o prepara transferencias para tus flujos en finanzas abiertas.',
    maya: 'Káajal yéetel a meyajoʼob wa tu beetik trasferencias yéetel finanzas abiertas.',
    nah: 'Ximopahpaqui ica mocontactos o xicchihua tlatēquitl para banca abierta.',
  },
  Beneficiario: {
    es: 'Beneficiario',
    maya: 'Beneeficiario',
    nah: 'Tlapalehuiani',
  },
  'Nombre o razón social': {
    es: 'Nombre o razón social',
    maya: 'Kʼaabaʼ wa razón social',
    nah: 'Tōcāitl o tōcayōtl',
  },
  'Banco o institución': {
    es: 'Banco o institución',
    maya: 'Banco wa institución',
    nah: 'Banka o caltiloyan',
  },
  'Concepto / motivo': {
    es: 'Concepto / motivo',
    maya: 'Baʼax / Motivo',
    nah: 'Tlenin / Motivo',
  },
  'Referencia (opcional)': {
    es: 'Referencia (opcional)',
    maya: 'Referencia (opcional)',
    nah: 'Referencia (opcional)',
  },
  Monto: {
    es: 'Monto',
    maya: 'Monto',
    nah: 'Cuantō',
  },
  'Sin monto asignado': {
    es: 'Sin monto asignado',
    maya: 'Maʼ yaan cantidad',
    nah: 'Ax onca cuantō',
  },
  'Enviarás {{amount}} · cargo inmediato': {
    es: 'Enviarás {{amount}} · cargo inmediato',
    maya: 'A bin a meyaj {{amount}} · cargo tu kʼáateʼ',
    nah: 'Titic {{amount}} · niman ticmocuīl',
  },
  'Programa transferencias inmediatas o futuras.': {
    es: 'Programa transferencias inmediatas o futuras.',
    maya: 'Táan u meyaj trasferencias tu ka̱n wa u máaxaloʼ.',
    nah: 'Xicmotēn tlatēquitl ipsoya o huehcāuh.',
  },
  'Completa los campos obligatorios para continuar.': {
    es: 'Completa los campos obligatorios para continuar.',
    maya: 'Tsʼíib tuláakal le campoʼoʼb yaan u kʼáat.',
    nah: 'Ximocāua nochi campoh tla ic opa.',
  },
  'Transferencia registrada. La verás reflejada en tu actividad.': {
    es: 'Transferencia registrada. La verás reflejada en tu actividad.',
    maya: 'Transferencia tsʼáa tsikbal. Bin a wilik tu meyaj.',
    nah: 'Tlatēquitl tlaixiptic. Ticmatiz ipan motēquitl.',
  },
  'Favoritos': {
    es: 'Favoritos',
    maya: 'Favoritos',
    nah: 'Tlen ticnelia',
  },
  'Plantillas recurrentes': {
    es: 'Plantillas recurrentes',
    maya: 'Plantillas tu men',
    nah: 'Huehcāuh tlapepech',
  },
  'Toca para precargar': {
    es: 'Toca para precargar',
    maya: 'Tuuch ka tsʼáa',
    nah: 'Ximochi para calaquilia',
  },
  'Programar transferencia': {
    es: 'Programar transferencia',
    maya: 'Programar transferencia',
    nah: 'Tlayēcoya tlatēquitl',
  },
  Ajustes: {
    es: 'Ajustes',
    maya: 'Táanil kʼáat chiʼiʼ',
    nah: 'Tlalicahualiztli',
  },
  'Banca abierta': {
    es: 'Banca abierta',
    maya: 'Banco jaatsʼkab',
    nah: 'Tlaixpan banka',
  },
  'Banca reinventada': {
    es: 'Banca reinventada',
    maya: 'Táan u kʼáansaj le bancoʼ',
    nah: 'Banka yancuic tlazoh',
  },
  'Abre el código de esta pantalla:': {
    es: 'Abre el código de esta pantalla:',
    maya: 'Jeʼetsʼen u kóodigoʼ le waahilaʼ:',
    nah: 'Xpatla in códico ipan in pantaya:',
  },
  'Modifica cualquier texto, guarda el archivo y la app se actualizará sola.': {
    es: 'Modifica cualquier texto, guarda el archivo y la app se actualizará sola.',
    maya: 'Kex a tsʼíib, ka kax kuxaʼan u fajil, ka le app tu páajtal u jatsʼeʼ.',
    nah: 'Nimán tlatzintoka in tlatolli, xijpiya in amox, huan in app mopatlaz automaticamente.',
  },
  Seguridad: {
    es: 'Seguridad',
    maya: 'Baʼal taan u páajtal',
    nah: 'Tlatlacayotl',
  },
  'Control biométrico': {
    es: 'Control biométrico',
    maya: 'Biométrico kʼáat chiʼiʼ',
    nah: 'Biométrico tlatemohualiztli',
  },
  'Listo para autenticar': {
    es: 'Listo para autenticar',
    maya: 'Táan u beel u tsikbal',
    nah: 'Ya listo para tlamachilia',
  },
  'Sesión verificada': {
    es: 'Sesión verificada',
    maya: 'Sesión k tsʼáa okolal',
    nah: 'Sesión tlachiuh',
  },
  'Intervención requerida': {
    es: 'Intervención requerida',
    maya: 'K k aʼal u páajtal u maʼalob',
    nah: 'Monequi tlapalehuiliztli',
  },
  'Protegemos todas tus operaciones sensibles con autenticación biométrica.': {
    es: 'Protegemos todas tus operaciones sensibles con autenticación biométrica.',
    maya: 'K tsʼáa baʼal u beetaʼaloʼob tu biométrico.',
    nah: 'Ticmocuitlahuia nochi tlatequipanohtli ica biométrico.',
  },
  'Activa tu lector biométrico en el dispositivo para accesos instantáneos.': {
    es: 'Activa tu lector biométrico en el dispositivo para accesos instantáneos.',
    maya: 'Tuʼux u jeʼetsʼen a biométrico tiʼ le dispositivoʼ para u súutukoʼ.',
    nah: 'Xijmoyōltili in lector biométrico ipan motepozcatl para niman calaquis.',
  },
  'No pudimos validar los sensores biométricos de tu dispositivo.': {
    es: 'No pudimos validar los sensores biométricos de tu dispositivo.',
    maya: 'Maʼ tu tuʼubsaʼaj u sensor biométrico a dispositivoʼ.',
    nah: 'Ax tijpatlacaqueh in sensores biométricos ipan motepozcatl.',
  },
  'Validando tu identidad…': {
    es: 'Validando tu identidad…',
    maya: 'Táan u tsikbal a baʼalaʼ…',
    nah: 'Ticpactliaya mopersona…',
  },
  'Tus accesos están activos. Puedes continuar con las operaciones.': {
    es: 'Tus accesos están activos. Puedes continuar con las operaciones.',
    maya: 'A bêet u maʼaloʼoboʼ yaan letiʼeʼ. K a meyaj tu páajtal.',
    nah: 'Motecpan mopactoque. Tiquiza titlatequiti.',
  },
  'No se pudo completar la autenticación.': {
    es: 'No se pudo completar la autenticación.',
    maya: 'Maʼ tu tsʼíib u tsikbal.',
    nah: 'Ax opan tlamachiliztli.',
  },
  'Ha ocurrido un problema con la autenticación biométrica.': {
    es: 'Ha ocurrido un problema con la autenticación biométrica.',
    maya: 'Tsʼíib u kʼáat chiʼiʼ tu biométrico.',
    nah: 'Oncan se tlamantli ica biométrico.',
  },
  'Acceder con {{method}}': {
    es: 'Acceder con {{method}}',
    maya: 'Okol tu {{method}}',
    nah: 'Calaqui ica {{method}}',
  },
  'Biometría no disponible': {
    es: 'Biometría no disponible',
    maya: 'Maʼ u k tsʼook biométrico',
    nah: 'Biométrico ax onca',
  },
  'Confirma tu identidad antes de operar.': {
    es: 'Confirma tu identidad antes de operar.',
    maya: 'Ken t u tsikbal a baʼalaʼ tu ka̱n aj beetaʼanoʼ.',
    nah: 'Xicpactli moixiptla achto ticochi.',
  },
  'Esperando confirmación…': {
    es: 'Esperando confirmación…',
    maya: 'Táan u kʼaaba tsikbal…',
    nah: 'Ticchia tlamachiliztli…',
  },
  'Verificar biometría': {
    es: 'Verificar biometría',
    maya: 'Táanil u tsikbal biométrico',
    nah: 'Tlamachili biométrico',
  },
  'Revisar configuración del dispositivo': {
    es: 'Revisar configuración del dispositivo',
    maya: 'K a weetsʼ u tsikbal le dispositivoʼ',
    nah: 'Xikonita motepozcatl',
  },
  'Face ID': {
    es: 'Face ID',
    maya: 'Face ID',
    nah: 'Face ID',
  },
  Huella: {
    es: 'Huella',
    maya: 'Boʼotik',
    nah: 'Xocoyotl',
  },
  'Iris ID': {
    es: 'Iris ID',
    maya: 'Iris ID',
    nah: 'Iris ID',
  },
  'Biométrico': {
    es: 'Biométrico',
    maya: 'Biométrico',
    nah: 'Biométrico',
  },
  'Confirma tu identidad': {
    es: 'Confirma tu identidad',
    maya: 'Ken u tsikbal a baʼalaʼ',
    nah: 'Xicpactli moixiptla',
  },
  'Ingresar código': {
    es: 'Ingresar código',
    maya: 'Tsʼíib u kóodigoʼ',
    nah: 'Xijcalaqui códico',
  },
  Cancelar: {
    es: 'Cancelar',
    maya: 'Mook',
    nah: 'Ticpolō',
  },
  'Mis bonos': {
    es: 'Mis bonos',
    maya: 'In bonos',
    nah: 'Nocues tlaolli',
  },
  'Mi presupuesto': {
    es: 'Mi presupuesto',
    maya: 'In kiʼikʼelil',
    nah: 'Notequicaliztli',
  },
  'Análisis financiero': {
    es: 'Análisis financiero',
    maya: 'Páajtalil ichil kuxtal',
    nah: 'Tlazolidāyotl tlanemilistli',
  },
  'Pronto podrás gestionar esta acción desde la app.': {
    es: 'Pronto podrás gestionar esta acción desde la app.',
    maya: 'Tu tuʼux kʼáat a meyaj le beetaʼal tu app.',
    nah: 'Niman tictemohua in tlatēquitl ipan in app.',
  },
  Nómina: {
    es: 'Nómina',
    maya: 'Nómina',
    nah: 'Tlapohualli',
  },
  'Cuenta de ahorro': {
    es: 'Cuenta de ahorro',
    maya: 'Kuenta satsʼutsʼ',
    nah: 'Tlaxtlahuiltia tlaolli',
  },
  'Tu saldo': {
    es: 'Tu saldo',
    maya: 'A saldoʼ',
    nah: 'Motlapehualiztli',
  },
  'Buscar movimientos, tarjetas o acciones': {
    es: 'Buscar movimientos, tarjetas o acciones',
    maya: 'Kax tsikbal, tarjetas wa meyajoʼob',
    nah: 'Xiktemo tlatlamantli, tarjetas o tlatequiti',
  },
  'Tu balance general': {
    es: 'Tu balance general',
    maya: 'A balanseʼ nojoch',
    nah: 'Motlajcuiloli tlen nochi',
  },
  Finanzas: {
    es: 'Finanzas',
    maya: 'Finanzas',
    nah: 'Tlanemiliztli',
  },
  'Préstamos vigentes': {
    es: 'Préstamos vigentes',
    maya: 'Prestamos táanil',
    nah: 'Prestamos motlalo',
  },
  'Cuenta Nº {{number}}': {
    es: 'Cuenta Nº {{number}}',
    maya: 'Kuenta Nº {{number}}',
    nah: 'Cuenta Nº {{number}}',
  },
  'Tasa {{rate}}': {
    es: 'Tasa {{rate}}',
    maya: 'Tasa {{rate}}',
    nah: 'Tasa {{rate}}',
  },
  'Vence {{date}}': {
    es: 'Vence {{date}}',
    maya: 'Tu kʼáat {{date}}',
    nah: 'Xixtoc {{date}}',
  },
  '¡Empieza a invertir hoy!': {
    es: '¡Empieza a invertir hoy!',
    maya: '¡Kaʼansaj a inbestir jach!',
    nah: '¡Ximohuica timomotla in axkan!',
  },
  'Ahorros protegidos y planes de inversión': {
    es: 'Ahorros protegidos y planes de inversión',
    maya: 'Ahorros tsʼáa baʼal yéetel planes inbestir',
    nah: 'Tlatlanextilistli cuitlahuilli huan tlaneltocayotl inbestir',
  },
  'Monedas y metales': {
    es: 'Monedas y metales',
    maya: 'Pʼesoʼ yéetel metales',
    nah: 'Tomin huan tepoztli',
  },
  Moneda: {
    es: 'Moneda',
    maya: 'Pʼesoʼ',
    nah: 'Tomin',
  },
  Compra: {
    es: 'Compra',
    maya: 'Kojaʼan',
    nah: 'Ticcohua',
  },
  Venta: {
    es: 'Venta',
    maya: 'Meesaj',
    nah: 'Tinemaca',
  },
  Metales: {
    es: 'Metales',
    maya: 'Metales',
    nah: 'Tepozmeh',
  },
  'Nuevo préstamo': {
    es: 'Nuevo préstamo',
    maya: 'Kaʼalil préstamo',
    nah: 'Yancuic préstamo',
  },
  'Próximamente podrás crear uno desde aquí.': {
    es: 'Próximamente podrás crear uno desde aquí.',
    maya: 'Tuʼux tin kíimak a bin k tsikbal letiʼeʼ.',
    nah: 'Niman ticchihua se nican.',
  },
  'Dólar estadounidense': {
    es: 'Dólar estadounidense',
    maya: 'Dólar Estados Unidos',
    nah: 'Dólar Estados Unidos',
  },
  'Zona Euro': {
    es: 'Zona Euro',
    maya: 'Zona Euro',
    nah: 'Zona Euro',
  },
  Lingote: {
    es: 'Lingote',
    maya: 'Lingote',
    nah: 'Tepozcuauh',
  },
  Oro: {
    es: 'Oro',
    maya: 'Kʼanlol',
    nah: 'Teocuitlatl',
  },
  Plata: {
    es: 'Plata',
    maya: 'Pata',
    nah: 'Iztac tepoztli',
  },
  Todo: {
    es: 'Todo',
    maya: 'Tuláakal',
    nah: 'Nochi',
  },
  Entradas: {
    es: 'Entradas',
    maya: 'Okolal',
    nah: 'Calaquih',
  },
  Salidas: {
    es: 'Salidas',
    maya: 'Joʼosal',
    nah: 'Ixquiz',
  },
  'Finanzas abiertas': {
    es: 'Finanzas abiertas',
    maya: 'Finanzas jaatsʼkab',
    nah: 'Banka tlatlapalōlli',
  },
  'App móvil': {
    es: 'App móvil',
    maya: 'App móvil',
    nah: 'App motepoz',
  },
  Tarjeta: {
    es: 'Tarjeta',
    maya: 'Tarjeta',
    nah: 'Tarxeta',
  },
  'Movimiento interno': {
    es: 'Movimiento interno',
    maya: 'Meyaj tu naj',
    nah: 'Itic nemilistli',
  },
  Completado: {
    es: 'Completado',
    maya: 'Tsʼáa okom',
    nah: 'Tlamiltic',
  },
  Procesando: {
    es: 'Procesando',
    maya: 'Táan u meyaj',
    nah: 'Ticmoyōlti',
  },
  Programado: {
    es: 'Programado',
    maya: 'Júuntáan',
    nah: 'Tlayēcoya',
  },
  Entrada: {
    es: 'Entrada',
    maya: 'Okol',
    nah: 'Calaqui',
  },
  Salida: {
    es: 'Salida',
    maya: 'Jóokʼol',
    nah: 'Ixquiz',
  },
  'Visualiza lo que llega desde finanzas abiertas y mantiene tu saldo sincronizado.': {
    es: 'Visualiza lo que llega desde finanzas abiertas y mantiene tu saldo sincronizado.',
    maya: 'Áantal baʼax ku kʼáat ichil finanzas abiertas yéetel u kax a saldo juntúul.',
    nah: 'Xikonita tlen calaqui den banca abierta huan motequixmatise motlapehualiztli.',
  },
  'Movimientos vinculados': {
    es: 'Movimientos vinculados',
    maya: 'Meyajoʼob tsikbaliloʼob',
    nah: 'Tlatequiti tlacamej',
  },
  'Ref:': {
    es: 'Ref:',
    maya: 'Ref:',
    nah: 'Ref:',
  },
  'Resumen semanal': {
    es: 'Resumen semanal',
    maya: 'Resumen tu 7 kʼiʼin',
    nah: 'Resumen chicome tonalli',
  },
  Entrante: {
    es: 'Entrante',
    maya: 'Okol',
    nah: 'Calaqui',
  },
  Enviado: {
    es: 'Enviado',
    maya: 'Pʼaataj',
    nah: 'Titic',
  },
  Concepto: {
    es: 'Concepto',
    maya: 'Baʼax',
    nah: 'Tlenin',
  },
  Fecha: {
    es: 'Fecha',
    maya: 'Kʼiinil',
    nah: 'Tonalamatl',
  },
  Actividad: {
    es: 'Actividad',
    maya: 'Meentʼaʼal',
    nah: 'Tlen tlamantli',
  },
};

const buildDictionary = (language: Language) => {
  return Object.keys(translationEntries).reduce<Record<string, string>>((acc, key) => {
    const entry = translationEntries[key];
    acc[key] = entry[language] ?? entry.es;
    return acc;
  }, {});
};

export const translations: Record<Language, Record<string, string>> = {
  es: buildDictionary('es'),
  maya: buildDictionary('maya'),
  nah: buildDictionary('nah'),
};

export const languageOptions: { value: Language; label: string; helper: string }[] = [
  { value: 'es', label: 'Español', helper: 'Texto principal' },
  { value: 'maya', label: 'Maya yucateco', helper: 'Apoyo para comunidades mayas' },
  { value: 'nah', label: 'Náhuatl', helper: 'Apoyo para comunidades nahuas' },
];

export type { Language };
