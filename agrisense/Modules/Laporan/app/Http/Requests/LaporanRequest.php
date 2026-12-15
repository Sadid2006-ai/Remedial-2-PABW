<?php

namespace Modules\Laporan\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LaporanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'sensor_id' => 'required|exists:sensors,id',
            'deskripsi_laporan' => 'required|string',
            'file_bukti' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'sensor_id.required' => 'Pilih sensor terlebih dahulu.',
            'deskripsi_laporan.required' => 'Deskripsi kondisi wajib diisi.',
            'file_bukti.mimes' => 'File harus jpg, png, atau pdf.',
            'file_bukti.max' => 'Ukuran file maksimal 2 MB.',
            'file_bukti.uploaded' => 'Upload gagal. Pastikan file maksimal 2 MB.',
        ];
    }
}