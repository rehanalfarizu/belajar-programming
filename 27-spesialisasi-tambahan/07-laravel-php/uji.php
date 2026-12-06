<?php

declare(strict_types=1);

use App\Layanan;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;

$app = require __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Kernel::class);
$kernel->bootstrap();
set_exception_handler(static function (Throwable $error): void {
    fwrite(STDERR, $error->getMessage().PHP_EOL);
    exit(1);
});
$app['config']->set([
    'app.debug' => false,
    'database.default' => 'sqlite',
    'database.connections.sqlite.url' => null,
    'database.connections.sqlite.database' => ':memory:',
]);

function periksa(bool $syarat, string $pesan): void
{
    if (!$syarat) {
        throw new RuntimeException($pesan);
    }
}

function kirim(Kernel $kernel, string $metode, string $path, ?array $isi = null): array
{
    $request = Request::create(
        $path, $metode, [], [], [],
        ['HTTP_ACCEPT' => 'application/json', 'CONTENT_TYPE' => 'application/json'],
        $isi === null ? null : json_encode($isi, JSON_THROW_ON_ERROR),
    );
    $response = $kernel->handle($request);
    $kernel->terminate($request, $response);

    return [$response->getStatusCode(), json_decode($response->getContent(), true, flags: JSON_THROW_ON_ERROR)];
}

periksa(Artisan::call('migrate', ['--force' => true]) === 0, 'Migrasi gagal');
[$status, $body] = kirim($kernel, 'POST', '/api/status', ['nama' => 'Booking']);
periksa($status === 201 && $body['nama'] === 'Booking', 'POST sah harus 201 dengan nama tersimpan');

[$status, $body] = kirim($kernel, 'GET', '/api/status/'.$body['id']);
periksa($status === 200 && $body['nama'] === 'Booking', 'GET harus membaca data yang tersimpan');

[$status] = kirim($kernel, 'GET', '/api/status/999');
periksa($status === 404, 'ID tak dikenal harus 404');

[$status, $body] = kirim($kernel, 'POST', '/api/status', ['nama' => '']);
periksa($status === 422 && isset($body['errors']['nama']), 'Nama kosong harus 422');
periksa(Layanan::query()->count() === 1, 'Permintaan ditolak tidak boleh menambah data');

echo "Laravel lulus migrasi dan kontrak HTTP 201, 200, 404, 422.\n";
