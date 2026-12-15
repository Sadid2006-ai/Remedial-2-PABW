<?php

namespace Modules\Sensor\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SensorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama_sensor' => 'required|string|max:255',
            'jenis_sensor' => 'required|in:Kelembapan Tanah,Suhu,pH,Curah Hujan',
            'lokasi_lahan' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
            'ambang_batas' => 'nullable|integer',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => ':attribute wajib diisi.',
            'integer' => ':attribute harus berupa angka bulat.',
            'in' => ':attribute tidak valid.',
        ];
    }
}