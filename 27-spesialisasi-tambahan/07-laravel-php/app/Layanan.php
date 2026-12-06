<?php

declare(strict_types=1);

namespace App;

use Illuminate\Database\Eloquent\Model;

final class Layanan extends Model
{
    protected $table = 'layanan';
    protected $fillable = ['nama'];
    public $timestamps = false;
}
