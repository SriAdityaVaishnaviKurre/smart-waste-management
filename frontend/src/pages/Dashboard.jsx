import { useEffect, useState } from 'react';
import { api } from '../api';


export default function Dashboard() {
const [data, setData] = useState([]);


useEffect(() => {
api.get('/analytics').then(res => setData(res.data));
}, []);


return (
<div>
<h2>Analytics</h2>
{data.map(d => (
<p key={d._id}>{d._id}: {d.count}</p>
))}
</div>
);
}