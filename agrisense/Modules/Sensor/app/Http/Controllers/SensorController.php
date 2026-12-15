<?php

namespace Modules\Sensor\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Http\Requests\SensorRequest;
use Modules\Sensor\Models\Sensor;

class SensorController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->string('search')->toString();

        $sensors = Sensor::when($search, fn ($q) => $q->where(fn ($w) => $w
                ->where('nama_sensor', 'like', "%$search%")
                ->orWhere('jenis_sensor', 'like', "%$search%")
                ->orWhere('lokasi_lahan', 'like', "%$search%")))
            ->latest()->paginate(10)->withQueryString();

        return Inertia::render('Sensor::index', compact('sensors', 'search'));
    }

    public function create()
    {
        return Inertia::render('Sensor::create');
    }

    public function store(SensorRequest $request)
    {
        Sensor::create($request->validated());

        return redirect('/sensor')->with('success', 'Sensor berhasil ditambahkan.');
    }

    public function edit(Sensor $sensor)
    {
        return Inertia::render('Sensor::edit', compact('sensor'));
    }

    public function update(SensorRequest $request, Sensor $sensor)
    {
        $sensor->update($request->validated());

        return redirect('/sensor')->with('success', 'Sensor berhasil diubah.');
    }

    public function destroy(Sensor $sensor)
    {
        // hapus file bukti milik laporan yang ikut terhapus
        $files = Laporan::where('sensor_id', $sensor->id)->pluck('file_bukti')->filter()->all();
        Storage::disk('public')->delete($files);
        $sensor->delete();

        return redirect('/sensor')->with('success', 'Sensor berhasil dihapus.');
    }
}