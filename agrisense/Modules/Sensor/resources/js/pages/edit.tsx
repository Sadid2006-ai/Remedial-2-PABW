import { Head } from '@inertiajs/react';
import SensorForm from '../components/sensor-form';

export default function Edit({ sensor }: any) {
    return (<><Head title="Edit Sensor" /><SensorForm sensor={sensor} /></>);
}