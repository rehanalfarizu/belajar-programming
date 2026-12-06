<?php
declare(strict_types=1);

use Akademi\Status;

require __DIR__ . '/Status.php';

function check(bool $condition): void
{
    if (!$condition) {
        throw new RuntimeException('kontrak fixture gagal');
    }
}

check(Status::lookup('booking') === ['service' => 'booking', 'ready' => true]);
try {
    Status::lookup('asing');
    throw new RuntimeException('izin nama layanan gagal');
} catch (InvalidArgumentException) {
    echo "PHP sesuai\n";
}

if (($argv[1] ?? '') === '--laravel') {
    require __DIR__ . '/vendor/autoload.php';
    $container = new Illuminate\Container\Container();
    $container->instance(
        Illuminate\Routing\Contracts\CallableDispatcher::class,
        new Illuminate\Routing\CallableDispatcher($container)
    );
    $events = new Illuminate\Events\Dispatcher($container);
    $router = new Illuminate\Routing\Router($events, $container);
    $router->get('/status/{service}', static function (string $service) {
        try {
            return new Illuminate\Http\JsonResponse(Status::lookup($service));
        } catch (InvalidArgumentException) {
            return new Illuminate\Http\JsonResponse(['code' => 'unknown_service'], 404);
        }
    });
    $response = $router->dispatch(Illuminate\Http\Request::create('/status/booking', 'GET'));
    check($response->getStatusCode() === 200 && $response->getData(true) === Status::lookup('booking'));
    $response = $router->dispatch(Illuminate\Http\Request::create('/status/asing', 'GET'));
    check($response->getStatusCode() === 404);
    echo "Komponen Laravel sesuai\n";
}
