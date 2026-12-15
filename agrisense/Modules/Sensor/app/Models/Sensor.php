<?php

namespace Modules\Sensor\Models;

use Illuminate\Database\Eloquent\Model;

class Sensor extends Model
{
    protected $fillable = ['nama_sensor', 'jenis_sensor', 'lokasi_lahan', 'deskripsi', 'ambang_batas'];
}