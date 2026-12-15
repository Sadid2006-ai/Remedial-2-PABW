import { Head, usePage } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';

const token = () => decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? '');

const api = (url: string, options: RequestInit = {}) =>
    fetch(url, {
        ...options,
        headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-XSRF-TOKEN': token() },
    });

export default function Index({ sensors }: any) {
    const admin = usePage<any>().props.auth.role === 'admin';
    const [items, setItems] = useState<any[]>([]);
    const [edit, setEdit] = useState<any>(null);
    const [errors, setErrors] = useState<any>({});
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [formKey, setFormKey] = useState(0);

    const load = async () => {
        setLoading(true);
        const res = await api('/laporan/data');
        if (res.ok) setItems(await res.json());
        else setMessage('Data gagal dimuat. Muat ulang halaman.');
        setLoading(false);
    };

    useEffect(() => { load(); }, []);

    const reset = () => { setEdit(null); setErrors({}); setFormKey((k) => k + 1); };

    const send = async (url: string, body: FormData) => {
        setLoading(true);
        setErrors({});
        setMessage('');
        const res = await api(url, { method: 'POST', body });
        const json = await res.json().catch(() => ({}));

        if (res.ok) {
            setMessage(json.message);
            reset();
            await load();
        } else {
            if (res.status === 422) setErrors(json.errors);
            else setMessage('Proses gagal. Muat ulang halaman lalu coba lagi.');
            setLoading(false);
        }
    };

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const body = new FormData(e.currentTarget);
        if (edit) body.append('_method', 'PUT');
        send(edit ? `/laporan/${edit.id}` : '/laporan', body);
    };

    const hapus = (id: number) => {
        if (!confirm('Hapus laporan ini?')) return;
        const body = new FormData();
        body.append('_method', 'DELETE');
        send(`/laporan/${id}`, body);
    };

    const input = 'w-full rounded-md border bg-background p-2 text-sm';

    return (
        <>
            <Head title="Laporan" />
            {message && <p className="mb-4 rounded-md border p-3">{message}</p>}

            {!admin && (
                <form key={`${formKey}-${edit?.id}`} onSubmit={submit} className="mb-6 grid gap-3 rounded-xl border bg-card p-4">
                    <h2 className="font-semibold">{edit ? 'Ubah laporan' : 'Kirim laporan'}</h2>
                    <select name="sensor_id" defaultValue={edit?.sensor_id ?? ''} className={input}>
                        <option value="">Pilih sensor</option>
                        {sensors.map((s: any) => <option key={s.id} value={s.id}>{s.nama_sensor} - {s.lokasi_lahan}</option>)}
                    </select>
                    <InputError message={errors.sensor_id?.[0]} />
                    <textarea name="deskripsi_laporan" rows={3} placeholder="Deskripsi kondisi sensor"
                        defaultValue={edit?.deskripsi_laporan} className={input} />
                    <InputError message={errors.deskripsi_laporan?.[0]} />
                    <input type="file" name="file_bukti" accept=".jpg,.jpeg,.png,.pdf" className={input} />
                    <InputError message={errors.file_bukti?.[0]} />
                    <div className="flex gap-2">
                        <Button type="submit" disabled={loading}>{edit ? 'Simpan perubahan' : 'Kirim laporan'}</Button>
                        {edit && <Button type="button" variant="outline" onClick={reset}>Batal</Button>}
                    </div>
                </form>
            )}

            {loading && <p className="mb-3 flex items-center gap-2"><LoaderCircle className="animate-spin" size={16} /> Memproses...</p>}
            {!loading && items.length === 0 && <p>Belum ada laporan.</p>}

            <div className="grid gap-3 sm:grid-cols-2">
                {items.map((l) => (
                    <article key={l.id} className="rounded-xl border bg-card p-4">
                        <h3 className="font-medium">{l.sensor.nama_sensor}</h3>
                        {admin && <p className="text-sm text-muted-foreground">Pelapor: {l.user.name}</p>}
                        <p className="my-2 text-sm">{l.deskripsi_laporan}</p>
                        <div className="flex gap-3 text-sm">
                            {l.file_bukti && (
                                <a href={`/storage/${l.file_bukti}`} target="_blank" rel="noreferrer" className="underline">Lihat Bukti</a>
                            )}
                            {!admin && <button onClick={() => { setEdit(l); setErrors({}); }} className="text-emerald-600">Edit</button>}
                            <button onClick={() => hapus(l.id)} disabled={loading} className="text-red-600">Hapus</button>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}