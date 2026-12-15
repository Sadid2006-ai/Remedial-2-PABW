<?php

namespace Modules\Laporan\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Modules\Laporan\Http\Requests\LaporanRequest;
use Modules\Laporan\Models\Laporan;
use Modules\Sensor\Models\Sensor;

class LaporanController extends Controller
{
    public function index()
    {
        return Inertia::render('Laporan::index', [
            'sensors' => Sensor::orderBy('nama_sensor')->get(['id', 'nama_sensor', 'lokasi_lahan']),
        ]);
    }

    public function data(Request $request)
    {
        $user = $request->user();

        return response()->json(
            Laporan::with(['sensor', 'user:id,name'])
                ->when(! $user->isAdmin(), fn ($q) => $q->where('user_id', $user->id))
                ->latest()->get()
        );
    }

    public function store(LaporanRequest $request)
    {
        $data = $request->safe()->only(['sensor_id', 'deskripsi_laporan']);
        $data['user_id'] = $request->user()->id;

        Laporan::create([...$data, ...$this->upload($request)]);

        return response()->json(['message' => 'Laporan berhasil dikirim.'], 201);
    }

    public function update(LaporanRequest $request, Laporan $laporan)
    {
        abort_unless($laporan->user_id === $request->user()->id, 403);

        $lama = $laporan->file_bukti;
        $file = $this->upload($request);
        $laporan->update([...$request->safe()->only(['sensor_id', 'deskripsi_laporan']), ...$file]);

        if ($file && $lama) {
            Storage::disk('public')->delete($lama);
        }

        return response()->json(['message' => 'Laporan berhasil diubah.']);
    }

    public function destroy(Request $request, Laporan $laporan)
    {
        abort_unless($request->user()->isAdmin() || $laporan->user_id === $request->user()->id, 403);

        if ($laporan->file_bukti) {
            Storage::disk('public')->delete($laporan->file_bukti);
        }
        $laporan->delete();

        return response()->json(['message' => 'Laporan berhasil dihapus.']);
    }

    private function upload(Request $request): array
    {
        if (! $request->hasFile('file_bukti')) {
            return [];
        }
        $file = $request->file('file_bukti');

        return [
            'file_bukti' => $file->store('bukti', 'public'),
            'nama_file' => $file->getClientOriginalName(),
        ];
    }
}