import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';

const initial = {clientId:'1', chambreId:'1', dateDebut:'2027-01-10', dateFin:'2027-01-13', preferences:''};
const fields = 'id clientId chambreId dateDebut dateFin preferences';
const queries = {
    POST: ['mutation($input:ReservationInput!){createReservation(input:$input){'+fields+'}}','createReservation'],
    GET: ['query($id:ID!){reservation(id:$id){'+fields+'}}','reservation'],
    PUT: ['mutation($id:ID!,$input:ReservationInput!){updateReservation(id:$id,input:$input){'+fields+'}}','updateReservation'],
    DELETE: ['mutation($id:ID!){deleteReservation(id:$id)}','deleteReservation'],
};
async function api(transport, method, id, input) {
    const headers = {'Content-Type':'application/json'};
    if (transport === 'REST') {
        const path = '/reservations' + (method === 'POST' ? '' : '/' + encodeURIComponent(id));
        const body = ['POST','PUT'].includes(method)
            ? JSON.stringify({...input, clientId:Number(input.clientId), chambreId:Number(input.chambreId)})
            : undefined;
        const response = await fetch(path,{method,headers,body});
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.status === 204 ? {deleted:true} : response.json();
    }
    const [query,key] = queries[method];
    const response = await fetch('/graphql',{method:'POST',headers,body:JSON.stringify({query,variables:{id,input}})});
    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);
    return key === 'deleteReservation' ? {deleted:result.data[key]} : result.data[key];
}

function App(){
    const [transport,setTransport]=useState('REST');
    const [id,setId]=useState('');
    const [input,setInput]=useState(initial);
    const [result,setResult]=useState(null);
    const [error,setError]=useState('');
    async function submit(method) {
        setError('');
        try {
            const data = await api(transport,method,id,input);
            setResult(data);
            if (data.id) setId(String(data.id));
        } catch(e) {setError(e.message);}
    }
    return <main style={{maxWidth:780,margin:'40px auto',fontFamily:'system-ui',padding:'0 16px'}}>
        <h1>Réservations hôtel</h1>
        <label>API <select value={transport} onChange={e=>setTransport(e.target.value)}>
            <option>REST</option><option>GraphQL</option>
        </select></label>
        <fieldset style={{display:'grid',gap:12,margin:'20px 0'}}>
            <legend>Données de réservation</legend>
            <label>Identifiant <input type="number" value={id} onChange={e=>setId(e.target.value)}/></label>
            {Object.keys(initial).map(k=><label key={k}>{k} <input
                type={k.startsWith('date')?'date':'text'} value={input[k]}
                onChange={e=>setInput({...input,[k]:e.target.value})}/></label>)}
        </fieldset>
        {Object.entries({POST:'Créer',GET:'Consulter',PUT:'Modifier',DELETE:'Annuler'}).map(([method,label])=>
            <button key={method} style={{marginRight:8}} onClick={()=>submit(method)}>{label}</button>)}
        {error && <p role="alert">{error}</p>}
        {result && <pre style={{padding:20,background:'#f1f5f9'}}>{JSON.stringify(result,null,2)}</pre>}
    </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
