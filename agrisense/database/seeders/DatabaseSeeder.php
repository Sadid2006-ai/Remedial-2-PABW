<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\Sensor\Models\Sensor;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        foreach (['admin' => 'Admin Dinas', 'petani' => 'Pak Tani'] as $role => $name) {
            User::firstOrNew(['email' => "$role@agrisense.test"])->forceFill([
                'name' => $name,
                'password' => 'password',
                'role' => $role,
                'email_verified_at' => now(),
            ])->save();
        }

        $jenis = ['Kelembapan Tanah', 'Suhu', 'pH', 'Curah Hujan'];
        $lokasi = ['Ciwidey', 'Pangalengan', 'Soreang', 'Majalaya'];

        for ($i = 1; $i <= 12; $i++) {
            Sensor::firstOrCreate(['nama_sensor' => "Sensor $i"], [
                'jenis_sensor' => $jenis[$i % 4],
                'lokasi_lahan' => $lokasi[$i % 4],
                'ambang_batas' => 50,
            ]);
        }
    }
}