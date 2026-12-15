import { Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SensorForm({ sensor }: { sensor?: any }) {
    const form = useForm({
        nama_sensor: sensor?.nama_sensor ?? '',
        jenis_sensor: sensor?.jenis_sensor ?? '',
        lokasi_lahan: sensor?.lokasi_lahan ?? '',
        deskripsi: sensor?.deskripsi ?? '',
        ambang_batas: sensor?.ambang_batas ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (sensor) form.put(`/sensor/${sensor.id}`);
        else form.post('/sensor');
    };

    const field = (name: keyof typeof form.data, label: string, type = 'text') => (
        <div className="grid gap-1">
            <Label htmlFor={name}>{label}</Label>
            <Input id={name} type={type} value={form.data[name]} onChange={(e) => form.setData(name, e.target.value)} />
            <InputError message={form.errors[name]} />
        </div>
    );

    return (
        <form onSubmit={submit} className="mx-auto grid max-w-lg gap-4 rounded-xl border bg-card p-6">
            {field('nama_sensor', 'Nama sensor')}
            <div className="grid gap-1">
                <Label htmlFor="jenis">Jenis sensor</Label>
                <select id="jenis" value={form.data.jenis_sensor}
                    onChange={(e) => form.setData('jenis_sensor', e.target.value)}
                    className="rounded-md border bg-background p-2 text-sm">
                    <option value="">Pilih jenis</option>
                    {['Kelembapan Tanah', 'Suhu', 'pH', 'Curah Hujan'].map((j) => <option key={j}>{j}</option>)}
                </select>
                <InputError message={form.errors.jenis_sensor} />
            </div>
            {field('lokasi_lahan', 'Lokasi lahan')}
            {field('deskripsi', 'Deskripsi')}
            {field('ambang_batas', 'Ambang batas', 'number')}
            <div className="flex items-center gap-3">
                <Button type="submit" disabled={form.processing}>{form.processing ? 'Menyimpan...' : 'Simpan'}</Button>
                <Link href="/sensor">Batal</Link>
            </div>
        </form>
    );
}