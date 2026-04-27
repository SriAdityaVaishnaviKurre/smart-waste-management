import { api } from '../api';


export default function Upload() {
const upload = async () => {
const res = await api.post('/waste/upload', { userId: 'demoUserId' });
alert(`Classified as ${res.data.type}`);
};


return <button onClick={upload}>Upload Waste Image</button>;
}