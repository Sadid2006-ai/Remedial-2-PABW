<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $admin = $request->user()->isAdmin();

        return Inertia::render('dashboard', [
            'jumlahSensor' => $admin ? Sensor::count() : null,
            'jumlahLaporan' => $admin ? Laporan::count() : null,
            'laporanSaya' => $admin ? [] : Laporan::with('sensor')
                ->where('user_id', $request->user()->id)->latest()->get(),
        ]);
    }
}