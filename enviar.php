<?php
/**
 * Rumbo a la Libertad — receptor de formularios.
 * Envía por correo a Hernán: pedidos contra entrega, reclamos y mensajes de contacto.
 * Requiere un hosting con PHP y la función mail() habilitada
 * (en la mayoría de hostings conviene configurar SMTP; ver nota al final).
 */

header('Content-Type: application/json; charset=utf-8');

const DESTINO = 'hernanqs98@gmail.com';
const REMITENTE = 'no-responder@hernanrumboalalibertad.com'; // crea este correo en tu hosting
const MARCA = 'Rumbo a la Libertad';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido']);
    exit;
}

$raw = file_get_contents('php://input');
$d = json_decode($raw, true);
if (!is_array($d)) { $d = $_POST; }

// Honeypot anti-spam
if (!empty($d['web'])) { echo json_encode(['ok' => true]); exit; }

function limpiar($v, $max = 2000) {
    if (is_array($v)) return '';
    $v = trim((string)$v);
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}
function linea($k, $v) { return str_pad($k . ':', 22) . $v . "\n"; }

$tipo = limpiar($d['tipo'] ?? 'contacto', 20);
$nombre = limpiar($d['nombre'] ?? '', 120);
$telefono = limpiar($d['telefono'] ?? '', 40);
$correo = filter_var(limpiar($d['correo'] ?? '', 160), FILTER_VALIDATE_EMAIL) ?: '';

if ($nombre === '' || $telefono === '' && $tipo !== 'reclamo') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Faltan datos obligatorios']);
    exit;
}

$folio = strtoupper(substr($tipo, 0, 3)) . '-' . date('ymd-His') . '-' . random_int(100, 999);
$cuerpo = '';

switch ($tipo) {
    case 'pedido':
        $asunto = "Nuevo pedido contra entrega $folio";
        $cuerpo .= "NUEVO PEDIDO CONTRA ENTREGA\n" . str_repeat('=', 40) . "\n";
        $cuerpo .= linea('Pedido', $folio);
        $cuerpo .= linea('Cliente', $nombre);
        $cuerpo .= linea('DNI', limpiar($d['dni'] ?? '', 15));
        $cuerpo .= linea('Celular', $telefono);
        $cuerpo .= linea('Correo', $correo ?: '—');
        $cuerpo .= linea('Ciudad', limpiar($d['ciudad'] ?? '', 80));
        $cuerpo .= linea('Dirección', limpiar($d['direccion'] ?? '', 250));
        $cuerpo .= linea('Referencia', limpiar($d['referencia'] ?? '', 250));
        $cuerpo .= linea('Notas', limpiar($d['notas'] ?? '', 500));
        $cuerpo .= "\nPRODUCTOS\n" . str_repeat('-', 40) . "\n";
        $items = is_array($d['items'] ?? null) ? $d['items'] : [];
        foreach (array_slice($items, 0, 50) as $it) {
            $cuerpo .= sprintf("%2d x %s  (S/ %.2f)\n", (int)($it['qty'] ?? 0), limpiar($it['nombre'] ?? '', 120), (float)($it['subtotal'] ?? 0));
        }
        $cuerpo .= str_repeat('-', 40) . "\n" . linea('TOTAL', 'S/ ' . number_format((float)($d['total'] ?? 0), 2));
        $cuerpo .= "\nForma de pago: CONTRA ENTREGA (paga al recibir)\n";
        break;

    case 'reclamo':
        $asunto = "Libro de Reclamaciones — Hoja $folio";
        $cuerpo .= "LIBRO DE RECLAMACIONES — HOJA $folio\n" . str_repeat('=', 40) . "\n";
        $cuerpo .= linea('Fecha', date('d/m/Y H:i'));
        $cuerpo .= "\n1. CONSUMIDOR\n";
        $cuerpo .= linea('Nombre', $nombre);
        $cuerpo .= linea('Documento', limpiar($d['doc_tipo'] ?? '', 10) . ' ' . limpiar($d['dni'] ?? '', 20));
        $cuerpo .= linea('Domicilio', limpiar($d['domicilio'] ?? '', 250));
        $cuerpo .= linea('Teléfono', $telefono);
        $cuerpo .= linea('Correo', $correo);
        $cuerpo .= linea('Menor de edad', limpiar($d['menor'] ?? 'No', 5));
        $cuerpo .= linea('Padre/madre/apoderado', limpiar($d['apoderado'] ?? '', 120));
        $cuerpo .= "\n2. BIEN CONTRATADO\n";
        $cuerpo .= linea('Tipo', limpiar($d['bien'] ?? '', 20));
        $cuerpo .= linea('Monto reclamado', limpiar($d['monto'] ?? '', 20));
        $cuerpo .= linea('Descripción', limpiar($d['descripcion'] ?? '', 500));
        $cuerpo .= "\n3. DETALLE\n";
        $cuerpo .= linea('Tipo', limpiar($d['reclamo_tipo'] ?? '', 20));
        $cuerpo .= "Detalle:\n" . limpiar($d['detalle'] ?? '', 3000) . "\n";
        $cuerpo .= "Pedido del consumidor:\n" . limpiar($d['pedido'] ?? '', 2000) . "\n";
        $cuerpo .= "\nPlazo de respuesta: 15 días hábiles (Código de Protección y Defensa del Consumidor).\n";
        break;

    default:
        $asunto = "Nuevo mensaje de la web — $nombre";
        $cuerpo .= "MENSAJE DESDE LA WEB\n" . str_repeat('=', 40) . "\n";
        $cuerpo .= linea('Nombre', $nombre);
        $cuerpo .= linea('Celular', $telefono);
        $cuerpo .= linea('Correo', $correo ?: '—');
        $cuerpo .= linea('Interés', limpiar($d['interes'] ?? '', 60));
        $cuerpo .= "\n" . limpiar($d['mensaje'] ?? '', 3000) . "\n";
}

$cuerpo .= "\n— Enviado desde hernanrumboalalibertad.com\n";

$cabeceras = [
    'From: ' . MARCA . ' <' . REMITENTE . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];
if ($correo) { $cabeceras[] = 'Reply-To: ' . $correo; }

$asuntoCod = '=?UTF-8?B?' . base64_encode($asunto) . '?=';
$ok = @mail(DESTINO, $asuntoCod, $cuerpo, implode("\r\n", $cabeceras));

// Copia al consumidor (obligatoria para el Libro de Reclamaciones; útil para pedidos)
if ($ok && $correo && in_array($tipo, ['reclamo', 'pedido'], true)) {
    $copia = "Hola $nombre,\n\nRecibimos tu " . ($tipo === 'reclamo' ? "reclamo/queja. Este es tu número de hoja: $folio.\nTe responderemos en un plazo máximo de 15 días hábiles." : "pedido $folio. Te llamaremos para coordinar la entrega. Pagas al recibir.") . "\n\n" . $cuerpo;
    @mail($correo, '=?UTF-8?B?' . base64_encode(MARCA . ' — ' . $folio) . '?=', $copia, implode("\r\n", $cabeceras));
}

if (!$ok) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'No se pudo enviar el correo']);
    exit;
}

echo json_encode(['ok' => true, 'folio' => $folio]);

/* NOTA: si los correos no llegan o caen en spam, instala PHPMailer y usa el
   SMTP del hosting (o de Gmail con contraseña de aplicación) en lugar de mail(). */
