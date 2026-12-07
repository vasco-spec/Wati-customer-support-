const H=(process.env.WATI_API_HOST||"https://eu-api.wati.io")+"/api/ext/v3", hdr={Authorization:`Bearer ${process.env.WATI_API_TOKEN}`,"Content-Type":"application/json"};
for (const id of process.argv.slice(2)) { const r=await fetch(`${H}/conversations/${id}/status`,{method:"PUT",headers:hdr,body:JSON.stringify({new_status:"solved"})}); console.log(id, r.ok?"CLOSED":"FAILED "+r.status); }
