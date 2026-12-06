<?php

declare(strict_types=1);

namespace App;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

final class LayananController
{
    public function show(string $id): JsonResponse
    {
        $layanan = Layanan::query()->findOrFail($id);

        return response()->json(['id' => $layanan->id, 'nama' => $layanan->nama]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate(['nama' => ['required', 'string', 'max:40']]);
        $layanan = Layanan::query()->create($data);

        return response()->json(['id' => $layanan->id, 'nama' => $layanan->nama], 201);
    }
}
